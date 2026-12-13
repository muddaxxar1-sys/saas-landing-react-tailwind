import { cx } from '../cx.js'

const variants = {
  primary: 'bg-ink text-canvas hover:opacity-90',
  ghost: 'border border-line bg-surface text-ink hover:border-ink',
  accent: 'bg-accent text-accent-ink hover:opacity-90',
  inverse: 'bg-feature-ink text-feature hover:opacity-90',
}

export function Button({ href, variant = 'primary', className = '', children, ...props }) {
  const hasDisplay = className.includes('inline-flex') || className.includes('flex')
  const classes = cx(
    'min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-medium motion-safe:transition-opacity',
    hasDisplay ? '' : 'inline-flex',
    variants[variant],
    className,
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
