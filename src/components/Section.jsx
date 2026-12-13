import { cx } from '../cx.js'

export function Section({ id, eyebrow, title, intro, children, className }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      className={cx('scroll-mt-24 py-20 outline-none sm:py-28', className)}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm italic text-accent">{eyebrow}</p>
          <h2
            id={`${id}-title`}
            className="mt-3 font-display text-4xl font-medium tracking-[-0.03em] text-ink sm:text-5xl"
          >
            {title}
          </h2>
          {intro ? <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p> : null}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
