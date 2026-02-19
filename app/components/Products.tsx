'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Link from 'next/link'

const products = [
  {
    id: 'trade',
    badge: 'Trade',
    title: 'Revvo Trade',
    subtitle: 'Liquidez para a operação comercial.',
    description:
      'Desconto de recebíveis e risco sacado executados dentro do ERP — do pedido à liquidação, sem processo externo.',
    features: [
      'Originação integrada ao fluxo do ERP — sem duplicidade operacional',
      'Mensageria nativa: API ou arquivos, com governança para grandes volumes',
      'Take rate e receita financeira capturados diretamente na operação',
    ],
    cta: 'Ver Trade',
    gradient: 'from-revvo-accent to-revvo-softblue',
    glowColor: 'rgba(74, 144, 217, 0.18)',
  },
  {
    id: 'collateral',
    badge: 'Collateral',
    title: 'Revvo Collateral',
    subtitle: 'Garantia como instrumento de crédito.',
    description:
      'Operação de garantias de recebíveis para reduzir PDD, ampliar limite com colateral ou viabilizar recebível como meio de pagamento.',
    features: [
      'Ampliação de limite com colateral sem aumento de exposição',
      'Lastro e trilha automáticos — conformidade embutida, não pós-operação',
      'Monitoramento contínuo da carteira de garantias via Revvo AI',
    ],
    cta: 'Ver Collateral',
    gradient: 'from-revvo-softblue to-revvo-blue',
    glowColor: 'rgba(29, 81, 140, 0.2)',
  },
  {
    id: 'insights',
    badge: 'Insights',
    title: 'Revvo Insights',
    subtitle: 'Inteligência sobre a carteira de crédito.',
    description:
      'Motor de análise para concessão e gestão de crédito B2B a prazo — integrado ao ERP, com visão contínua de performance e comportamento de portfólio.',
    features: [
      'Sinais para limite, política e risco em tempo real',
      'Recomendações de spread e política via Revvo AI',
      'Integração profunda ao ERP — sem exportação de dados para análise externa',
    ],
    cta: 'Ver Insights',
    gradient: 'from-revvo-accent to-revvo-blue',
    glowColor: 'rgba(74, 144, 217, 0.15)',
  },
]

export default function Products() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeTab, setActiveTab] = useState('trade')

  const activeProduct = products.find((p) => p.id === activeTab)!

  return (
    <section id="produtos" className="relative py-16 sm:py-24 lg:py-32 bg-white">
      <div className="section-container relative" ref={ref}>
        <div className="text-center mb-10 sm:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="section-badge mb-4 inline-block"
          >
            Produtos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4 text-revvo-dark"
          >
            Trade · Collateral ·{' '}
            <span className="gradient-text">Insights</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Três produtos integrados. Uma operação de crédito B2B completa.
          </motion.p>
        </div>

        {/* Product tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          role="tablist"
          aria-label="Produtos Revvo"
          className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-12"
        >
          {products.map((product) => (
            <button
              key={product.id}
              role="tab"
              aria-selected={activeTab === product.id}
              aria-controls={`panel-${product.id}`}
              id={`tab-${product.id}`}
              onClick={() => setActiveTab(product.id)}
              className={`px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeTab === product.id
                  ? `bg-gradient-to-r ${product.gradient} text-white shadow-lg`
                  : 'bg-gray-100 text-gray-500 hover:text-revvo-dark border border-gray-200'
              }`}
            >
              {product.badge}
            </button>
          ))}
        </motion.div>

        {/* Active product detail */}
        <motion.div
          key={activeTab}
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-gray-50/80 border border-gray-200 rounded-2xl shadow-sm p-5 sm:p-8 lg:p-12"
          style={{ boxShadow: `0 0 60px ${activeProduct.glowColor}` }}
        >
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 items-center">
            <div>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${activeProduct.gradient} text-white mb-4`}
              >
                {activeProduct.badge}
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 text-revvo-dark">
                {activeProduct.title}
              </h3>
              <p className="text-revvo-accent text-sm font-medium mb-3 sm:mb-4">
                {activeProduct.subtitle}
              </p>
              <p className="text-gray-600 leading-relaxed mb-6 sm:mb-8">
                {activeProduct.description}
              </p>
              <Link href={`/produtos/${activeProduct.id}`} className="btn-primary w-full sm:w-auto">
                {activeProduct.cta}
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
              </Link>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {activeProduct.features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-white border border-gray-200 shadow-sm"
                >
                  <div
                    className={`w-6 h-6 rounded-full bg-gradient-to-br ${activeProduct.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}
                  >
                    <svg
                      className="w-3.5 h-3.5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-600 text-sm">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
