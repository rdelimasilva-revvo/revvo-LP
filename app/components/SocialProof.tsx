'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const metrics = [
  { value: 'R$ 1bi', label: 'TPV anualizado em Trade' },
  { value: '10', label: 'Clientes em operação' },
  { value: 'SAP', label: 'ERP com integração nativa' },
]

export default function SocialProof() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-12 sm:py-16 lg:py-24">
      <div className="section-container" ref={ref}>
        <div className="text-center mb-8 sm:mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="section-badge mb-4 inline-block"
          >
            Em produção
          </motion.span>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass-card-static p-5 sm:p-6 text-center"
            >
              <div className="w-6 h-px bg-revvo-green/40 mx-auto mb-3" />
              <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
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
  )
}
