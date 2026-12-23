import React from 'react'
import { Button, Heading, Text } from '@react-email/components'
import { BrandLayout, colors } from './brand-layout'
import type { TemplateEntry } from './registry'

interface Props {
  firstName?: string
  subject?: string
}

const Email = ({ firstName, subject }: Props) => (
  <BrandLayout preview="Nous avons bien reçu votre demande" tag="Votre partenaire IT à Abidjan">
    <Heading style={h1}>Merci {firstName || ''} !</Heading>
    <Text style={text}>
      Nous avons bien reçu votre demande{subject ? ` concernant « ${subject} »` : ''}. Notre équipe
      vous recontacte dans les plus brefs délais.
    </Text>
    <Text style={text}>Besoin d'une réponse immédiate ?</Text>
    <Button href="tel:+2250501667171" style={button}>
      Appeler le +225 05 01 66 7171
    </Button>
  </BrandLayout>
)

export const template = {
  component: Email,
  subject: 'Votre demande a bien été reçue — Entreprise informatique',
  displayName: 'Confirmation de contact (client)',
  previewData: { firstName: 'Jean', subject: 'Infogérance' },
} satisfies TemplateEntry

const h1 = { fontSize: '22px', color: colors.navy, margin: '0 0 14px' }
const text = { fontSize: '15px', color: colors.text, lineHeight: '24px' }
const button = {
  backgroundColor: colors.red,
  color: '#ffffff',
  borderRadius: '999px',
  fontSize: '14px',
  fontWeight: 'bold' as const,
  padding: '12px 22px',
}
