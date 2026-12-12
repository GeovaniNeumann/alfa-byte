import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Menu, X, ArrowRight, Mail } from 'lucide-react'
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
  const pendingScroll = useRef<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
        className={`fixed inset-x-0 top-0 z-40 border-b bg-paper/95 backdrop-blur-sm transition-colors ${
          scrolled || path !== '/' ? 'border-line' : 'border-transparent'
        }`}
      >
        <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Menu principal" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((l) => {
                const active = isActive(l.href)
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      aria-current={active ? 'location' : undefined}
                      className={`group relative flex items-center pb-1 text-[0.95rem] font-medium transition-colors ${
                        active ? 'text-ink' : 'text-ink-3 hover:text-ink'
                      }`}
                    >
                      {l.label}
                      <span
                        aria-hidden
                        className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-teal transition-transform duration-300 ease-out ${
                          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/contato"
              className="group hidden items-center gap-2.5 rounded-full bg-blue px-6 py-1.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-blue-dark sm:inline-flex"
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
              className="inline-flex size-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-line-strong lg:hidden"
            >
              <Menu size={24} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          ref={drawer}
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!open}
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,24rem)] flex-col overflow-hidden bg-night text-white transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <img
            src={markUrl}
            alt=""
            aria-hidden
            width={400}
            height={312}
            loading="lazy"
            className="pointer-events-none absolute -right-24 bottom-24 aspect-[400/312] w-[26rem] max-w-none opacity-[0.09] select-none"
          />

          <div className="relative flex h-[4.5rem] items-center justify-between border-b border-white/15 px-5">
            <Logo tone="light" />
            <button
              ref={closeBtn}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex size-12 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white"
            >
              <X size={24} aria-hidden />
            </button>
          </div>

          <nav aria-label="Menu mobile" className="relative flex-1 overflow-y-auto px-5 pt-6">
            <p className="label-mono text-white/50">Navegação</p>
            <ul className="mt-3 border-t border-white/15">
              {navLinks.map((l, i) => {
                const active = isActive(l.href)
                return (
                  <li
                    key={l.href}
                    className={`border-b border-white/15 transition-all duration-300 ${
                      open ? `translate-x-0 opacity-100 ${itemDelays[i] ?? ''}` : 'translate-x-4 opacity-0 delay-0'
                    }`}
                  >
                    <a
                      href={l.href}
                      onClick={(e) => handleMobileNavClick(e, l.href)}
                      aria-current={active ? 'location' : undefined}
                      className="group relative flex items-center justify-between py-4 pl-4 text-[1.35rem] font-bold text-white"
                    >
                      <span
                        aria-hidden
                        className={`pointer-events-none absolute inset-y-2 left-0 w-[3px] origin-top rounded-full bg-teal transition-transform duration-300 ease-out ${
                          active ? 'scale-y-100' : 'scale-y-0'
                        }`}
                      />
                      {l.label}
                      <ArrowRight size={18} className="text-white/40" aria-hidden />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="relative space-y-3 p-5">
            <a
              href="/contato"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-between rounded-full bg-blue px-6 py-3 text-base font-semibold text-white"
            >
              Fale conosco
              <ArrowRight size={20} aria-hidden />
            </a>
            <a
              href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de mais informações.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-between rounded-full border border-white/25 px-6 py-3 text-base font-medium text-white"
            >
              Chamar no WhatsApp
              <WhatsAppIcon size={20} />
            </a>
            <div className="flex justify-end gap-2 pt-3">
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