'use client'

import { motion } from 'framer-motion'
import type { ProductData } from '../produtos/data'

export default function ProductFeatures({ product }: { product: ProductData }) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-revvo-navy/20 to-transparent" />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="section-title mb-4">
            O que o{' '}
            <span className="gradient-text">{product.badge}</span>{' '}
            oferece
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {product.features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-5 sm:p-6"
            >
              <div
                className={`w-9 h-9 rounded-lg bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-3`}
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-white mb-1.5">
                {feature.title}
              </h3>
              <p className="text-sm text-revvo-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* AI Features — sub-section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-14"
        >
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="h-px flex-1 bg-revvo-border/40" />
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-revvo-green/10 text-revvo-green border border-revvo-green/20">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                />
              </svg>
              Revvo AI
            </span>
            <div className="h-px flex-1 bg-revvo-border/40" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {product.aiFeatures.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-5 sm:p-6 border-revvo-green/10"
              >
                <div className="w-9 h-9 rounded-lg bg-revvo-green/10 flex items-center justify-center mb-3">
                  <svg
                    className="w-4 h-4 text-revvo-green"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                    />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-white mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-revvo-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
