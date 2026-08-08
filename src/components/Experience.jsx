import { experience } from '../data/content.js'

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 border-t border-line dark:border-night-line">
      <div className="container-px">
        <p className="eyebrow mb-4">Experience</p>
        <h2 className="section-heading mb-14">Where I've worked</h2>

        <div className="relative max-w-3xl">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line dark:bg-night-line" aria-hidden />

          <ol className="space-y-12">
            {experience.map((job) => (
              <li key={job.role + job.company} className="relative pl-10">
                <span className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full bg-paper dark:bg-night border-2 border-juniper dark:border-gold" />

                <p className="font-mono text-xs uppercase tracking-widest text-juniper dark:text-gold mb-2">
                  {job.year}
                </p>
                <h3 className="font-display text-2xl font-semibold text-ink dark:text-cloud">
                  {job.role}
                  <span className="text-muted dark:text-cloud-muted font-body font-normal text-lg">
                    {' '}
                    · {job.company}
                  </span>
                </h3>
                <p className="mt-3 text-muted dark:text-cloud-muted max-w-xl">{job.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-mono text-xs px-3 py-1 rounded-full border border-line dark:border-night-line text-muted dark:text-cloud-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
