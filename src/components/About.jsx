import { about, profile } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 border-t border-line dark:border-night-line">
      <div className="container-px grid lg:grid-cols-[0.7fr_1.3fr] gap-14 items-start">
        <div className="mx-auto lg:mx-0 w-56 sm:w-64">
          <img
            src="/images/IMG_2160.HEIC"
            alt={`${profile.name} at work`}
            className="w-full aspect-[4/5] object-cover rounded-lg border border-line dark:border-night-line shadow-lg"
          />
        </div>

        <div>
          <p className="eyebrow mb-4">Aboutssss</p>
          <h2 className="section-heading mb-8">A little about me</h2>

          <div className="space-y-5 text-base sm:text-lg text-muted dark:text-cloud-muted max-w-2xl">
            {about.bio.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <dl className="mt-10 grid sm:grid-cols-2 gap-6 max-w-xl">
            {about.facts.map((fact) => (
              <div key={fact.label} className="border-l-2 border-juniper/40 dark:border-gold/40 pl-4">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-cloud-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-display text-lg text-ink dark:text-cloud">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
