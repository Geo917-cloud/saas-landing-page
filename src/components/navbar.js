'use client'

import { useState } from 'react'

const links = [
  { label: 'Platform', href: '#platform' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Customers', href: '#testimonials' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/70 bg-[#060d1a]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-400 to-sky-500 font-extrabold text-slate-950 shadow-lg shadow-teal-500/25">
            N
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Nebula<span className="text-teal-400">SaaS</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-teal-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href="#pricing"
            className="text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Sign in
          </a>
          <a
            href="#pricing"
            className="rounded-lg bg-gradient-to-r from-teal-400 to-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition hover:brightness-110"
          >
            Start Free
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/60 p-2 text-slate-300 md:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-[#060d1a] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-300 hover:text-teal-300"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-gradient-to-r from-teal-400 to-sky-500 px-4 py-2.5 text-center text-sm font-semibold text-slate-950"
            >
              Start Free
            </a>
          </div>
        </div>
      )}
    </header>
  )
}