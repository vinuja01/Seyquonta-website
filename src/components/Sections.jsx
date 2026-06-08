import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { navLinks } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#" className="nav-logo">
        <img src="/screen.png" alt="Seyquanta Labs" />
        <div className="nav-logo-text">
          SEYQUANTA
          <span>LABS</span>
        </div>
      </a>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <a href="#contact" className="nav-cta">
        Get in Touch
      </a>

      <button
        className="nav-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />

      <motion.div
        className="hero-badge"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        Empowering Businesses Through Technology
      </motion.div>

      <motion.h1
        className="hero-title"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={1}
      >
        Smart Software
        <br />
        Solutions for <span className="highlight">Modern</span>
        <br />
        Businesses
      </motion.h1>

      <motion.p
        className="hero-description"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={2}
      >
        We build ERP, POS, and custom software solutions for businesses with
        reliable hosting, maintenance, and ongoing support.
      </motion.p>

      <motion.div
        className="hero-actions"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={3}
      >
        <a href="#contact" className="btn-primary">
          Start a Project
        </a>
        <a href="#services" className="btn-secondary">
          Explore Services
        </a>
      </motion.div>

      <motion.div
        className="hero-stats"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        custom={4}
      >
        <div className="stat-item">
          <h3>ERP</h3>
          <p>Enterprise Systems</p>
        </div>
        <div className="stat-item">
          <h3>POS</h3>
          <p>Retail Solutions</p>
        </div>
        <div className="stat-item">
          <h3>Cloud</h3>
          <p>Secure Hosting</p>
        </div>
      </motion.div>

      <div className="scroll-indicator">SCROLL</div>
    </section>
  )
}

export function About() {
  return (
    <section id="about">
      <motion.div
        className="section-panel"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
      >
        <span className="section-label">About Us</span>
        <h2 className="section-title">
          Building Digital Solutions <span className="accent">That Scale</span>
        </h2>
        <p className="section-subtitle">
          We are a passionate startup IT company focused on building reliable and
          affordable digital solutions for businesses. Our team specializes in ERP
          systems, POS solutions, custom software development, business websites,
          and cloud-hosted applications.
        </p>
        <p className="section-subtitle" style={{ marginTop: '1.25rem' }}>
          We help businesses automate operations, improve productivity, and grow
          with technology. Our mission is to help businesses digitize operations
          with affordable, scalable, and reliable technology solutions.
        </p>
      </motion.div>
    </section>
  )
}

export function Services({ services }) {
  return (
    <section id="services">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
      >
        <span className="section-label">Services</span>
        <h2 className="section-title">
          What <span className="accent">We Do</span>
        </h2>
        <p className="section-subtitle">
          Modern software solutions including ERP systems, POS platforms, websites,
          mobile apps, and cloud-hosted business systems.
        </p>
      </motion.div>

      <div className="cards-grid">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            className="card"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            custom={i * 0.4}
          >
            <span className="card-number">{String(i + 1).padStart(2, '0')}</span>
            <div className="card-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function Products({ products }) {
  return (
    <section id="products">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
      >
        <span className="section-label">Products</span>
        <h2 className="section-title">
          In-House <span className="accent">Solutions</span>
        </h2>
        <p className="section-subtitle">
          Our in-house products are designed to simplify business operations while
          remaining affordable and scalable.
        </p>
      </motion.div>

      <div className="products-grid">
        {products.map((product, i) => (
          <motion.div
            key={product}
            className="product-item"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={i * 0.2}
          >
            <span className="product-index">{String(i + 1).padStart(2, '0')}</span>
            <span>{product}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function WhyUs({ features }) {
  return (
    <section id="why-us">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
      >
        <span className="section-label">Why Choose Us</span>
        <h2 className="section-title">
          Reliable Software. <span className="accent">Real Growth.</span>
        </h2>
        <p className="section-subtitle">
          Smart solutions for smart businesses — built with security, scalability,
          and support at the core.
        </p>
      </motion.div>

      <div className="features-grid">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            className="feature-item"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={i * 0.2}
          >
            <h4>{feature.title}</h4>
            <p>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function Infrastructure({ tags }) {
  return (
    <section id="infrastructure">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
      >
        <span className="section-label">Infrastructure & Hosting</span>
        <h2 className="section-title">
          Secure <span className="accent">Cloud Infrastructure</span>
        </h2>
      </motion.div>

      <motion.div
        className="infra-block"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        custom={1}
      >
        <p>
          Our systems are deployed using secure cloud infrastructure with
          containerized applications, automated backups, HTTPS security, and
          scalable VPS hosting environments. We provide reliable and secure access
          for businesses through managed cloud platforms and branded client
          portals.
        </p>
        <div className="infra-tags">
          {tags.map((tag) => (
            <span key={tag} className="infra-tag">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
      >
        <span className="section-label">Projects</span>
        <h2 className="section-title">
          Digital Transformation <span className="accent">in Action</span>
        </h2>
      </motion.div>

      <motion.div
        className="projects-panel"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        custom={1}
      >
        <p>
          We work on ongoing software projects for retail, business management,
          automation, and digital transformation — delivering solutions that drive
          measurable results.
        </p>
      </motion.div>
    </section>
  )
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (status === 'error') {
      setStatus('idle')
      setFeedback('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setFeedback('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        if (res.status === 502 || res.status === 503) {
          throw new Error(
            data.error ||
              'Contact service is unavailable. Run npm run dev:server (or npm run dev:all) in another terminal.'
          )
        }
        throw new Error(data.error || 'Failed to send message.')
      }

      setStatus('success')
      setFeedback(data.message || 'Thanks! We will get back to you soon.')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
      const isNetwork =
        err instanceof TypeError ||
        (err.message && err.message.includes('Failed to fetch'))
      setFeedback(
        isNetwork
          ? 'Cannot reach the contact server. Start it with: npm run dev:server'
          : err.message || 'Something went wrong. Please try again.'
      )
    }
  }

  return (
    <section id="contact" className="contact-section">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
      >
        <span className="section-label">Contact</span>
        <h2 className="section-title">
          Let&apos;s Build <span className="accent">Something Together</span>
        </h2>
        <p className="section-subtitle">
          Contact us for ERP systems, POS solutions, custom software, websites,
          and business automation projects.
        </p>
      </motion.div>

      <motion.div
        className="contact-form-wrapper"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        custom={1}
      >
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            disabled={status === 'sending'}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            disabled={status === 'sending'}
          />
          <textarea
            name="message"
            placeholder="Tell us about your project..."
            value={form.message}
            onChange={handleChange}
            required
            disabled={status === 'sending'}
          />
          {feedback && (
            <p
              className={`contact-feedback contact-feedback--${status === 'success' ? 'success' : 'error'}`}
              role="status"
            >
              {feedback}
            </p>
          )}
          <button
            type="submit"
            className="btn-primary"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </motion.div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <div className="footer-brand">
          SEYQUANTA <span>LABS</span>
        </div>
        <p className="footer-tagline">Digital Solutions Built for Your Business</p>
      </div>
      <p className="footer-copy">
        &copy; {new Date().getFullYear()} Seyquanta Labs. All rights reserved.
      </p>
    </footer>
  )
}
