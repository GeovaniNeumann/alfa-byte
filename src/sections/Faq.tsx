import { Plus, ArrowRight } from 'lucide-react'
import { faqs } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

/** FAQ com <details>/<summary>: acessível, funciona sem JavaScript e todo o texto fica no HTML (bom para SEO). */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="border-b border-line py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-titulo"
            label="Perguntas frequentes"
            title={<>Dúvidas comuns antes de contratar.</>}
            subtitle="Não encontrou a sua? Fale com a gente."
          />
          <a href="#contato" className="mt-8 inline-flex items-center gap-2 border-b-2 border-blue pb-1 font-semibold text-ink hover:text-sky">
            Enviar minha pergunta
            <ArrowRight size={18} aria-hidden />
          </a>
        </div>

        <div className="border-t border-line-strong">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-[1.08rem] font-semibold [font-stretch:100%]">{f.q}</h3>
                <Plus size={22} className="shrink-0 text-sky transition-transform group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-2xl pb-6 text-[1rem] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
