import { useState } from 'react'
import { faqs } from '../data.js'
import { cx } from '../cx.js'
import { IconChevron } from './Icons.jsx'
import { Section } from './Section.jsx'

export function Faq() {
  const [openId, setOpenId] = useState(null)

  return (
    <Section
      id="faq"
      eyebrow="06 / Questions"
      title="Straight answers"
      intro="What this page is, and what it refuses to pretend."
    >
      <div className="border-t border-line">
        {faqs.map((item) => {
          const open = openId === item.id
          const buttonId = `faq-${item.id}`
          const panelId = `faq-panel-${item.id}`
          return (
            <div key={item.id} className="border-b border-line">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-lg font-medium text-ink"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenId(open ? null : item.id)}
                >
                  {item.question}
                  <IconChevron className={cx('size-5 shrink-0 text-muted motion-safe:transition-transform', open && 'rotate-180')} />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={open ? undefined : true}
                inert={open ? undefined : true}
                className={cx('grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
              >
                <div className="overflow-hidden">
                  <p className="max-w-3xl pb-5 leading-relaxed text-muted">{item.answer}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
