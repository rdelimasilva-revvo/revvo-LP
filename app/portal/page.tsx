'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Portal() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 sm:px-10 py-5 border-b border-revvo-border/20">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo-revvo.svg"
            alt="Revvo"
            width={119}
            height={32}
            className="h-7 sm:h-8 w-auto"
          />
        </Link>
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-revvo-text-secondary hover:text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Voltar ao site
        </Link>
      </header>

      {/* Login form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          {/* Heading */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-revvo-accent/10 border border-revvo-accent/20 flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7 text-revvo-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Área do cliente</h1>
            <p className="text-sm text-revvo-text-secondary">
              Acesse a documentação e os recursos da plataforma.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-revvo-text-secondary mb-1.5">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@empresa.com"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-lg bg-revvo-card/60 border border-revvo-border text-white placeholder:text-revvo-text-muted text-sm focus:outline-none focus:ring-2 focus:ring-revvo-accent/50 focus:border-revvo-accent/50 transition-all"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-revvo-text-secondary mb-1.5">
                Senha
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full px-4 py-3 rounded-lg bg-revvo-card/60 border border-revvo-border text-white placeholder:text-revvo-text-muted text-sm focus:outline-none focus:ring-2 focus:ring-revvo-accent/50 focus:border-revvo-accent/50 transition-all"
                required
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-revvo-border bg-revvo-card/60 accent-revvo-accent"
                />
                <span className="text-sm text-revvo-text-secondary">Lembrar de mim</span>
              </label>
              <button
                type="button"
                className="text-sm text-revvo-accent hover:text-revvo-accent/80 transition-colors"
              >
                Esqueceu a senha?
              </button>
            </div>

            <button
              type="submit"
              className="w-full btn-primary justify-center mt-2"
            >
              Entrar
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </form>

          {/* Footer link */}
          <p className="text-center text-xs text-revvo-text-muted mt-8">
            Ainda não tem acesso?{' '}
            <a
              href="/#contato"
              className="text-revvo-accent hover:text-revvo-accent/80 transition-colors"
            >
              Fale com um especialista
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
