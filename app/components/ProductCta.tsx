'use client'

import { motion } from 'framer-motion'
import type { ProductData } from '../produtos/data'

export default function ProductCta({ product }: { product: ProductData }) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card-static p-8 lg:p-12 text-center"
          style={{ boxShadow: `0 0 80px ${product.glowColor}` }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            {product.ctaHeadline}
          </h2>
          <p className="text-revvo-text-secondary text-lg max-w-2xl mx-auto mb-8">
            {product.ctaText}
          </p>
          <a href="/#contato" className="btn-primary">
            Falar com um especialista
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
