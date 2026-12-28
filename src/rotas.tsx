import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'

// Roteador mínimo sobre a History API. Dispensa uma biblioteca de rotas.
const ouvintes = new Set<() => void>()

/** Avisa os componentes e desenha a página antes de mexer na rolagem. */
const avisar = () => flushSync(() => ouvintes.forEach((ouvinte) => ouvinte()))

window.addEventListener('popstate', avisar)

const normalizar = (caminho: string) => (caminho.endsWith('/') ? caminho : `${caminho}/`)

export function useCaminho() {
  return useSyncExternalStore(
    (ouvinte) => {
      ouvintes.add(ouvinte)
      return () => ouvintes.delete(ouvinte)
    },
    () => normalizar(window.location.pathname),
  )
}

export function irParaAncora() {
  const id = window.location.hash.slice(1)
  if (id) document.getElementById(id)?.scrollIntoView()
}

function navegar(destino: URL) {
  const trocaDePagina = normalizar(destino.pathname) !== normalizar(window.location.pathname)
  const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Transição suave entre páginas, nos navegadores que têm esse recurso.
  if (trocaDePagina && !semMovimento && 'startViewTransition' in document) {
    document.startViewTransition(() => mostrar(destino))
  } else {
    mostrar(destino)
  }
}

function mostrar(destino: URL) {
  window.history.pushState(null, '', destino)
  avisar()
  if (destino.hash) {
    irParaAncora()
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  // Leva o foco ao novo conteúdo, para leitores de tela e teclado.
  const alvo = document.getElementById(destino.hash.slice(1)) ?? document.querySelector('h1')
  if (alvo instanceof HTMLElement) {
    alvo.tabIndex = -1
    alvo.focus({ preventScroll: true })
  }
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

/** Link interno: troca de página sem recarregar o site. */
export function Link({ href, ...resto }: LinkProps) {
  function aoClicar(evento: MouseEvent<HTMLAnchorElement>) {
    const abreEmOutroLugar =
      evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey
    if (abreEmOutroLugar) return
    evento.preventDefault()
    navegar(new URL(href, window.location.href))
  }
  return <a href={href} onClick={aoClicar} {...resto} />
}
