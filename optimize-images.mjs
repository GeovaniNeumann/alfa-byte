import sharp from 'sharp'
import { readFileSync } from 'node:fs'

const jobs = [
  // Hero desktop: versão menor para o srcset (hero.webp continua como a de 1366)
  { in: 'public/hero.webp', out: 'public/hero-854.webp', w: 854, q: 68 },

  // Logos: sobrescrevem o mesmo arquivo, então os imports não mudam
  { in: 'src/assets/logo-mark-sm.webp', out: 'src/assets/logo-mark-sm.webp', w: 104, q: 75 },
  { in: 'src/assets/logo-mark.webp', out: 'src/assets/logo-mark.webp', w: 400, q: 60 },
]

for (const j of jobs) {
  // Lê para a memória antes, para poder sobrescrever o próprio arquivo
  const input = readFileSync(j.in)
  const info = await sharp(input)
    .resize({ width: j.w, withoutEnlargement: true })
    .webp({ quality: j.q, effort: 6 })
    .toFile(j.out)
  console.log(`${j.out}  ${(info.size / 1024).toFixed(1)} KiB  (${info.width}x${info.height})`)
}