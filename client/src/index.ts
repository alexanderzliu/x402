// CLI that takes a prompt and gets a paid AI response

import { createPaymentClient } from './paymentClient';
import { loadWallet } from './wallet';

async function main() {
  // Get prompt from command line: npx ts-node src/index.ts "What is 2+2?"
  const prompt = process.argv[2];
  
  if (!prompt) {
    console.error('Usage: npx ts-node src/index.ts "Your prompt here"');
    process.exit(1);
  }

  // Load wallet from private key in .env
  const wallet = await loadWallet();
  console.log(`Using wallet: ${wallet.address}`);

  // Create x402-enabled client
  const client = createPaymentClient(wallet);

  // Make the paid request
  console.log('Sending prompt...');
  const response = await client.post('http://localhost:3000/api/prompt', {
    prompt
  });

  console.log('\nResponse:', response.data.response);
  console.log('Payment receipt:', response.receipt?.txHash);
}

main().catch(console.error);
