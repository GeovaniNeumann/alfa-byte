import { Eye, Target, ShieldCheck, Handshake, Wrench, MessagesSquare } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CtaBand } from '../components/CtaBand'
import { SectionHeading } from '../components/SectionHeading'
import { steps } from '../data/content'
import markUrl from '../assets/logo-mark.webp'

const values = [
  { icon: MessagesSquare, title: 'Clareza', text: 'Explicamos em linguagem simples, sem "tecniquês".' },
  { icon: ShieldCheck, title: 'Responsabilidade', text: 'Tratamos os dados da sua empresa com o cuidado que merecem.' },
  { icon: Wrench, title: 'Prevenção', text: 'Resolver antes de parar custa menos do que consertar depois.' },
  { icon: Handshake, title: 'Transparência', text: 'Proposta clara, com escopo, prazo e valor combinados.' },
]

export function AboutPage() {
  return (
    <main id="conteudo">
      <PageHero
        label="Sobre nós"
        title={<>Tecnologia boa é a que funciona sem dar dor de cabeça.</>}
        subtitle="A Alfabyte une suporte técnico, infraestrutura e desenvolvimento de sistemas para ser o parceiro de TI da sua empresa."
      />

      <section aria-labelledby="quem-somos" className="border-b border-line py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <SectionHeading id="quem-somos" label="Quem somos" title={<>Um só parceiro para toda a TI.</>} />
            <div className="mt-6 max-w-2xl space-y-4 text-[1.05rem] leading-relaxed">
              <p>
                A <strong className="font-semibold text-ink">Alfabyte Manutenção &amp; Sistemas</strong> nasceu para
                simplificar a tecnologia das empresas. Em vez de contratar um fornecedor para cada necessidade, você conta
                com um único parceiro para o suporte do dia a dia, a manutenção dos equipamentos, a rede, a segurança dos
                dados e o desenvolvimento de sistemas e sites.
              </p>
              <p>
                Atuamos de forma preventiva: acompanhamos o ambiente, corrigimos pequenos problemas antes que virem paradas
                e explicamos cada etapa com clareza. Assim, sua equipe trabalha com tranquilidade e você decide com
                informação.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center rounded-3xl border border-line bg-paper-2 bg-blueprint p-10">
            <img src={markUrl} alt="Símbolo da Alfabyte" width={400} height={312} loading="lazy" decoding="async" className="w-full max-w-xs" />
          </div>
        </div>
      </section>

      <section aria-label="Missão e visão" className="border-b border-line bg-paper-2 py-16 lg:py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-paper p-7 sm:p-9">
            <span className="inline-flex size-14 items-center justify-center rounded-2xl border border-line bg-paper-2">
              <Target size={28} strokeWidth={1.5} className="text-sky" aria-hidden />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold">Missão</h2>
            <p className="mt-3 leading-relaxed">
              Simplificar a tecnologia para que empresas de qualquer porte trabalhem com segurança, sem interrupções e com
              custo previsível.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-paper p-7 sm:p-9">
            <span className="inline-flex size-14 items-center justify-center rounded-2xl border border-line bg-paper-2">
              <Eye size={28} strokeWidth={1.5} className="text-sky" aria-hidden />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold">Visão</h2>
            <p className="mt-3 leading-relaxed">
              Ser o parceiro de TI em quem as empresas confiam para cuidar do presente da operação e construir as soluções
              do futuro.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="valores" className="border-b border-line py-20 lg:py-24">
        <div className="container-site">
          <SectionHeading id="valores" label="Valores" title={<>O que guia o nosso trabalho.</>} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="rounded-3xl border border-line bg-paper p-7">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl border border-line bg-paper-2">
                  <v.icon size={26} strokeWidth={1.5} className="text-sky" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="como-trabalhamos" className="py-20 lg:py-24">
        <div className="container-site">
          <h2 id="como-trabalhamos" className="text-2xl font-extrabold sm:text-3xl">
            Como trabalhamos
          </h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-line bg-card p-6">
                <span className="label-mono text-sky">Etapa {i + 1}</span>
                <p className="mt-2 text-lg font-bold text-ink">{s.title}</p>
                <p className="mt-2 text-[0.98rem] leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </main>
  )
}