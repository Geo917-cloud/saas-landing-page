export default function Footer() {
  return (
    <footer className="border-t border-slate-900 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-400 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} NebulaSaaS. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#platform" className="transition hover:text-teal-400">
            Platform
          </a>
          <a href="#pricing" className="transition hover:text-teal-400">
            Pricing
          </a>
          <a href="#testimonials" className="transition hover:text-teal-400">
            Customers
          </a>
        </div>
      </div>
    </footer>
  )
}