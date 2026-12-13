import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Menu, X, ArrowRight, Mail, Clock } from 'lucide-react'
import { Logo } from './Logo'
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './icons'
import { navLinks, site, whatsappLink } from '../config/site'
import markUrl from '../assets/logo-mark.webp'

const itemDelays = ['delay-[60ms]', 'delay-[100ms]', 'delay-[140ms]', 'delay-[180ms]', 'delay-[220ms]']

type Props = {
  path: string
}

export function Header({ path }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const openBtn = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLDivElement>(null)
  const progressBar = useRef<HTMLDivElement>(null)
  const pendingScroll = useRef<string | null>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
      setScrolled(y > 8)
      // Via CSSOM (JS): não é bloqueado pela CSP style-src 'self', ao contrário do atributo style inline
      if (progressBar.current) progressBar.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [path])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab' && drawer.current) {
        const f = drawer.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        const first = f[0]
        const last = f[f.length - 1]
        if (!first || !last) return
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      openBtn.current?.focus()
    }
  }, [open])

  useEffect(() => {
    if (open || !pendingScroll.current) return
    const href = pendingScroll.current
    pendingScroll.current = null
    requestAnimationFrame(() => {
      const target = document.querySelector(href)
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [open])

  const isActive = (href: string) => path === href
  const solid = scrolled || path !== '/'

  const handleMobileNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) {
      setOpen(false)
      return
    }
    e.preventDefault()
    pendingScroll.current = href
    setOpen(false)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          solid
            ? 'border-b border-white/10 bg-night/80 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-night/90 via-night/40 to-transparent'
        }`}
      >
        {/* Fio de luz no topo */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/60 to-transparent transition-opacity duration-300 ${
            solid ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`container-site flex items-center justify-between gap-6 transition-[height] duration-300 ${
            scrolled ? 'h-[4rem]' : 'h-[4.5rem]'
          }`}
        >
          <Logo />

          <nav aria-label="Menu principal" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md">
              {navLinks.map((l) => {
                const active = isActive(l.href)
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      aria-current={active ? 'location' : undefined}
                      className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-[0.92rem] font-medium transition-all duration-200 ${
                        active
                          ? 'bg-white/10 text-ink shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]'
                          : 'text-ink-3 hover:bg-white/[0.06] hover:text-ink'
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`size-1.5 rounded-full bg-teal transition-all duration-300 ${
                          active ? 'scale-100 opacity-100' : 'hidden scale-0 opacity-0'
                        }`}
                      />
                      {l.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de mais informações.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chamar no WhatsApp"
              className="hidden size-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-colors hover:border-teal hover:text-teal lg:inline-flex"
            >
              <WhatsAppIcon size={20} />
            </a>
            <a
              href="/contato"
              className="group hidden items-center gap-2.5 rounded-full bg-blue px-6 py-2.5 text-[0.95rem] font-semibold text-white shadow-lg shadow-blue/30 ring-1 ring-white/10 transition-all hover:-translate-y-px hover:bg-blue-dark hover:shadow-blue/50 sm:inline-flex"
            >
              Fale conosco
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <button
              ref={openBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="inline-flex size-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-ink backdrop-blur-md transition-colors hover:border-white/40 lg:hidden"
            >
              <Menu size={24} aria-hidden />
            </button>
          </div>
        </div>

        {/* Barra de progresso de leitura (largura animada via ref, sem style inline) */}
        <div
          aria-hidden
          className={`absolute inset-x-0 bottom-0 h-[2px] transition-opacity duration-300 ${
            solid ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            ref={progressBar}
            className="h-full origin-left scale-x-0 bg-gradient-to-r from-blue via-sky to-teal"
          />
        </div>
      </header>

      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          ref={drawer}
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!open}
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,24rem)] flex-col overflow-hidden rounded-l-3xl border-l border-white/10 bg-night text-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Brilho de fundo */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-blue/20 via-blue/5 to-transparent"
          />
          <img
            src={markUrl}
            alt=""
            aria-hidden
            width={400}
            height={312}
            loading="lazy"
            className="pointer-events-none absolute -right-24 bottom-32 aspect-[400/312] w-[26rem] max-w-none opacity-[0.07] select-none"
          />

          <div className="relative flex h-[4.5rem] items-center justify-between border-b border-white/10 px-5">
            <Logo tone="light" />
            <button
              ref={closeBtn}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white transition-colors hover:border-white"
            >
              <X size={24} aria-hidden />
            </button>
          </div>

          <nav aria-label="Menu mobile" className="relative flex-1 overflow-y-auto px-5 pt-6">
            <p className="label-mono text-white/50">Navegação</p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((l, i) => {
                const active = isActive(l.href)
                return (
                  <li
                    key={l.href}
                    className={`transition-all duration-300 ${
                      open ? `translate-x-0 opacity-100 ${itemDelays[i] ?? ''}` : 'translate-x-4 opacity-0 delay-0'
                    }`}
                  >
                    <a
                      href={l.href}
                      onClick={(e) => handleMobileNavClick(e, l.href)}
                      aria-current={active ? 'location' : undefined}
                      className={`group flex items-center gap-4 rounded-2xl border px-4 py-3.5 transition-colors ${
                        active
                          ? 'border-sky/40 bg-white/[0.07]'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span className={`font-mono text-xs font-bold ${active ? 'text-teal' : 'text-white/35'}`}>
                        0{i + 1}
                      </span>
                      <span className="flex-1 text-[1.2rem] font-bold text-white">{l.label}</span>
                      <ArrowRight
                        size={18}
                        className={`transition-all group-hover:translate-x-1 ${active ? 'text-teal' : 'text-white/40'}`}
                        aria-hidden
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="relative space-y-3 border-t border-white/10 bg-night/60 p-5 backdrop-blur-md">
            <p className="flex items-center gap-2 text-[0.85rem] text-white/60">
              <Clock size={15} className="text-teal" aria-hidden />
              {site.hours.label}
            </p>
            <a
              href="/contato"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-between rounded-full bg-blue px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blue/30 ring-1 ring-white/10"
            >
              Fale conosco
              <ArrowRight size={20} aria-hidden />
            </a>
            <a
              href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de mais informações.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-between rounded-full border border-white/25 bg-white/[0.04] px-6 py-3 text-base font-medium text-white"
            >
              Chamar no WhatsApp
              <WhatsAppIcon size={20} />
            </a>
            <div className="flex justify-end gap-2 pt-2">
              <DrawerSocial href={site.social.instagram} label="Instagram da Alfabyte">
                <InstagramIcon size={18} />
              </DrawerSocial>
              <DrawerSocial href={site.social.facebook} label="Facebook da Alfabyte">
                <FacebookIcon size={18} />
              </DrawerSocial>
              <DrawerSocial href={`mailto:${site.email}`} label={`Enviar e-mail para ${site.email}`} external={false}>
                <Mail size={18} aria-hidden />
              </DrawerSocial>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function DrawerSocial({
  href,
  label,
  children,
  external = true,
}: {
  href: string
  label: string
  children: ReactNode
  external?: boolean
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-teal hover:text-teal"
    >
      {children}
    </a>
  )
}