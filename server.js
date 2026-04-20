const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ origin: ['https://app.getlady.app', 'http://localhost:5173'] }));
app.use(express.json({ limit: '10mb' }));

app.post('/chat', async (req, res) => {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': process.env.ANTHROPIC_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'Lady proxy online' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Lady proxy running on port ${PORT}`));
