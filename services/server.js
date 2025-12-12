// server/gemini-proxy.js
require('isomorphic-fetch'); // optional, ensure fetch exists in Node if needed
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { getChatSession } = require('../src/services/geminiService'); // adapt path if needed

// Note: we import the same getChatSession logic but MUST run this file with Node (server-side).
const app = express();
app.use(express.json());
app.use(cors()); // in dev keep open; tighten in production

app.post('/api/gemini-stream', async (req, res) => {
  try {
    const { prompt } = req.body || {};
    if (!prompt) return res.status(400).send('No prompt provided');

    // Set headers for chunked text streaming
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Transfer-Encoding', 'chunked');
    res.setHeader('Cache-Control', 'no-cache');

    // Acquire a server-side chat session (your getChatSession uses process.env.API_KEY)
    const chat = getChatSession();

    // Use the provider's streaming method directly and forward chunks to the client
    const result = await chat.sendMessageStream({ message: prompt });

    // result should be an async iterable — iterate and write chunks
    for await (const chunk of result) {
      const c = chunk; // depends on provider shape
      const text = c?.text ?? (typeof c === 'string' ? c : JSON.stringify(c));
      if (text) {
        // write chunk to client
        res.write(text);
      }
    }

    // finalise
    res.end();
  } catch (err) {
    console.error('Proxy error:', err);
    try { res.status(500).send('Server error'); } catch {}
  }
});

app.post('/api/gemini', async (req, res) => {
  // fallback non-streaming endpoint
  try {
    const { prompt } = req.body || {};
    if (!prompt) return res.status(400).send('No prompt provided');

    const chat = getChatSession();
    // If your SDK provides a non-streaming send (sendMessage), use it:
    const result = await chat.sendMessage({ message: prompt });
    // adapt to provider shape:
    const finalText = result?.output?.[0]?.content ?? result?.choices?.[0]?.message?.content ?? JSON.stringify(result);
    res.json({ text: finalText });
  } catch (err) {
    console.error('Non-stream error', err);
    res.status(500).send('Server error');
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Gemini proxy listening on ${port}`));
