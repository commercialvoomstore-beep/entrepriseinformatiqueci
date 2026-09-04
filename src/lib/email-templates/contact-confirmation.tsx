import React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  firstName?: string
  subject?: string
}

const Email = ({ firstName, subject }: Props) => (
  <Html lang="fr" dir="ltr">
    <Head />
    <Preview>Nous avons bien reçu votre demande</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Merci {firstName || ''} !</Heading>
        <Text style={text}>
          Nous avons bien reçu votre demande{subject ? ` concernant « ${subject} »` : ''}. Notre
          équipe vous recontacte dans les plus brefs délais.
        </Text>
        <Text style={text}>
          Besoin d'une réponse immédiate ? Appelez-nous au <strong>+225 05 01 66 7171</strong>.
        </Text>
        <Hr style={hr} />
        <Text style={footer}>
          Entreprise informatique — Angré Star 14, Abidjan, Côte d'Ivoire
          <br />
          contact@entrepriseinformatique.ci · +225 05 01 66 7171
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: 'Votre demande a bien été reçue — Entreprise informatique',
  displayName: 'Confirmation de contact (client)',
  previewData: { firstName: 'Jean', subject: 'Infogérance' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }
const container = { padding: '24px', maxWidth: '600px' }
const h1 = { fontSize: '22px', color: '#0f172a', margin: '0 0 16px' }
const text = { fontSize: '15px', color: '#334155', lineHeight: '24px' }
const hr = { borderColor: '#e2e8f0', margin: '24px 0' }
const footer = { fontSize: '12px', color: '#64748b', lineHeight: '20px' }
