import { useState } from 'react'
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/content.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const details = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^\d+]/g, '')}` },
    { icon: MapPin, label: 'Address', value: profile.location, href: null },
  ]

  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-line dark:border-night-line">
      <div className="container-px grid lg:grid-cols-2 gap-14">
        <div>
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="section-heading mb-6">Let's work together</h2>
          <p className="text-muted dark:text-cloud-muted max-w-md mb-10">
            Have a project in mind, or just want to say hello? My inbox is always open — I try to
            reply within a day or two.
          </p>

          <ul className="space-y-6">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="mt-0.5 shrink-0 w-10 h-10 rounded-full bg-juniper/10 dark:bg-gold/10 flex items-center justify-center text-juniper dark:text-gold">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-cloud-muted">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      className="font-display text-lg text-ink dark:text-cloud hover:text-juniper dark:hover:text-gold transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="font-display text-lg text-ink dark:text-cloud">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex gap-4 font-mono text-xs uppercase tracking-widest">
            {profile.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="flex items-center gap-1 text-muted dark:text-cloud-muted hover:text-ink dark:hover:text-cloud transition-colors"
              >
                {s.label} <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-cloud-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-line dark:border-night-line bg-surface dark:bg-night-surface px-4 py-3 text-ink dark:text-cloud placeholder:text-muted/60 focus:border-juniper dark:focus:border-gold outline-none transition-colors"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-cloud-muted">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-line dark:border-night-line bg-surface dark:bg-night-surface px-4 py-3 text-ink dark:text-cloud placeholder:text-muted/60 focus:border-juniper dark:focus:border-gold outline-none transition-colors"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-cloud-muted">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-line dark:border-night-line bg-surface dark:bg-night-surface px-4 py-3 text-ink dark:text-cloud placeholder:text-muted/60 focus:border-juniper dark:focus:border-gold outline-none transition-colors resize-none"
              placeholder="Tell me a little about your project..."
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-juniper dark:bg-gold text-paper dark:text-night font-mono text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            Send message <ArrowUpRight size={16} />
          </button>
          <p className="text-xs text-muted dark:text-cloud-muted">
            This opens your email app addressed to {profile.email}.
          </p>
        </form>
      </div>
    </section>
  )
}
