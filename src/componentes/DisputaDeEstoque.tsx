import { caminhoProjeto } from '../paginas/info'
import { Link } from '../rotas'

/** Ilustração do topo: o cenário de concorrência tratado pelo StockFlow. */
export function DisputaDeEstoque() {
  return (
    <figure className="disputa">
      <p className="disputa-saldo">
        <span>Estoque</span>
        <strong>1 unidade</strong>
      </p>
      <ol className="disputa-pedidos">
        <li>
          <strong>Pedido A</strong>
          <span>bloqueia o produto</span>
          <span>baixa o saldo para 0</span>
          <b className="ok">Confirmado</b>
        </li>
        <li>
          <strong>Pedido B</strong>
          <span className="espera">espera o bloqueio</span>
          <span>encontra saldo 0</span>
          <b className="recusado">409: estoque insuficiente</b>
        </li>
      </ol>
      <figcaption>
        Dois pedidos disputam a última unidade no{' '}
        <Link href={caminhoProjeto('stockflow-api')}>StockFlow</Link>. Só um é confirmado.
      </figcaption>
    </figure>
  )
}
