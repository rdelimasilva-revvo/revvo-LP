'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import type { ProductData } from '../produtos/data'

export default function ProductHero({ product }: { product: ProductData }) {
  return (
    <section className="relative pt-28 pb-14 lg:pt-36 lg:pb-20 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(ellipse 70% 50% at 50% 30%, ${product.glowColor}, transparent)`,
        }}
      />

      <div className="section-container relative">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-revvo-text-muted mb-8">
          <Link href="/" className="hover:text-revvo-accent transition-colors">Início</Link>
          <span className="text-revvo-text-muted/40">/</span>
          <Link href="/#produtos" className="hover:text-revvo-accent transition-colors">Produtos</Link>
          <span className="text-revvo-text-muted/40">/</span>
          <span className="text-white">{product.title}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span
            className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r ${product.gradient} text-white mb-6`}
          >
            {product.badge}
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            {product.title}
          </h1>

          <p className="text-xl sm:text-2xl text-revvo-accent font-medium mb-4">
            {product.subtitle}
          </p>

          <p className="text-lg text-revvo-text-secondary leading-relaxed max-w-2xl">
            {product.description}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
