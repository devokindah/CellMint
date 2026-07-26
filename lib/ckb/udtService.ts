import { NetworkType, Token, TokenBalance, TokenFormData, Transaction, TransactionType } from '@/types';

const BECH32_CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
const MAINNET_PREFIX = 'ckb';
const TESTNET_PREFIX = 'ckt';
const INITIAL_CELL_CAPACITY = '14200000000';

const FEE_BY_NETWORK: Record<NetworkType, string> = {
  Mainnet: '120000',
  Testnet: '100000',
  Devnet: '80000',
};

const MASK_64 = (1n << 64n) - 1n;

export interface UDTDeployParams extends TokenFormData {
  creatorAddress: string;
  network: NetworkType;
}

export interface UDTDeployResult {
  token: Token;
  transactions: Transaction[];
  balances: TokenBalance[];
}

export interface UDTOperationParams {
  token: Token;
  actorAddress: string;
  recipientAddress?: string;
  amount: string;
}

export interface UDTOperationResult {
  transaction: Transaction;
}

type DemoConfig = {
  creatorLabel: string;
  ownerLabel: string;
  form: TokenFormData;
  timestamp: string;
  network: NetworkType;
};

function hashString(input: string, bytes: number): string {
  let hash = 0xcbf29ce484222325n;
  const prime = 0x100000001b3n;

  for (const char of input) {
    hash ^= BigInt(char.codePointAt(0) ?? 0);
    hash = (hash * prime) & MASK_64;
  }

  let seed = hash || 0x9e3779b97f4a7c15n;
  let hex = '';

  while (hex.length < bytes * 2) {
    seed ^= seed >> 12n;
    seed &= MASK_64;
    seed ^= seed << 25n;
    seed &= MASK_64;
    seed ^= seed >> 27n;
    seed &= MASK_64;
    seed = (seed * 0x2545f4914f6cdd1dn) & MASK_64;
    hex += seed.toString(16).padStart(16, '0');
  }

  return hex.slice(0, bytes * 2);
}

function bech32Tail(seed: string, length = 48): string {
  const hex = hashString(seed, length);
  let tail = '';

  for (let index = 0; index < length; index += 1) {
    const value = parseInt(hex[index], 16);
    tail += BECH32_CHARSET[value % BECH32_CHARSET.length];
  }

  return tail;
}

function parseAmountParts(amount: string) {
  const trimmed = amount.trim();

  if (!/^\d+(\.\d+)?$/.test(trimmed)) {
    throw new Error('Amount must be a positive decimal value');
  }

  const [whole, fraction = ''] = trimmed.split('.');
  return { whole, fraction };
}

export function getAddressPrefix(network: NetworkType) {
  return network === 'Mainnet' ? MAINNET_PREFIX : TESTNET_PREFIX;
}

export function isValidCkbAddress(address: string, network?: NetworkType) {
  if (!/^(ckb|ckt)1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{20,}$/i.test(address)) {
    return false;
  }

  if (!network) {
    return true;
  }

  return address.startsWith(getAddressPrefix(network));
}

export function getLocalWalletAddress(network: NetworkType, label = 'operator') {
  return `${getAddressPrefix(network)}1${bech32Tail(`${network}:${label}`)}`;
}

export function getLocalExplorerLabel(network: NetworkType) {
  return `${network} local ledger`;
}

export function toRawUnitString(amount: string, decimals: number) {
  const { whole, fraction } = parseAmountParts(amount);

  if (fraction.length > decimals) {
    throw new Error(`Amount supports up to ${decimals} decimal places`);
  }

  const paddedFraction = fraction.padEnd(decimals, '0');
  const raw = `${whole}${paddedFraction}`.replace(/^0+(?=\d)/, '');
  return raw === '' ? '0' : raw;
}

export function fromRawUnitString(amount: string, decimals: number) {
  const normalized = amount.replace(/^0+(?=\d)/, '') || '0';

  if (decimals === 0) {
    return normalized;
  }

  const padded = normalized.padStart(decimals + 1, '0');
  const whole = padded.slice(0, -decimals);
  const fraction = padded.slice(-decimals).replace(/0+$/, '');
  return fraction ? `${whole}.${fraction}` : whole;
}

