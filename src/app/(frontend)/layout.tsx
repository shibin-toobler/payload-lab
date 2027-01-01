import { Bricolage_Grotesque } from 'next/font/google'
import Link from 'next/link'
import React from 'react'
import './styles.css'

const font = Bricolage_Grotesque({ subsets: ['latin'] })

export const metadata = {
  description: 'A small test site built with Next.js and Payload.',
  title: {
    default: 'Payload Lab',
    template: '%s | Payload Lab',
  },
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" className={font.className}>
      <body>
        <header className="site-header">
          <div className="container">
            <Link href="/" className="site-name">
              Payload Lab
            </Link>
            <nav className="site-nav" aria-label="Main">
              <Link href="/about">About</Link>
              <Link href="/blog">Blog</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container">Built with Next.js and Payload.</div>
        </footer>
      </body>
    </html>
  )
}
