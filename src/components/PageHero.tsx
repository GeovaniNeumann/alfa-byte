import type { ReactNode } from 'react'

type Props = {
  /** Nome curto da página, usado no "caminho" (breadcrumb) */
  label: string
  title: ReactNode
  subtitle?: ReactNode
}

/** Topo das páginas internas */
export function PageHero({ label, title, subtitle }: Props) {
  return (
    <section className="border-b border-line bg-paper-2 pt-[4.5rem]">
      <div className="container-site py-14 sm:py-20">
        <nav aria-label="Você está em" className="label-mono text-ink-3">
          <a href="/" className="transition-colors hover:text-white">
            Início
          </a>
          <span aria-hidden className="mx-2">
            /
          </span>
          <span className="text-white" aria-current="page">
            {label}
          </span>
        </nav>
        <h1 className="mt-5 max-w-3xl text-[clamp(2rem,4.4vw,3.3rem)] font-extrabold">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-[1.1rem] leading-relaxed md:text-[1.15rem]">{subtitle}</p>}
      </div>
    </section>
  )
}
