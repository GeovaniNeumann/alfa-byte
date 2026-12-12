import markUrl from '../assets/logo-mark-sm.webp'

type Props = {
  /** "light" = texto claro (fundos escuros); "dark" = texto escuro (fundos claros) */
  tone?: 'light' | 'dark'
  href?: string
  className?: string
}

export function Logo({ tone = 'dark', href = '/', className = '' }: Props) {
  return (
    <a href={href} className={`inline-flex items-center gap-3 ${className}`} aria-label="Alfabyte: ir para o início">
      <img src={markUrl} alt="" width={44} height={34} className="h-8 w-auto sm:h-9" decoding="async" />
      <span className="flex flex-col leading-none">
        <span className="font-display font-wide text-[1.3rem] font-extrabold tracking-[0.02em]">
          <span className={tone === 'light' ? 'text-white' : 'text-ink'}>ALFA</span>
          <span className={tone === 'light' ? 'text-teal' : 'text-sky'}>BYTE</span>
        </span>
        <span className={`label-mono mt-1 !text-[0.56rem] !tracking-[0.18em] ${tone === 'light' ? 'text-white/60' : 'text-ink-3'}`}>
          Manutenção &amp; Sistemas
        </span>
      </span>
    </a>
  )
}

/** Quadradinho "byte" da logo, usado como marcador */
export function Byte({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`inline-block size-2 shrink-0 bg-blue ${className}`} />
}
