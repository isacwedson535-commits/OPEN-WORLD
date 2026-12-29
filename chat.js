const GEMINI = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
const OPENAI = process.env.OPENAI_MODEL || 'gpt-6-luna';

async function post(url, headers, body) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  const d = await r.json();
  if (!r.ok) throw new Error(d.error?.message || `Erro ${r.status}`);
  return d;
}

async function gemini(msgs) {
  const d = await post(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI}:generateContent`,
    { 'x-goog-api-key': process.env.GEMINI_API_KEY },
    { contents: msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })) });
  const t = d.candidates?.[0]?.content?.parts?.filter(p => !p.thought).map(p => p.text || '').join('');
  if (!t) throw new Error('Gemini não respondeu');
  return t;
}

async function chatgpt(msgs) {
  const d = await post('https://api.openai.com/v1/responses',
    { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }, { model: OPENAI, input: msgs });
  const t = (d.output || []).flatMap(o => o.content || []).filter(c => c.type === 'output_text').map(c => c.text).join('');
  if (!t) throw new Error('ChatGPT não respondeu');
  return t;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  try {
    // só usuários logados podem gastar as chaves
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    const auth = await post(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${process.env.FIREBASE_API_KEY}`, {}, { idToken: token })
      .catch(() => null);
    const user = auth?.users?.[0];
    if (!user) return res.status(401).json({ error: 'Faça login novamente' });
    const allowed = (process.env.ALLOWED_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
    if (allowed.length && !(user.emailVerified && allowed.includes(user.email?.toLowerCase())))
      return res.status(403).json({ error: 'E-mail não autorizado ou não verificado' });

    const { messages, mode } = req.body || {};
    if (!Array.isArray(messages) || !messages.length) return res.status(400).json({ error: 'Mensagem vazia' });
    const msgs = messages.slice(-12).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content).slice(0, 8000) }));

    if (mode === 'gemini') return res.json({ text: await gemini(msgs), source: 'Gemini' });
    if (mode === 'chatgpt') return res.json({ text: await chatgpt(msgs), source: 'ChatGPT' });

    const [g, c] = await Promise.allSettled([gemini(msgs), chatgpt(msgs)]);
    if (g.status === 'rejected' && c.status === 'rejected') throw g.reason;
    if (g.status === 'rejected') return res.json({ text: c.value, source: 'Só ChatGPT' });
    if (c.status === 'rejected') return res.json({ text: g.value, source: 'Só Gemini' });
    const last = msgs.at(-1).content;
    const merged = await gemini([{ role: 'user', content:
      `Pergunta: ${last}\n\nResposta A:\n${g.value}\n\nResposta B:\n${c.value}\n\nEscreva uma única resposta, no idioma da pergunta, unindo o melhor das duas e corrigindo contradições. Não mencione A nem B.` }])
      .catch(() => g.value);
    res.json({ text: merged, source: 'Híbrido' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
