import Reveal from './reveal'

export default function Showcase() {
  return (
    <section id="analytics" className="border-t border-slate-900 py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-400">
              Analytics Engine
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Precision metrics without dashboard clutter
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-400">
              Filter by plan tier, geography, or acquisition channel. NebulaSaaS keeps spacing generous and visual hierarchy sharp so you spot trends immediately.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-slate-300">
              {[
                'Sub-second queries across millions of product events',
                'Automatic cohort comparisons and upgrade signals',
                'One-click investor and weekly standup reports',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-500/20 text-xs font-bold text-teal-300">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 shadow-xl shadow-slate-950/40">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Net Revenue Retention', value: '118%', color: 'text-teal-400' },
                { label: 'Trial-to-Paid', value: '24.6%', color: 'text-sky-400' },
                { label: 'Avg. Deal Size', value: '$149', color: 'text-white' },
                { label: 'CAC Payback', value: '4.2 mo', color: 'text-teal-300' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
                >
                  <p className="text-xs text-slate-400">{m.label}</p>
                  <p className={`mt-1.5 text-2xl font-bold ${m.color}`}>{m.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/70 p-5">
              <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
                <span>Weekly Active Teams</span>
                <span className="font-semibold text-teal-400">+12.8%</span>
              </div>
              <div className="flex h-28 items-end gap-2">
                {[42, 55, 48, 66, 72, 60, 85, 78, 92, 88, 96, 100].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className="flex-1 rounded-t bg-gradient-to-t from-sky-600/70 to-teal-300"
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}