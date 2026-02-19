'use client'

import Link from 'next/link'
import Image from 'next/image'

const footerLinks = [
  {
    title: 'Produtos',
    links: [
      { label: 'Revvo Trade', href: '/produtos/trade' },
      { label: 'Revvo Collateral', href: '/produtos/collateral' },
      { label: 'Revvo Insights', href: '/produtos/insights' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Para CFOs', href: '/#para-cfo' },
      { label: 'Como funciona', href: '/#como-funciona' },
      { label: 'Regulatory', href: '/#plataforma' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre nós', href: '#' },
      { label: 'Carreiras', href: '#' },
      { label: 'Contato', href: '/#contato' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Termos de uso', href: '#' },
      { label: 'Política de privacidade', href: '#' },
      { label: 'Preferências de cookies', href: '#' },
    ],
  },
]

const bottomLinks = [
  { label: 'Termos de uso', href: '#' },
  { label: 'Política de privacidade', href: '#' },
  { label: 'Cookies', href: '#' },
  { label: 'Regulatório', href: '#' },
  { label: 'Preferências de cookies', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-revvo-deep border-t border-revvo-border/30">
      <div className="section-container py-12 sm:py-16 lg:py-20">
        {/* Main grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo-revvo.svg"
                alt="Revvo"
                width={119}
                height={32}
                className="h-7 sm:h-8 w-auto"
              />
            </Link>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-6 sm:mt-8 leading-tight">
              Operação complexa.
              <br />
              Gestão simples e{' '}
              <span className="gradient-text">segura.</span>
            </h2>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-6 sm:mt-8">
              <a
                href="#"
                className="w-11 h-11 rounded-lg bg-white/10 hover:bg-revvo-accent/20 flex items-center justify-center text-revvo-text-secondary hover:text-revvo-accent transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-11 h-11 rounded-lg bg-white/10 hover:bg-revvo-accent/20 flex items-center justify-center text-revvo-text-secondary hover:text-revvo-accent transition-all duration-200"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm sm:text-base font-bold text-white mb-4 sm:mb-5">
                {column.title}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href === '#' ? (
                      <span
                        className="text-sm text-revvo-text-muted/50 cursor-default"
                        title="Em breve"
                      >
                        {link.label}
                      </span>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-revvo-text-secondary hover:text-revvo-accent transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-revvo-border/30 mt-10 sm:mt-14 pt-6 sm:pt-8 flex flex-col items-start sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-revvo-text-muted">
            Copyright &copy; {new Date().getFullYear()} Revvo &mdash; Todos os direitos reservados
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2 sm:gap-x-6 sm:gap-y-2 text-sm">
            {bottomLinks.map((link) =>
              link.href === '#' ? (
                <span
                  key={link.label}
                  className="text-revvo-text-muted/50 cursor-default"
                  title="Em breve"
                >
                  {link.label}
                </span>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-revvo-text-muted hover:text-revvo-accent transition-colors duration-200"
                >
                  {link.label}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
