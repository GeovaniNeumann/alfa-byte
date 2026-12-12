import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { App, normalizePath } from './App'

const container = document.getElementById('root')!
const path = window.location.pathname
const prerendered = document.documentElement.dataset.page

const app = (
  <StrictMode>
    <App path={path} />
  </StrictMode>
)

// No build, o HTML já vem pré-renderizado e o React só "hidrata" o conteúdo existente.
// Se o servidor entregar um HTML de outra rota (fallback de hospedagem) ou estivermos em desenvolvimento,
// renderiza do zero para garantir que a página certa apareça.
if (prerendered && normalizePath(prerendered) === normalizePath(path) && container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
