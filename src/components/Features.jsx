import { features } from '../data.js'
import { FeatureIcon } from './Icons.jsx'
import { Section } from './Section.jsx'

const funnel = [
  ['Visit', '100%'],
  ['Activate', '72%'],
  ['Invite', '46%'],
  ['Return', '28%'],
]

const cells = [1, 0.86, 0.7, 0.52, 0.38, 1, 0.8, 0.62, 0.46, 0.32, 1, 0.74, 0.55, 0.4, 0.26, 1, 0.7, 0.48, 0.34, 0.22]

function FunnelVisual() {
  return (
    <div aria-hidden="true" className="mt-6 space-y-2.5">
      {funnel.map(([label, width]) => (
        <div key={label} className="grid grid-cols-[4.5rem_1fr] items-center gap-3 text-xs text-muted">
          <span>{label}</span>
          <span className="block h-2 rounded-full bg-wash">
            <span className="block h-2 rounded-full bg-accent" style={{ width }} />
          </span>
        </div>
      ))}
    </div>
  )
}

function GridVisual() {
  return (
    <div aria-hidden="true" className="mt-6 grid grid-cols-5 gap-1.5">
      {cells.map((opacity, index) => (
        <span key={index} className="aspect-square rounded-[4px] bg-accent" style={{ opacity }} />
      ))}
    </div>
  )
}

export function Features() {
  return (
    <Section
      id="features"
      eyebrow="03 / Workspace"
      title="Only the views a team reopens"
      intro="Six pieces, each with one job. The page shows the interface. It does not connect to a data source."
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.id}>
            <article className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 motion-safe:transition-colors motion-safe:hover:border-accent sm:p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-wash text-accent">
                <FeatureIcon name={feature.icon} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-ink">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{feature.body}</p>
              {feature.visual === 'funnel' ? <FunnelVisual /> : null}
              {feature.visual === 'grid' ? <GridVisual /> : null}
            </article>
          </li>
        ))}
      </ul>
    </Section>
  )
}
