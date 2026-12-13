import { stories } from '../data.js'
import { Section } from './Section.jsx'

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export function Testimonials() {
  return (
    <Section
      id="stories"
      eyebrow="05 / Field notes"
      title="Quotes written for the layout"
      intro="Fictional names and words. They are not customers, and they do not report results."
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {stories.map((story) => (
          <li key={story.id}>
            <figure className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 sm:p-7">
              <blockquote className="flex-1 font-display text-xl font-medium leading-snug tracking-tight text-ink">
                <p>{story.quote}</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-wash text-sm font-medium text-accent">
                  {initials(story.name)}
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink">{story.name}</span>
                  <span className="block text-sm text-muted">{story.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  )
}
