'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const outcomes = [
  {
    title: 'Capital de giro',
    description: 'Antecipação e colateral integrados ao ERP liberam working capital preso em recebíveis sem elevar o endividamento do balanço.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'PDD e previsibilidade de margem',
    description: 'Monitoramento contínuo e colateral reduzem provisão para devedores duvidosos e aumentam a previsibilidade do resultado financeiro.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Receita financeira própria',
    description: 'Crédito integrado ao fluxo comercial captura spread e take rate que hoje são transferidos a terceiros.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: 'Eficiência operacional',
    description: 'Menos reconciliação manual, menos dependência de operação interna para sustentar o crédito no dia a dia.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Governança e compliance para escala',
    description: 'Regulatory embutido garante conformidade regulatória, trilha de auditoria e rastreabilidade — sem processo paralelo e sem risco operacional associado à complexidade do marco 2026.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
]

export default function UseCases() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="para-cfo" className="relative py-12 sm:py-16 lg:py-24 bg-white">
      <div className="section-container relative" ref={ref}>
        {/* Merged header from CfoOutcomes + UseCases */}
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="section-badge mb-4 inline-block"
          >
            Para o CFO
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4 text-revvo-dark"
          >
            Impacto financeiro de operar crédito como{' '}
            <span className="gradient-text">infraestrutura.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-gray-600 leading-relaxed"
          >
            Bancos, fintechs e times internos resolvem partes do problema de forma isolada. A Revvo foi construída para ser a infraestrutura que unifica essa operação.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 max-w-5xl mx-auto">
          {outcomes.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i + 0.3 }}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-5 sm:p-6 transition-colors duration-200 hover:border-revvo-accent/30"
            >
              <div className="w-10 h-10 rounded-lg bg-revvo-accent/10 flex items-center justify-center text-revvo-accent mb-3">
                {item.icon}
              </div>
              <h3 className="text-base font-semibold text-revvo-dark mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-8 sm:mt-12"
        >
          <a href="#contato" className="btn-primary">
            Agendar uma conversa
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
