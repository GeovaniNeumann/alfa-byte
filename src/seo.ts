import { site } from './config/site'
import { faqs, services } from './data/content'

export type PageMeta = {
  path: string
  title: string
  description: string
  noindex?: boolean
  jsonLd?: object[]
}

const orgId = `${site.url}/#organizacao`

function businessSchema() {
  const a = site.address
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': orgId,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/logo-alfabyte.webp`, // Alterado de .png para .webp
    image: `${site.url}/og-image.webp`,      // Alterado de .jpg para .webp
    description:
      'Empresa de soluções de TI: suporte técnico, manutenção de computadores, redes, desenvolvimento de sistemas, criação de sites e segurança da informação para empresas.',
    email: site.email,
    telephone: `+${site.whatsapp}`,
    sameAs: [site.social.instagram, site.social.facebook],
    areaServed: { '@type': 'Country', name: 'Brasil' },
    knowsLanguage: 'pt-BR',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: site.hours.days,
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: site.email,
      telephone: `+${site.whatsapp}`,
      availableLanguage: 'Portuguese',
    },
    ...(a.defined
      ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.city,
        addressRegion: a.state,
        postalCode: a.postalCode,
        addressCountry: a.country,
          },
        }
      : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de TI',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.description },
      })),
    },
  }
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: 'pt-BR',
  publisher: { '@id': orgId },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const breadcrumb = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Início', item: `${site.url}/` },
    { '@type': 'ListItem', position: 2, name, item: `${site.url}${path}` },
  ],
})

export const pages: Record<string, PageMeta> = {
  '/': {
    path: '/',
    title: 'Alfabyte | Suporte de TI, Manutenção e Desenvolvimento de Sistemas para Empresas',
    description:
      'Soluções completas de TI para empresas: suporte técnico, manutenção de computadores, redes, segurança, backup, desenvolvimento de sistemas e criação de sites. Peça um orçamento.',
    jsonLd: [businessSchema(), websiteSchema, faqSchema],
  },
  '/sobre': {
    path: '/sobre',
    title: 'Sobre a Alfabyte | Parceira de TI para Empresas',
    description:
      'Conheça a Alfabyte Manutenção & Sistemas: missão, valores e como trabalhamos para cuidar do suporte, da infraestrutura e dos sistemas da sua empresa.',
    jsonLd: [breadcrumb('Sobre', '/sobre')],
  },
  '/servicos': {
    path: '/servicos',
    title: 'Serviços de TI para Empresas | Suporte, Redes, Sistemas e Sites | Alfabyte',
    description:
      'Suporte técnico e help desk, manutenção de computadores, redes e infraestrutura, desenvolvimento de sistemas, criação de sites, segurança e backup para empresas.',
    jsonLd: [breadcrumb('Serviços', '/servicos')],
  },
  '/planos': {
    path: '/planos',
    title: 'Planos e Preços de Suporte de TI para Empresas | Alfabyte',
    description:
      'Suporte de TI avulso, contrato mensal ou projeto sob medida. Entenda como funcionam os planos da Alfabyte e peça um orçamento sem compromisso.',
    jsonLd: [breadcrumb('Planos e preços', '/planos'), faqSchema],
  },
  '/contato': {
    path: '/contato',
    title: 'Contato e Orçamento de TI | Alfabyte',
    description:
      'Fale com a Alfabyte pelo formulário, WhatsApp ou e-mail e peça um orçamento de suporte de TI, manutenção, redes, sistemas ou sites para sua empresa.',
    jsonLd: [breadcrumb('Contato', '/contato'), faqSchema],
  },
  '/politica-de-privacidade': {
    path: '/politica-de-privacidade',
    title: 'Política de Privacidade | Alfabyte',
    description:
      'Saiba como a Alfabyte trata seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD).',
  },
  '/404': {
    path: '/404',
    title: 'Página não encontrada | Alfabyte',
    description: 'A página que você procura não existe ou foi movida.',
    noindex: true,
  },
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** JSON seguro para <script>: impede fechamento da tag e injeção de HTML. */
const safeJson = (o: object) =>
  JSON.stringify(o).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')

export function renderHead(meta: PageMeta): string {
  const url = site.url + (meta.path === '/' ? '/' : meta.path)
  const image = `${site.url}/og-image.webp` // Alterado de .jpg para .webp
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    !meta.noindex && `<link rel="canonical" href="${url}" />`,
    `<meta name="author" content="${site.name}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Logo da Alfabyte Manutenção &amp; Sistemas" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    ...(meta.jsonLd ?? []).map((o) => `<script type="application/ld+json">${safeJson(o)}</script>`),
  ]
  return tags.filter(Boolean).join('\n    ')
}