'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function CfoOutcomes() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contexto" className="relative py-16 sm:py-24 lg:py-32 bg-white">
      <div className="section-container" ref={ref}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="section-badge mb-4 inline-block"
          >
            Contexto
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4 sm:mb-6 text-revvo-dark"
          >
            Grandes empresas operam crédito B2B com arquitetura que{' '}
            <span className="gradient-text">não foi projetada para isso.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed mb-6 sm:mb-8"
          >
            Bancos, fintechs e times internos resolvem partes do problema de forma isolada. O resultado é uma operação fragmentada: sem visibilidade unificada de carteira, sem compliance automatizado e sem capacidade de escalar com o volume do negócio.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-sm sm:text-base font-semibold text-revvo-accent"
          >
            A Revvo foi construída para ser a infraestrutura que unifica essa operação — integrada ao ERP, não paralela a ele.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
