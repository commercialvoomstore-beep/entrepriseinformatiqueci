import * as React from 'react'
import { render } from '@react-email/render'
import { LOGO_CONTENT_ID, LOGO_PNG_BASE64 } from './logo'
import { TEMPLATES } from './registry'

// Server-only: reads MS_* env vars. Never import from client components.
//
// Sends through Microsoft Graph with app-only OAuth (client credentials), since
// the domain's mail is hosted on Microsoft 365. See DEPLOY.md for the Entra and
// Exchange setup.

export type SendTemplateEmailResult =
  | { sent: true }
  | { sent: false; reason: 'recipient_suppressed' }

export interface SendTemplateEmailOptions {
  templateData?: Record<string, any>
  /** Unused by Graph, kept for API compatibility. */
  idempotencyKey?: string
  replyTo?: string
}

const TIMEOUT_MS = 15_000

let cachedToken: { value: string; expiresAt: number } | undefined

function getConfig() {
  const tenantId = process.env['MS_TENANT_ID']
  const clientId = process.env['MS_CLIENT_ID']
  const clientSecret = process.env['MS_CLIENT_SECRET']
  const sender = process.env['MS_SENDER']

  if (!tenantId || !clientId || !clientSecret || !sender) {
    throw new Error(
      'Microsoft Graph is not configured (MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET ' +
        'and MS_SENDER are required to send the contact form emails).',
    )
  }
  return { tenantId, clientId, clientSecret, sender }
}

async function getAccessToken({ tenantId, clientId, clientSecret }: ReturnType<typeof getConfig>) {
  if (cachedToken && Date.now() < cachedToken.expiresAt) return cachedToken.value

  const response = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        scope: 'https://graph.microsoft.com/.default',
        grant_type: 'client_credentials',
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  )
  if (!response.ok) {
    throw new Error(`Microsoft token request failed (${response.status}): ${await response.text()}`)
  }

  const data = (await response.json()) as { access_token: string; expires_in: number }
  cachedToken = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 60) * 1000,
  }
  return cachedToken.value
}

/**
 * Renders a registered React Email template and sends it through Microsoft Graph.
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
  const html = await render(React.createElement(template.component, templateData))
  const subject =
    typeof template.subject === 'function' ? template.subject(templateData) : template.subject

  const config = getConfig()
  const token = await getAccessToken(config)
  const response = await fetch(
    `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(config.sender)}/sendMail`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: {
          subject,
          body: { contentType: 'HTML', content: html },
          toRecipients: [{ emailAddress: { address: recipient } }],
          attachments: [
            {
              '@odata.type': '#microsoft.graph.fileAttachment',
              name: 'logo.png',
              contentType: 'image/png',
              contentBytes: LOGO_PNG_BASE64,
              contentId: LOGO_CONTENT_ID,
              isInline: true,
            },
          ],
          ...(options.replyTo ? { replyTo: [{ emailAddress: { address: options.replyTo } }] } : {}),
        },
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  )
  if (!response.ok) {
    throw new Error(`Microsoft Graph sendMail failed (${response.status}): ${await response.text()}`)
  }

  return { sent: true }
}
