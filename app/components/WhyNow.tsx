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

  const refSteps = useRef(null)
  const isStepsInView = useInView(refSteps, { once: true, margin: '-100px' })

  return (
    <>
      {/* Section 3 — Por que agora */}
      <section className="relative py-16 sm:py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-revvo-navy/30 to-transparent" />

        <div className="section-container relative" ref={ref}>
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="section-badge mb-4 inline-block"
            >
              Por que agora
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="section-title mb-4 sm:mb-6"
            >
              O novo marco regulatório de 2026 eleva o padrão de{' '}
              <span className="gradient-text">integração exigido.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg lg:text-xl text-revvo-text-secondary leading-relaxed"
            >
              A digitalização do lastro de recebíveis e os novos requisitos de domicílio bancário tornam conectores superficiais insuficientes. Empresas que operam crédito B2B em escala precisarão de infraestrutura com{' '}
              <strong className="text-white">mensageria nativa, trilha de auditoria e compliance embutido</strong> — não como camada adicional, mas como fundação.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Section 4 — Como funciona */}
      <section id="como-funciona" className="relative py-16 sm:py-24 lg:py-32">
        <div className="section-container" ref={refSteps}>
          <div className="text-center mb-10 sm:mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isStepsInView ? { opacity: 1 } : {}}
              className="section-badge mb-4 inline-block"
            >
              Como funciona
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isStepsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="section-title mb-4"
            >
              Três camadas que operam{' '}
              <span className="gradient-text">em conjunto.</span>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isStepsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + idx * 0.15 }}
                className="glass-card-static p-5 sm:p-8 relative overflow-hidden"
              >
                <span className="text-4xl sm:text-5xl font-bold text-revvo-green/20 absolute top-4 right-5">
                  {step.number}
                </span>
                {/* Green top accent line */}
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-revvo-green/30 to-transparent" />
                <div className="relative">
                  <h3 className="text-base sm:text-lg font-bold text-white mb-3 pr-10">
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
    </>
  )
}
