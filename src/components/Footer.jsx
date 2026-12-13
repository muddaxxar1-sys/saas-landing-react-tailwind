import { navLinks, sourceUrl } from '../data.js'

const linkClass = 'inline-flex min-h-11 items-center text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-accent'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <p className="font-display text-5xl font-medium tracking-[-0.04em] text-ink sm:text-7xl">Meridian</p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          A fictional product by Muddassar Raza, a front-end developer working with React, Tailwind CSS, WordPress,
          Shopify, and Webflow. This page does not offer a service.
        </p>
        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          <nav aria-label="Footer">
            <h2 className="text-sm font-medium text-ink">On this page</h2>
            <ul className="mt-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-sm font-medium text-ink">Project</h2>
            <ul className="mt-2">
              <li>
                <a href={sourceUrl} className={linkClass} target="_blank" rel="noreferrer noopener">
                  Source on GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`${sourceUrl}/blob/main/LICENSE`} className={linkClass} target="_blank" rel="noreferrer noopener">
                  MIT license
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-medium text-ink">Colophon</h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Set in Fraunces and Outfit. Built with Vite, React, and Tailwind CSS. Dark mode is stored in this browser.
            </p>
          </div>
        </div>
        <p className="mt-12 text-sm text-muted">© {year} Muddassar Raza. Prices and quotes on this page are illustrative.</p>
      </div>
    </footer>
  )
}
