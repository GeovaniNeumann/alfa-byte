import { ArrowLeft } from 'lucide-react'

export function NotFound() {
  return (
    <main id="conteudo" className="flex min-h-[70vh] items-center bg-paper pt-32 pb-20">
      <div className="container-site text-center">
        <p className="font-display text-7xl font-extrabold text-sky">404</p>
        <h1 className="mt-4 text-3xl font-bold">Página não encontrada</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-2">A página que você procura não existe ou foi movida.</p>
        <a
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue px-7 py-3 font-semibold text-white transition-colors hover:bg-blue-dark"
        >
          <ArrowLeft size={20} aria-hidden />
          Voltar para o início
        </a>
      </div>
    </main>
  )
}