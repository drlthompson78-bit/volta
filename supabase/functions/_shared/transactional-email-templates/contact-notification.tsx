import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Hr, Html, Preview, Section, Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = 'Volta Connection'

interface ContactNotificationProps {
  name?: string
  company?: string
  email?: string
  phone?: string
  service?: string
  message?: string
}

const ContactNotificationEmail = ({
  name, company, email, phone, service, message,
}: ContactNotificationProps) => (
  <Html lang="nl" dir="ltr">
    <Head />
    <Preview>Nieuw contactformulier van {name ?? 'iemand'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={header}>
          <Heading style={h1}>Nieuw bericht via voltaconnection.nl</Heading>
        </Section>
        <Section style={content}>
          {name && <Row label="Naam" value={name} />}
          {company && <Row label="Bedrijf" value={company} />}
          {email && <Row label="E-mail" value={email} />}
          {phone && <Row label="Telefoon" value={phone} />}
          {service && <Row label="Onderwerp" value={service} />}
          <Hr style={hr} />
          <Text style={label}>Bericht</Text>
          <Text style={messageStyle}>{message}</Text>
        </Section>
        <Section>
          <Text style={footer}>{SITE_NAME} — automatische notificatie</Text>
        </Section>
      </Container>
    </Body>
  </Html>
)

const Row = ({ label: l, value }: { label: string; value: string }) => (
  <Text style={fieldRow}>
    <span style={fieldLabel}>{l}: </span>
    <span style={fieldValue}>{value}</span>
  </Text>
)

export const template = {
  component: ContactNotificationEmail,
  subject: (d: Record<string, any>) =>
    `Nieuw contactformulier: ${d?.name ?? 'onbekend'}`,
  displayName: 'Contactformulier — notificatie',
  previewData: {
    name: 'Jan Jansen',
    company: 'Jansen BV',
    email: 'jan@jansen.nl',
    phone: '+31 6 12345678',
    service: 'elektrotechniek',
    message: 'Wij willen graag een offerte voor een nieuwe installatie.',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, Helvetica, sans-serif' }
const container = { maxWidth: '600px', margin: '0 auto', padding: '0' }
const header = { backgroundColor: '#0f0f0f', padding: '24px 28px' }
const h1 = { color: '#ffffff', fontSize: '20px', fontWeight: 600, margin: 0 }
const content = { padding: '28px' }
const fieldRow = { fontSize: '14px', color: '#0f0f0f', margin: '0 0 8px', lineHeight: '1.5' }
const fieldLabel = { fontWeight: 600 as const, color: '#0f0f0f' }
const fieldValue = { color: '#333333' }
const label = { fontSize: '13px', fontWeight: 600 as const, color: '#0f0f0f', textTransform: 'uppercase' as const, letterSpacing: '0.05em', margin: '0 0 8px' }
const messageStyle = { fontSize: '14px', color: '#333333', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-wrap' as const }
const hr = { borderColor: '#e6e6e6', margin: '20px 0' }
const footer = { fontSize: '12px', color: '#888888', textAlign: 'center' as const, padding: '0 28px 24px' }