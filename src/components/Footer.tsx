import { Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './icons'
import { navLinks, site, whatsappLink } from '../config/site'
import { services } from '../data/content'

export function Footer() {
  const year = new Date().getFullYear()
  const a = site.address

  return (
    <footer className="bg-night text-white/75">

      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr] lg:gap-10">
        <div>
          <Logo tone="light" href="/" />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-white/60">
            Soluções de TI para empresas: suporte, manutenção, infraestrutura, sistemas e sites, com atendimento próximo e
            transparente.
          </p>
          <div className="mt-6 flex gap-3">
            <FooterSocial href={site.social.instagram} label="Instagram da Alfabyte">
              <InstagramIcon />
            </FooterSocial>
            <FooterSocial href={site.social.facebook} label="Facebook da Alfabyte">
              <FacebookIcon />
            </FooterSocial>
            <FooterSocial href={`mailto:${site.email}`} label={`Enviar e-mail para ${site.email}`} external={false}>
              <Mail size={20} aria-hidden />
            </FooterSocial>
          </div>
        </div>

        <FooterCol title="Navegação">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/politica-de-privacidade" className="transition hover:text-white">
              Política de Privacidade
            </a>
          </li>
        </FooterCol>

        <FooterCol title="Serviços">
          {services.map((s) => (
            <li key={s.title}>
              <a href={`/servicos#${s.id}`} className="transition hover:text-white">
                {s.title}
              </a>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Contato">
          <li>
            <a href={`mailto:${site.email}`} className="flex items-start gap-3 break-all transition hover:text-white">
              <Mail size={20} className="mt-0.5 shrink-0 text-teal" aria-hidden />
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={whatsappLink('Olá! Vim pelo site da Alfabyte.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition hover:text-white"
            >
              <WhatsAppIcon size={20} className="mt-0.5 shrink-0 text-teal" />
              {site.whatsappDisplay}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <Clock size={20} className="mt-0.5 shrink-0 text-teal" aria-hidden />
            {site.hours.label}
          </li>
          <li className="flex items-start gap-3">
            <MapPin size={20} className="mt-0.5 shrink-0 text-teal" aria-hidden />
            {a.defined ? (
              <address className="not-italic">
                {a.street}
                {a.district && ` - ${a.district}`}
                <br />
                {a.city}/{a.state} {a.postalCode && `- CEP ${a.postalCode}`}
              </address>
            ) : (
              <span>
                Atendimento remoto em todo o Brasil
                <span className="block text-sm text-white/50">Endereço físico em breve</span>
              </span>
            )}
          </li>
        </FooterCol>
      </div>

      <div className="border-t border-white/15">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-sm text-white/50 sm:flex-row">
          <p suppressHydrationWarning>
            © {year} {site.legalName}. Todos os direitos reservados.
          </p>
          <a href="/politica-de-privacidade" className="inline-flex items-center gap-1 transition hover:text-white/75">
            Política de Privacidade
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="label-mono text-white">{title}</h2>
      <ul className="mt-5 space-y-3 text-[0.95rem]">{children}</ul>
    </div>
  )
}

function FooterSocial({
  href,
  label,
  children,
  external = true,
}: {
  href: string
  label: string
  children: React.ReactNode
  external?: boolean
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-teal hover:text-teal"
    >
      {children}
    </a>
  )
}
