export type NetworkType = 'Mainnet' | 'Testnet' | 'Devnet';

export type TokenStatus = 'active' | 'pending' | 'failed';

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
  status: TokenStatus;
  txHash?: string;
  udtArgs?: string;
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
  type: 'mint' | 'transfer' | 'burn';
  from: string;
  to: string;
  amount: string;
  txHash: string;
  timestamp: string;
  status: 'confirmed' | 'pending' | 'failed';
}

export interface MintRecord {
  id: string;
  tokenId: string;
  amount: string;
  recipientAddress: string;
  txHash: string;
  timestamp: string;
}