export function formatShannonsAsCkb(shannons: string) {
  return fromRawUnitString(shannons, 8);
}

export function deriveIssuerLockArgs(address: string, network: NetworkType) {
  return `0x${hashString(`lock-args:${network}:${address}`, 20)}`;
}

export function deriveIssuerLockHash(address: string, network: NetworkType) {
  return `0x${hashString(`lock-hash:${network}:${address}`, 32)}`;
}

export function deriveUdtArgs(address: string, network: NetworkType) {
  return deriveIssuerLockHash(address, network);
}

export function deriveTypeHash(udtArgs: string, symbol: string, network: NetworkType) {
  return `0x${hashString(`xudt:${network}:${symbol}:${udtArgs}`, 32)}`;
}

export function createLocalTxHash(type: TransactionType, payload: string) {
  return `0x${hashString(`tx:${type}:${payload}`, 32)}`;
}

export function createLocalAddressReceipt(address: string, network: NetworkType) {
  return {
    address,
    lockArgs: deriveIssuerLockArgs(address, network),
    lockHash: deriveIssuerLockHash(address, network),
  };
}

export function createDeployTransactionId(tokenId: string) {
  return `tx-${tokenId}-deploy`;
}

export function createTransactionRecord(params: {
  tokenId: string;
  type: TransactionType;
  from: string;
  to: string;
  amount: string;
  network: NetworkType;
  feeShannons: string;
  timestamp?: string;
}) {
  const timestamp = params.timestamp ?? new Date().toISOString();
  const txHash = createLocalTxHash(
    params.type,
    [
      params.tokenId,
      params.from,
      params.to,
      params.amount,
      params.network,
      timestamp,
    ].join(':')
  );

  return {
    id: `tx-${hashString(`${params.tokenId}:${params.type}:${timestamp}`, 8)}`,
    tokenId: params.tokenId,
    type: params.type,
    from: params.from,
    to: params.to,
    amount: params.amount,
    txHash,
    timestamp,
    status: 'confirmed' as const,
    network: params.network,
    feeShannons: params.feeShannons,
    summary: buildTransactionSummary(params.type, params.amount, params.from, params.to),
  };
}

function buildTransactionSummary(type: TransactionType, amount: string, from: string, to: string) {
  switch (type) {
    case 'deploy':
      return `Issued ${amount} raw units into the owner cell at ${to}.`;
    case 'mint':
      return `Minted ${amount} raw units from ${from} to ${to}.`;
    case 'transfer':
      return `Transferred ${amount} raw units from ${from} to ${to}.`;
    case 'burn':
      return `Burned ${amount} raw units from ${from}.`;
  }
}

