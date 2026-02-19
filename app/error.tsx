'use client'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center px-6">
        <p className="text-6xl sm:text-8xl font-bold gradient-text mb-6">Ops</p>
        <h1 className="text-xl sm:text-2xl font-bold text-white mb-3">
          Algo deu errado
        </h1>
        <p className="text-revvo-text-secondary mb-8 max-w-md mx-auto">
          Ocorreu um erro inesperado. Tente novamente ou volte à página inicial.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={reset} className="btn-primary">
            Tentar novamente
          </button>
          <a href="/" className="btn-secondary">
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  )
}
