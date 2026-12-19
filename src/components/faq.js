'use client'

import { useState } from 'react'
import Reveal from './reveal'

const faqs = [
  {
    q: 'Can I self-host NebulaSaaS?',
    a: 'Yes. The Enterprise plan includes a Docker deployment guide and dedicated support for self-hosted environments.',
  },
  {
    q: 'How fast is the initial setup?',
    a: 'Connect Stripe or upload a CSV and your first dashboard renders in under two minutes.',
  },
  {
    q: 'Do you offer a free tier?',
    a: 'Yes. The Starter plan is free forever for up to 5,000 monthly tracked events.',
  },
  {
    q: 'Is my billing data secure?',
    a: 'All data is encrypted in transit and at rest. We never store raw card details—only tokenized IDs from Stripe.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="border-t border-slate-900 py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-400">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <Reveal key={item.q} delay={idx * 60}>
                <div className="rounded-xl border border-slate-800 bg-slate-900/40">
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-white">{item.q}</span>
                    <span className="text-lg leading-none text-teal-400">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-800 px-5 py-4 text-sm leading-relaxed text-slate-400">
                      {item.a}
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}