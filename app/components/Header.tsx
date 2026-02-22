'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

const productSubItems = [
  { label: 'Revvo Trade', href: '/produtos/trade' },
  { label: 'Revvo Collateral', href: '/produtos/collateral' },
  { label: 'Revvo Insights', href: '/produtos/insights' },
  { label: 'Revvo Regulatory', href: '/produtos/regulatory' },
]

const navItems = [
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Duplicata', href: '/duplicata' },
  { label: 'Para CFOs', href: '#para-cfo' },
  { label: 'Blog', href: '/blog' },
]

const productNavItems = [
  { label: 'Voltar ao início', href: '/' },
  { label: 'Contato', href: '/#contato' },
]

export default function Header({ variant = 'home' }: { variant?: 'home' | 'product' }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const items = variant === 'product' ? productNavItems : navItems

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-revvo-dark transition-all duration-300 ${
        scrolled
          ? 'shadow-lg shadow-black/20 border-b border-revvo-border/30'
          : 'border-b border-transparent'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <Image
              src="/logo-revvo.svg"
              alt="Revvo"
              width={119}
              height={32}
              className="h-7 sm:h-8 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Produtos dropdown — only on home */}
            {variant === 'home' && (
              <div ref={dropdownRef} className="relative">
                <button
                  onMouseEnter={() => setProductsOpen(true)}
                  onClick={() => setProductsOpen(!productsOpen)}
                  aria-haspopup="true"
                  aria-expanded={productsOpen}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-revvo-text-secondary hover:text-white hover:bg-white/5 transition-all duration-200"
                >
                  Produtos
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <AnimatePresence>
                  {productsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      onMouseEnter={() => setProductsOpen(true)}
                      onMouseLeave={() => setProductsOpen(false)}
                      role="menu"
                      className="absolute top-full left-0 mt-1 w-56 bg-revvo-card border border-revvo-border/40 rounded-xl shadow-xl shadow-black/30 overflow-hidden"
                    >
                      {productSubItems.map((sub) => {
                        const Tag = sub.href.startsWith('/') ? Link : 'a'
                        return (
                          <Tag
                            key={sub.href}
                            href={sub.href}
                            role="menuitem"
                            onClick={() => setProductsOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 text-sm text-revvo-text-secondary hover:text-white hover:bg-white/5 transition-all duration-150"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-revvo-green/50 flex-shrink-0" />
                            {sub.label}
                          </Tag>
                        )
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {items.map((item) => {
              const NavTag = item.href.startsWith('/') ? Link : 'a'
              return (
                <NavTag
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-revvo-text-secondary hover:text-white hover:bg-white/5 transition-all duration-200"
                >
                  {item.label}
                </NavTag>
              )
            })}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/portal"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-revvo-text-secondary border border-revvo-border/40 rounded-lg hover:text-white hover:bg-white/5 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              Documentação
            </Link>
            <a
              href={variant === 'product' ? '/#contato' : '#contato'}
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold bg-revvo-accent hover:bg-revvo-accent/90 text-white rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-revvo-accent/25"
            >
              Falar com um especialista
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-revvo-text-secondary hover:text-white transition-colors"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-revvo-dark border-b border-revvo-border/30"
          >
            <nav className="section-container py-4 flex flex-col gap-1">
              {/* Mobile Produtos accordion — only on home */}
              {variant === 'home' && (
                <>
                  <button
                    onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                    aria-expanded={mobileProductsOpen}
                    className="flex items-center justify-between text-base text-revvo-text-secondary hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-all w-full text-left"
                  >
                    Produtos
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {mobileProductsOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        {productSubItems.map((sub) => {
                          const Tag = sub.href.startsWith('/') ? Link : 'a'
                          return (
                            <Tag
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-3 text-sm text-revvo-text-muted hover:text-white px-8 py-2.5 transition-all"
                            >
                              <span className="w-1 h-1 rounded-full bg-revvo-green/50" />
                              {sub.label}
                            </Tag>
                          )
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}

              {items.map((item) => {
                const NavTag = item.href.startsWith('/') ? Link : 'a'
                return (
                  <NavTag
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-base text-revvo-text-secondary hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-all"
                  >
                    {item.label}
                  </NavTag>
                )
              })}
              <Link
                href="/portal"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 text-base text-revvo-text-secondary hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-all"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
                Documentação
              </Link>
              <a
                href={variant === 'product' ? '/#contato' : '#contato'}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-6 py-3 text-base font-semibold bg-revvo-accent text-white rounded-lg mt-2"
              >
                Falar com um especialista
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
