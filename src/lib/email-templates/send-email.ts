import * as React from 'react'
import { render } from '@react-email/render'
import nodemailer from 'nodemailer'
import { TEMPLATES } from './registry'

// Server-only: reads SMTP_* env vars. Never import from client components.
//
// Replaces the Lovable-managed email API (@lovable.dev/email-js), which only
// works when the site is hosted through Lovable. This project is deployed
// standalone (Coolify / self-hosted VPS), so emails go out over plain SMTP
// instead — point SMTP_HOST/PORT/USER/PASS at any provider (your hosting's
// own mailbox, Brevo, Mailgun, Resend's SMTP endpoint, etc).

const SITE_NAME = 'Entreprise informatique'
const FROM_DOMAIN = 'entrepriseinformatique.ci'

export type SendTemplateEmailResult =
  | { sent: true }
  | { sent: false; reason: 'recipient_suppressed' }

export interface SendTemplateEmailOptions {
  templateData?: Record<string, any>
  /** Dedupes retries of the same logical send; unused by the SMTP transport, kept for API compatibility. */
  idempotencyKey?: string
  replyTo?: string
}

let cachedTransporter: ReturnType<typeof nodemailer.createTransport> | undefined

function getTransporter() {
  if (cachedTransporter) return cachedTransporter

  const host = process.env['SMTP_HOST']
  const port = Number(process.env['SMTP_PORT'] ?? 587)
  const user = process.env['SMTP_USER']
  const pass = process.env['SMTP_PASS']

  if (!host || !user || !pass) {
    throw new Error(
      'SMTP is not configured (SMTP_HOST, SMTP_USER, SMTP_PASS are required). ' +
        'Set these environment variables to enable the contact form emails.',
    )
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })
  return cachedTransporter
}

/**
 * Renders a registered React Email template and sends it over SMTP.
 */
export async function sendTemplateEmail(
  templateName: string,
  to: string,
  options: SendTemplateEmailOptions = {},
): Promise<SendTemplateEmailResult> {
  const template = TEMPLATES[templateName]
  if (!template) {
    throw new Error(
      `Template '${templateName}' not found. Available: ${Object.keys(TEMPLATES).join(', ')}`,
    )
  }

  // Template-level `to` takes precedence — notification templates always
  // send to their fixed address.
  const recipient = template.to || to
  if (!recipient) {
    throw new Error('Recipient is required (the template defines no fixed recipient)')
  }

  const templateData = options.templateData ?? {}
  const element = React.createElement(template.component, templateData)
  const html = await render(element)
  const text = await render(element, { plainText: true })
  const subject =
    typeof template.subject === 'function' ? template.subject(templateData) : template.subject

  const transporter = getTransporter()
  await transporter.sendMail({
    to: recipient,
    from: `${SITE_NAME} <${process.env['SMTP_FROM'] ?? `noreply@${FROM_DOMAIN}`}>`,
    subject,
    html,
    text,
    ...(options.replyTo ? { replyTo: options.replyTo } : {}),
  })

  return { sent: true }
}
