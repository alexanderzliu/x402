// the promptRouter - what happens when someone hits POST /api/prompt

import { Router } from 'express';
import { x402Middleware } from '../middleware/x402'; // middleware that sends 402 message informing of payment
import { generateResponse } from '../services/openai'; // import OpenAI calling function
import { responseCache } from '../cache/responseCache'; // import response cache

const router = Router(); // mini app mounted at /api

router.post('/prompt', // what happens when we hit /api/prompt/
    x402Middleware({ //wraps endpoint; check if request includes valid payment; send back 402 if not
        price: '$0.10', // cost of API call
        network: 'base-sepolia', // use Base test net blockchain
        payTo: process.env.SERVER_WALLET_ADDRESS // wallet to pay server's fee to
    }),
    async (req, res) => { // req contains inocming request info; res handles response to user
    // if we get here payment was verified
    const { prompt } = req.body; // grab prompt from user sent JSON
    const nonce = req.paymentPayload.authorization.nonce; // grab nonce from payment details attached by middleware

    const cached = await responseCache.get(nonce, req.paymentPayload); // if response cached i.e. user already paid then return response 
    if (cached) {
        return res.json(cached);
    }

    const aiResponse = await generateResponse(prompt); // call API (since payment verified)

    await responseCache.set(nonce, req.paymentPayload, aiResponse); // cache before response

    res.json({ response: aiResponse }); //send AI response to user as JSON
    }
);

export { router as promptRouter } // export router as promptRouter



