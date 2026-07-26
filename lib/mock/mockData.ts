import { createLocalDemoState, getLocalWalletAddress } from '@/lib/ckb/udtService';

const demoState = createLocalDemoState();

export const MOCK_WALLET_ADDRESS = getLocalWalletAddress('Testnet', 'local-wallet');
export const MOCK_TOKENS = demoState.tokens;
export const MOCK_TRANSACTIONS = demoState.transactions;
export const MOCK_BALANCES = demoState.balances;
