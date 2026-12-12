import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { Hero } from './sections/Hero'
import { Differentials } from './sections/Differentials'
import { About } from './sections/About'
import { Services } from './sections/Services'
import { Faq } from './sections/Faq'
import { Contact } from './sections/Contact'
import { AboutPage } from './pages/AboutPage'
import { ServicesPage } from './pages/ServicesPage'
import { PlansPage } from './pages/PlansPage'
import { ContactPage } from './pages/ContactPage'
import { Privacy } from './pages/Privacy'
import { NotFound } from './pages/NotFound'

/** Normaliza o caminho ("/sobre/" -> "/sobre") */
export const normalizePath = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <Differentials />
      <About />
      <Services />
      <Faq />
      <Contact />
    </main>
  )
}

const routes: Record<string, () => React.JSX.Element> = {
  '/': Home,
  '/sobre': AboutPage,
  '/servicos': ServicesPage,
  '/planos': PlansPage,
  '/contato': ContactPage,
  '/politica-de-privacidade': Privacy,
}

export function App({ path }: { path: string }) {
  const route = normalizePath(path)
  const Page = routes[route] ?? NotFound

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] bg-blue px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <Header path={route} />
      <Page />
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
