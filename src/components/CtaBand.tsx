import { ArrowRight } from 'lucide-react'
import { WhatsAppIcon } from './icons'
import { whatsappLink } from '../config/site'

/** Faixa de chamada final, usada no fim das páginas internas */
export function CtaBand({ title = 'Vamos conversar sobre a TI da sua empresa?' }: { title?: string }) {
  return (
    <section aria-label="Solicitar orçamento" className="border-b border-line bg-night py-16 lg:py-20">
      <div className="container-site flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="label-mono text-teal">Orçamento sem compromisso</p>
          <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold">{title}</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="/contato"
            className="group inline-flex items-center justify-between gap-6 rounded-full bg-blue px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-blue-dark sm:justify-center"
          >
            Solicitar orçamento
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
          <a
            href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de um atendimento.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between gap-6 rounded-full border border-line-strong px-7 py-4 text-base font-semibold text-white transition-colors hover:border-white sm:justify-center"
          >
            Chamar no WhatsApp
            <WhatsAppIcon size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
