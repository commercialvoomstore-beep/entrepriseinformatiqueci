import React from 'react'
import {
  Body,
  Column,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from '@react-email/components'
import { LOGO_CONTENT_ID } from './logo'

export const colors = {
  navy: '#0f172a',
  red: '#e7000b',
  text: '#334155',
  muted: '#64748b',
  border: '#e2e8f0',
  soft: '#f8fafc',
}

export const BrandLayout = ({
  preview,
  tag,
  children,
}: {
  preview: string
  tag: string
  children: React.ReactNode
}) => (
  <Html lang="fr" dir="ltr">
    <Head />
    <Preview>{preview}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Row>
            <Column style={{ width: '68px' }}>
              <Img
                src={`cid:${LOGO_CONTENT_ID}`}
                width="56"
                height="56"
                alt="ei"
                style={logo}
              />
            </Column>
            <Column>
              <Text style={wordmark}>
                Entreprise <span style={{ color: '#ff6467' }}>informatique</span>
              </Text>
              <Text style={tagline}>{tag}</Text>
            </Column>
          </Row>
        </Section>
        <Section style={accent} />
        <Section style={content}>{children}</Section>
        <Section style={footer}>
          <Text style={footerTitle}>Entreprise informatique</Text>
          <Text style={footerText}>
            Angré Star 14, Abidjan, Côte d'Ivoire
            <br />
            +225 05 01 66 7171 ·{' '}
            <Link href="mailto:contact@entrepriseinformatique.ci" style={footerLink}>
              contact@entrepriseinformatique.ci
            </Link>
            <br />
            <Link href="https://www.entrepriseinformatique.ci" style={footerLink}>
              www.entrepriseinformatique.ci
            </Link>
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
)

const main = {
  backgroundColor: '#f1f5f9',
  fontFamily: 'Arial, Helvetica, sans-serif',
  padding: '24px 0',
}
const container = { backgroundColor: '#ffffff', maxWidth: '600px', width: '100%' }
const header = { backgroundColor: colors.navy, padding: '20px 24px' }
const logo = { display: 'block', borderRadius: '10px' }
const wordmark = {
  color: '#ffffff',
  fontSize: '20px',
  fontWeight: 'bold' as const,
  lineHeight: '26px',
  margin: '0',
}
const tagline = { color: '#cbd5e1', fontSize: '13px', lineHeight: '18px', margin: '2px 0 0' }
const accent = { backgroundColor: colors.red, height: '4px', lineHeight: '4px', fontSize: '1px' }
const content = { padding: '28px 24px' }
const footer = {
  backgroundColor: colors.soft,
  borderTop: `1px solid ${colors.border}`,
  padding: '18px 24px',
}
const footerTitle = {
  color: colors.navy,
  fontSize: '13px',
  fontWeight: 'bold' as const,
  margin: '0 0 4px',
}
const footerText = { color: colors.muted, fontSize: '12px', lineHeight: '19px', margin: '0' }
const footerLink = { color: colors.red, textDecoration: 'none' }
