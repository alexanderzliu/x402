// Stores responses for retry handling

interface CacheEntry {
  response: string;
  originalFrom: string;
  receipt: any;
}

// Simple in-memory cache (use Redis for production)
const cache = new Map<string, CacheEntry>();

export const responseCache = {
  async get(nonce: string, paymentPayload: any): Promise<string | null> {
    const entry = cache.get(nonce);
    if (!entry) return null;

    // Verify the requester is the original payer
    if (paymentPayload.authorization.from !== entry.originalFrom) {
      throw new Error('Payment payload does not match original payer');
    }

    // Signature was already verified by middleware
    return entry.response;
  },

  async set(nonce: string, paymentPayload: any, response: string, receipt?: any) {
    cache.set(nonce, {
      response,
      originalFrom: paymentPayload.authorization.from,
      receipt
    });
  }
};
