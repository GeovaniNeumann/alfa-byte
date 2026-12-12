import { differentials } from '../data/content'

/** Faixa de diferenciais logo abaixo do hero */
export function Differentials() {
  return (
    <section aria-label="Diferenciais da Alfabyte" className="border-b border-line bg-paper-2">
      <div className="container-site">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((d) => (
            <li
              key={d.title}
              className="flex gap-4 border-b border-line py-6 last:border-b-0 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-l lg:first:border-l-0 sm:[&:nth-child(2)]:border-l lg:[&:nth-child(3)]:border-l"
            >
              <d.icon size={26} strokeWidth={1.5} className="mt-0.5 shrink-0 text-sky" aria-hidden />
              <div>
                <h2 className="text-[1.05rem] font-bold">{d.title}</h2>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-2">{d.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
