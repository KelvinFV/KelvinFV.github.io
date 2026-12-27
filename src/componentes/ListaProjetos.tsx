import { useState } from 'react'
import { projetos } from '../dados/projetos'
import { caminhoProjeto } from '../paginas/info'
import { Link } from '../rotas'

const tecnologias = [...new Set(projetos.flatMap((projeto) => projeto.tecnologias))].sort((a, b) =>
  a.localeCompare(b, 'pt-BR'),
)

export function ListaProjetos() {
  const [filtro, setFiltro] = useState<string | null>(null)
  const visiveis = filtro
    ? projetos.filter((projeto) => projeto.tecnologias.includes(filtro))
    : projetos

  return (
    <>
      <div className="filtros" role="group" aria-label="Filtrar projetos por tecnologia">
        <button type="button" aria-pressed={filtro === null} onClick={() => setFiltro(null)}>
          Todos
        </button>
        {tecnologias.map((tecnologia) => (
          <button
            key={tecnologia}
            type="button"
            aria-pressed={filtro === tecnologia}
            onClick={() => setFiltro(filtro === tecnologia ? null : tecnologia)}
          >
            {tecnologia}
          </button>
        ))}
      </div>
      <p className="contagem" role="status">
        {visiveis.length} {visiveis.length === 1 ? 'projeto' : 'projetos'}
        {filtro && ` com ${filtro}`}
      </p>
      <ul className="cards">
        {visiveis.map((projeto) => (
          <li key={projeto.slug} className="card">
            <h3>
              <Link href={caminhoProjeto(projeto.slug)}>{projeto.nome}</Link>
            </h3>
            <p>{projeto.resumo}</p>
            <ul className="destaques">
              {projeto.destaques.map((destaque) => (
                <li key={destaque}>{destaque}</li>
              ))}
            </ul>
            <p className="tecnologias">{projeto.tecnologias.join(', ')}</p>
            <p className="acoes">
              <Link href={caminhoProjeto(projeto.slug)} aria-label={`Ver detalhes do ${projeto.nome}`}>
                Ver detalhes
              </Link>
              <a href={projeto.repositorio} aria-label={`Código do ${projeto.nome} no GitHub`}>
                Código no GitHub
              </a>
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}
