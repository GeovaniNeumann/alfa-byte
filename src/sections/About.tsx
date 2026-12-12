import { Check } from 'lucide-react'
import { steps } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import markUrl from '../assets/logo-mark.webp'

const commitments = [
  'Linguagem simples, sem "tecniquês"',
  'Tudo documentado e transparente',
  'Soluções que cabem no seu orçamento',
  'Foco em prevenção, não só em conserto',
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="border-b border-line py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
        <div>
          <SectionHeading
            id="sobre-titulo"
            label="Sobre a Alfabyte"
            title={<>Um só parceiro para toda a TI da sua empresa.</>}
          />
          <div className="mt-6 max-w-2xl space-y-4 text-[1.05rem] leading-relaxed">
            <p>
              A <strong className="font-semibold text-ink">Alfabyte Manutenção &amp; Sistemas</strong> nasceu para simplificar
              a tecnologia das empresas. Unimos o suporte técnico do dia a dia com o desenvolvimento de sistemas e sites.
            </p>
            <p>
              Tecnologia boa é a que funciona sem dar dor de cabeça. Por isso atuamos de forma preventiva, explicamos cada
              etapa com clareza e criamos soluções do tamanho da sua necessidade.
            </p>
          </div>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {commitments.map((c) => (
              <li key={c} className="flex items-start gap-3 text-ink">
                <Check size={20} className="mt-1 shrink-0 text-sky" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-center border border-line bg-paper-2 bg-blueprint p-10">
          <img src={markUrl} alt="Símbolo da Alfabyte" width={400} height={312} loading="lazy" decoding="async" className="w-full max-w-xs" />
        </div>
      </div>

      <div className="container-site mt-20 lg:mt-24">
        <h3 className="text-2xl font-extrabold sm:text-3xl">Como trabalhamos</h3>
        <ol className="mt-8 grid border-t border-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-b border-line py-6 sm:pr-6 lg:border-b-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-6">
              <span className="label-mono text-sky">Etapa {i + 1}</span>
              <p className="mt-2 text-lg font-bold text-ink">{s.title}</p>
              <p className="mt-2 text-[0.98rem] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
