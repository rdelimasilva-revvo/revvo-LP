'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const metrics = [
  { value: 'R$ [X]bi', label: 'TPV anualizado em Trade' },
  { value: '[X]', label: 'Clientes acima de R$1bi em operação' },
  { value: 'SAP · TOTVS · Oracle', label: 'ERPs com integração nativa' },
]

const comparisonRows = [
  {
    label: 'Integração ao ERP',
    old: 'Conectores pontuais ou manual',
    revvo: 'Nativa — API/arquivos com mensageria',
  },
  {
    label: 'Lastro regulatório',
    old: 'Processo externo, etapa separada',
    revvo: 'Embutido (Revvo Regulatory)',
  },
  {
    label: 'Monitoramento',
    old: 'Exportações e relatórios periódicos',
    revvo: 'Contínuo — Revvo AI no fluxo',
  },
  {
    label: 'Compliance 2026+',
    old: 'Requer adaptação ou novo fornecedor',
    revvo: 'Pronto — framework built-in',
  },
  {
    label: 'Escala operacional',
    old: 'Limitada pela operação manual',
    revvo: 'Mensageria e governança nativas',
  },
]

export default function SocialProof() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const refComp = useRef(null)
  const isCompInView = useInView(refComp, { once: true, margin: '-100px' })

  return (
    <>
      {/* Section 8 — Operação / Em produção */}
      <section className="relative py-16 sm:py-24 lg:py-32">
        <div className="section-container" ref={ref}>
          <div className="text-center mb-10 sm:mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="section-badge mb-4 inline-block"
            >
              Em produção
            </motion.span>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 sm:gap-8 max-w-4xl mx-auto">
            {metrics.map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15 }}
                className="glass-card-static p-5 sm:p-8 text-center"
              >
                <div className="w-8 h-px bg-revvo-green/40 mx-auto mb-4" />
                <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                  {metric.value}
                </p>
                <p className="text-sm text-revvo-text-secondary">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 — Posicionamento / Comparison table */}
      <section className="relative py-16 sm:py-24 lg:py-32" ref={refComp}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-revvo-navy/30 to-transparent" />

        <div className="section-container relative">
          <div className="text-center mb-10 sm:mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isCompInView ? { opacity: 1 } : {}}
              className="section-badge mb-4 inline-block"
            >
              Posicionamento
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isCompInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="section-title mb-4 sm:mb-6"
            >
              O que diferencia uma infraestrutura nativa de uma{' '}
              <span className="gradient-text">integração superficial.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isCompInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="glass-card-static overflow-hidden max-w-4xl mx-auto"
          >
            {/* Table header */}
            <div className="hidden sm:grid grid-cols-3 gap-px bg-revvo-border/30">
              <div className="bg-revvo-card/80 px-5 py-4 text-sm font-bold text-revvo-text-muted uppercase tracking-wider">
                &nbsp;
              </div>
              <div className="bg-revvo-card/80 px-5 py-4 text-sm font-bold text-revvo-text-muted uppercase tracking-wider text-center">
                Arquitetura fragmentada
              </div>
              <div className="bg-revvo-green/5 px-5 py-4 text-sm font-bold text-revvo-green uppercase tracking-wider text-center">
                Revvo
              </div>
            </div>

            {/* Table rows */}
            {comparisonRows.map((row, i) => (
              <div
                key={i}
                className="grid sm:grid-cols-3 gap-px bg-revvo-border/20 border-t border-revvo-border/20"
              >
                <div className="bg-revvo-card/60 px-5 py-4">
                  <p className="text-sm font-semibold text-white">{row.label}</p>
                </div>
                <div className="bg-revvo-card/40 px-5 py-4">
                  <p className="text-sm text-revvo-text-muted sm:text-center">
                    <span className="sm:hidden text-revvo-text-muted/60 mr-1">Antes:</span>
                    {row.old}
                  </p>
                </div>
                <div className="bg-revvo-green/5 px-5 py-4">
                  <p className="text-sm text-revvo-green font-medium sm:text-center">
                    <span className="sm:hidden text-revvo-accent/60 mr-1">Revvo:</span>
                    {row.revvo}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
