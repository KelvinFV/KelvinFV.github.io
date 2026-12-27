import { perfil } from '../dados/perfil.ts'
import { projetos } from '../dados/projetos.ts'

export interface InfoPagina {
  caminho: string
  titulo: string
  descricao: string
}

export const caminhoProjeto = (slug: string) => `/projetos/${slug}/`

/** Todas as páginas do site. O build gera um HTML para cada uma. */
export const paginas: InfoPagina[] = [
  {
    caminho: '/',
    titulo: `${perfil.nome} | Backend e dados`,
    descricao: `Portfólio de ${perfil.nome}, em busca de vaga de ${perfil.cargo}. Projetos com Python, Java e PostgreSQL.`,
  },
  ...projetos.map((projeto) => ({
    caminho: caminhoProjeto(projeto.slug),
    titulo: `${projeto.nome} | ${perfil.nome}`,
    descricao: projeto.resumo,
  })),
]
