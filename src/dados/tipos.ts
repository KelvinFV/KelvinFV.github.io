export interface Etapa {
  nome: string
  descricao: string
}

export interface Decisao {
  titulo: string
  texto: string
}

export interface PassoExecucao {
  titulo: string
  texto?: string
  /** Comandos exibidos em bloco. Use \n para separar linhas. */
  codigo?: string
}

export interface Imagem {
  /** Caminho a partir de public/, por exemplo '/projetos/meu-projeto/painel.webp'. */
  arquivo: string
  /** Descreve a imagem para quem não a vê. */
  alt: string
  legenda: string
  /** Tamanho real em pixels. Evita que a página pule enquanto a imagem carrega. */
  largura: number
  altura: number
}

export interface Projeto {
  /** Parte final do endereço: /projetos/<slug>/. Use minúsculas, números e hífens. */
  slug: string
  nome: string
  /** Uma ou duas frases, usadas no card e na descrição da página. */
  resumo: string
  repositorio: string
  /** Opcional. A primeira aparece no card e no topo da página; todas entram na galeria. */
  imagens?: Imagem[]
  /** Aparecem no card e formam os filtros da página inicial. */
  tecnologias: string[]
  /** Fatos curtos mostrados no card. */
  destaques: string[]
  visaoGeral: string[]
  arquitetura: {
    texto: string
    /** Caminho principal dos dados, em ordem. */
    fluxo: Etapa[]
    /** Módulos ou pastas do código. */
    modulos: Etapa[]
  }
  decisoes: Decisao[]
  comoRodar: {
    requisitos: string
    passos: PassoExecucao[]
  }
  testes: string
  limitacoes: string[]
}
