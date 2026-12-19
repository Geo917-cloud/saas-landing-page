import './globals.css'

export const metadata = {
  title: 'NebulaSaaS — Modern Tech Startup Analytics',
  description:
    'A pixel-perfect recreation of a modern tech startup landing page, focusing on typography, spacing, and smooth scroll animations.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}