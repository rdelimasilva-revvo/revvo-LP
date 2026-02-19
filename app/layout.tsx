import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Revvo | Infraestrutura Inteligente para Tesouraria',
  description:
    'Revvo automatiza operações de tesouraria com IA e compliance integrados. Trade, Collateral e Insights — tudo em uma plataforma para CFOs que precisam de controle, velocidade e visibilidade.',
  keywords: [
    'tesouraria',
    'CFO',
    'fintech',
    'trade',
    'collateral',
    'IA',
    'regulatory',
    'compliance',
    'capital markets',
  ],
  openGraph: {
    title: 'Revvo | Infraestrutura Inteligente para Tesouraria',
    description:
      'Automatize operações de tesouraria com IA e compliance integrados.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-revvo-accent focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
        >
          Ir para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  )
}
