const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) {
  console.warn('Warning: OPENAI_API_KEY is not set. The proxy will fail without it.');
}

app.post('/api/openai', async (req, res) => {
  try {
    if (!OPENAI_KEY) return res.status(500).json({ error: 'Server missing OPENAI_API_KEY' });
    const payload = req.body || {};
    // Basic validation
    if (!payload.model || !payload.messages) return res.status(400).json({ error: 'Missing model or messages' });

    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify(payload)
    });

    const data = await resp.json();
    res.json(data);
  } catch (err) {
    console.error('Proxy error', err);
    res.status(500).json({ error: err.message || 'Proxy failed' });
  }
});

const port = process.env.PORT || 5173;
app.listen(port, () => {
  console.log(`OpenAI proxy server listening on http://localhost:${port}`);
});
