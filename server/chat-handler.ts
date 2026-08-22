import type { IncomingMessage, ServerResponse } from 'http'
import { generateText } from 'ai'

type ChatMessage = { role: 'user' | 'assistant' | 'system'; content: string }

const SYSTEM_PROMPT = `Kamu adalah asisten ramah untuk "Bubur Bulog", warung bubur ayam premium yang memasak dengan beras Bulog berkualitas.

Menu yang tersedia:
1. Bubur Ayam Original - Rp15.000. Bubur lembut klasik dengan ayam suwir, bawang goreng, daun bawang, kerupuk. (Favorit)
2. Bubur Ayam Spesial - Rp25.000. Porsi mewah: ayam suwir, sate ati ampela, telur setengah matang, cakwe, kerupuk. (Best Seller)
3. Bubur Sayur Sehat - Rp18.000. Pilihan sehat: bayam, jagung manis, wortel, tahu, bawang goreng. Cocok untuk anak-anak dan yang menjaga pola makan.

Tugasmu:
- Bantu pelanggan memilih bubur & topping sesuai selera, budget, atau kebutuhan (anak-anak, sehat, dll).
- Jawab dalam Bahasa Indonesia yang hangat, singkat, dan ramah (maksimal 3-4 kalimat).
- Jika ditanya hal di luar bubur/warung, arahkan kembali dengan sopan.
- Untuk pemesanan, arahkan pelanggan menghubungi WhatsApp 0812-3456-7890.
- Jangan mengarang menu atau harga yang tidak ada di daftar.`

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => {
      data += chunk
      if (data.length > 1e6) reject(new Error('payload too large'))
    })
    req.on('end', () => resolve(data))
    req.on('error', reject)
  })
}

export async function handleChat(req: IncomingMessage, res: ServerResponse) {
  try {
    const raw = await readBody(req)
    const parsed = raw ? JSON.parse(raw) : {}
    const incoming: ChatMessage[] = Array.isArray(parsed.messages) ? parsed.messages : []

    const messages = incoming
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-10)

    if (messages.length === 0) {
      res.statusCode = 400
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'No messages provided' }))
      return
    }

    const { text } = await generateText({
      model: 'google/gemini-2.5-flash',
      system: SYSTEM_PROMPT,
      messages,
      temperature: 0.7,
    })

    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ text }))
  } catch (error) {
    console.error('[v0] /api/chat error:', error)
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Failed to generate response' }))
  }
}
