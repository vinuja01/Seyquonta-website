import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'
import rateLimit from 'express-rate-limit'

const app = express()
const PORT = process.env.PORT || 3001
const CONTACT_TO_EMAIL =
  process.env.CONTACT_TO_EMAIL || 'vinujayasinghe01@gmail.com'

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    methods: ['POST'],
  })
)
app.use(express.json({ limit: '32kb' }))

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages. Please try again later.' },
})

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function getTransporter() {
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!user || !pass) {
    return null
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user, pass },
  })
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, message } = req.body ?? {}

  const trimmedName = typeof name === 'string' ? name.trim() : ''
  const trimmedEmail = typeof email === 'string' ? email.trim() : ''
  const trimmedMessage = typeof message === 'string' ? message.trim() : ''

  if (trimmedName.length < 2) {
    return res.status(400).json({ error: 'Please enter your name.' })
  }
  if (!isValidEmail(trimmedEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' })
  }
  if (trimmedMessage.length < 10) {
    return res
      .status(400)
      .json({ error: 'Message must be at least 10 characters.' })
  }

  const transporter = getTransporter()
  if (!transporter) {
    console.error('SMTP not configured. Set SMTP_USER and SMTP_PASS in .env')
    return res.status(503).json({
      error: 'Email service is not configured. Please try again later.',
    })
  }

  const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER

  try {
    await transporter.sendMail({
      from: `"Seyquanta Labs Website" <${fromAddress}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: trimmedEmail,
      subject: `New contact: ${trimmedName} — Seyquanta Labs`,
      text: [
        'New message from the Seyquanta Labs website contact form.',
        '',
        `Name: ${trimmedName}`,
        `Email: ${trimmedEmail}`,
        '',
        'Message:',
        trimmedMessage,
      ].join('\n'),
      html: `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(trimmedName)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(trimmedEmail)}">${escapeHtml(trimmedEmail)}</a></p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(trimmedMessage)}</p>
      `,
    })

    res.json({ success: true, message: 'Message sent successfully.' })
  } catch (err) {
    if (err.code === 'EAUTH') {
      console.error(
        'Gmail rejected SMTP login. Use a Google App Password in .env (SMTP_PASS), not your normal Gmail password.\n' +
          'https://myaccount.google.com/apppasswords'
      )
      return res.status(503).json({
        error:
          'Email is not configured correctly on the server. The site owner must set a Gmail App Password in .env.',
      })
    }
    console.error('Failed to send contact email:', err)
    res.status(500).json({
      error: 'Could not send your message. Please try again later.',
    })
  }
})

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

app.listen(PORT, () => {
  console.log(`Contact API listening on http://localhost:${PORT}`)
  console.log(`Delivering to: ${CONTACT_TO_EMAIL}`)

  const pass = process.env.SMTP_PASS || ''
  if (!process.env.SMTP_USER || !pass) {
    console.warn('Warning: SMTP_USER or SMTP_PASS is missing in .env')
  } else if (
    pass.includes('your_gmail') ||
    pass === 'your_gmail_app_password_here'
  ) {
    console.warn(
      'Warning: SMTP_PASS still looks like the placeholder. Create a Gmail App Password and update .env'
    )
  }
})
