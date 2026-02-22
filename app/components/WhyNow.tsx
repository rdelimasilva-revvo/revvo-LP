'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Integração ao ERP',
    description:
      'API ou arquivos com mensageria assíncrona e síncrona — projetada para a realidade operacional de grandes empresas, sem necessidade de jornada paralela.',
  },
  {
    number: '02',
    title: 'Fundação regulatória (Revvo Regulatory)',
    description:
      'Lastro digital, domicílio bancário, escrituração e conexão com registradoras ativados automaticamente. Compliance e trilha de auditoria nativos à operação.',
  },
  {
    number: '03',
    title: 'Produtos com inteligência embutida (Revvo AI)',
    description:
      'Trade, Collateral e Insights operam com automação, monitoramento contínuo e recomendações de limite, spread e política — dentro do fluxo do ERP.',
  },
]

export default function WhyNow() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="como-funciona" className="relative py-12 sm:py-16 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-revvo-navy/20 to-transparent" />

      <div className="section-container relative" ref={ref}>
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="section-badge mb-4 inline-block"
          >
            Como funciona
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Três camadas que operam{' '}
            <span className="gradient-text">em conjunto.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base lg:text-lg text-revvo-text-secondary leading-relaxed"
          >
            O novo marco regulatório de 2026 exige infraestrutura com mensageria nativa, trilha de auditoria e compliance embutido — não como camada adicional, mas como fundação.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + idx * 0.1 }}
              className="glass-card-static p-5 sm:p-7 relative overflow-hidden"
            >
              <span className="text-4xl sm:text-5xl font-bold text-revvo-green/15 absolute top-4 right-5">
                {step.number}
              </span>
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-revvo-green/20 to-transparent" />
              <div className="relative">
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 pr-10">
                  {step.title}
                </h3>
                <p className="text-sm text-revvo-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
