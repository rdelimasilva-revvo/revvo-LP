import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { products, getProductBySlug } from '../data'
import Header from '../../components/Header'
import ProductHero from '../../components/ProductHero'
import ProductFeatures from '../../components/ProductFeatures'
import CtaForm from '../../components/CtaForm'
import RegulatoryDiagram from '../../components/RegulatoryDiagram'
import Footer from '../../components/Footer'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const product = getProductBySlug(params.slug)
  if (!product) return {}

  return {
    title: `${product.title} | Revvo`,
    description: product.description,
    openGraph: {
      title: `${product.title} | Revvo`,
      description: product.description,
      type: 'website',
      locale: 'pt_BR',
    },
  }
}

export default function ProductPage({
  params,
}: {
  params: { slug: string }
}) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const otherProducts = products.filter((p) => p.slug !== product.slug)

  return (
    <>
      <Header variant="product" />
      <main id="main-content">
        <ProductHero product={product} />
        {product.slug === 'regulatory' && <RegulatoryDiagram />}
        <ProductFeatures product={product} />
        <CtaForm />

        {/* Navigation to other products */}
        <section className="relative py-12 sm:py-16 border-t border-revvo-border/20">
          <div className="section-container">
            <h3 className="text-lg font-semibold text-revvo-text-secondary mb-6">
              Conheça também
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/produtos/${p.slug}`}
                  className="glass-card p-5 sm:p-6 group"
                >
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${p.gradient} text-white mb-3`}
                  >
                    {p.badge}
                  </span>
                  <h4 className="text-base font-bold text-white mb-1">
                    {p.title}
                  </h4>
                  <p className="text-sm text-revvo-text-secondary">
                    {p.subtitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
