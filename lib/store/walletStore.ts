import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { NetworkType } from '@/types';

interface WalletStore {
  connected: boolean;
  address: string | null;
  network: NetworkType;
  connect: (address?: string) => void;
  disconnect: () => void;
  setNetwork: (network: NetworkType) => void;
}

const MOCK_ADDRESS = 'ckb1qzda0cr08m85hc8jlnfp3sdrpjqr3sdmfkq8nrfj5yxe5kh9lkg9qgqkwk3';

export const useWalletStore = create<WalletStore>()(
  persist(
    (set) => ({
      connected: false,
      address: null,
      network: 'Testnet',
      connect: (address?: string) =>
        set({
          connected: true,
          address: address || MOCK_ADDRESS,
        }),
      disconnect: () =>
        set({
          connected: false,
          address: null,
        }),
      setNetwork: (network: NetworkType) => set({ network }),
    }),
    {
      name: 'cellmint-wallet',
    }
  )
);
