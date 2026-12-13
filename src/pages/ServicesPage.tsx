import { ArrowRight, Check } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaBand } from '../components/CtaBand'
import { services } from '../data/content'

export function ServicesPage() {
  return (
    <main id="conteudo">
      <PageHero
        label="Serviços"
        title={<>Serviços de TI para empresas, do suporte ao sistema sob medida.</>}
        subtitle="Seis frentes de trabalho com um único atendimento. Veja o que cada uma inclui e peça um orçamento."
      />

      {/* Atalhos */}
      <div className="border-b border-line bg-paper">
        <nav aria-label="Atalhos para os serviços" className="container-site flex gap-2 overflow-x-auto py-4">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 rounded-full border border-line-strong px-4 py-2 text-[0.92rem] font-medium text-ink-2 transition-colors hover:border-white hover:text-white"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </div>

      <div className="container-site">
        {services.map((s) => (
          <article
            key={s.id}
            id={s.id}
            className="grid scroll-mt-32 gap-8 border-b border-line py-14 last:border-b-0 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-20"
          >
            <div>
              <span className="inline-flex size-16 items-center justify-center rounded-2xl border border-line bg-paper-2">
                <s.icon size={34} strokeWidth={1.4} className="text-sky" aria-hidden />
              </span>
              <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold">{s.title}</h2>
              <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed">{s.long}</p>
              <p className="mt-5 max-w-xl border-l-2 border-sky pl-4 text-[0.98rem] leading-relaxed">
                <span className="label-mono block text-ink-3">Indicado para</span>
                <span className="mt-1 block text-ink">{s.audience}</span>
              </p>
              <a
                href="/contato"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-blue px-6 py-3 text-[0.98rem] font-semibold text-white transition-colors hover:bg-blue-dark"
              >
                Solicitar orçamento
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
              </a>
            </div>

            <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
              <h3 className="label-mono text-sky">O que está incluído</h3>
              <ul className="mt-5 space-y-3.5">
                {s.includes.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-[1rem] text-ink">
                    <Check size={20} className="mt-0.5 shrink-0 text-teal" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <CtaBand title="Não achou exatamente o que precisa? Conte o seu caso." />
    </main>
  )
}