export function deployUDT(params: UDTDeployParams): UDTDeployResult {
  if (!isValidCkbAddress(params.ownerAddress, params.network)) {
    throw new Error(`Owner address must match the ${params.network} address format`);
  }

  if (!isValidCkbAddress(params.creatorAddress, params.network)) {
    throw new Error(`Creator address must match the ${params.network} address format`);
  }

  const totalSupply = toRawUnitString(params.totalSupply, params.decimals);
  const createdAt = new Date().toISOString();
  const tokenId = `token-${hashString(`${params.symbol}:${params.creatorAddress}:${createdAt}`, 8)}`;
  const udtArgs = deriveUdtArgs(params.creatorAddress, params.network);
  const tx = createTransactionRecord({
    tokenId,
    type: 'deploy',
    from: params.creatorAddress,
    to: params.ownerAddress,
    amount: totalSupply,
    network: params.network,
    feeShannons: FEE_BY_NETWORK[params.network],
    timestamp: createdAt,
  });

  const token: Token = {
    id: tokenId,
    name: params.name,
    symbol: params.symbol.toUpperCase(),
    description: params.description || '',
    logoUrl: params.logoUrl || '',
    socials: {
      website: params.website || '',
      twitter: params.twitter || '',
      discord: params.discord || '',
      telegram: params.telegram || '',
    },
    totalSupply,
    decimals: params.decimals,
    ownerAddress: params.ownerAddress,
    creatorAddress: params.creatorAddress,
    createdAt,
    network: params.network,
    standard: 'xUDT',
    status: 'active',
    txHash: tx.txHash,
    udtArgs,
    issuerLockArgs: deriveIssuerLockArgs(params.creatorAddress, params.network),
    issuerLockHash: deriveIssuerLockHash(params.creatorAddress, params.network),
    typeHash: deriveTypeHash(udtArgs, params.symbol, params.network),
    issuanceCellCapacity: INITIAL_CELL_CAPACITY,
    txFee: tx.feeShannons,
    totalMinted: totalSupply,
    totalBurned: '0',
  };

  return {
    token,
    transactions: [tx],
    balances: [
      {
        tokenId: token.id,
        address: params.ownerAddress,
        amount: totalSupply,
        updatedAt: createdAt,
      },
    ],
  };
}

export function mintUDT(params: UDTOperationParams): UDTOperationResult {
  const recipientAddress = params.recipientAddress?.trim();

  if (!recipientAddress || !isValidCkbAddress(recipientAddress, params.token.network)) {
    throw new Error(`Recipient address must match the ${params.token.network} network`);
  }

  if (params.actorAddress !== params.token.ownerAddress) {
    throw new Error('Only the token owner can mint additional supply');
  }

  const amount = toRawUnitString(params.amount, params.token.decimals);

  if (BigInt(amount) <= 0n) {
    throw new Error('Mint amount must be greater than zero');
  }

  return {
    transaction: createTransactionRecord({
      tokenId: params.token.id,
      type: 'mint',
      from: params.actorAddress,
      to: recipientAddress,
      amount,
      network: params.token.network,
      feeShannons: FEE_BY_NETWORK[params.token.network],
    }),
  };
}

export function transferUDT(params: UDTOperationParams): UDTOperationResult {
  const recipientAddress = params.recipientAddress?.trim();

  if (!recipientAddress || !isValidCkbAddress(recipientAddress, params.token.network)) {
    throw new Error(`Recipient address must match the ${params.token.network} network`);
  }

  const amount = toRawUnitString(params.amount, params.token.decimals);

  if (BigInt(amount) <= 0n) {
    throw new Error('Transfer amount must be greater than zero');
  }

  return {
    transaction: createTransactionRecord({
      tokenId: params.token.id,
      type: 'transfer',
      from: params.actorAddress,
      to: recipientAddress,
      amount,
      network: params.token.network,
      feeShannons: FEE_BY_NETWORK[params.token.network],
    }),
  };
}

export function burnUDT(params: UDTOperationParams): UDTOperationResult {
  const amount = toRawUnitString(params.amount, params.token.decimals);

  if (BigInt(amount) <= 0n) {
    throw new Error('Burn amount must be greater than zero');
  }

  return {
    transaction: createTransactionRecord({
      tokenId: params.token.id,
      type: 'burn',
      from: params.actorAddress,
      to: params.actorAddress,
      amount,
      network: params.token.network,
      feeShannons: FEE_BY_NETWORK[params.token.network],
    }),
  };
}

export function connectWallet(network: NetworkType, walletType = 'Local Wallet') {
  return getLocalWalletAddress(network, walletType.toLowerCase().replace(/\s+/g, '-'));
}

export function getExplorerUrl(txHash: string, tokenId: string) {
  return `/dashboard/tokens/${tokenId}?tab=activity&tx=${txHash}`;
}

