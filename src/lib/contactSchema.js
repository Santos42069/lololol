import { z } from 'zod'
import DOMPurify from 'dompurify'

const text = (label, min, max) => z.string().trim().min(min, `${label} es obligatorio.`).max(max, `${label} es demasiado largo.`).regex(/^[\p{L}\p{N}\s.,;:¡!¿?()'"&@+/#-]+$/u, `${label} contiene caracteres no permitidos.`)
export const contactSchema = z.object({ name: text('El nombre', 2, 80), email: z.string().trim().email('Ingresa un correo válido.').max(254), message: text('El mensaje', 10, 1500), company: z.string().max(0, 'Solicitud rechazada.'), turnstileToken: z.string().min(1, 'Completa la verificación de seguridad.') })
export const cleanContactValue = (value) => DOMPurify.sanitize(value, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] }).trim()
