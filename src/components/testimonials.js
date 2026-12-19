import Reveal from './reveal'

const testimonials = [
  {
    quote:
      'We replaced three spreadsheets and a legacy BI tool with NebulaSaaS. Our Monday revenue reviews now take ten minutes flat.',
    name: 'Amina Wanjiku',
    role: 'Head of Growth, Paystackly',
  },
  {
    quote:
      'The typography and layout are remarkably clean. Even non-technical founders actually enjoy opening the analytics dashboard.',
    name: 'David Kimani',
    role: 'CTO, FinTrack Africa',
  },
  {
    quote:
      'Cohort retention and anomaly alerts caught a pricing leak that saved us over $12k in a single month.',
    name: 'Sarah Otieno',
    role: 'Product Lead, CloudPesa',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-slate-900 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-400">
              Customers
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trusted by modern product teams
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <p className="text-sm leading-relaxed text-slate-300">“{t.quote}”</p>
                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}