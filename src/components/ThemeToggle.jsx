import { IconMoon, IconSun } from './Icons.jsx'

export function ThemeToggle({ theme, onToggle }) {
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink"
      aria-pressed={dark}
      aria-label="Dark mode"
      onClick={onToggle}
    >
      {dark ? <IconMoon /> : <IconSun />}
    </button>
  )
}
