import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Menu, X, ArrowRight, Mail } from 'lucide-react'
import { Logo } from './Logo'
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './icons'
import { navLinks, site, whatsappLink } from '../config/site'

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
              className="inline-flex size-11 items-center justify-center rounded-lg border border-line-strong/80 bg-card/40 text-ink transition-colors hover:border-sky hover:text-sky lg:hidden"
            >
              <Menu size={22} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-night/75 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          ref={drawer}
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!open}
          className={`absolute inset-y-0 right-0 flex w-[min(92vw,25rem)] flex-col overflow-hidden border-l border-line bg-night text-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="relative flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line px-5">
            <Logo tone="light" />
            <button
              ref={closeBtn}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-line-strong text-ink-2 transition-colors hover:border-sky hover:text-sky"
            >
              <X size={21} aria-hidden />
            </button>
          </div>

          <nav aria-label="Menu mobile" className="relative flex-1 overflow-y-auto px-4 pt-5">
            <p className="px-2 label-mono text-ink-3">Navegação</p>
            <ul className="mt-3">
              {navLinks.map((l, i) => {
                const active = isActive(l.href)
                return (
                  <li
                    key={l.href}
                    className={`border-t border-line/80 transition-all duration-300 last:border-b ${
                      open ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                    }`}
                    style={{ transitionDelay: open ? `${50 + i * 45}ms` : '0ms' }}
                  >
                    <a
                      href={l.href}
                      onClick={(e) => handleMobileNavClick(e, l.href)}
                      aria-current={active ? 'location' : undefined}
                      className={`group flex min-h-16 items-center gap-4 rounded-md px-3 py-3 text-[1.1rem] font-bold transition-colors ${
                        active ? 'bg-card text-white' : 'text-ink-2 hover:bg-card/70 hover:text-white'
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`flex size-7 shrink-0 items-center justify-center rounded-md border text-[0.68rem] font-medium ${
                          active ? 'border-teal/50 bg-teal/10 text-teal' : 'border-line-strong text-ink-3'
                        }`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {l.label}
                      <ArrowRight
                        size={18}
                        className={`ml-auto transition-transform group-hover:translate-x-0.5 ${
                          active ? 'text-teal' : 'text-ink-3'
                        }`}
                        aria-hidden
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="relative shrink-0 border-t border-line bg-night px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
            <p className="mb-3 label-mono text-ink-3">Contato rápido</p>
            <div className="space-y-2.5">
              <a
                href="/contato"
                onClick={() => setOpen(false)}
                className="flex min-h-12 w-full items-center justify-between rounded-lg bg-blue px-5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-blue-dark"
              >
                Solicitar atendimento
                <ArrowRight size={19} aria-hidden />
              </a>
              <a
                href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de mais informações.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-between rounded-lg border border-line-strong px-5 text-[0.95rem] font-medium text-white transition-colors hover:border-teal"
              >
                Chamar no WhatsApp
                <WhatsAppIcon size={19} />
              </a>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <a
                href={`mailto:${site.email}`}
                className="max-w-[13rem] truncate text-xs text-ink-3 transition-colors hover:text-white"
              >
                {site.email}
              </a>
              <div className="flex gap-2">
                <DrawerSocial href={site.social.instagram} label="Instagram da Alfabyte">
                  <InstagramIcon size={16} />
                </DrawerSocial>
                <DrawerSocial href={site.social.facebook} label="Facebook da Alfabyte">
                  <FacebookIcon size={16} />
                </DrawerSocial>
                <DrawerSocial href={`mailto:${site.email}`} label={`Enviar e-mail para ${site.email}`} external={false}>
                  <Mail size={16} aria-hidden />
                </DrawerSocial>
              </div>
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
      className="inline-flex size-9 items-center justify-center rounded-md border border-line-strong text-ink-3 transition-colors hover:border-teal hover:text-teal"
    >
      {children}
    </a>
  )
}