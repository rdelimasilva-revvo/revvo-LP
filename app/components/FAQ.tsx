'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const faqs = [
  {
    question: 'Quais ERPs são compatíveis com a Revvo?',
    answer:
      'A Revvo possui integração nativa com SAP, TOTVS e Oracle. A arquitetura de mensageria via API ou troca de arquivos permite adaptar a integração à maturidade tecnológica de cada empresa.',
  },
  {
    question: 'Quanto tempo leva a implementação?',
    answer:
      'O tempo de implementação varia conforme a complexidade da operação e o ERP utilizado. Em geral, a integração inicial pode ser concluída em semanas, não meses — graças à arquitetura de mensageria nativa.',
  },
  {
    question: 'A plataforma atende aos requisitos do marco regulatório de 2026?',
    answer:
      'Sim. O Revvo Regulatory é a camada de fundação da plataforma, com lastro digital, domicílio bancário, escrituração e conexão com registradoras já integrados ao fluxo operacional.',
  },
  {
    question: 'É possível usar apenas um dos produtos (Trade, Collateral ou Insights)?',
    answer:
      'Sim. Cada produto opera de forma independente, mas todos compartilham a mesma fundação regulatória e de dados. Isso permite começar com um produto e expandir conforme a necessidade.',
  },
  {
    question: 'Como funciona a segurança dos dados?',
    answer:
      'A Revvo opera com criptografia ponta a ponta, trilha de auditoria imutável e controles de acesso granulares. A infraestrutura é projetada para atender requisitos de compliance enterprise-grade.',
  },
  {
    question: 'Qual é o modelo de precificação?',
    answer:
      'O modelo de precificação é customizado conforme o volume de operações e os produtos utilizados. Entre em contato com nosso time comercial para uma proposta personalizada.',
  },
]

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="relative py-16 sm:py-24 lg:py-32">
      <div className="section-container" ref={ref}>
        <div className="text-center mb-10 sm:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="section-badge mb-4 inline-block"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Perguntas{' '}
            <span className="gradient-text">frequentes</span>
          </motion.h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="glass-card-static overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="text-sm sm:text-base font-semibold text-white pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-revvo-accent flex-shrink-0 transition-transform duration-200 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  openIndex === i ? 'grid-rows-[1fr] pb-5 sm:pb-6' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 sm:px-6 text-sm text-revvo-text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
