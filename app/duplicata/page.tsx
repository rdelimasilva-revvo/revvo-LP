'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Header from '../components/Header'
import CtaForm from '../components/CtaForm'
import Footer from '../components/Footer'


const benefits = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'Lastro regulatório nativo',
    description:
      'Escrituração, registro e domicílio bancário integrados ao fluxo operacional — sem processos manuais adicionais.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
    title: 'Integração direta ao ERP',
    description:
      'API e mensageria conectam a emissão de duplicatas ao sistema que sua empresa já usa, sem jornada paralela.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Liquidez acelerada',
    description:
      'Duplicatas escriturais com registro automático viabilizam antecipação de recebíveis com menor spread e maior velocidade.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Visibilidade total',
    description:
      'Acompanhe em tempo real o status de cada duplicata — da emissão ao pagamento — com trilha de auditoria completa.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
      </svg>
    ),
    title: 'Compliance automático',
    description:
      'Regras regulatórias aplicadas automaticamente a cada operação — sem depender de conferência manual ou consultoria externa.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
    title: 'Conexão com registradoras',
    description:
      'Integração nativa com registradoras autorizadas pelo Banco Central para registro e validação automática das duplicatas.',
  },
]

function SectionFade({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function DuplicataPage() {
  return (
    <>
      <Header variant="product" />
      <main id="main-content">
        {/* Hero */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-hero-glow" />
          <div className="relative z-10 pt-28 sm:pt-36 pb-16 sm:pb-20 px-6 sm:px-10 lg:px-16 xl:px-24">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="mb-6"
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-revvo-green/30 bg-revvo-green/10 text-revvo-green text-xs sm:text-sm font-semibold tracking-wide uppercase">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-revvo-green opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-revvo-green" />
                  </span>
                  Novo marco regulatório 2026
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight leading-[1.15] mb-4 sm:mb-6"
              >
                Duplicata Escritural:{' '}
                <span className="gradient-text">sua empresa está pronta?</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm sm:text-base lg:text-lg text-revvo-text-secondary max-w-2xl mb-8 sm:mb-10"
              >
                A partir de 2026, toda duplicata mercantil e de prestação de serviços deverá ser emitida em formato escritural, com registro obrigatório em registradoras autorizadas. A Revvo entrega a infraestrutura completa para essa transição.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4"
              >
                <a href="#contato" className="btn-primary w-full sm:w-auto">
                  Falar com um especialista
                  <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a href="#beneficios" className="btn-secondary w-full sm:w-auto">
                  Ver benefícios
                </a>
              </motion.div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-revvo-dark to-transparent" />
        </section>

        {/* O que é */}
        <section className="relative py-12 sm:py-16 lg:py-24">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-revvo-navy/20 to-transparent" />
          <div className="section-container relative">
            <div className="max-w-3xl mx-auto text-center">
              <SectionFade>
                <span className="section-badge mb-4 inline-block">O que muda</span>
              </SectionFade>
              <SectionFade delay={0.1}>
                <h2 className="section-title mb-4">
                  O fim da duplicata em papel.{' '}
                  <span className="gradient-text">O início da escritural.</span>
                </h2>
              </SectionFade>
              <SectionFade delay={0.2}>
                <p className="text-sm sm:text-base lg:text-lg text-revvo-text-secondary leading-relaxed max-w-2xl mx-auto">
                  A duplicata escritural substitui o título físico por um registro digital com validade jurídica, rastreável e integrado ao sistema financeiro. Isso significa emissão automatizada, registro obrigatório em registradora, e compliance embutido na operação — não como camada adicional.
                </p>
              </SectionFade>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="relative py-12 sm:py-16 lg:py-24">
          <div className="section-container relative">
            <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
              <SectionFade>
                <span className="section-badge mb-4 inline-block">Linha do tempo</span>
              </SectionFade>
              <SectionFade delay={0.1}>
                <h2 className="section-title mb-4">
                  O caminho até a{' '}
                  <span className="gradient-text">obrigatoriedade.</span>
                </h2>
              </SectionFade>
            </div>

            <SectionFade delay={0.2}>
              {/* Desktop horizontal timeline */}
              <div className="hidden lg:block relative max-w-5xl mx-auto">
                <div className="glass-card-static p-8 xl:p-10 overflow-hidden">

                  {/* Labels above the line */}
                  <div className="relative flex items-end mb-3" style={{ paddingLeft: '0%' }}>
                    {/* 05/2025 label */}
                    <div className="absolute left-[2%] text-left">
                      <p className="text-xs text-revvo-text-muted leading-tight">
                        <span className="font-bold text-revvo-text-secondary">Início:</span> Testes
                      </p>
                      <p className="text-xs text-revvo-text-muted">homologatórios</p>
                    </div>
                    {/* 03/2026 label */}
                    <div className="absolute left-[22%] text-left">
                      <p className="text-xs text-revvo-text-muted leading-tight">
                        Empresas
                      </p>
                      <p className="text-xs text-revvo-text-muted">
                        <span className="font-bold text-white">podem</span> escriturar
                      </p>
                    </div>
                    {/* 11/2026 label */}
                    <div className="absolute left-[46%] text-left">
                      <p className="text-xs text-revvo-text-muted leading-tight">
                        Empresas
                      </p>
                      <p className="text-xs text-revvo-text-muted">
                        <span className="font-bold text-red-400">devem</span> escriturar
                      </p>
                    </div>
                  </div>

                  {/* Date badges */}
                  <div className="relative flex items-center mb-4 h-8">
                    <div className="absolute left-[2%]">
                      <span className="text-lg xl:text-xl font-bold text-white">05/2025</span>
                    </div>
                    <div className="absolute left-[22%]">
                      <span className="inline-block px-3 py-1 rounded-md bg-amber-400/15 border border-amber-400/30 text-sm font-bold text-amber-300">03/2026</span>
                    </div>
                    <div className="absolute left-[46%]">
                      <span className="inline-block px-3 py-1 rounded-md bg-red-400/15 border border-red-400/30 text-sm font-bold text-red-300">11/2026</span>
                    </div>
                    <div className="absolute left-[70%]">
                      <span className="text-lg xl:text-xl font-bold text-white">04/2027</span>
                    </div>
                    <div className="absolute left-[88%]">
                      <span className="text-lg xl:text-xl font-bold text-white">10/2027</span>
                    </div>
                  </div>

                  {/* Fat labels (small) */}
                  <div className="relative h-5 mb-2">
                    <div className="absolute left-[46%]">
                      <span className="text-[11px] font-semibold text-revvo-text-muted">Fat {'>'} 300M</span>
                    </div>
                    <div className="absolute left-[70%]">
                      <span className="text-[11px] font-semibold text-revvo-text-muted">Fat {'>'} 50M</span>
                    </div>
                    <div className="absolute left-[88%]">
                      <span className="text-[11px] font-semibold text-revvo-text-muted">Fat {'>'} 4,8M</span>
                    </div>
                  </div>

                  {/* THE LINE */}
                  <div className="relative h-5 flex items-center">
                    {/* Dark segment (05/2025 -> 11/2026) */}
                    <div className="absolute left-[2%] right-[54%] h-[3px] bg-revvo-border rounded-full" />
                    {/* Green segment (11/2026 -> end) */}
                    <div className="absolute left-[46%] right-0 h-[3px] bg-gradient-to-r from-revvo-green to-revvo-green/80 rounded-full" />
                    {/* Arrow tip */}
                    <div className="absolute right-0 translate-x-0">
                      <svg className="w-4 h-4 text-revvo-green/80" viewBox="0 0 12 12" fill="currentColor">
                        <path d="M2 1 L10 6 L2 11 Z" />
                      </svg>
                    </div>

                    {/* Dots */}
                    {/* 05/2025 — hollow */}
                    <div className="absolute left-[2%] -translate-x-1/2 w-4 h-4 rounded-full border-[3px] border-revvo-border bg-revvo-deep" />
                    {/* 03/2026 — hollow */}
                    <div className="absolute left-[22%] -translate-x-1/2 w-4 h-4 rounded-full border-[3px] border-revvo-border bg-revvo-deep" />
                    {/* 11/2026 — green filled (Go Live) */}
                    <div className="absolute left-[46%] -translate-x-1/2 w-5 h-5 rounded-full border-[3px] border-revvo-deep bg-revvo-green shadow-[0_0_10px_rgba(33,221,174,0.4)]" />
                    {/* 04/2027 — green filled */}
                    <div className="absolute left-[70%] -translate-x-1/2 w-5 h-5 rounded-full border-[3px] border-revvo-deep bg-revvo-green shadow-[0_0_10px_rgba(33,221,174,0.4)]" />
                    {/* 10/2027 — green filled */}
                    <div className="absolute left-[88%] -translate-x-1/2 w-5 h-5 rounded-full border-[3px] border-revvo-deep bg-revvo-green shadow-[0_0_10px_rgba(33,221,174,0.4)]" />
                  </div>

                  {/* "Funcionalidades restritas" pill on the dark segment */}
                  <div className="relative h-8 mt-2">
                    <div className="absolute left-[12%] right-[56%] flex items-center justify-center">
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-revvo-card border border-revvo-border/60 text-[11px] font-semibold text-revvo-text-secondary whitespace-nowrap">
                        Funcionalidades restritas
                      </span>
                    </div>
                  </div>

                  {/* Below the line labels */}
                  <div className="relative h-10 mt-1">
                    <div className="absolute left-[22%] text-left">
                      <p className="text-xs text-revvo-text-muted">
                        <span className="font-bold text-revvo-text-secondary">Fim:</span> Testes
                      </p>
                      <p className="text-xs text-revvo-text-muted">homologatórios</p>
                    </div>
                    <div className="absolute left-[46%]">
                      <span className="inline-block px-3 py-1 rounded-md bg-revvo-green/15 border border-revvo-green/30 text-xs font-bold text-revvo-green">
                        Go Live
                      </span>
                    </div>
                  </div>

                  {/* 12 meses bar */}
                  <div className="relative mt-6 pt-4 border-t border-revvo-border/20">
                    <div className="flex items-center max-w-[52%]">
                      {/* Arrow left */}
                      <svg className="w-4 h-4 text-revvo-accent/60 flex-shrink-0" viewBox="0 0 12 12" fill="currentColor">
                        <path d="M10 1 L2 6 L10 11 Z" />
                      </svg>
                      <div className="flex-1 h-8 mx-1 rounded-full bg-revvo-accent/10 border border-revvo-accent/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-revvo-accent">
                          12 meses para o Go Live
                        </span>
                      </div>
                      <div className="w-3 h-3 rounded-full bg-revvo-border flex-shrink-0" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile / Tablet vertical timeline */}
              <div className="lg:hidden max-w-md mx-auto">
                <div className="relative pl-8">
                  {/* Vertical line */}
                  <div className="absolute left-[11px] top-2 bottom-2 w-[3px] rounded-full overflow-hidden">
                    <div className="h-[40%] bg-revvo-border" />
                    <div className="h-[60%] bg-gradient-to-b from-revvo-green to-revvo-green/70" />
                  </div>

                  <div className="space-y-8">
                    {/* 05/2025 */}
                    <div className="relative">
                      <div className="absolute -left-8 top-1 w-4 h-4 rounded-full border-[3px] border-revvo-border bg-revvo-deep" />
                      <span className="text-lg font-bold text-white">05/2025</span>
                      <p className="text-sm text-revvo-text-secondary mt-1">
                        <span className="font-bold text-revvo-text-primary">Início:</span> Testes homologatórios
                      </p>
                    </div>

                    {/* 03/2026 */}
                    <div className="relative">
                      <div className="absolute -left-8 top-1 w-4 h-4 rounded-full border-[3px] border-revvo-border bg-revvo-deep" />
                      <span className="inline-block px-3 py-1 rounded-md bg-amber-400/15 border border-amber-400/30 text-base font-bold text-amber-300">03/2026</span>
                      <p className="text-sm text-revvo-text-secondary mt-2">
                        Empresas <span className="font-bold text-white">podem</span> escriturar
                      </p>
                      <p className="text-xs text-revvo-text-muted mt-1">Fim dos testes homologatórios</p>
                      <span className="inline-flex items-center mt-2 px-3 py-1 rounded-full bg-revvo-card border border-revvo-border/60 text-[11px] font-semibold text-revvo-text-secondary">
                        Funcionalidades restritas
                      </span>
                    </div>

                    {/* 11/2026 */}
                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-5 h-5 rounded-full border-[3px] border-revvo-deep bg-revvo-green shadow-[0_0_10px_rgba(33,221,174,0.4)]" />
                      <span className="inline-block px-3 py-1 rounded-md bg-red-400/15 border border-red-400/30 text-base font-bold text-red-300">11/2026</span>
                      <p className="text-sm text-revvo-text-secondary mt-2">
                        Empresas <span className="font-bold text-red-400">devem</span> escriturar
                      </p>
                      <p className="text-xs text-revvo-text-muted mt-0.5">Fat {'>'} 300M</p>
                      <span className="inline-block mt-2 px-3 py-1 rounded-md bg-revvo-green/15 border border-revvo-green/30 text-xs font-bold text-revvo-green">
                        Go Live
                      </span>
                    </div>

                    {/* 04/2027 */}
                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-5 h-5 rounded-full border-[3px] border-revvo-deep bg-revvo-green shadow-[0_0_10px_rgba(33,221,174,0.4)]" />
                      <span className="text-lg font-bold text-white">04/2027</span>
                      <p className="text-xs text-revvo-text-muted mt-1">Fat {'>'} 50M</p>
                    </div>

                    {/* 10/2027 */}
                    <div className="relative">
                      <div className="absolute -left-[33px] top-1 w-5 h-5 rounded-full border-[3px] border-revvo-deep bg-revvo-green shadow-[0_0_10px_rgba(33,221,174,0.4)]" />
                      <span className="text-lg font-bold text-white">10/2027</span>
                      <p className="text-xs text-revvo-text-muted mt-1">Fat {'>'} 4,8M</p>
                    </div>
                  </div>
                </div>

                {/* 12 meses bar mobile */}
                <div className="mt-8 flex items-center max-w-xs mx-auto">
                  <svg className="w-3 h-3 text-revvo-accent/60 flex-shrink-0" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M10 1 L2 6 L10 11 Z" />
                  </svg>
                  <div className="flex-1 h-8 mx-1 rounded-full bg-revvo-accent/10 border border-revvo-accent/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-revvo-accent">12 meses para o Go Live</span>
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-revvo-border flex-shrink-0" />
                </div>
              </div>
            </SectionFade>
          </div>
        </section>

        {/* Benefícios */}
        <section id="beneficios" className="relative py-12 sm:py-16 lg:py-24">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-revvo-navy/20 to-transparent" />
          <div className="section-container relative">
            <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
              <SectionFade>
                <span className="section-badge mb-4 inline-block">Benefícios</span>
              </SectionFade>
              <SectionFade delay={0.1}>
                <h2 className="section-title mb-4">
                  Por que migrar com a{' '}
                  <span className="gradient-text">Revvo?</span>
                </h2>
              </SectionFade>
              <SectionFade delay={0.2}>
                <p className="text-sm sm:text-base lg:text-lg text-revvo-text-secondary leading-relaxed">
                  Infraestrutura pronta, integrada ao ERP e em conformidade com o novo marco regulatório.
                </p>
              </SectionFade>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {benefits.map((b, idx) => (
                <SectionFade key={b.title} delay={0.15 + idx * 0.05}>
                  <div className="glass-card-static p-5 sm:p-7 h-full">
                    <div className="w-12 h-12 rounded-xl bg-revvo-accent/10 text-revvo-accent flex items-center justify-center mb-4">
                      {b.icon}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2">{b.title}</h3>
                    <p className="text-sm text-revvo-text-secondary leading-relaxed">{b.description}</p>
                  </div>
                </SectionFade>
              ))}
            </div>
          </div>
        </section>

        <CtaForm />
      </main>
      <Footer />
    </>
  )
}
