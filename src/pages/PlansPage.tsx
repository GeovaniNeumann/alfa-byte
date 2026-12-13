import { ArrowRight, Check } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaBand } from '../components/CtaBand'
import { Faq } from '../sections/Faq'
import { plans } from '../data/content'

export function PlansPage() {
  return (
    <main id="conteudo">
      <PageHero
        label="Planos e preços"
        title={<>Escolha o formato de atendimento que combina com a sua empresa.</>}
        subtitle="Cada empresa tem um tamanho e uma necessidade. Por isso os valores são definidos em proposta, sem letras miúdas."
      />

      <section aria-label="Planos" className="border-b border-line py-16 lg:py-24">
        <div className="container-site">
          <ul className="grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <li
                key={p.name}
                className={`relative flex flex-col rounded-3xl border p-7 sm:p-9 ${
                  p.highlight ? 'border-sky bg-card' : 'border-line bg-paper-2'
                }`}
              >
                {p.highlight && (
                  <span className="label-mono absolute -top-3 left-7 rounded-full bg-blue px-3 py-1 !text-[0.68rem] text-white">
                    Recomendado
                  </span>
                )}
                <p className="label-mono text-sky">{p.tag}</p>
                <h2 className="mt-3 text-[1.7rem] font-extrabold">{p.name}</h2>
                <p className="mt-5 text-[1.25rem] font-bold text-ink">{p.price}</p>
                <p className="mt-1 text-[0.95rem] leading-relaxed">{p.note}</p>

                <ul className="mt-6 mb-8 space-y-3 border-t border-line pt-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[1rem] text-ink">
                      <Check size={20} className="mt-0.5 shrink-0 text-teal" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="/contato"
                  className={`group mt-auto inline-flex items-center justify-between gap-3 rounded-full px-6 py-3 text-[0.98rem] font-semibold transition-colors ${
                    p.highlight
                      ? 'bg-blue text-white hover:bg-blue-dark'
                      : 'border border-line-strong text-white hover:border-white'
                  }`}
                >
                  Pedir orçamento
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-3xl text-[0.98rem] leading-relaxed text-ink-3">
            Os valores dependem da quantidade de equipamentos e usuários, do tipo de atendimento e da complexidade do
            projeto. Fale com a gente e enviamos uma proposta detalhada.
          </p>
        </div>
      </section>

      <Faq />
      <CtaBand title="Quer saber qual formato serve para você?" />
    </main>
  )
}