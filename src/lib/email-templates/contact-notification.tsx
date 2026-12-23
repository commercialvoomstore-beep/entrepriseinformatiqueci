import React from 'react'
import { Button, Heading, Link, Section, Text } from '@react-email/components'
import { BrandLayout, colors } from './brand-layout'
import type { TemplateEntry } from './registry'

interface Props {
  firstName?: string
  lastName?: string
  company?: string
  email?: string
  subject?: string
  message?: string
}

const Email = ({ firstName, lastName, company, email, subject, message }: Props) => {
  const name = `${firstName ?? ''} ${lastName ?? ''}`.trim()

  return (
    <BrandLayout preview={`Nouvelle demande de ${name}`} tag="Formulaire de contact du site">
      <Heading style={h1}>Nouvelle demande client</Heading>
      <Text style={badge}>{subject || 'Demande de contact'}</Text>

      <Section style={card}>
        <Text style={label}>Nom</Text>
        <Text style={value}>{name || '—'}</Text>
        <Text style={label}>Entreprise</Text>
        <Text style={value}>{company || '—'}</Text>
        <Text style={label}>E-mail</Text>
        <Text style={value}>
          {email ? (
            <Link href={`mailto:${email}`} style={{ color: colors.red }}>
              {email}
            </Link>
          ) : (
            '—'
          )}
        </Text>
      </Section>

      <Text style={label}>Message</Text>
      <Section style={quote}>
        <Text style={body}>{message || '—'}</Text>
      </Section>

      {email ? (
        <Button
          href={`mailto:${email}?subject=${encodeURIComponent(`Votre demande — ${subject || 'Entreprise informatique'}`)}`}
          style={button}
        >
          Répondre à {firstName || 'ce contact'}
        </Button>
      ) : null}
    </BrandLayout>
  )
}

export const template = {
  component: Email,
  // The prefix tells these apart in a mailbox shared with other brands.
  subject: (data: Record<string, any>) => {
    const name = `${data?.['firstName'] ?? ''} ${data?.['lastName'] ?? ''}`.trim()
    return `[Entreprise informatique] ${data?.['subject'] || 'Nouvelle demande de contact'}${name ? ` — ${name}` : ''}`
  },
  displayName: 'Notification de contact (interne)',
  previewData: {
    firstName: 'Jean',
    lastName: 'Kouassi',
    company: 'Acme SARL',
    email: 'jean@example.com',
    subject: 'Infogérance',
    message: 'Bonjour, je souhaite un audit informatique pour 25 postes.',
  },
} satisfies TemplateEntry

const h1 = { fontSize: '21px', color: colors.navy, margin: '0 0 10px' }
const badge = {
  display: 'inline-block',
  backgroundColor: '#fee2e2',
  color: '#b91c1c',
  borderRadius: '999px',
  fontSize: '13px',
  fontWeight: 'bold' as const,
  padding: '4px 12px',
  margin: '0 0 18px',
}
const card = {
  backgroundColor: colors.soft,
  border: `1px solid ${colors.border}`,
  borderRadius: '10px',
  padding: '16px 18px 6px',
  marginBottom: '20px',
}
const label = {
  fontSize: '11px',
  color: colors.muted,
  fontWeight: 'bold' as const,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.6px',
  margin: '0 0 2px',
}
const value = { fontSize: '15px', color: colors.navy, margin: '0 0 12px' }
const quote = { borderLeft: `4px solid ${colors.red}`, paddingLeft: '14px', margin: '6px 0 24px' }
const body = {
  fontSize: '15px',
  color: colors.navy,
  whiteSpace: 'pre-wrap' as const,
  lineHeight: '24px',
  margin: '0',
}
const button = {
  backgroundColor: colors.red,
  color: '#ffffff',
  borderRadius: '999px',
  fontSize: '14px',
  fontWeight: 'bold' as const,
  padding: '12px 22px',
}
