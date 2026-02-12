import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import Container from './Container'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import { scrollToId } from '../utils/scroll'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[rgb(var(--border))] bg-[rgb(var(--bg))]/75 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-3" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "auto" }); }}>
            <Logo />
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(l.href.replace('#', ''), { updateHash: true })
                }}
                className="text-sm font-semibold text-[rgb(var(--muted))] transition hover:text-[rgb(var(--text))]"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="#contact" className="btn btn-primary hidden md:inline-flex" onClick={(e) => { e.preventDefault(); scrollToId("contact", { updateHash: true }); }}>
              Contact
            </a>

            <button
              className="inline-flex items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--panel))] p-2 shadow-[var(--shadow-2)] transition hover:-translate-y-0.5 md:hidden"
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="md:hidden">
            <div className="mb-4 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--panel))] p-3 shadow-[var(--shadow-2)]">
              <div className="flex flex-col">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      setOpen(false)
                      requestAnimationFrame(() => scrollToId(l.href.replace('#', ''), { updateHash: true }))
                    }}
                    className="rounded-xl px-3 py-2 text-sm font-semibold text-[rgb(var(--muted))] transition hover:bg-[rgb(var(--bg-2))] hover:text-[rgb(var(--text))]"
                  >
                    {l.label}
                  </a>
                ))}
                <a href="#contact" onClick={(e) => { e.preventDefault(); setOpen(false); requestAnimationFrame(() => scrollToId("contact", { updateHash: true })); }} className="mt-2 btn btn-primary">
                  Contact
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  )
}
