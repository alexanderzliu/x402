// Wraps fetch to handle x402 payment flow automatically

import { wrapFetch } from '@x402/fetch';
import type { WalletClient } from 'viem';

export function createPaymentClient(wallet: WalletClient) {
  // Wrap the standard fetch with x402 payment handling
  const x402Fetch = wrapFetch(fetch, {
    wallet,
    onPaymentRequired: (requirements) => {
      // Called when server returns 402
      console.log('Payment required:', requirements.price);
      console.log('Signing payment...');
      return true;  // Return true to proceed with payment
    },
    onPaymentSettled: (receipt) => {
      // Called after successful settlement
      console.log('Payment settled:', receipt.txHash);
    }
  });

  return {
    async post(url: string, body: any) {
      const response = await x402Fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await response.json();
      
      // x402Fetch attaches receipt to response
      return {
        data,
        receipt: (response as any).paymentReceipt
      };
    }
  };
}
