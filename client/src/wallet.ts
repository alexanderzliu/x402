// Creates a wallet from private key for signing payments

import { createWalletClient, http } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { baseSepolia } from 'viem/chains';

export async function loadWallet() {
  const privateKey = process.env.CLIENT_WALLET_PRIVATE_KEY;
  
  if (!privateKey) {
    throw new Error('CLIENT_WALLET_PRIVATE_KEY not set in .env');
  }

  // Convert private key to account
  const account = privateKeyToAccount(privateKey as `0x${string}`);

  // Create wallet client (can sign transactions and messages)
  const wallet = createWalletClient({
    account,
    chain: baseSepolia,
    transport: http()  // Connect to Base Sepolia RPC
  });

  return wallet;
}
