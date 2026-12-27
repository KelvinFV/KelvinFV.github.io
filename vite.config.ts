import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { paginas, type InfoPagina } from './src/paginas/info.ts'

const SITE = 'https://kelvinfv.github.io'
/** Descreve public/og-image.png. Atualize se trocar a imagem. */
const TEXTO_DA_IMAGEM =
  'Kelvin Fernandes Veloso, Desenvolvedor Backend Júnior | Python, Java, Spring Boot'

const escapar = (texto: string) =>
  texto.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function cabecalho({ titulo, descricao, caminho }: InfoPagina) {
  const url = SITE + caminho
  return [
    `<title>${escapar(titulo)}</title>`,
    `<meta name="description" content="${escapar(descricao)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${escapar(titulo)}" />`,
    `<meta property="og:description" content="${escapar(descricao)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapar(TEXTO_DA_IMAGEM)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
}

/**
 * Gera um HTML por rota, para que links diretos como /projetos/dataflow-api/
 * funcionem no GitHub Pages, que serve apenas arquivos estáticos.
 */
function htmlPorRota(): Plugin {
  const marcador = '<!--cabecalho-->'
  return {
    name: 'html-por-rota',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      // No build, o marcador fica no HTML e é trocado em generateBundle.
      handler: (html, contexto) =>
        contexto.server ? html.replace(marcador, () => cabecalho(paginas[0])) : html,
    },
    generateBundle(_, arquivos) {
      const index = arquivos['index.html']
      if (index?.type !== 'asset') throw new Error('index.html não foi encontrado no build')
      const modelo = String(index.source)
      if (!modelo.includes(marcador)) throw new Error(`index.html precisa conter ${marcador}`)

      for (const pagina of paginas) {
        const html = modelo.replace(marcador, () => cabecalho(pagina))
        if (pagina.caminho === '/') index.source = html
        else this.emitFile({ type: 'asset', fileName: `${pagina.caminho.slice(1)}index.html`, source: html })
      }
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: modelo.replace(
          marcador,
          '<title>Página não encontrada | Kelvin Fernandes Veloso</title>\n    <meta name="robots" content="noindex" />',
        ),
      })
    },
  }
}

export default defineConfig({ plugins: [react(), htmlPorRota()] })
