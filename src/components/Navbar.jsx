import { useEffect, useState } from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'
import { nav, profile } from '../data/content.js'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-paper/90 dark:bg-night/90 backdrop-blur-md border-b border-line dark:border-night-line'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-px flex items-center justify-between h-16 sm:h-20">
        <a href="#home" className="font-display text-xl font-semibold tracking-tight">
          {profile.name}
          <span className="text-juniper dark:text-gold">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wide uppercase">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-muted dark:text-cloud-muted hover:text-ink dark:hover:text-cloud transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="p-2 rounded-full border border-line dark:border-night-line text-ink dark:text-cloud hover:border-juniper dark:hover:border-gold transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-full border border-line dark:border-night-line"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-paper dark:bg-night border-t border-line dark:border-night-line">
          <ul className="container-px py-4 flex flex-col gap-4 font-mono text-sm uppercase tracking-wide">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-muted dark:text-cloud-muted hover:text-ink dark:hover:text-cloud"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
