import { ArrowUpRight } from 'lucide-react'
import { posts } from '../data/content.js'

export default function Blog() {
  return (
    <section id="blog" className="py-24 sm:py-32 border-t border-line dark:border-night-line">
      <div className="container-px">
        <p className="eyebrow mb-4">Blogs</p>
        <h2 className="section-heading mb-14">Stay Updated With Latest Blog Posts</h2>

        <div className="max-w-3xl divide-y divide-line dark:divide-night-line border-t border-b border-line dark:border-night-line">
          {posts.map((post) => (
            <a
              key={post.title}
              href={post.href}
              className="group flex items-start justify-between gap-6 py-7 hover:bg-surface dark:hover:bg-night-surface transition-colors -mx-2 px-2 rounded"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted dark:text-cloud-muted mb-2">
                  {post.date}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink dark:text-cloud">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted dark:text-cloud-muted max-w-xl">{post.excerpt}</p>
              </div>
              <ArrowUpRight
                size={20}
                className="shrink-0 mt-1 text-muted dark:text-cloud-muted group-hover:text-juniper dark:group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
