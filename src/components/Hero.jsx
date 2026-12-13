import { Button } from './Button.jsx'
import { ProductMock } from './ProductMock.jsx'

const pillars = ['Funnels', 'Retention', 'Shared notes', 'Quiet alerts']

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:pt-20">
        <div>
          <p className="text-sm text-accent">
            <span className="font-display italic">01</span>
            <span className="px-2 text-muted" aria-hidden="true">
              /
            </span>
            Fictional product
          </p>
          <h1
            id="hero-title"
            className="mt-4 max-w-xl font-display text-[2.7rem] font-medium leading-[1.02] tracking-[-0.035em] text-ink sm:text-6xl lg:text-7xl"
          >
            A quieter desk for product analytics.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Meridian keeps funnels, retention, and a short note beside each chart. It is a workspace for teams who want
            the number, the context, and the rest of the afternoon.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#pricing">View pricing</Button>
            <Button href="#features" variant="ghost">
              Browse features
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-6 text-sm text-muted">
            {pillars.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <ProductMock />
      </div>
    </section>
  )
}
