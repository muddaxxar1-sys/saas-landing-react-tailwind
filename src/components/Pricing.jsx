import { useEffect, useRef, useState } from 'react'
import { planSummary, plans, priceFor } from '../data.js'
import { cx } from '../cx.js'
import { IconCheck } from './Icons.jsx'
import { Section } from './Section.jsx'

export function Pricing() {
  const [yearly, setYearly] = useState(false)
  const [priced, setPriced] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [hint, setHint] = useState('')
  const monthlyRef = useRef(null)
  const yearlyRef = useRef(null)
  const pendingFocus = useRef(null)
  const selected = plans.find((plan) => plan.id === selectedId) ?? null

  useEffect(() => {
    if (!pendingFocus.current) return
    const node = pendingFocus.current === 'yearly' ? yearlyRef.current : monthlyRef.current
    pendingFocus.current = null
    node?.focus()
  }, [yearly])

  function describe(nextYearly, nextPlan) {
    const period = nextYearly
      ? 'Yearly billing selected. Paid plans include 3 months free.'
      : 'Monthly billing selected.'
    if (!nextPlan) {
      setHint(period)
      return
    }
    setHint(`${period} ${planSummary(nextPlan, nextYearly)}`)
  }

  function chooseBilling(nextYearly) {
    setPriced(true)
    setYearly(nextYearly)
    describe(nextYearly, selected)
  }

  function choosePlan(plan) {
    setSelectedId(plan.id)
    describe(yearly, plan)
  }

  function onBillingKeyDown(event) {
    let next = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown' || event.key === 'End') next = true
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp' || event.key === 'Home') next = false
    if (next === null) return
    event.preventDefault()
    if (next !== yearly) {
      pendingFocus.current = next ? 'yearly' : 'monthly'
      chooseBilling(next)
      return
    }
    ;(next ? yearlyRef : monthlyRef).current?.focus()
  }

  return (
    <Section
      id="pricing"
      eyebrow="04 / Pricing"
      title="Plans with the fine print up front"
      intro="Illustrative prices in USD for one workspace. Switch billing to compare a month with a year. Choosing a plan only confirms the figure on this page."
    >
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <div
          role="radiogroup"
          aria-label="Billing period"
          className="relative isolate inline-grid grid-cols-2 rounded-full border border-line bg-surface p-1"
          onKeyDown={onBillingKeyDown}
        >
          <span
            aria-hidden="true"
            className="absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-ink motion-safe:transition-transform motion-safe:duration-300"
            style={{ transform: yearly ? 'translateX(100%)' : 'translateX(0)' }}
          />
          <button
            ref={monthlyRef}
            type="button"
            role="radio"
            aria-checked={!yearly}
            tabIndex={yearly ? -1 : 0}
            className={cx(
              'relative z-10 min-h-11 cursor-pointer rounded-full px-5 text-sm font-medium',
              yearly ? 'text-muted' : 'text-canvas',
            )}
            onClick={() => chooseBilling(false)}
          >
            Monthly
          </button>
          <button
            ref={yearlyRef}
            type="button"
            role="radio"
            aria-checked={yearly}
            tabIndex={yearly ? 0 : -1}
            className={cx(
              'relative z-10 min-h-11 cursor-pointer rounded-full px-5 text-sm font-medium',
              yearly ? 'text-canvas' : 'text-muted',
            )}
            onClick={() => chooseBilling(true)}
          >
            Yearly
          </button>
        </div>
        <p className="text-sm text-sand">On paid plans, yearly is 3 months free.</p>
      </div>

      <p className="sr-only" aria-live="polite">
        {hint}
      </p>

      <ul className="mt-10 grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = priceFor(plan, yearly)
          const selectedPlan = selectedId === plan.id
          return (
            <li key={plan.id}>
              <article
                className={cx(
                  'flex h-full flex-col rounded-3xl border p-6 sm:p-7',
                  plan.featured
                    ? 'border-feature-accent bg-feature shadow-[var(--m-shadow)]'
                    : 'border-line bg-surface',
                  selectedPlan && !plan.featured && 'border-accent',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className={cx('font-display text-2xl font-medium', plan.featured ? 'text-feature-ink' : 'text-ink')}>
                    {plan.name}
                  </h3>
                  {plan.featured ? (
                    <p className="rounded-full bg-feature-accent px-2.5 py-1 text-xs font-medium text-feature">Core</p>
                  ) : null}
                </div>
                <p className={cx('mt-2 text-sm leading-relaxed', plan.featured ? 'text-feature-muted' : 'text-muted')}>
                  {plan.blurb}
                </p>
                <p className="mt-6">
                  <span
                    key={`${plan.id}-${yearly}`}
                    className={cx(
                      'font-display text-5xl font-medium tracking-tight tabular-nums',
                      priced && 'price-pop',
                      plan.featured ? 'text-feature-ink' : 'text-ink',
                    )}
                  >
                    ${price}
                  </span>
                  <span className={cx('text-sm', plan.featured ? 'text-feature-muted' : 'text-muted')}>
                    {yearly && price > 0 ? ' / month, billed yearly' : ' / month'}
                  </span>
                </p>
                {yearly && price > 0 ? (
                  <p className={cx('mt-1 text-sm', plan.featured ? 'text-feature-accent' : 'text-sand')}>
                    ${price * 12} billed once a year
                  </p>
                ) : (
                  <p className={cx('mt-1 text-sm', plan.featured ? 'text-feature-muted' : 'text-muted')}>
                    {price === 0 ? 'No charge in this demo' : 'Billed each month'}
                  </p>
                )}
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {plan.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <IconCheck className={cx('mt-0.5 size-4 shrink-0', plan.featured ? 'text-feature-accent' : 'text-accent')} />
                      <span className={plan.featured ? 'text-feature-ink' : 'text-ink'}>{point}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  aria-pressed={selectedPlan}
                  onClick={() => choosePlan(plan)}
                  className={cx(
                    'mt-8 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full px-5 text-sm font-medium hover:opacity-90',
                    plan.featured ? 'bg-feature-ink text-feature' : 'bg-ink text-canvas',
                  )}
                >
                  {selectedPlan ? `${plan.name} selected` : `Select ${plan.name}`}
                </button>
              </article>
            </li>
          )
        })}
      </ul>

      {selected ? (
        <div className="mt-6 rounded-2xl border border-line bg-surface px-5 py-4 text-sm leading-relaxed text-ink">
          <p>
            <span className="font-medium">{selected.name}</span>
            {priceFor(selected, yearly) === 0
              ? ' stays at $0. '
              : yearly
                ? ` is shown at $${selected.yearly} per month, $${selected.yearly * 12} billed once a year. `
                : ` is shown at $${selected.monthly} per month. `}
            Nothing is charged. Meridian does not take payments.
          </p>
        </div>
      ) : null}
    </Section>
  )
}
