import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/content.js'

const LINES = [
  'building things that work.',
  'shipping clean, reliable code.',
  'based in Lalitpur, Nepal.',
]

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = LINES[lineIndex]
    const speed = deleting ? 30 : 55
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1))
        } else {
          setTimeout(() => setDeleting(true), 1400)
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1))
        } else {
          setDeleting(false)
          setLineIndex((i) => (i + 1) % LINES.length)
        }
      }
    }, speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, lineIndex])

  return (
    <section id="home" className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-juniper/10 dark:bg-juniper/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 w-[320px] h-[320px] rounded-full bg-gold/10 blur-3xl"
      />

      <div className="container-px grid lg:grid-cols-[1.2fr_0.8fr] gap-14 items-center">
        <div className="animate-rise">
          <p className="eyebrow mb-5">Portfolio</p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight">
            Hi, I'm {profile.name}.
            <br />
            <span className="text-juniper dark:text-gold">{profile.role}.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted dark:text-cloud-muted">
            {profile.tagline}
          </p>

          <div className="mt-6 h-6 font-mono text-sm text-ink/80 dark:text-cloud/80">
            <span className="text-juniper dark:text-gold">sujal@lalitpur:~$</span>{' '}
            {text}
            <span className="inline-block w-[7px] h-[14px] bg-juniper dark:bg-gold align-middle ml-0.5 animate-blink" />
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-juniper dark:bg-gold text-paper dark:text-night font-mono text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              Get in touch <ArrowUpRight size={16} />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 border border-line dark:border-night-line font-mono text-sm px-6 py-3 rounded-full hover:border-juniper dark:hover:border-gold transition-colors"
            >
              View projects
            </a>
          </div>
        </div>

        <div className="relative animate-rise mx-auto lg:mx-0">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 rounded-[40%_60%_60%_40%/40%_40%_60%_60%] bg-juniper/15 dark:bg-gold/10 rotate-6" />
            <img
              src="/images/IMG_2161.heic"
              alt={`${profile.name}, ${profile.role}`}
              className="relative w-full h-full object-cover rounded-[40%_60%_60%_40%/40%_40%_60%_60%] border-2 border-juniper/40 dark:border-gold/40 shadow-xl"
            />
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-muted dark:text-cloud-muted font-mono text-[11px] uppercase tracking-widest"
      >
        Scroll
        <ArrowDown size={14} className="animate-bounce" />
      </a>
    </section>
  )
}
