import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { navLinks } from '../data.js'
import { cx } from '../cx.js'
import { IconClose, IconMenu, Mark } from './Icons.jsx'
import { Button } from './Button.jsx'
import { ThemeToggle } from './ThemeToggle.jsx'
import { useTheme } from '../hooks/useTheme.js'

export function Navbar({ open, setOpen }) {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  const panelRef = useRef(null)
  const menuButtonRef = useRef(null)
  const restoreFocus = useRef(true)

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 8
      setScrolled((prev) => (prev === next ? prev : next))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (media.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [setOpen])

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    const menuButton = menuButtonRef.current
    document.body.style.overflow = 'hidden'

    const focusable = () => {
      const headerItems = headerRef.current
        ? [...headerRef.current.querySelectorAll('a[href], button:not([disabled])')]
        : []
      const panelItems = panelRef.current
        ? [...panelRef.current.querySelectorAll('a[href], button:not([disabled])')]
        : []
      return [...headerItems, ...panelItems].filter((node) => node.getClientRects().length > 0)
    }

    const items = focusable()
    const firstPanelLink = panelRef.current?.querySelector('a[href]')
    ;(firstPanelLink ?? items[0])?.focus()

    function onKey(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const list = focusable()
      if (list.length === 0) return
      const first = list[0]
      const last = list[list.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
      if (restoreFocus.current) menuButton?.focus()
      restoreFocus.current = true
    }
  }, [open, setOpen])

  function goTo(event) {
    const href = event.currentTarget.getAttribute('href')
    if (!href?.startsWith('#')) return
    const target = document.querySelector(href)
    restoreFocus.current = false
    setOpen(false)
    if (!target) return
    event.preventDefault()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    window.history.pushState(null, '', href)
  }

  return (
    <header
      id="top"
      ref={headerRef}
      tabIndex={-1}
      className={cx(
        'sticky top-0 z-50 border-b outline-none backdrop-blur-md',
        scrolled || open ? 'border-line bg-canvas' : 'border-transparent bg-canvas/85',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 text-ink" onClick={() => setOpen(false)}>
          <Mark className="size-8" />
          <span className="font-display text-xl font-medium tracking-tight">Meridian</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center px-3 text-sm text-muted hover:text-ink hover:underline hover:underline-offset-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <Button href="#pricing" className="hidden md:inline-flex">
            View pricing
          </Button>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {createPortal(
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className={cx('scrim fixed inset-x-0 bottom-0 top-16 z-30 md:hidden', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
          />
          <div
            id="mobile-menu"
            ref={panelRef}
            className={cx(
              'fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-canvas px-5 py-8 md:hidden',
              open ? 'visible opacity-100' : 'invisible opacity-0',
            )}
            {...(open
              ? { role: 'dialog', 'aria-modal': true, 'aria-label': 'Primary' }
              : { inert: true, 'aria-hidden': true })}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={goTo}
                      className="flex min-h-12 items-center font-display text-3xl font-medium tracking-tight text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <Button href="#pricing" className="mt-6 w-full" onClick={goTo}>
              View pricing
            </Button>
            <p className="mt-8 text-sm text-muted">Fictional product. Nothing here is billed or tracked.</p>
          </div>
        </>,
        document.body,
      )}
    </header>
  )
}
