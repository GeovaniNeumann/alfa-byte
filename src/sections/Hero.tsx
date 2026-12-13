import { ArrowRight } from 'lucide-react'
import { WhatsAppIcon } from '../components/icons'
import { whatsappLink, site } from '../config/site'

const specs = [
  { k: 'Atendimento', v: 'Remoto e presencial' },
  { k: 'Contratos', v: 'Mensal ou avulso' },
  { k: 'Horário', v: site.hours.label },
]

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden border-b border-line bg-night pt-[4.5rem]">
      {/* Desktop: imagem horizontal à direita */}
      <div className="hidden lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:flex lg:w-[64%] lg:items-center">
        <img
          src="/hero.webp"
          srcSet="/hero-854.webp 854w, /hero.webp 1366w"
          sizes="(min-width: 1024px) 64vw, 100vw"
          alt="Alfabyte Manutenção & Sistemas: notebook, mouse e circuitos digitais em ambiente de tecnologia"
          width={1366}
          height={768}
          fetchPriority="high"
          decoding="async"
          className="lg:mask-fade-r block h-auto w-full object-cover lg:aspect-auto"
        />
        {/* Gradiente leve: escurece só a borda esquerda da imagem (junto ao texto) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-night/70 via-night/10 to-transparent"
        />
        {/* Leve escurecimento no topo e na base para fundir com as bordas */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-night/20"
        />
      </div>

      {/* Mobile: banner vertical no topo */}
      <div className="relative -mt-12 lg:mt-0 lg:hidden">
        <img
          src="/hero-mobile-720.webp"
          srcSet="/hero-mobile-540.webp 540w, /hero-mobile-720.webp 720w"
          sizes="100vw"
          alt="Alfabyte Manutenção & Sistemas: identidade visual com circuitos digitais, notebook e mouse"
          width={720}
          height={1280}
          fetchPriority="high"
          decoding="async"
          className="mask-fade-b block aspect-[9/16] h-auto w-full object-cover"
        />
        {/* Escurecimento leve na imagem inteira */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-night/12" />
        {/* Degradê: logo preservada, escurece só da metade para baixo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-40% via-night/45 via-70% to-night"
        />
      </div>

      {/* Conteúdo */}
      <div className="container-site relative -mt-[18rem] pb-10 lg:mt-0 lg:flex lg:min-h-[38rem] lg:flex-col lg:justify-center lg:pt-10 lg:pb-12">
        {/* Faixa escura atrás do texto (mobile) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-20 bottom-0 -z-10 bg-gradient-to-b from-transparent via-night/70 to-night lg:hidden"
        />
        {/* Faixa escura atrás do texto (desktop): só cobre a área do texto */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[50%] bg-gradient-to-r from-night/80 via-night/40 to-transparent lg:block"
        />

        <div className="max-w-xl pt-2 lg:max-w-[34rem]">
          <p className="label-mono text-teal">Suporte · Redes · Sistemas · Sites</p>

          <h1 className="mt-5 text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold">
            Suporte de TI e sistemas para empresas que <span className="text-sky">não podem parar.</span>
          </h1>

          <p className="mt-6 max-w-lg text-[1.1rem] leading-relaxed md:text-[1.15rem]">
            Cuidamos dos computadores, da rede, dos dados e dos sistemas da sua empresa. Você liga para um só lugar, e a
            gente resolve.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contato"
              className="group inline-flex items-center justify-between gap-6 rounded-full bg-blue px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-dark sm:justify-center"
            >
              Solicitar orçamento
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de um atendimento.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-6 rounded-full border border-line-strong px-7 py-3 text-base font-semibold text-white transition-colors hover:border-white sm:justify-center"
            >
              Chamar no WhatsApp
              <WhatsAppIcon size={20} />
            </a>
          </div>
        </div>

        <dl className="mt-12 grid border-t border-line sm:grid-cols-3 lg:max-w-[40rem]">
          {specs.map((s) => (
            <div
              key={s.k}
              className="border-b border-line py-3.5 sm:border-b-0 sm:py-4 sm:pr-4 sm:[&+div]:border-l sm:[&+div]:pl-4"
            >
              <dt className="label-mono text-ink-3">{s.k}</dt>
              <dd className="mt-1 text-[0.98rem] font-medium text-white">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}