export function createLocalDemoState() {
  const demos: DemoConfig[] = [
    {
      creatorLabel: 'cellmint-demo',
      ownerLabel: 'treasury',
      timestamp: '2026-01-15T10:30:00.000Z',
      network: 'Testnet',
      form: {
        name: 'CellCoin',
        symbol: 'CELL',
        description: 'Local xUDT treasury token used to demonstrate deploy, mint, transfer, and burn flows.',
        logoUrl: '',
        website: 'https://cellmint.local/docs/cell',
        twitter: '@cellmint_local',
        discord: 'cellmint-local',
        telegram: '',
        totalSupply: '1000000',
        decimals: 8,
        ownerAddress: getLocalWalletAddress('Testnet', 'treasury'),
      },
    },
    {
      creatorLabel: 'ngld-demo',
      ownerLabel: 'vault',
      timestamp: '2026-02-20T08:15:00.000Z',
      network: 'Devnet',
      form: {
        name: 'Nervos Gold',
        symbol: 'NGLD',
        description: 'Devnet-only commodity token showing xUDT metadata and deterministic script hashes.',
        logoUrl: '',
        website: 'https://cellmint.local/docs/ngld',
        twitter: '',
        discord: '',
        telegram: '',
        totalSupply: '21000',
        decimals: 4,
        ownerAddress: getLocalWalletAddress('Devnet', 'vault'),
      },
    },
  ];

  const tokens: Token[] = [];
  const transactions: Transaction[] = [];
  const balances: TokenBalance[] = [];

  for (const demo of demos) {
    const creatorAddress = getLocalWalletAddress(demo.network, demo.creatorLabel);
    const deployment = deployUDT({
      ...demo.form,
      creatorAddress,
      network: demo.network,
    });

    const token = {
      ...deployment.token,
      createdAt: demo.timestamp,
    };

    const deployTx = {
      ...deployment.transactions[0],
      id: createDeployTransactionId(token.id),
      timestamp: demo.timestamp,
      txHash: createLocalTxHash('deploy', `${token.id}:${creatorAddress}:${demo.timestamp}`),
    };

    tokens.push({
      ...token,
      txHash: deployTx.txHash,
      txFee: deployTx.feeShannons,
    });
    transactions.push(deployTx);
    balances.push({
      ...deployment.balances[0],
      updatedAt: demo.timestamp,
    });

    const operatorAddress = getLocalWalletAddress(demo.network, 'operator');
    const communityAddress = getLocalWalletAddress(demo.network, 'community');

    const transferOne = createTransactionRecord({
      tokenId: token.id,
      type: 'transfer',
      from: demo.form.ownerAddress,
      to: operatorAddress,
      amount: toRawUnitString(demo.network === 'Testnet' ? '125000' : '2500', token.decimals),
      network: demo.network,
      feeShannons: FEE_BY_NETWORK[demo.network],
      timestamp: demo.network === 'Testnet' ? '2026-01-20T14:22:00.000Z' : '2026-02-22T11:10:00.000Z',
    });

    const transferTwo = createTransactionRecord({
      tokenId: token.id,
      type: 'transfer',
      from: demo.form.ownerAddress,
      to: communityAddress,
      amount: toRawUnitString(demo.network === 'Testnet' ? '60000' : '750', token.decimals),
      network: demo.network,
      feeShannons: FEE_BY_NETWORK[demo.network],
      timestamp: demo.network === 'Testnet' ? '2026-02-01T09:10:00.000Z' : '2026-02-23T16:40:00.000Z',
    });

    transactions.push(transferOne, transferTwo);

    const ownerBalance = BigInt(deployment.balances[0].amount) - BigInt(transferOne.amount) - BigInt(transferTwo.amount);
    balances[balances.length - 1] = {
      ...balances[balances.length - 1],
      amount: ownerBalance.toString(),
      updatedAt: transferTwo.timestamp,
    };
    balances.push(
      {
        tokenId: token.id,
        address: operatorAddress,
        amount: transferOne.amount,
        updatedAt: transferOne.timestamp,
      },
      {
        tokenId: token.id,
        address: communityAddress,
        amount: transferTwo.amount,
        updatedAt: transferTwo.timestamp,
      }
    );
  }

  return { tokens, transactions, balances };
}
