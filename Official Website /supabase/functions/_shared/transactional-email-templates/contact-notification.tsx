import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Html, Preview, Text, Hr,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = "Figura Labs"

interface ContactNotificationProps {
  name?: string
  email?: string
  message?: string
}

const ContactNotificationEmail = ({ name, email, message }: ContactNotificationProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New contact form submission from {name || 'someone'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New Contact Form Submission</Heading>
        <Text style={label}>Name</Text>
        <Text style={value}>{name || 'Not provided'}</Text>
        <Text style={label}>Email</Text>
        <Text style={value}>{email || 'Not provided'}</Text>
        <Text style={label}>Message</Text>
        <Text style={messageStyle}>{message || 'No message'}</Text>
        <Hr style={hr} />
        <Text style={footer}>This message was sent via the {SITE_NAME} contact form.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ContactNotificationEmail,
  subject: (data: Record<string, any>) => `New contact from ${data.name || 'Website'} — ${SITE_NAME}`,
  displayName: 'Contact form notification',
  previewData: { name: 'Jane Doe', email: 'jane@example.com', message: 'I would like to learn more about Figura.' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: "'Manrope', Arial, sans-serif" }
const container = { padding: '32px 28px' }
const h1 = { fontSize: '20px', fontWeight: '700' as const, color: '#111111', margin: '0 0 24px' }
const label = { fontSize: '11px', fontWeight: '600' as const, color: '#888888', textTransform: 'uppercase' as const, letterSpacing: '0.05em', margin: '16px 0 4px' }
const value = { fontSize: '14px', color: '#333333', margin: '0 0 8px', lineHeight: '1.5' }
const messageStyle = { fontSize: '14px', color: '#333333', margin: '0 0 8px', lineHeight: '1.6', backgroundColor: '#f7f7f7', padding: '12px 16px', borderRadius: '6px', whiteSpace: 'pre-wrap' as const }
const hr = { borderColor: '#e5e5e5', margin: '24px 0' }
const footer = { fontSize: '12px', color: '#999999', margin: '0' }
