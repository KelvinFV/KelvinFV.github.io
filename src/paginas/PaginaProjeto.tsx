import { Etiquetas } from '../componentes/Etiquetas'
import { Galeria } from '../componentes/Galeria'
import type { Projeto } from '../dados/tipos'
import { Link } from '../rotas'

export function PaginaProjeto({ projeto }: { projeto: Projeto }) {
  const { arquitetura, comoRodar, imagens = [] } = projeto
  const capa = imagens[0]
  return (
    <article>
      <div className="abertura">
        <div className="faixa abertura-interna">
          <div>
            <p>
              <Link href="/#projetos">Todos os projetos</Link>
            </p>
            <h1>{projeto.nome}</h1>
            <p className="cargo">{projeto.resumo}</p>
            <Etiquetas itens={projeto.tecnologias} rotulo="Tecnologias" />
            <p className="acoes">
              <a className="botao" href={projeto.repositorio}>
                Ver código no GitHub
              </a>
              {imagens.length > 0 && <a href="#telas">Ver telas</a>}
            </p>
          </div>
          {capa && (
            <img className="moldura" src={capa.arquivo} alt={capa.alt} width={capa.largura} height={capa.altura} />
          )}
        </div>
      </div>

      <section className="faixa secao texto-largo">
        <h2>Visão geral</h2>
        {projeto.visaoGeral.map((paragrafo) => (
          <p key={paragrafo}>{paragrafo}</p>
        ))}
      </section>

      {imagens.length > 0 && (
        <section id="telas" className="faixa secao sem-topo">
          <h2>Telas</h2>
          <p className="subtitulo">Selecione uma imagem para ampliar.</p>
          <Galeria imagens={imagens} />
        </section>
      )}

      <section className="secao fundo">
        <div className="faixa">
          <h2>Arquitetura</h2>
          <p>{arquitetura.texto}</p>
          <ol className="fluxo" aria-label="Caminho dos dados">
            {arquitetura.fluxo.map((etapa) => (
              <li key={etapa.nome}>
                <strong>{etapa.nome}</strong>
                <span>{etapa.descricao}</span>
              </li>
            ))}
          </ol>
          <h3>Organização do código</h3>
          <dl className="definicoes">
            {arquitetura.modulos.map((modulo) => (
              <div key={modulo.nome}>
                <dt>
                  <code>{modulo.nome}</code>
                </dt>
                <dd>{modulo.descricao}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="faixa secao">
        <h2>Decisões técnicas</h2>
        <div className="decisoes">
          {projeto.decisoes.map((decisao) => (
            <div key={decisao.titulo}>
              <h3>{decisao.titulo}</h3>
              <p>{decisao.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="secao fundo">
        <div className="faixa texto-largo">
          <h2>Como rodar</h2>
          <p>Você vai precisar de: {comoRodar.requisitos}</p>
          <ol className="passos">
            {comoRodar.passos.map((passo) => (
              <li key={passo.titulo}>
                <h3>{passo.titulo}</h3>
                {passo.codigo && (
                  <pre tabIndex={0} role="region" aria-label={`Comandos: ${passo.titulo}`}>
                    <code>{passo.codigo}</code>
                  </pre>
                )}
                {passo.texto && <p>{passo.texto}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="faixa secao colunas">
        <div>
          <h2>Testes</h2>
          <p>{projeto.testes}</p>
        </div>
        <div>
          <h2>Limitações</h2>
          <ul>
            {projeto.limitacoes.map((limitacao) => (
              <li key={limitacao}>{limitacao}</li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}
