const funnelSteps = [
  ['Visit', '100%'],
  ['Activate', '64%'],
  ['Invite', '41%'],
  ['Return', '28%'],
]

export function ProductMock() {
  return (
    <figure className="relative">
      <div aria-hidden="true" className="hero-mock overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[var(--m-shadow)]">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-sand" />
          <span className="size-2.5 rounded-full bg-accent" />
          <span className="size-2.5 rounded-full bg-line" />
          <p className="ml-2 text-xs text-muted">Overview · Sample week</p>
          <p className="ml-auto rounded-full bg-wash px-2 py-1 text-[11px] font-medium text-accent">Sample</p>
        </div>
        <div className="grid grid-cols-[4.75rem_1fr] sm:grid-cols-[7.5rem_1fr]">
          <div className="space-y-1 border-r border-line p-3 text-[11px] text-muted">
            <p className="rounded-lg bg-wash px-2 py-1.5 font-medium text-ink">Overview</p>
            <p className="px-2 py-1.5">Funnels</p>
            <p className="px-2 py-1.5">Retention</p>
            <p className="px-2 py-1.5">Notes</p>
          </div>
          <div className="min-w-0 p-4 sm:p-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs text-muted">Active in sample</p>
                <p className="font-display text-3xl font-medium tabular-nums tracking-tight text-ink">12,480</p>
              </div>
              <p className="text-xs text-muted">7-day sample</p>
            </div>
            <svg viewBox="0 0 360 132" className="mt-3 h-28 w-full">
              <line x1="0" x2="360" y1="36" y2="36" stroke="var(--m-line)" />
              <line x1="0" x2="360" y1="72" y2="72" stroke="var(--m-line)" />
              <line x1="0" x2="360" y1="108" y2="108" stroke="var(--m-line)" />
              <path
                d="M0 98 C 40 92, 70 78, 104 80 S 168 46, 214 52 S 286 24, 360 30 V 132 H 0 Z"
                fill="url(#meridian-area)"
              />
              <path
                d="M0 98 C 40 92, 70 78, 104 80 S 168 46, 214 52 S 286 24, 360 30"
                fill="none"
                stroke="var(--m-accent)"
                strokeWidth="2.25"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="meridian-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--m-accent)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--m-accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
              {funnelSteps.map(([label, value]) => (
                <li key={label} className="rounded-xl bg-canvas px-2 py-2">
                  <span className="block text-muted">{label}</span>
                  <span className="mt-1 block font-medium tabular-nums text-ink">{value}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 rounded-xl border border-line bg-canvas px-3 py-2 text-xs">
              <p className="font-medium text-ink">Note · Invite step</p>
              <p className="mt-1 text-muted">Sample annotation sitting beside the chart.</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">
        Sample interface. The figures are decorative.
      </figcaption>
    </figure>
  )
}
