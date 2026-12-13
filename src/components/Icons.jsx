export function IconMenu({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function IconClose({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function IconSun({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="3.25" />
      <path strokeLinecap="round" d="M12 3.5V5.2M12 18.8V20.5M4.8 4.8l1.2 1.2M18 18l1.2 1.2M3.5 12H5.2M18.8 12h1.7M4.8 19.2 6 18M18 6l1.2-1.2" />
    </svg>
  )
}

export function IconMoon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.2 14.2A6.2 6.2 0 0 1 9.8 7.8 5.2 5.2 0 1 0 16.2 14.2z" />
    </svg>
  )
}

export function IconCheck({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5 9.2 17 19 7" />
    </svg>
  )
}

export function IconChevron({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  )
}

const featurePaths = {
  funnel: 'M4 5h16M7 10h10M10 15h4M12 15v4',
  grid: 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',
  note: 'M7 4.5h7l4 4V19.5H7zM14 4.5V9h4.5M9 13h6M9 16.5h4',
  bell: 'M6.5 16.5h11l-1.2-2V11a4.3 4.3 0 0 0-8.6 0v3.5zM10 18.5a2 2 0 0 0 4 0',
  people: 'M9 11.5a2.6 2.6 0 1 0-2.6-2.6A2.6 2.6 0 0 0 9 11.5zM16.2 12a2.2 2.2 0 1 0-2.2-2.2 2.2 2.2 0 0 0 2.2 2.2zM4.2 18.2c.6-2 2.4-3 4.8-3s4.2 1 4.8 3M13.2 15.4c1.6-.2 3 .4 3.8 2',
  export: 'M12 4.5v9M8.5 8 12 4.5 15.5 8M5.5 14.5v4h13v-4',
}

export function FeatureIcon({ name, className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d={featurePaths[name]} />
    </svg>
  )
}

export function Mark({ className = 'size-8' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path d="M7 22.5c2.3-7.2 5-10.4 9-10.4s6.7 3.2 9 10.4" fill="none" stroke="var(--m-canvas)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16" cy="12" r="1.35" fill="var(--m-canvas)" />
    </svg>
  )
}
