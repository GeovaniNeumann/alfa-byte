import { ShieldCheck, Handshake, Wrench, MessagesSquare } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { steps } from '../data/content'
import markUrl from '../assets/logo-mark.webp'

const values = [
  { icon: MessagesSquare, title: 'Clareza', text: 'Explicamos em linguagem simples, sem "tecniquês".' },
  { icon: ShieldCheck, title: 'Responsabilidade', text: 'Tratamos os dados da sua empresa com o cuidado que merecem.' },
  { icon: Wrench, title: 'Prevenção', text: 'Resolver antes de parar custa menos do que consertar depois.' },
  { icon: Handshake, title: 'Transparência', text: 'Proposta clara, com escopo, prazo e valor combinados.' },
]

export function About() {
  return (
    <section id="sobre" className="py-20 lg:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
        <div>
          <SectionHeading id="sobre-titulo" label="Quem somos" title={<>Um só parceiro para toda a TI.</>} />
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

          <div className="mt-10">
            <p className="label-mono text-sky">Nossos valores</p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {values.map((v) => (
                <li
                  key={v.title}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-paper p-4"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-paper-2">
                    <v.icon size={20} className="text-teal" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[1rem] font-bold text-ink">{v.title}</h3>
                    <p className="mt-1 text-[0.9rem] leading-relaxed text-ink-2">{v.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="/sobre"
            className="mt-10 inline-flex items-center gap-2 border-b-2 border-blue pb-1 font-semibold text-ink transition-colors hover:text-sky"
          >
            Conhecer a Alfabyte
          </a>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center rounded-3xl border border-line bg-paper-2 bg-blueprint p-10">
            <img
              src={markUrl}
              alt="Símbolo da Alfabyte"
              width={400}
              height={312}
              loading="lazy"
              decoding="async"
              className="w-full max-w-xs aspect-[400/312]"
            />
          </div>

          <div className="rounded-3xl border border-line bg-card p-6">
            <h3 className="text-lg font-bold text-ink">Como trabalhamos</h3>
            <ol className="mt-4 space-y-4">
              {steps.map((s, i) => (
                <li key={s.title} className="flex items-start gap-3">
                  <span className="font-mono text-sm font-bold text-sky mt-0.5">0{i + 1}</span>
                  <div>
                    <p className="text-[0.95rem] font-bold text-ink">{s.title}</p>
                    <p className="text-[0.9rem] leading-relaxed text-ink-2">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}