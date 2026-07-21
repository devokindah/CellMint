import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Token, TokenFormData } from '@/types';
import { MOCK_TOKENS } from '@/lib/mock/mockData';

interface TokenStore {
  tokens: Token[];
  addToken: (data: TokenFormData, creatorAddress: string) => Token;
  getToken: (id: string) => Token | undefined;
  removeToken: (id: string) => void;
}

function generateId(): string {
  return `token-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function generateTxHash(): string {
  const chars = '0123456789abcdef';
  let hash = '0x';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

function generateUdtArgs(): string {
  const chars = '0123456789abcdef';
  let args = '0x';
  for (let i = 0; i < 40; i++) {
    args += chars[Math.floor(Math.random() * chars.length)];
  }
  return args;
}

export const useTokenStore = create<TokenStore>()(
  persist(
    (set, get) => ({
      tokens: MOCK_TOKENS,
      addToken: (data: TokenFormData, creatorAddress: string): Token => {
        const newToken: Token = {
          id: generateId(),
          name: data.name,
          symbol: data.symbol.toUpperCase(),
          description: data.description || '',
          logoUrl: data.logoUrl || '',
          socials: {
            website: data.website || '',
            twitter: data.twitter || '',
            discord: data.discord || '',
            telegram: data.telegram || '',
          },
          totalSupply: data.totalSupply,
          decimals: data.decimals,
          ownerAddress: data.ownerAddress,
          creatorAddress,
          createdAt: new Date().toISOString(),
          status: 'active',
          txHash: generateTxHash(),
          udtArgs: generateUdtArgs(),
        };
        set((state) => ({ tokens: [newToken, ...state.tokens] }));
        return newToken;
      },
      getToken: (id: string) => {
        return get().tokens.find((t) => t.id === id);
      },
      removeToken: (id: string) => {
        set((state) => ({ tokens: state.tokens.filter((t) => t.id !== id) }));
      },
    }),
    {
      name: 'cellmint-tokens',
    }
  )
);
