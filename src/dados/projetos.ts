import type { Projeto } from './tipos'

// Para adicionar um projeto, inclua um objeto nesta lista. O card, os filtros
// e a página são criados a partir daqui. A ordem da lista é a ordem no site.
export const projetos: Projeto[] = [
  {
    slug: 'dataflow-api',
    nome: 'DataFlow API',
    resumo:
      'Recebe vendas em CSV, valida cada linha, grava no PostgreSQL e entrega indicadores e alertas por API REST, CLI e dashboard em React.',
    repositorio: 'https://github.com/KelvinFV/dataflow-api',
    tecnologias: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'React',
      'TypeScript',
      'Docker',
      'GitHub Actions',
    ],
    destaques: [
      'Reenviar o mesmo arquivo não duplica a receita',
      'Linhas rejeitadas ficam consultáveis, com campo e motivo',
      'Alertas de queda de receita e de estoque baixo',
    ],
    visaoGeral: [
      'Pequenos negócios costumam controlar vendas e estoque em planilhas exportadas de sistemas diferentes. Ao consolidar esses arquivos à mão, é comum importar o mesmo arquivo duas vezes, deixar passar linhas inválidas e perceber tarde uma queda de receita ou um produto esgotado.',
      'O DataFlow automatiza esse fluxo. Ele grava as linhas válidas, guarda as rejeitadas para consulta e calcula receita, pedidos, ticket médio e evolução diária, por produto e categoria.',
    ],
    arquitetura: {
      texto:
        'O código separa as regras de negócio da entrada e da saída de dados. A API e a CLI usam o mesmo processamento de importação, e o dashboard em React conversa com a API.',
      fluxo: [
        { nome: 'Arquivo CSV', descricao: 'enviado pela API, pela CLI ou pelo dashboard' },
        { nome: 'Leitura e validação', descricao: 'linha a linha, com registro das rejeitadas' },
        { nome: 'PostgreSQL', descricao: 'execução e linhas na mesma transação' },
        { nome: 'Indicadores e alertas', descricao: 'calculados em SQL e entregues pela API' },
      ],
      modulos: [
        { nome: 'domain/', descricao: 'Regras de negócio: venda, estoque e queda de receita' },
        { nome: 'adapters/http/', descricao: 'Rotas, contratos e tratamento de erros da API' },
        { nome: 'adapters/ingestion/', descricao: 'Leitura, validação e processamento dos CSVs' },
        { nome: 'adapters/persistence/', descricao: 'Modelos e consultas SQLAlchemy' },
        { nome: 'infrastructure/', descricao: 'Configuração por ambiente e logs em JSON' },
        { nome: 'dashboard/', descricao: 'Interface em React' },
      ],
    },
    decisoes: [
      {
        titulo: 'Reenvio identificado pelo conteúdo',
        texto:
          'O hash SHA-256 do conteúdo identifica um arquivo repetido, e nada é gravado de novo.',
      },
      {
        titulo: 'Transação única',
        texto:
          'A execução da importação e suas linhas são gravadas juntas ou não são gravadas.',
      },
      {
        titulo: 'Dinheiro sem ponto flutuante',
        texto: 'Os valores usam NUMERIC no banco e Decimal no Python, sem float.',
      },
      {
        titulo: 'Agregação no banco',
        texto: 'Os indicadores são calculados em SQL, no fuso America/Sao_Paulo.',
      },
      {
        titulo: 'Histórico de estoque imutável',
        texto:
          'Cada importação válida de estoque gera um snapshot imutável, o que permite comparar posições.',
      },
    ],
    comoRodar: {
      requisitos:
        'Git e Docker com Docker Compose. O dashboard também precisa do Node.js 20.19+ ou 22.12+.',
      passos: [
        {
          titulo: 'Clone o repositório e suba a API com o banco',
          codigo:
            'git clone https://github.com/KelvinFV/dataflow-api.git\ncd dataflow-api\ndocker compose up --build',
          texto:
            'As migrações são aplicadas na inicialização. A documentação interativa fica em http://localhost:8000/docs.',
        },
        {
          titulo: 'Abra o dashboard em outro terminal',
          codigo: 'cd dashboard\nnpm ci\nnpm run dev',
          texto: 'O endereço exibido pelo Vite normalmente é http://localhost:5173.',
        },
        {
          titulo: 'Importe os dados de exemplo',
          texto:
            'Na seção “Importar dados”, envie exemplos/vendas_exemplo_ampliado.csv (1.200 linhas) e exemplos/estoque_exemplo.csv (50 produtos). Os dados são sintéticos.',
        },
      ],
    },
    testes:
      'O backend é testado com pytest em um PostgreSQL isolado, e o dashboard, com Vitest. O GitHub Actions executa as duas suítes a cada push na main e em cada pull request.',
    limitacoes: [
      'Importar vendas não reduz o estoque: o saldo vem do último snapshot enviado.',
      'Os alertas são regras determinísticas, não previsões.',
      'A API não tem autenticação; o projeto foi feito para execução local e demonstração.',
    ],
  },
  {
    slug: 'stockflow-api',
    nome: 'StockFlow API',
    resumo:
      'API REST de estoque e pedidos para pequenos negócios, com autenticação JWT, controle de concorrência e um painel web simples.',
    repositorio: 'https://github.com/KelvinFV/stockflow-api',
    tecnologias: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'PostgreSQL',
      'Flyway',
      'Docker',
      'GitHub Actions',
    ],
    destaques: [
      'Dois pedidos simultâneos não vendem a mesma unidade',
      'Pedido, saldo e histórico mudam juntos ou não mudam',
      '22 testes, com integração em PostgreSQL real',
    ],
    visaoGeral: [
      'Quando um pequeno negócio controla estoque e pedidos em planilhas, é fácil vender o que não existe, perder o histórico de entradas e saídas ou devolver a quantidade errada ao cancelar uma venda.',
      'O StockFlow trata esses casos no servidor. Toda alteração de saldo gera uma movimentação que explica sua origem, e cada pessoa acessa apenas o que seu papel permite: administração ou operação.',
    ],
    arquitetura: {
      texto:
        'É um monólito modular: um único processo Spring Boot, com o código separado por área de negócio. Assim, confirmar um pedido altera pedido e estoque na mesma transação de banco, sem coordenação entre serviços.',
      fluxo: [
        { nome: 'Spring Security', descricao: 'valida o JWT e o papel' },
        { nome: 'Controllers', descricao: 'HTTP e validação' },
        { nome: 'Services', descricao: 'regras e transações' },
        { nome: 'Repositories', descricao: 'Spring Data JPA' },
        { nome: 'PostgreSQL', descricao: 'schema criado pelo Flyway' },
      ],
      modulos: [
        { nome: 'catalog', descricao: 'Categorias e produtos' },
        { nome: 'partner', descricao: 'Clientes e fornecedores' },
        { nome: 'inventory', descricao: 'Saldos, movimentações e relatório de estoque baixo' },
        { nome: 'order', descricao: 'Pedidos, transições de estado e resumo por período' },
        { nome: 'security', descricao: 'Login, JWT, usuários e papéis' },
        { nome: 'shared', descricao: 'Erros padronizados, paginação e configuração OpenAPI' },
      ],
    },
    decisoes: [
      {
        titulo: 'Bloqueio pessimista na confirmação',
        texto:
          'A confirmação bloqueia o pedido e depois os produtos, sempre na mesma ordem, para reduzir o risco de deadlock. Só então confere o saldo de todos os itens. Se faltar estoque para um, nenhum é baixado.',
      },
      {
        titulo: 'O banco como última proteção',
        texto: 'Uma restrição CHECK (quantity >= 0) rejeita saldo negativo.',
      },
      {
        titulo: 'Transições de estado explícitas',
        texto:
          'Confirmar ou cancelar duas vezes resulta em 409 Conflict, sem repetir a baixa ou a devolução do estoque.',
      },
      {
        titulo: 'Schema controlado por migrações',
        texto: 'Somente o Flyway cria o schema; o Hibernate apenas o valida.',
      },
      {
        titulo: 'Token curto e senhas com hash',
        texto:
          'O JWT é assinado com HS256 e vale 15 minutos por padrão. As senhas são guardadas como hash BCrypt.',
      },
    ],
    comoRodar: {
      requisitos:
        'JDK 25 ou superior e Docker com Compose. O Maven é baixado pelo Maven Wrapper. Os comandos abaixo são para PowerShell.',
      passos: [
        {
          titulo: 'Clone o projeto e crie o .env',
          codigo:
            'git clone https://github.com/KelvinFV/stockflow-api.git\ncd stockflow-api\nCopy-Item .env.example .env',
          texto: 'No Linux ou macOS, use cp .env.example .env.',
        },
        {
          titulo: 'Preencha o .env',
          texto:
            'Informe JWT_SECRET_BASE64 (chave aleatória de pelo menos 32 bytes, em Base64), BOOTSTRAP_ADMIN_EMAIL e BOOTSTRAP_ADMIN_PASSWORD (pelo menos 12 caracteres). O README do repositório mostra como gerar a chave.',
        },
        {
          titulo: 'Inicie o banco e a API',
          codigo: 'docker compose up -d --wait db\n.\\mvnw.cmd spring-boot:run',
          texto:
            'No Linux ou macOS, troque o segundo comando por sh ./mvnw spring-boot:run. O painel abre em http://localhost:8080/ e o Swagger, em http://localhost:8080/swagger-ui/api-docs.html.',
        },
      ],
    },
    testes:
      'São 22 testes. Os de integração usam PostgreSQL real e cobrem estoque insuficiente, rollback, saídas simultâneas, confirmações simultâneas do mesmo pedido e devolução no cancelamento. O GitHub Actions executa a suíte a cada push na main e em pull requests.',
    limitacoes: [
      'Não há refresh token nem revogação imediata: um token emitido vale até expirar.',
      'As regras de acesso por papel ainda não têm testes automatizados.',
      'As quantidades são inteiras; não há venda por peso ou volume.',
      'A configuração incluída é para desenvolvimento local, não para produção.',
    ],
  },
]
