// server/gemini-proxy.js  (Quick mock server)
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

app.post('/api/gemini', (req, res) => {
  const { prompt } = req.body || {};
  console.log('Received prompt:', prompt);
  // quick canned reply using portfolio style
  const reply = `Mock reply: I got "${prompt}". Raj is a software developer skilled in React, TypeScript and Node.js.`;
  res.json({ text: reply });
});

app.post('/api/gemini-stream', (req, res) => {
  const { prompt } = req.body || {};
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  // stream a few chunks then finish
  const chunks = [
    "Hello. ",
    "I am Raj's portfolio assistant. ",
    "Skills: React, Node.js, TypeScript. ",
    "Projects: Portfolio site, Chatbot integration. "
  ];
  let i = 0;
  const sendNext = () => {
    if (i >= chunks.length) return res.end();
    res.write(chunks[i]);
    i++;
    setTimeout(sendNext, 300); // simulate streaming
  };
  sendNext();
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Mock Gemini proxy listening on ${port}`));
