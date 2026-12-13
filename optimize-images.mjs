import sharp from 'sharp'
import { readFileSync } from 'node:fs'

const jobs = [
  // Hero mobile: duas larguras para srcset (arquivos novos)
  { in: 'public/hero-mobile.webp', out: 'public/hero-mobile-720.webp', w: 720, q: 62 },
  { in: 'public/hero-mobile.webp', out: 'public/hero-mobile-540.webp', w: 540, q: 62 },

  // Logos: sobrescrevem o mesmo arquivo (imports continuam iguais)
  { in: 'src/assets/logo-mark-sm.webp', out: 'src/assets/logo-mark-sm.webp', w: 144, q: 75 },
  { in: 'src/assets/logo-mark.webp', out: 'src/assets/logo-mark.webp', w: 400, q: 70 },
]

for (const j of jobs) {
  // Lê para memória antes, para poder sobrescrever o próprio arquivo
  const input = readFileSync(j.in)
  const info = await sharp(input)
    .resize({ width: j.w, withoutEnlargement: true })
    .webp({ quality: j.q, effort: 6 })
    .toFile(j.out)
  console.log(`${j.out}  ${(info.size / 1024).toFixed(1)} KiB  (${info.width}x${info.height})`)
}