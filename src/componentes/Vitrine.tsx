import type { Projeto } from '../dados/tipos'
import { caminhoProjeto } from '../paginas/info'
import { Link } from '../rotas'

/** Telas do projeto em destaque no topo: a primeira imagem e, se houver, uma de celular. */
export function Vitrine({ projeto }: { projeto: Projeto }) {
  const principal = projeto.imagens?.[0]
  const celular = projeto.imagens?.find((imagem) => imagem.altura > imagem.largura)
  if (!principal) return null

  return (
    <figure className="vitrine">
      <div className="vitrine-telas">
        <img src={principal.arquivo} alt={principal.alt} width={principal.largura} height={principal.altura} />
        {celular && celular !== principal && (
          <img
            className="vitrine-celular"
            src={celular.arquivo}
            alt={celular.alt}
            width={celular.largura}
            height={celular.altura}
          />
        )}
      </div>
      <figcaption>
        Projeto mais recente: <Link href={caminhoProjeto(projeto.slug)}>{projeto.nome}</Link>
      </figcaption>
    </figure>
  )
}
