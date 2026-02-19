'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const layers = [
  {
    id: 'regulatory',
    badge: 'Fundação',
    title: 'Revvo Regulatory',
    description:
      'Lastro digital, domicílio bancário, escrituração e conexão com registradoras — ativos automaticamente em Trade, Collateral e Insights. Compliance e auditoria como parte do fluxo, não como etapa separada.',
    gradient: 'from-revvo-blue to-revvo-softblue',
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: 'ai',
    badge: 'Inteligência',
    title: 'Revvo AI',
    description:
      'Automação operacional, monitoramento contínuo de carteira e recomendações de limite, spread e política. Inteligência que age dentro do fluxo — não em um painel externo.',
    gradient: 'from-revvo-accent to-revvo-softblue',
    icon: (
      <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
]

export default function AlwaysOnLayers() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="plataforma" className="relative py-16 sm:py-24 lg:py-32">
      <div className="section-container" ref={ref}>
        <div className="text-center mb-10 sm:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="section-badge mb-4 inline-block"
          >
            Plataforma
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Regulatory e AI:{' '}
            <span className="gradient-text">infraestrutura, não módulos adicionais.</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 sm:gap-8">
          {layers.map((layer, idx) => (
            <motion.div
              key={layer.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + idx * 0.15 }}
              className="glass-card-static p-5 sm:p-8 lg:p-10 relative overflow-hidden"
            >
              {/* Green top accent line */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-revvo-green/25 to-transparent" />
              {/* Background glow */}
              <div
                className={`absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br ${layer.gradient} opacity-5 rounded-full blur-3xl`}
              />

              <div className="relative">
                <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${layer.gradient} flex items-center justify-center text-white`}
                  >
                    {layer.icon}
                  </div>
                  <div>
                    <span
                      className={`text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${layer.gradient} bg-clip-text text-transparent`}
                    >
                      {layer.badge}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {layer.title}
                    </h3>
                  </div>
                </div>

                <p className="text-revvo-text-secondary text-sm leading-relaxed">
                  {layer.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
