import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import {
  burnUDT,
  createLocalDemoState,
  deployUDT,
  getExplorerUrl,
  mintUDT,
  transferUDT,
} from '@/lib/ckb/udtService';
import { NetworkType, Token, TokenBalance, TokenFormData, Transaction } from '@/types';

interface TokenStore {
  tokens: Token[];
  transactions: Transaction[];
  balances: TokenBalance[];
  deployToken: (data: TokenFormData, creatorAddress: string, network: NetworkType) => Token;
  mintToken: (tokenId: string, actorAddress: string, recipientAddress: string, amount: string) => Transaction;
  transferToken: (tokenId: string, fromAddress: string, toAddress: string, amount: string) => Transaction;
  burnToken: (tokenId: string, fromAddress: string, amount: string) => Transaction;
  getToken: (id: string) => Token | undefined;
  getTokenTransactions: (tokenId: string) => Transaction[];
  getTokenBalances: (tokenId: string) => TokenBalance[];
  getTokenBalance: (tokenId: string, address: string) => string;
  getExplorerHref: (tokenId: string, txHash: string) => string;
}

const demoState = createLocalDemoState();

function applyDelta(
  balances: TokenBalance[],
  tokenId: string,
  address: string,
  delta: bigint,
  updatedAt: string
) {
  const index = balances.findIndex((balance) => balance.tokenId === tokenId && balance.address === address);
  const current = index >= 0 ? BigInt(balances[index].amount) : 0n;
  const next = current + delta;

  if (next < 0n) {
    throw new Error(`Address ${address} does not have enough balance for this transaction`);
  }

  if (index >= 0) {
    if (next === 0n) {
      balances.splice(index, 1);
      return;
    }

    balances[index] = {
      ...balances[index],
      amount: next.toString(),
      updatedAt,
    };
    return;
  }

  if (next > 0n) {
    balances.push({
      tokenId,
      address,
      amount: next.toString(),
      updatedAt,
    });
  }
}

function updateTokenSupply(token: Token, mintedDelta: bigint, burnedDelta: bigint) {
  return {
    ...token,
    totalSupply: (BigInt(token.totalSupply) + mintedDelta - burnedDelta).toString(),
    totalMinted: (BigInt(token.totalMinted ?? token.totalSupply) + mintedDelta).toString(),
    totalBurned: (BigInt(token.totalBurned ?? '0') + burnedDelta).toString(),
  };
}

function getTokenOrThrow(tokens: Token[], id: string) {
  const token = tokens.find((entry) => entry.id === id);

  if (!token) {
    throw new Error('Token not found');
  }

  return token;
}

export const useTokenStore = create<TokenStore>()(
  persist(
    (set, get) => ({
      tokens: demoState.tokens,
      transactions: demoState.transactions,
      balances: demoState.balances,

      deployToken: (data, creatorAddress, network) => {
        const deployment = deployUDT({
          ...data,
          creatorAddress,
          network,
        });

        set((state) => ({
          tokens: [deployment.token, ...state.tokens],
          transactions: [deployment.transactions[0], ...state.transactions],
          balances: [...state.balances, ...deployment.balances],
        }));

        return deployment.token;
      },

      mintToken: (tokenId, actorAddress, recipientAddress, amount) => {
        const { tokens } = get();
        const token = getTokenOrThrow(tokens, tokenId);
        const { transaction } = mintUDT({
          token,
          actorAddress,
          recipientAddress,
          amount,
        });
        const amountRaw = BigInt(transaction.amount);

        set((state) => {
          const nextBalances = [...state.balances];
          applyDelta(nextBalances, tokenId, recipientAddress, amountRaw, transaction.timestamp);

          return {
            transactions: [transaction, ...state.transactions],
            balances: nextBalances,
            tokens: state.tokens.map((entry) =>
              entry.id === tokenId ? updateTokenSupply(entry, amountRaw, BigInt(0)) : entry
            ),
          };
        });

        return transaction;
      },

      transferToken: (tokenId, fromAddress, toAddress, amount) => {
        const { tokens, balances } = get();
        const token = getTokenOrThrow(tokens, tokenId);
        const currentBalance = balances.find((balance) => balance.tokenId === tokenId && balance.address === fromAddress);
        const available = BigInt(currentBalance?.amount ?? '0');
        const { transaction } = transferUDT({
          token,
          actorAddress: fromAddress,
          recipientAddress: toAddress,
          amount,
        });
        const amountRaw = BigInt(transaction.amount);

        if (available < amountRaw) {
          throw new Error('Sender balance is too low for this transfer');
        }

        set((state) => {
          const nextBalances = [...state.balances];
          applyDelta(nextBalances, tokenId, fromAddress, -amountRaw, transaction.timestamp);
          applyDelta(nextBalances, tokenId, toAddress, amountRaw, transaction.timestamp);

          return {
            transactions: [transaction, ...state.transactions],
            balances: nextBalances,
          };
        });

        return transaction;
      },

      burnToken: (tokenId, fromAddress, amount) => {
        const { tokens, balances } = get();
        const token = getTokenOrThrow(tokens, tokenId);
        const currentBalance = balances.find((balance) => balance.tokenId === tokenId && balance.address === fromAddress);
        const available = BigInt(currentBalance?.amount ?? '0');
        const { transaction } = burnUDT({
          token,
          actorAddress: fromAddress,
          amount,
        });
        const amountRaw = BigInt(transaction.amount);

        if (available < amountRaw) {
          throw new Error('Address balance is too low to burn this amount');
        }

        set((state) => {
          const nextBalances = [...state.balances];
          applyDelta(nextBalances, tokenId, fromAddress, -amountRaw, transaction.timestamp);

          return {
            transactions: [transaction, ...state.transactions],
            balances: nextBalances,
            tokens: state.tokens.map((entry) =>
              entry.id === tokenId ? updateTokenSupply(entry, BigInt(0), amountRaw) : entry
            ),
          };
        });

        return transaction;
      },

      getToken: (id) => get().tokens.find((token) => token.id === id),

      getTokenTransactions: (tokenId) =>
        get()
          .transactions
          .filter((transaction) => transaction.tokenId === tokenId)
          .sort((left, right) => right.timestamp.localeCompare(left.timestamp)),

      getTokenBalances: (tokenId) =>
        get()
          .balances
          .filter((balance) => balance.tokenId === tokenId)
          .sort((left, right) => BigInt(right.amount) > BigInt(left.amount) ? 1 : -1),

      getTokenBalance: (tokenId, address) =>
        get().balances.find((balance) => balance.tokenId === tokenId && balance.address === address)?.amount ?? '0',

      getExplorerHref: (tokenId, txHash) => getExplorerUrl(txHash, tokenId),
    }),
    {
      name: 'cellmint-local-ledger',
      version: 2,
      migrate: (persistedState) => {
        const state = persistedState as Partial<TokenStore> | undefined;

        if (!state?.tokens || !state?.transactions || !state?.balances) {
          return {
            ...demoState,
          };
        }

        return state as TokenStore;
      },
    }
  )
);
