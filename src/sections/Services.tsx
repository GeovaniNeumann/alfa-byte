import { ArrowRight, Check } from 'lucide-react'
import { services } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="relative border-b border-line bg-paper-2 py-20 lg:py-28">
      {/* Transição suave vinda da seção anterior */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-paper to-transparent lg:h-40"
      />

      <div className="container-site relative">
        <SectionHeading
          id="servicos-titulo"
          label="Serviços"
          title={<>Do suporte do dia a dia ao seu próximo sistema.</>}
          subtitle="Seis frentes de trabalho, um único atendimento."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.title}
              className="group flex flex-col rounded-3xl border border-line bg-paper p-7 transition-colors hover:bg-card sm:p-8"
            >
              <span className="inline-flex size-14 items-center justify-center rounded-2xl border border-line bg-paper-2">
                <s.icon size={30} strokeWidth={1.4} className="text-sky" aria-hidden />
              </span>
              <h3 className="mt-6 text-[1.25rem] font-bold">{s.title}</h3>
              <p className="mt-3 text-[1rem] leading-relaxed">{s.description}</p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2.5 text-[0.95rem] text-ink">
                    <Check size={16} className="shrink-0 text-teal" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href={`/servicos#${s.id}`}
                aria-label={`Ver detalhes de ${s.title}`}
                className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.95rem] font-semibold text-sky transition-all group-hover:gap-3"
              >
                Ver detalhes
                <ArrowRight size={18} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}