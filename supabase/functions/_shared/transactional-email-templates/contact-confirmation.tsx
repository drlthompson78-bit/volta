import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Html, Preview, Section, Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = 'Volta Connection'

interface ContactConfirmationProps {
  name?: string
}

const ContactConfirmationEmail = ({ name }: ContactConfirmationProps) => (
  <Html lang="nl" dir="ltr">
    <Head />
    <Preview>Bedankt voor uw bericht aan {SITE_NAME}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Heading style={h1}>Bedankt voor uw bericht</Heading>
        </Section>
        <Section style={content}>
          <Text style={text}>
            {name ? `Beste ${name},` : 'Beste,'}
          </Text>
          <Text style={text}>
            We hebben uw bericht in goede orde ontvangen. Een van onze specialisten
            neemt zo spoedig mogelijk — doorgaans binnen één werkdag — contact met u op.
          </Text>
          <Text style={text}>
            Heeft u een spoedgeval of storing? Bel ons direct op{' '}
            <a href="tel:+31612278070" style={link}>+31 6 12278070</a>.
          </Text>
          <Text style={signature}>
            Met vriendelijke groet,<br />
            Het team van {SITE_NAME}
          </Text>
        </Section>
        <Section style={footerWrap}>
          <Text style={footer}>
            {SITE_NAME} · Elektrotechniek &amp; Smart Building<br />
            <a href="https://voltaconnection.nl" style={footerLink}>voltaconnection.nl</a>
          </Text>
        </Section>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ContactConfirmationEmail,
  subject: 'Bedankt voor uw bericht — Volta Connection',
  displayName: 'Contactformulier — bevestiging',
  previewData: { name: 'Jan' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }
const container = { maxWidth: '600px', margin: '0 auto', padding: '0' }
const header = { backgroundColor: '#0f0f0f', padding: '28px', borderBottom: '4px solid #e60a1c' }
const h1 = { color: '#ffffff', fontSize: '22px', fontWeight: 600 as const, margin: 0 }
const content = { padding: '32px 28px' }
const text = { fontSize: '15px', color: '#1a1a1a', lineHeight: '1.6', margin: '0 0 16px' }
const link = { color: '#e60a1c', textDecoration: 'none', fontWeight: 600 as const }
const signature = { fontSize: '15px', color: '#1a1a1a', lineHeight: '1.6', margin: '24px 0 0' }
const footerWrap = { borderTop: '1px solid #e6e6e6', padding: '20px 28px' }
const footer = { fontSize: '12px', color: '#888888', textAlign: 'center' as const, margin: 0, lineHeight: '1.5' }
const footerLink = { color: '#888888', textDecoration: 'underline' }