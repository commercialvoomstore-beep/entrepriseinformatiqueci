import { createFileRoute } from '@tanstack/react-router'
import { sendTemplateEmail } from '@/lib/email-templates/send-email'

const CONTACT_INBOX = 'contact@entrepriseinformatique.ci'

const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

function clean(value: unknown, max = 2000) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export const Route = createFileRoute('/api/public/contact')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const ip =
          request.headers.get('cf-connecting-ip') ||
          request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
          'unknown'
        if (rateLimited(ip)) {
          return Response.json(
            { success: false, message: 'Trop de demandes. Réessayez dans une minute.' },
            { status: 429 },
          )
        }

        let payload: Record<string, unknown>
        try {
          payload = (await request.json()) as Record<string, unknown>
        } catch {
          return Response.json({ success: false, message: 'Requête invalide.' }, { status: 400 })
        }

        const firstName = clean(payload['firstName'], 100)
        const lastName = clean(payload['lastName'], 100)
        const company = clean(payload['company'], 150)
        const email = clean(payload['email'], 200)
        const subject = clean(payload['subject'], 150)
        const message = clean(payload['message'], 5000)

        if (!firstName || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return Response.json(
            { success: false, message: 'Merci de renseigner votre nom, un e-mail valide et un message.' },
            { status: 400 },
          )
        }

        const id = crypto.randomUUID()
        const data = { firstName, lastName, company, email, subject, message }

        try {
          await sendTemplateEmail('contact-notification', CONTACT_INBOX, {
            templateData: data,
            idempotencyKey: `contact-notification-${id}`,
            replyTo: email,
          })
        } catch (error) {
          console.error('contact notification failed', error)
          const code = (error as { code?: string })?.code
          const pending = code === 'domain_not_verified' || code === 'emails_disabled'
          return Response.json({
            success: false,
            message: pending
              ? "L'envoi automatique n'est pas encore actif. Merci de nous écrire à contact@entrepriseinformatique.ci ou par WhatsApp au +225 05 01 66 7171."
              : "L'envoi a échoué. Merci de réessayer ou de nous écrire à contact@entrepriseinformatique.ci.",
          })
        }


        try {
          await sendTemplateEmail('contact-confirmation', email, {
            templateData: { firstName, subject },
            idempotencyKey: `contact-confirmation-${id}`,
          })
        } catch (error) {
          console.error('contact confirmation failed', error)
        }

        return Response.json({ success: true })
      },
    },
  },
})
