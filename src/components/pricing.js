'use client'

import { useState } from 'react'
import Reveal from './reveal'

const plans = [
  {
    name: 'Starter',
    monthly: 0,
    yearly: 0,
    desc: 'For side projects and early prototypes.',
    features: ['1 workspace', '5k monthly events', 'Core charts', 'Community support'],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Pro',
    monthly: 49,
    yearly: 39,
    desc: 'For growing SaaS teams tracking revenue daily.',
    features: [
      'Unlimited workspaces',
      '1M monthly events',
      'Cohort retention & forecasting',
      'Slack & webhook alerts',
      'Priority support',
    ],
    cta: 'Start 14-Day Trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    monthly: 199,
    yearly: 159,
    desc: 'Security, SSO, and dedicated infrastructure.',
    features: [
      'Custom event volume',
      'SSO & audit logs',
      'Dedicated success manager',
      'Warehouse sync (BigQuery / Postgres)',
      '99.99% SLA',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="border-t border-slate-900 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-400">
              Pricing
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Simple plans that scale with you
            </h2>

            <div className="mt-7 inline-flex items-center rounded-full border border-slate-800 bg-slate-900/70 p-1">
              <button
                onClick={() => setYearly(false)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  !yearly ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setYearly(true)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  yearly ? 'bg-teal-400 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                Yearly (Save 20%)
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <Reveal key={p.name} delay={i * 90}>
                <div
                  className={`flex h-full flex-col rounded-2xl border p-6 sm:p-7 ${
                    p.highlight
                      ? 'border-teal-400/60 bg-gradient-to-b from-teal-500/10 to-slate-900/70 shadow-xl shadow-teal-950/40'
                      : 'border-slate-800 bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">{p.name}</h3>
                    {p.highlight && (
                      <span className="rounded-full bg-teal-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-teal-300">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{p.desc}</p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">${price}</span>
                    <span className="text-sm text-slate-400">/mo</span>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-300">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="mt-0.5 text-teal-400">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#"
                    className={`mt-8 block rounded-xl px-4 py-3 text-center text-sm font-bold transition ${
                      p.highlight
                        ? 'bg-gradient-to-r from-teal-400 to-sky-500 text-slate-950 shadow-lg shadow-teal-500/20 hover:brightness-110'
                        : 'border border-slate-700 bg-slate-950/60 text-slate-200 hover:border-teal-400/50 hover:text-white'
                    }`}
                  >
                    {p.cta}
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}