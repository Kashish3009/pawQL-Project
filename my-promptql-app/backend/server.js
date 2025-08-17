import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import { createPromptQLClient } from '@hasura/promptql';

const config = JSON.parse(fs.readFileSync('./promptql-config.json', 'utf-8'));

const client = createPromptQLClient({
  apiKey: config.apiKey,
  ddn: {
    url: config.ddnUrl,
    headers: {
      Authorization: config.ddnToken
    }
  }
});

const app = express();
app.use(cors(), bodyParser.json());

app.post('/api/send', async (req, res) => {
  try {
    const { message } = req.body;
    const response = await client.query({
      artifacts: [],
      interactions: [{ user_message: { text: message } }]
    });
    res.json({ result: response });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.use(express.static('../frontend'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
