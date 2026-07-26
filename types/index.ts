export type NetworkType = 'Mainnet' | 'Testnet' | 'Devnet';

export type TokenStatus = 'active' | 'pending' | 'failed';
export type TokenStandard = 'xUDT';
export type TransactionType = 'deploy' | 'mint' | 'transfer' | 'burn';

export interface Token {
  id: string;
  name: string;
  symbol: string;
  description: string;
  logoUrl: string;
  socials: {
    website?: string;
    twitter?: string;
    discord?: string;
    telegram?: string;
  };
  totalSupply: string;
  decimals: number;
  ownerAddress: string;
  creatorAddress: string;
  createdAt: string;
  network: NetworkType;
  standard: TokenStandard;
  status: TokenStatus;
  txHash?: string;
  udtArgs?: string;
  issuerLockArgs?: string;
  issuerLockHash?: string;
  typeHash?: string;
  issuanceCellCapacity?: string;
  txFee?: string;
  totalMinted?: string;
  totalBurned?: string;
}

export interface TokenFormData {
  name: string;
  symbol: string;
  description: string;
  logoUrl: string;
  website: string;
  twitter: string;
  discord: string;
  telegram: string;
  totalSupply: string;
  decimals: number;
  ownerAddress: string;
}

export interface Transaction {
  id: string;
  tokenId: string;
  type: TransactionType;
  from: string;
  to: string;
  amount: string;
  txHash: string;
  timestamp: string;
  status: 'confirmed' | 'pending' | 'failed';
  network: NetworkType;
  feeShannons: string;
  summary: string;
}

export interface TokenBalance {
  tokenId: string;
  address: string;
  amount: string;
  updatedAt: string;
}
