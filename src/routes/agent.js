const express = require('express');
const router = express.Router();

// Optional: set OPENAI_API_KEY in env to use real OpenAI
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

async function chatWithOpenAI(message) {
  if (!OPENAI_API_KEY) return null;
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
        max_tokens: 200,
      }),
    });
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch {
    return null;
  }
}

function getFallbackReply(message) {
  const m = (message || '').toLowerCase();
  if (m.includes('hello') || m.includes('hi') || m.includes('hey'))
    return "Hello! I'm your AI agent. How can I help you today?";
  if (m.includes('help')) return "I can answer questions and have a conversation. Try asking me anything!";
  if (m.includes('name')) return "I'm your AI assistant. You can call me Agent.";
  if (m.includes('thank')) return "You're welcome! Is there anything else you need?";
  if (m.includes('bye')) return "Goodbye! Feel free to come back anytime.";
  if (m.includes('whatsapp') || m.includes('contact'))
    return "You can reach us on WhatsApp at 03171947677. We're here to help!";
  return "I'm your AI agent. I'm here to help—ask me a question or say hello! (For real AI replies, set OPENAI_API_KEY on the server.)";
}

// POST /agent/chat
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body || {};
    const text = (typeof message === 'string' ? message : '').trim();
    if (!text) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const openAIReply = await chatWithOpenAI(text);
    const reply = openAIReply ?? getFallbackReply(text);

    res.json({ reply });
  } catch (err) {
    console.error('Agent chat error:', err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;
