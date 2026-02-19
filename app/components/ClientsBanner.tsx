'use client'

const clients = [
  'Cliente 1',
  'Cliente 2',
  'Cliente 3',
  'Cliente 4',
  'Cliente 5',
  'Cliente 6',
  'Cliente 7',
  'Cliente 8',
]

export default function ClientsBanner() {
  return (
    <section className="relative py-10 sm:py-14 overflow-hidden border-y border-revvo-border/20">
      <p className="text-center text-xs sm:text-sm font-medium text-revvo-text-muted uppercase tracking-widest mb-6 sm:mb-8">
        Empresas que confiam na Revvo
      </p>

      {/* Marquee container */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-revvo-dark to-transparent z-10" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-revvo-dark to-transparent z-10" />

        <div className="marquee-track">
          {[...clients, ...clients].map((name, i) => (
            <div
              key={i}
              className="flex-shrink-0 mx-4 sm:mx-8 flex items-center justify-center h-12 px-6 sm:px-8 rounded-lg border border-revvo-border/30 bg-revvo-card/30"
            >
              <span className="text-sm sm:text-base font-semibold text-revvo-text-secondary whitespace-nowrap">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
