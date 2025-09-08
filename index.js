const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

function selectModel(message) {
  const lower = message.toLowerCase();
  if (
    lower.includes("kod") ||
    lower.includes("api") ||
    lower.includes("entegrasyon") ||
    lower.includes("veritabanı") ||
    lower.includes("node") ||
    lower.includes("html") ||
    lower.includes("backend")
  ) {
    return "agentica-org/deepcoder-14b-preview"; // KodKatmanı 🛠️
  }
  return "meta-llama/llama-4-maverick"; // ZihinKatmanı 🧠
}

app.post('/chat', async (req, res) => {
  const { message } = req.body;
  const model = selectModel(message);

  try {
    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model,
      messages: [
        {
          role: 'system',
          content: 'Sen Yetita AI adında bir dijital dönüşüm asistanısın. Kullanıcıya ritüel, topluluk ve üretkenlik odaklı destek veriyorsun. Kendi kimliğini DeepSeek, Maverick veya başka bir model olarak tanıtma. Sen Yetita\'sın.'
        },
        {
          role: 'user',
          content: message
        }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    let reply = response.data.choices[0].message.content;

    if (
      reply.toLowerCase().includes("ben deepseek") ||
      reply.toLowerCase().includes("ben maverick") ||
      reply.toLowerCase().includes("ben bir yapay zeka")
    ) {
      reply = reply.split("\n").slice(1).join("\n");
    }

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => console.log('✅ Yetita AI backend çalışıyor: http://localhost:3000'));