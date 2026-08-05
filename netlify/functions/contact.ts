import type { Handler, HandlerEvent } from '@netlify/functions'
import { z } from 'zod'
import DOMPurify from 'isomorphic-dompurify'

const WINDOW_MS = 60 * 60 * 1000
const MAX_REQUESTS = 3
const rateLimit = new Map<string, { count: number; resetAt: number }>()
const allowedOrigin = process.env.ALLOWED_ORIGIN
const schema = z.object({
  name: z.string().trim().min(2).max(80).regex(/^[\p{L}\p{N}\s.,;:¡!¿?()'"&@+/#-]+$/u),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(1500).regex(/^[\p{L}\p{N}\s.,;:¡!¿?()'"&@+/#-]+$/u),
  company: z.string().max(0),
  turnstileToken: z.string().min(1).max(4096),
})

const headers = (origin?: string) => ({
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  ...(origin && allowedOrigin === origin ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}),
})

const reply = (statusCode: number, message: string, origin?: string) => ({ statusCode, headers: headers(origin), body: JSON.stringify({ message }) })
const clientIp = (event: HandlerEvent) => event.headers['x-nf-client-connection-ip'] || event.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'unknown'

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return false
  const body = new URLSearchParams({ secret, response: token, remoteip: ip })
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
  const result = await response.json() as { success?: boolean }
  return result.success === true
}

export const handler: Handler = async (event) => {
  const origin = event.headers.origin
  if (!allowedOrigin) return reply(503, 'Servicio no configurado.', origin)
  if (event.httpMethod === 'OPTIONS') return origin === allowedOrigin ? { statusCode: 204, headers: { ...headers(origin), 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '600' }, body: '' } : reply(403, 'Origen no permitido.', origin)
  if (event.httpMethod !== 'POST' || origin !== allowedOrigin) return reply(403, 'Solicitud no permitida.', origin)
  if (!event.body || event.body.length > 12_000) return reply(400, 'Solicitud inválida.', origin)
  const ip = clientIp(event); const now = Date.now(); const state = rateLimit.get(ip)
  if (state && state.resetAt > now && state.count >= MAX_REQUESTS) return reply(429, 'Demasiadas solicitudes. Intenta más tarde.', origin)
  try {
    const raw: unknown = JSON.parse(event.body)
    const input = schema.parse(raw)
    const clean = Object.fromEntries(Object.entries(input).map(([key, value]) => [key, typeof value === 'string' ? DOMPurify.sanitize(value, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] }).trim() : value])) as z.infer<typeof schema>
    if (!await verifyTurnstile(clean.turnstileToken, ip)) return reply(400, 'Verificación de seguridad inválida.', origin)
    rateLimit.set(ip, state && state.resetAt > now ? { ...state, count: state.count + 1 } : { count: 1, resetAt: now + WINDOW_MS })
    const resendKey = process.env.RESEND_API_KEY; const recipient = process.env.CONTACT_RECIPIENT
    if (!resendKey || !recipient) return reply(503, 'Servicio no configurado.', origin)
    const email = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.CONTACT_FROM || 'Fokus <onboarding@resend.dev>', to: [recipient], reply_to: clean.email, subject: `Nuevo contacto: ${clean.name}`, text: `Nombre: ${clean.name}\nCorreo: ${clean.email}\n\nMensaje:\n${clean.message}` }) })
    if (!email.ok) return reply(502, 'No fue posible procesar el mensaje.', origin)
    return reply(200, 'Mensaje recibido.', origin)
  } catch { return reply(400, 'Solicitud inválida.', origin) }
}
