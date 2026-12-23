import React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  firstName?: string
  lastName?: string
  company?: string
  email?: string
  subject?: string
  message?: string
}

const Email = ({ firstName, lastName, company, email, subject, message }: Props) => (
  <Html lang="fr" dir="ltr">
    <Head />
    <Preview>{`Nouvelle demande de ${firstName ?? ''} ${lastName ?? ''}`.trim()}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Nouvelle demande depuis le site</Heading>
        <Section style={card}>
          <Text style={row}>
            <strong>Nom :</strong> {`${firstName ?? ''} ${lastName ?? ''}`.trim() || '—'}
          </Text>
          <Text style={row}>
            <strong>Entreprise :</strong> {company || '—'}
          </Text>
          <Text style={row}>
            <strong>Email :</strong> {email || '—'}
          </Text>
          <Text style={row}>
            <strong>Besoin :</strong> {subject || '—'}
          </Text>
        </Section>
        <Hr style={hr} />
        <Text style={label}>Message</Text>
        <Text style={body}>{message || '—'}</Text>
        <Hr style={hr} />
        <Text style={footer}>
          Entreprise informatique — Angré Star 14, Abidjan, Côte d'Ivoire · +225 05 01 66 7171
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) =>
    `[Site web] ${data?.['subject'] || 'Nouvelle demande de contact'}`,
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

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }
const container = { padding: '24px', maxWidth: '600px' }
const h1 = { fontSize: '20px', color: '#0f172a', margin: '0 0 16px' }
const card = {
  backgroundColor: '#f8fafc',
  border: '1px solid #e2e8f0',
  borderRadius: '12px',
  padding: '16px 20px',
}
const row = { fontSize: '14px', color: '#334155', margin: '4px 0' }
const label = { fontSize: '13px', color: '#dc2626', fontWeight: 'bold' as const, margin: '0 0 4px' }
const body = { fontSize: '15px', color: '#0f172a', whiteSpace: 'pre-wrap' as const, lineHeight: '24px' }
const hr = { borderColor: '#e2e8f0', margin: '20px 0' }
const footer = { fontSize: '12px', color: '#64748b' }
