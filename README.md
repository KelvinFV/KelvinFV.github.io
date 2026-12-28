# KelvinFV.github.io

Portfólio pessoal de Kelvin Fernandes Veloso, com projetos de backend e dados.
Publicado em <https://kelvinfv.github.io>.

Feito com React, Vite e TypeScript. Não usa biblioteca de rotas nem de estilos.

## Como rodar localmente

Você precisa do Node.js 22.12 ou mais recente.

```bash
npm ci
npm run dev
```

Abra o endereço mostrado no terminal, normalmente <http://localhost:5173>.

Para conferir a versão que será publicada:

```bash
npm run build
npm run preview
```

Para liberar espaço em disco, apague a pasta `node_modules`. O `npm ci` a recria.

## Como preencher seus contatos

Edite o objeto `contato` em `src/dados/perfil.ts`. Um campo vazio não aparece no site publicado.

| Campo | O que colocar |
| --- | --- |
| `linkedin` | Endereço completo do perfil |
| `email` | Só o endereço de e-mail |
| `curriculo` | `/curriculo.pdf`, depois de salvar o arquivo em `public/curriculo.pdf` |

Nome, cargo, habilidades, formação e pesquisa ficam no mesmo arquivo.

## Como adicionar um projeto

1. Abra `src/dados/projetos.ts`.
2. Copie um projeto existente, cole no fim da lista e troque os textos.
3. Dê a ele um `slug` único, com letras minúsculas, números e hífens. Ele define o endereço: `/projetos/<slug>/`.
4. Se tiver capturas de tela, salve em `public/projetos/<slug>/` e preencha `imagens`. A primeira aparece no card e no topo da página. Sem imagens, basta tirar o campo.
5. Rode `npm run build`. O TypeScript avisa se faltar algum campo.

O card, os filtros por tecnologia e a página do projeto são criados automaticamente. Para uma tecnologia aparecer como um único filtro, escreva o nome dela igual em todos os projetos. A descrição de cada campo está em `src/dados/tipos.ts`.

## Publicação

O workflow `.github/workflows/deploy.yml` faz o build e publica o site a cada push na `main`.

Antes da primeira publicação, abra **Settings → Pages** no GitHub e, em **Source**, escolha **GitHub Actions**.

## Estrutura

```text
src/
  dados/          # textos do site: projetos e perfil
  paginas/        # página inicial, página de projeto e página não encontrada
  componentes/    # lista com filtro, galeria de telas e destaque do topo
  rotas.tsx       # navegação entre páginas
  estilos.css     # visual, com tema claro e escuro
public/           # arquivos copiados sem alteração, como o currículo e as telas
vite.config.ts    # build, com um HTML para cada página
```

## Licença

Distribuído sob a [licença MIT](LICENSE).
