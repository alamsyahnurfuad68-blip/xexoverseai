import OpenAI from 'openai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Metode tidak diizinkan.' });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: 'API belum dikonfigurasi. Tambahkan OPENAI_API_KEY di Environment Variables Vercel.'
    });
  }

  const message = String(req.body?.message || '').trim();
  if (!message) {
    return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-6.2-sol',
      input: message
    });

    return res.status(200).json({
      text: response.output_text || 'Belum ada jawaban.'
    });
  } catch (error) {
    console.error('OpenAI API error:', error);
    return res.status(500).json({
      error: 'Terjadi kendala saat menghubungi AI. Periksa konfigurasi API dan saldo/billing OpenAI.'
    });
  }
}
