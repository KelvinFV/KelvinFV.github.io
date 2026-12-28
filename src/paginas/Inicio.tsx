import { Etiquetas } from '../componentes/Etiquetas'
import { ListaProjetos } from '../componentes/ListaProjetos'
import { Vitrine } from '../componentes/Vitrine'
import { contato, habilidades, perfil, pesquisa } from '../dados/perfil'
import { projetos } from '../dados/projetos'
import { Link } from '../rotas'

const semProtocolo = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const contatos = [
  { nome: 'GitHub', href: contato.github, texto: semProtocolo(contato.github) },
  { nome: 'LinkedIn', href: contato.linkedin, texto: semProtocolo(contato.linkedin) },
  { nome: 'E-mail', href: contato.email && `mailto:${contato.email}`, texto: contato.email },
  { nome: 'Currículo', href: contato.curriculo, texto: 'Abrir em PDF' },
]
const preenchidos = contatos.filter((item) => item.href)
const pendentes = contatos.filter((item) => !item.href)

export function Inicio() {
  return (
    <>
      <div className="abertura">
        <div className="faixa abertura-interna">
          <div>
            <h1>{perfil.nome}</h1>
            <p className="cargo">{perfil.cargo}</p>
            <p>{perfil.apresentacao}</p>
            <p className="acoes">
              <Link className="botao" href="/#projetos">
                Ver projetos
              </Link>
              <Link href="/#contato">Entrar em contato</Link>
            </p>
          </div>
          <Vitrine projeto={projetos[0]} />
        </div>
      </div>

      <section id="projetos" className="faixa secao" aria-labelledby="titulo-projetos">
        <h2 id="titulo-projetos">Projetos</h2>
        <ListaProjetos />
      </section>

      <section id="pesquisa" className="secao fundo" aria-labelledby="titulo-pesquisa">
        <div className="faixa">
          <h2 id="titulo-pesquisa">Pesquisa: detecção de cyberbullying com NLP</h2>
          <p className="subtitulo">Trabalho de conclusão de curso: “{pesquisa.titulo}”</p>
          <div className="colunas">
            <div className="texto">
              {pesquisa.resumo.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
              <h3>O que aprendi com o resultado</h3>
              <p>{pesquisa.conclusao}</p>
            </div>
            <table>
              <caption>F1-Score com treino e teste nas mesmas fontes</caption>
              <thead>
                <tr>
                  <th scope="col">Modelo</th>
                  <th scope="col">TF-IDF</th>
                  <th scope="col">BERT</th>
                </tr>
              </thead>
              <tbody>
                {pesquisa.resultados.map((linha, indice) => (
                  <tr key={linha.modelo}>
                    <th scope="row">{linha.modelo}</th>
                    <td>{indice === 0 ? <strong>{linha.tfidf}</strong> : linha.tfidf}</td>
                    <td>{linha.bert}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="habilidades" className="faixa secao" aria-labelledby="titulo-habilidades">
        <h2 id="titulo-habilidades">Habilidades</h2>
        <p className="subtitulo">Principais linguagens e ferramentas que conheço.</p>
        <div className="habilidades">
          {habilidades.map((grupo) => (
            <div key={grupo.area}>
              <h3>{grupo.area}</h3>
              <Etiquetas itens={grupo.itens} rotulo={grupo.area} />
            </div>
          ))}
        </div>
      </section>

      <section id="sobre" className="secao fundo" aria-labelledby="titulo-sobre">
        <div className="faixa">
          <h2 id="titulo-sobre">Sobre e formação</h2>
          <div className="colunas">
            <div className="texto">
              {perfil.sobre.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
            <div>
              <h3>{perfil.formacao.curso}</h3>
              <p>
                {perfil.formacao.instituicao}
                <br />
                {perfil.formacao.periodo}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="faixa secao" aria-labelledby="titulo-contato">
        <h2 id="titulo-contato">Contato</h2>
        <dl className="definicoes">
          {preenchidos.map((item) => (
            <div key={item.nome}>
              <dt>{item.nome}</dt>
              <dd>
                <a href={item.href}>{item.texto}</a>
              </dd>
            </div>
          ))}
        </dl>
        {import.meta.env.DEV && pendentes.length > 0 && (
          <p className="aviso">
            Falta preencher em src/dados/perfil.ts: {pendentes.map((item) => item.nome).join(', ')}.
            Este aviso só aparece no seu computador.
          </p>
        )}
      </section>
    </>
  )
}
