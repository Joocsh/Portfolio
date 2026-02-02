'use client'

import React from "react"

import { useState } from 'react'
import Link from 'next/link'

export function Contact() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/Joocsh', icon: 'github' },
    { label: 'WhatsApp', href: 'https://wa.me/50585134560', icon: 'whatsapp' },
    { label: 'Email', href: 'https://mail.google.com/mail/u/0/?to=joshuarodriguez099@gmail.com', icon: 'email' },
  ]

  return (
    <section id="contact" className="py-20 sm:py-32 px-4 bg-background border-t border-border">
      <div className="container max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            Let's Work Together
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Feel free to reach out!
          </p>
        </div>

        {/* Contact Form */}
        <div className="max-w-md mx-auto mb-16">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-3 bg-secondary border border-border rounded-sm focus:outline-none focus:border-foreground transition-colors text-foreground placeholder:text-foreground/40"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-foreground text-background font-semibold rounded-sm hover:opacity-90 transition-opacity"
              >
                Send
              </button>
            </div>
            {submitted && (
              <p className="text-sm text-foreground/70 text-center">
                ✓ Thanks for reaching out! I'll get back to you soon.
              </p>
            )}
          </form>
        </div>

        {/* Social Links */}
        <div className="max-w-md mx-auto text-center">
          <p className="text-foreground/60 text-sm mb-6">Or connect with me on</p>
          <div className="flex gap-6 justify-center">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group inline-flex items-center justify-center w-10 h-10 rounded-sm border border-border hover:border-foreground hover:bg-foreground/5 transition-all duration-300"
                title={link.label}
              >
                {link.icon === 'github' && (
                  <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                )}
                {link.icon === 'whatsapp' && (
                  <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.5 3.5C18.1 1.2 14.8 0 11.5 0 5.2 0 0.2 5 0.2 11.3c0 2 0.5 4 1.4 5.8L0 24l6.3-2c1.7 0.9 3.6 1.4 5.5 1.4h5.2c6.3 0 11.3-5 11.3-11.3 0-3.1-1.2-6.1-3.3-8.3zM11.5 21c-1.7 0-3.4-0.4-4.9-1.3l-0.3-0.2-3.4 0.9 0.9-3.2-0.2-0.3C2.1 15.4 1.7 13.5 1.7 11.3 1.7 6.1 6 2 11.3 2c2.7 0 5.3 1.1 7.2 3 1.9 1.9 3 4.5 3 7.2 0 5.2-4.3 9.5-9.5 9.5z" />
                    <path d="M17 14.4c-0.4-0.2-2.1-1.1-2.4-1.2-0.3-0.1-0.5-0.1-0.7 0.2-0.2 0.3-0.8 1-1 1.2-0.2 0.2-0.4 0.2-0.8 0.1-0.4-0.2-1.6-0.6-3.1-1.9-1.1-1-1.9-2.2-2.1-2.6-0.2-0.4-0.01-0.6 0.2-0.8 0.2-0.2 0.4-0.5 0.6-0.7 0.2-0.2 0.3-0.4 0.4-0.7 0.1-0.3 0.1-0.5-0.01-0.7-0.1-0.2-0.7-1.7-1-2.3-0.3-0.6-0.6-0.5-0.8-0.5-0.2 0-0.4-0.01-0.6-0.01s-0.5 0.1-0.8 0.5c-0.3 0.4-1.1 1.1-1.1 2.7 0 1.6 1.1 3.1 1.3 3.3 0.2 0.2 2.2 3.4 5.4 4.8 0.8 0.3 1.3 0.5 1.8 0.7 0.8 0.2 1.5 0.2 2 0.1 0.6-0.1 1.9-0.8 2.1-1.5 0.3-0.7 0.3-1.3 0.2-1.5-0.1-0.2-0.3-0.3-0.6-0.4z" />
                  </svg>
                )}
                {link.icon === 'email' && (
                  <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-12 border-t border-border text-center text-foreground/50 text-sm">
        <p>© 2026 Full Stack Developer. All rights reserved.</p>
      </footer>
    </section>
  )
}
