import { Link } from '../rotas'

export function PaginaNaoEncontrada() {
  return (
    <div className="faixa secao">
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado ou estar incompleto.</p>
      <p>
        <Link href="/">Voltar para o início</Link>
      </p>
    </div>
  )
}
