import { useEffect } from 'react'
import { contato, perfil } from './dados/perfil'
import { projetos } from './dados/projetos'
import { caminhoProjeto, paginas } from './paginas/info'
import { Inicio } from './paginas/Inicio'
import { PaginaNaoEncontrada } from './paginas/PaginaNaoEncontrada'
import { PaginaProjeto } from './paginas/PaginaProjeto'
import { irParaAncora, Link, useCaminho } from './rotas'

const secoes = [
  { href: '/#projetos', nome: 'Projetos' },
  { href: '/#pesquisa', nome: 'Pesquisa' },
  { href: '/#habilidades', nome: 'Habilidades' },
  { href: '/#sobre', nome: 'Sobre' },
  { href: '/#contato', nome: 'Contato' },
]

export function App() {
  const caminho = useCaminho()
  const projeto = projetos.find((item) => caminhoProjeto(item.slug) === caminho)

  useEffect(() => {
    const pagina = paginas.find((item) => item.caminho === caminho)
    document.title = pagina?.titulo ?? `Página não encontrada | ${perfil.nome}`
  }, [caminho])

  // Links como /#projetos abertos direto: a seção só existe depois do primeiro desenho.
  useEffect(irParaAncora, [])

  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="topo">
        <div className="faixa topo-interno">
          <Link className="marca" href="/">
            Kelvin Fernandes
          </Link>
          <nav aria-label="Principal">
            <ul>
              {secoes.map((secao) => (
                <li key={secao.href}>
                  <Link href={secao.href}>{secao.nome}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="conteudo" tabIndex={-1}>
        {caminho === '/' ? (
          <Inicio />
        ) : projeto ? (
          <PaginaProjeto key={projeto.slug} projeto={projeto} />
        ) : (
          <PaginaNaoEncontrada />
        )}
      </main>
      <footer className="rodape">
        <div className="faixa">
          <p>{perfil.nome}</p>
          <a href={contato.github}>GitHub</a>
        </div>
      </footer>
    </>
  )
}
