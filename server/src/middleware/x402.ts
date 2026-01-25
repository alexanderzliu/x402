// This is the "bouncer" - checks payment before letting requests through

import { paymentMiddleware } from '@x402/express';

export function x402Middleware(config: {
  price: string;
  network: string;
  payTo: string;
}) {
  return paymentMiddleware({
    price: config.price,
    network: config.network,
    payTo: config.payTo,
    facilitatorUrl: 'https://x402.coinbase.com'  // Coinbase's facilitator
  });
}
