import { profile } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="border-t border-line dark:border-night-line py-8">
      <div className="container-px flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-muted dark:text-cloud-muted">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Built with React &amp; Tailwind CSS.</p>
      </div>
    </footer>
  )
}
