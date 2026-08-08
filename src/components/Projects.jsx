import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data/content.js'

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 border-t border-line dark:border-night-line">
      <div className="container-px">
        <p className="eyebrow mb-4">Projects</p>
        <h2 className="section-heading mb-14">Selected work</h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative p-7 rounded-xl border border-line dark:border-night-line bg-surface dark:bg-night-surface hover:border-juniper/50 dark:hover:border-gold/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-semibold text-ink dark:text-cloud">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={project.repo}
                    aria-label={`${project.title} repository`}
                    className="text-muted dark:text-cloud-muted hover:text-ink dark:hover:text-cloud"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={project.href}
                    aria-label={`${project.title} live link`}
                    className="text-muted dark:text-cloud-muted hover:text-ink dark:hover:text-cloud"
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>

              <p className="mt-3 text-sm text-muted dark:text-cloud-muted">{project.description}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-juniper/10 dark:bg-gold/10 text-juniper dark:text-gold"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
