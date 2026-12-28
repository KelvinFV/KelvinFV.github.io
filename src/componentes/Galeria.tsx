import { useRef, useState } from 'react'
import type { Imagem } from '../dados/tipos'

/** Miniaturas que abrem a imagem ampliada em um diálogo nativo do navegador. */
export function Galeria({ imagens }: { imagens: Imagem[] }) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const [indice, setIndice] = useState(0)
  const atual = imagens[indice]

  function abrir(novo: number) {
    setIndice(novo)
    dialogo.current?.showModal()
  }

  const mudar = (passo: number) => setIndice((indice + passo + imagens.length) % imagens.length)

  return (
    <>
      <ul className="galeria">
        {imagens.map((imagem, posicao) => (
          <li key={imagem.arquivo} className={imagem.altura > imagem.largura ? 'retrato' : undefined}>
            <button type="button" onClick={() => abrir(posicao)}>
              <img
                src={imagem.arquivo}
                alt={imagem.alt}
                width={imagem.largura}
                height={imagem.altura}
                loading="lazy"
              />
              <span>{imagem.legenda}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogo}
        className="ampliada"
        aria-label="Imagem ampliada"
        onClick={(evento) => evento.target === evento.currentTarget && evento.currentTarget.close()}
        onKeyDown={(evento) => {
          if (evento.key === 'ArrowRight') mudar(1)
          if (evento.key === 'ArrowLeft') mudar(-1)
        }}
      >
        <div className="ampliada-barra">
          <p aria-live="polite">
            {atual.legenda} ({indice + 1} de {imagens.length})
          </p>
          <button type="button" onClick={() => mudar(-1)}>
            Anterior
          </button>
          <button type="button" onClick={() => mudar(1)}>
            Próxima
          </button>
          <button type="button" onClick={() => dialogo.current?.close()}>
            Fechar
          </button>
        </div>
        <div className="ampliada-imagem">
          <img
            key={atual.arquivo}
            className={atual.altura > atual.largura ? 'retrato' : undefined}
            src={atual.arquivo}
            alt={atual.alt}
            width={atual.largura}
            height={atual.altura}
            loading="lazy"
          />
        </div>
      </dialog>
    </>
  )
}
