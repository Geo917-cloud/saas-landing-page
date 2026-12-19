import Reveal from './reveal'

export default function Hero() {
  return (
    <section className="tech-bg relative overflow-hidden pb-24 pt-32 sm:pt-40">
      <div className="pointer-events-none absolute left-1/2 top-10 h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-teal-500/15 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-teal-300">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
              Analytics & Revenue Intelligence
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
              Modern analytics for{' '}
              <span className="bg-gradient-to-r from-teal-300 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
                high-growth teams
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Understand product usage, subscription revenue, and customer retention in one
              crisp workspace. Built with obsessive attention to typography, spacing, and speed.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#pricing"
                className="w-full rounded-xl bg-gradient-to-r from-teal-400 to-sky-500 px-7 py-3.5 text-center text-sm font-bold text-slate-950 shadow-xl shadow-teal-500/25 transition hover:brightness-110 sm:w-auto"
              >
                Start 14-Day Free Trial
              </a>
              <a
                href="#analytics"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-7 py-3.5 text-center text-sm font-semibold text-slate-200 transition hover:border-teal-400/50 hover:text-white sm:w-auto"
              >
                See Live Demo
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-slate-500">
              <span>No credit card required</span>
              <span>•</span>
              <span>SOC 2 Type II compliant</span>
              <span>•</span>
              <span>99.99% uptime SLA</span>
            </div>
          </div>
        </Reveal>

        {/* Laptop Dashboard Mockup */}
        <Reveal delay={140}>
          <div className="float-slow relative mx-auto mt-16 max-w-5xl">
            <div className="rounded-[24px] border border-slate-700/80 bg-slate-900/90 p-3 shadow-2xl shadow-teal-950/60">
              <div className="overflow-hidden rounded-[16px] border border-slate-800 bg-[#0b1426]">
                {/* Window Bar */}
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    Nebula Analytics — Q4 Growth Overview
                  </span>
                  <span className="rounded-full bg-teal-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-teal-300">
                    Live
                  </span>
                </div>

                {/* Dashboard Content */}
                <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-12">
                  {/* Left Sidebar inside dashboard */}
                  <div className="hidden rounded-xl border border-slate-800 bg-slate-950/50 p-3 md:col-span-2 md:block">
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Workspace
                    </p>
                    <div className="space-y-2 text-xs">
                      <div className="rounded-lg bg-teal-500/15 px-2.5 py-2 font-semibold text-teal-300">
                        Overview
                      </div>
                      <div className="px-2.5 py-2 text-slate-400">Revenue</div>
                      <div className="px-2.5 py-2 text-slate-400">Cohorts</div>
                      <div className="px-2.5 py-2 text-slate-400">Funnels</div>
                      <div className="px-2.5 py-2 text-slate-400">Reports</div>
                    </div>
                  </div>

                  {/* Main Dashboard Area */}
                  <div className="space-y-4 md:col-span-10">
                    {/* Top KPI cards */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        { label: 'MRR', value: '$84,320', change: '+18.4%' },
                        { label: 'Active Users', value: '12,480', change: '+9.2%' },
                        { label: 'Retention', value: '94.8%', change: '+1.6%' },
                        { label: 'Avg. ARPU', value: '$67.50', change: '+4.1%' },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-xl border border-slate-800 bg-slate-950/60 p-3"
                        >
                          <p className="text-[11px] text-slate-400">{kpi.label}</p>
                          <p className="mt-1 text-lg font-bold text-white">{kpi.value}</p>
                          <p className="text-[11px] font-semibold text-teal-400">
                            {kpi.change}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Charts Row */}
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                      {/* Area Wave Chart */}
                      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 lg:col-span-2">
                        <div className="mb-3 flex items-center justify-between">
                          <div>
                            <p className="text-xs font-semibold text-white">
                              Recurring Revenue Growth
                            </p>
                            <p className="text-[11px] text-slate-400">
                              Monthly vs. annual plan mix
                            </p>
                          </div>
                          <div className="flex gap-2 text-[11px]">
                            <span className="rounded bg-teal-500/20 px-2 py-0.5 font-semibold text-teal-300">
                              2026
                            </span>
                            <span className="rounded px-2 py-0.5 text-slate-500">2025</span>
                          </div>
                        </div>

                        <svg viewBox="0 0 520 170" className="h-40 w-full">
                          <defs>
                            <linearGradient id="waveTeal" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.55" />
                              <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.02" />
                            </linearGradient>
                            <linearGradient id="waveCyan" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
                            </linearGradient>
                          </defs>

                          {[30, 70, 110, 150].map((y) => (
                            <line
                              key={y}
                              x1="0"
                              y1={y}
                              x2="520"
                              y2={y}
                              stroke="#1e293b"
                              strokeWidth="1"
                            />
                          ))}

                          {/* Back wave */}
                          <path
                            d="M0,132 C65,88 110,118 160,84 C210,50 250,96 300,62 C350,28 405,72 455,46 C485,30 505,38 520,30 L520,170 L0,170 Z"
                            fill="url(#waveCyan)"
                          />
                          {/* Front teal wave */}
                          <path
                            d="M0,145 C55,115 105,68 155,96 C205,124 245,44 295,68 C345,92 395,34 445,52 C482,65 505,26 520,22 L520,170 L0,170 Z"
                            fill="url(#waveTeal)"
                          />
                          <path
                            d="M0,145 C55,115 105,68 155,96 C205,124 245,44 295,68 C345,92 395,34 445,52 C482,65 505,26 520,22"
                            fill="none"
                            stroke="#2dd4bf"
                            strokeWidth="3"
                          />
                        </svg>
                      </div>

                      {/* Right side bars + donut */}
                      <div className="flex flex-col gap-4">
                        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                          <p className="text-xs font-semibold text-white">
                            Active Subscriptions
                          </p>
                          <div className="mt-3 flex h-16 items-end gap-1.5">
                            {[38, 55, 46, 70, 58, 82, 76, 94].map((h, i) => (
                              <span
                                key={i}
                                style={{ height: `${h}%` }}
                                className="flex-1 rounded-t bg-gradient-to-t from-sky-600 to-teal-300"
                              />
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                          <svg viewBox="0 0 36 36" className="h-14 w-14 -rotate-90 shrink-0">
                            <circle
                              cx="18"
                              cy="18"
                              r="15.9"
                              fill="none"
                              stroke="#1e293b"
                              strokeWidth="4"
                            />
                            <circle
                              cx="18"
                              cy="18"
                              r="15.9"
                              fill="none"
                              stroke="#2dd4bf"
                              strokeWidth="4"
                              strokeDasharray="68 32"
                              strokeLinecap="round"
                            />
                            <circle
                              cx="18"
                              cy="18"
                              r="15.9"
                              fill="none"
                              stroke="#38bdf8"
                              strokeWidth="4"
                              strokeDasharray="20 80"
                              strokeDashoffset="-68"
                              strokeLinecap="round"
                            />
                          </svg>
                          <div>
                            <p className="text-[11px] text-slate-400">Plan Mix</p>
                            <p className="text-sm font-bold text-white">Pro 68%</p>
                            <p className="text-[11px] text-teal-400">Enterprise 20%</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}