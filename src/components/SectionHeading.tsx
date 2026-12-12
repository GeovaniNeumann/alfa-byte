import type { ReactNode } from 'react'
import { Byte } from './Logo'

type Props = {
  id?: string
  label: string
  title: ReactNode
  subtitle?: ReactNode
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2'
}

/** Cabeçalho de seção no estilo ficha técnica: etiqueta mono + título largo */
export function SectionHeading({ id, label, title, subtitle, tone = 'dark', as: Tag = 'h2' }: Props) {
  const light = tone === 'light'
  return (
    <div className="max-w-3xl">
      <p className={`label-mono flex items-center gap-2.5 ${light ? 'text-teal' : 'text-sky'}`}>
        <Byte className={light ? 'bg-teal' : ''} />
        {label}
      </p>
      <Tag id={id} className={`mt-4 text-[clamp(1.85rem,3.8vw,2.9rem)] font-extrabold ${light ? 'text-white' : ''}`}>
        {title}
      </Tag>
      {subtitle && (
        <p className={`mt-5 max-w-2xl text-[1.075rem] leading-relaxed ${light ? 'text-white/70' : 'text-ink-2'}`}>{subtitle}</p>
      )}
    </div>
  )
}
