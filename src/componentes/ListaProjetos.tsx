import { useState } from 'react'
import { projetos } from '../dados/projetos'
import { caminhoProjeto } from '../paginas/info'
import { Link } from '../rotas'
import { Etiquetas } from './Etiquetas'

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
        {visiveis.map((projeto) => {
          const capa = projeto.imagens?.[0]
          return (
            <li key={projeto.slug} className="card">
              {capa && (
                <div className="card-capa">
                  <img src={capa.arquivo} alt="" width={capa.largura} height={capa.altura} loading="lazy" />
                </div>
              )}
              <div className="card-texto">
                <h3>
                  <Link href={caminhoProjeto(projeto.slug)}>{projeto.nome}</Link>
                </h3>
                <p>{projeto.resumo}</p>
                <ul className="destaques">
                  {projeto.destaques.map((destaque) => (
                    <li key={destaque}>{destaque}</li>
                  ))}
                </ul>
                <Etiquetas itens={projeto.tecnologias} rotulo="Tecnologias" />
                <p className="acoes">
                  <span className="ver-mais" aria-hidden="true">
                    Ver projeto
                  </span>
                  <a href={projeto.repositorio} aria-label={`Código do ${projeto.nome} no GitHub`}>
                    Código no GitHub
                  </a>
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
