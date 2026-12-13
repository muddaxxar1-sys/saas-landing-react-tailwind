function Mark({ children, wide = false }) {
  return (
    <svg viewBox={wide ? '0 0 132 40' : '0 0 40 40'} className={wide ? 'h-10 w-[7.5rem] shrink-0 text-muted' : 'size-10 shrink-0 text-muted'} aria-hidden="true">
      {children}
    </svg>
  )
}

function Marks() {
  return (
    <>
      <Mark>
        <circle cx="20" cy="20" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="20" cy="20" r="2" fill="currentColor" />
      </Mark>
      <Mark wide>
        <rect x="2" y="8" width="22" height="22" rx="6" fill="currentColor" />
        <path d="M34 14h90M34 20h72M34 26h54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </Mark>
      <Mark>
        <path d="M20 6 33 20 20 34 7 20Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </Mark>
      <Mark wide>
        <path d="M6 30c8-16 16-16 24 0s16 16 24 0 16-16 24 0 16 16 24 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </Mark>
      <Mark>
        <rect x="7" y="7" width="16" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <rect x="17" y="17" width="16" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </Mark>
      <Mark wide>
        <circle cx="16" cy="20" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="30" cy="20" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M46 14h78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M46 26h58" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </Mark>
    </>
  )
}

export function LogoStrip() {
  return (
    <section id="logos" aria-labelledby="logos-title" tabIndex={-1} className="scroll-mt-24 py-16 outline-none sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="font-display text-sm italic text-accent">02 / Layout</p>
        <h2 id="logos-title" className="mt-3 max-w-2xl font-display text-4xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">
          Marks for the logo row
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          These shapes show how a strip of logos would sit. They are not companies, clients, or partners.
        </p>
      </div>
      <div className="marquee-viewport mt-10">
        <div className="marquee-track items-center" aria-hidden="true">
          <div className="flex shrink-0 items-center gap-16 pr-16">
            <Marks />
          </div>
          <div className="marquee-duplicate flex shrink-0 items-center gap-16 pr-16">
            <Marks />
          </div>
        </div>
      </div>
    </section>
  )
}
