import type { Projeto } from './tipos'

// Para adicionar um projeto, inclua um objeto nesta lista. O card, os filtros
// e a página são criados a partir daqui. A ordem da lista é a ordem no site.
export const projetos: Projeto[] = [
  {
    slug: 'cashflow-api',
    nome: 'CashFlow',
    resumo:
      'App de finanças pessoais que importa o extrato do banco em CSV, separa os gastos por categoria e mostra em um painel para onde foi o dinheiro.',
    repositorio: 'https://github.com/KelvinFV/cashflow-api',
    imagens: [
      {
        arquivo: '/projetos/cashflow-api/painel.webp',
        largura: 1264,
        altura: 859,
        legenda: 'Painel do mês',
        alt: 'Painel do CashFlow com receitas, despesas e saldo do mês, gráfico de gastos por categoria e lista dos lugares com maior gasto',
      },
      {
        arquivo: '/projetos/cashflow-api/evolucao.webp',
        largura: 1264,
        altura: 859,
        legenda: 'Evolução em 12 meses e orçamentos',
        alt: 'Gráfico de barras com receitas e despesas de janeiro a dezembro de 2026, ao lado dos orçamentos do mês',
      },
      {
        arquivo: '/projetos/cashflow-api/importacao.webp',
        largura: 1264,
        altura: 859,
        legenda: 'Prévia da importação de um CSV',
        alt: 'Prévia da importação com 32 linhas: 31 novas, nenhuma duplicada e 1 com erro',
      },
      {
        arquivo: '/projetos/cashflow-api/celular.webp',
        largura: 375,
        altura: 812,
        legenda: 'No celular, com o tema escuro',
        alt: 'Painel do CashFlow em uma tela de celular, no tema escuro, com o menu na parte de baixo',
      },
    ],
    tecnologias: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'PostgreSQL',
      'Flyway',
      'React',
      'TypeScript',
      'GitHub Actions',
    ],
    destaques: [
      'Prévia do CSV com linhas novas, duplicadas e com erro, sem gravar nada antes da confirmação',
      'Duas compras iguais no mesmo dia não são tratadas como duplicata',
      'Cada usuário só vê os próprios dados, com proteção também no banco',
    ],
    visaoGeral: [
      'O CashFlow importa extratos e faturas em CSV, categoriza as transações por regras e mostra em um painel as receitas, as despesas e o saldo do mês. O painel também traz os gastos por categoria, os cinco lugares com maior gasto, a evolução em 12 meses e a comparação com a média de até três meses anteriores.',
      'Também dá para definir orçamentos por categoria e mês, com aviso a partir de 80% do limite, e criar metas. As colunas de cada banco podem ser salvas como perfil, e as regras podem ser reaplicadas às transações antigas sem mexer nas categorias escolhidas à mão.',
      'O projeto roda no computador e não tem versão online. Para explorar sem cadastro, há um modo demo local com um ano de dados fictícios.',
    ],
    arquitetura: {
      texto:
        'A API é um monólito Spring Boot organizado por módulo, com PostgreSQL e migrações Flyway. O frontend em React consome essa API. Na importação de um extrato, os dados seguem este caminho:',
      fluxo: [
        { nome: 'Extrato em CSV', descricao: 'enviado pela tela em React' },
        { nome: 'Análise e prévia', descricao: 'sugere as colunas e confere cada linha, sem gravar' },
        { nome: 'Confirmação', descricao: 'lê o arquivo e confere tudo de novo' },
        { nome: 'PostgreSQL', descricao: 'grava as linhas novas em uma transação só' },
        { nome: 'Painel', descricao: 'mostra os totais somados em SQL' },
      ],
      modulos: [
        { nome: 'auth', descricao: 'Cadastro, login e JWT' },
        { nome: 'demo', descricao: 'Visitantes e limpeza dos dados' },
        { nome: 'limites', descricao: 'Limite de tentativas e espaço do banco' },
        { nome: 'contas', descricao: 'Conta corrente, cartão e carteira' },
        { nome: 'categorias', descricao: 'Categorias e regras de categorização' },
        { nome: 'transacoes', descricao: 'Despesas e receitas' },
        { nome: 'importacao', descricao: 'Análise, prévia, gravação e perfis de CSV' },
        { nome: 'orcamentos', descricao: 'Limites de gasto por categoria e mês' },
        { nome: 'metas', descricao: 'Metas com valor e prazo' },
        { nome: 'relatorios', descricao: 'Totais do painel, somados em SQL' },
      ],
    },
    decisoes: [
      {
        titulo: 'Isolamento por usuário, com 404',
        texto:
          'Um registro de outro usuário responde 404, igual a um que não existe, porque um 403 confirmaria que ele existe. Chaves estrangeiras compostas impedem, no próprio banco, ligar dados de usuários diferentes.',
      },
      {
        titulo: 'Duplicatas por contagem',
        texto:
          'Transações com a mesma data, valor e descrição são contadas: se o banco já tem N iguais, só as N primeiras do arquivo são duplicadas. Dois cafés do mesmo preço no mesmo dia entram os dois, e importar o arquivo de novo não repete nenhum.',
      },
      {
        titulo: 'Prévia sem guardar o arquivo',
        texto:
          'Um extrato é um dado sensível, então a prévia não grava nada. Na confirmação, a tela envia o arquivo de novo e a API refaz a conferência.',
      },
      {
        titulo: 'Dinheiro em centavos',
        texto: 'Os valores são números inteiros, porque double acumularia erro nas somas.',
      },
      {
        titulo: 'Relatórios somados em SQL',
        texto:
          'O banco soma e agrupa os valores, sem carregar milhares de transações em Java. Cada consulta é cancelada se passar de 5 segundos.',
      },
      {
        titulo: 'Regras reaplicadas em um único UPDATE',
        texto:
          'O comando confere de novo se a categoria foi escolhida à mão, então uma edição simultânea não é sobrescrita.',
      },
      {
        titulo: 'Conflitos decididos pelo banco',
        texto:
          'Nomes, e-mails e orçamentos repetidos respondem 409 com base nas restrições únicas. Uma checagem feita só no código deixaria passar duas requisições simultâneas.',
      },
      {
        titulo: 'PostgreSQL local em vez de Testcontainers',
        texto:
          'Imagens Docker ocupam muito disco. Os testes usam um banco separado no PostgreSQL da máquina, e não um substituto em memória.',
      },
    ],
    comoRodar: {
      requisitos:
        'JDK 25 ou mais novo, PostgreSQL 17 local e Node 24 (24.15 ou mais novo). O Maven vem pelo wrapper do projeto. Os comandos abaixo são para PowerShell; o README do repositório traz os de Linux e macOS.',
      passos: [
        {
          titulo: 'Clone o projeto e abra o psql',
          codigo:
            'git clone https://github.com/KelvinFV/cashflow-api.git\ncd cashflow-api\n& "C:\\Program Files\\PostgreSQL\\17\\bin\\psql.exe" -U postgres',
        },
        {
          titulo: 'Crie os bancos no psql',
          codigo:
            "CREATE USER cashflow WITH PASSWORD 'cashflow_local';\nCREATE DATABASE cashflow OWNER cashflow;\nCREATE DATABASE cashflow_test OWNER cashflow;",
          texto:
            'Essa senha é só para desenvolvimento. O Flyway cria as tabelas quando a aplicação sobe. Para sair do psql, digite \\q.',
        },
        {
          titulo: 'Suba a API',
          codigo: 'cd backend\n.\\mvnw.cmd spring-boot:run',
          texto: 'A API fica em http://localhost:8080.',
        },
        {
          titulo: 'Abra o frontend em outro terminal, na pasta do projeto',
          codigo: 'cd frontend\nnpm install\nnpm run dev',
          texto:
            'Abra http://localhost:5173 e crie um cadastro. A pasta samples/ tem arquivos CSV fictícios para testar a importação.',
        },
        {
          titulo: 'Se preferir, use o modo demo',
          texto:
            'Ele permite entrar como visitante, com um ano de dados fictícios. O README do repositório mostra como ligá-lo no seu computador.',
        },
      ],
    },
    testes:
      'São 1.320 testes no backend e 874 no frontend. Os de integração usam PostgreSQL real. O GitHub Actions roda todos a cada push na main e a cada pull request, e também monta a imagem Docker e a testa com 512 MB de memória.',
    limitacoes: [
      'Não há versão online: o projeto roda no computador.',
      'Não há recuperação de senha nem refresh token.',
      'O CSV ainda não aceita valor sem sinal com uma coluna separada de débito e crédito.',
      'Uma transferência entre contas conta como despesa em uma e receita na outra.',
      'O progresso das metas é informado à mão.',
    ],
  },
  {
    slug: 'inflacao-ipca',
    nome: 'Inflação no Brasil (IPCA)',
    resumo:
      'Pipeline em Python e painel no Power BI sobre o IPCA por categoria e região, a Selic e as expectativas do Focus, de janeiro de 2020 a novembro de 2026.',
    repositorio: 'https://github.com/KelvinFV/inflacao-ipca',
    imagens: [
      {
        arquivo: '/projetos/inflacao-ipca/visao-geral.webp',
        largura: 1456,
        altura: 818,
        legenda: 'Visão geral da inflação',
        alt: 'Painel com IPCA no mês, no ano e em 12 meses, difusão e Selic, e gráficos do IPCA e do impacto de cada grupo',
      },
      {
        arquivo: '/projetos/inflacao-ipca/categorias-regioes.webp',
        largura: 1456,
        altura: 818,
        legenda: 'Categorias e regiões',
        alt: 'Tabela de variação, peso e impacto por grupo, os dez subitens que mais puxaram a inflação e o IPCA em 12 meses por local',
      },
      {
        arquivo: '/projetos/inflacao-ipca/focus-juros.webp',
        largura: 1456,
        altura: 818,
        legenda: 'Expectativas do Focus e juro real',
        alt: 'Gráficos do IPCA comparado à expectativa do Focus, da surpresa de cada mês e da Selic com o juro real',
      },
      {
        arquivo: '/projetos/inflacao-ipca/modelo.webp',
        largura: 1215,
        altura: 855,
        legenda: 'Modelo de dados no Power BI',
        alt: 'Diagrama com as dimensões de categoria, local e calendário ligadas às tabelas de fatos do IPCA, do Banco Central e do Focus',
      },
    ],
    tecnologias: ['Python', 'SQL', 'DuckDB', 'Parquet', 'Power BI', 'DAX', 'GitHub Actions'],
    destaques: [
      '644.827 linhas na tabela de fatos do IPCA, com 457 categorias e 17 localidades',
      'O índice geral bate com a série do Banco Central nos 83 meses',
      'Painel com três páginas e 15 medidas',
    ],
    visaoGeral: [
      'O projeto baixa os dados do IBGE e do Banco Central, confere os números entre as fontes e gera um modelo estrela em Parquet para o Power BI.',
      'O painel mostra o IPCA no mês, no ano e em 12 meses, o impacto de cada grupo, os subitens que mais puxaram a inflação e as diferenças entre as localidades. Também compara o IPCA com a expectativa do Focus e calcula o juro real.',
      'Em novembro de 2026, o IPCA foi de 0,36% no mês e de 4,82% em 12 meses. Alimentação e bebidas foi o grupo com maior impacto, de 0,37 ponto percentual.',
    ],
    arquitetura: {
      texto:
        'O pipeline tem três etapas: extrair, transformar e conferir. Ele gera cinco tabelas em Parquet, que o Power BI lê.',
      fluxo: [
        { nome: 'IBGE e Banco Central', descricao: 'IPCA, Selic e Focus' },
        { nome: 'Extração', descricao: 'dados brutos e manifesto dos meses baixados' },
        { nome: 'DuckDB', descricao: 'transformação em SQL' },
        { nome: 'Parquet', descricao: 'cinco tabelas em modelo estrela' },
        { nome: 'Power BI', descricao: 'três páginas e medidas em DAX' },
      ],
      modulos: [
        { nome: 'src/ipca/cliente.py', descricao: 'Tempo limite, novas tentativas e limite de requisições' },
        { nome: 'src/ipca/extrair.py', descricao: 'Consultas fatiadas, carga incremental e manifesto' },
        { nome: 'src/ipca/transformar.py', descricao: 'Modelo estrela e validações' },
        { nome: 'src/ipca/conferir.py', descricao: 'Conferências entre as fontes' },
        { nome: 'powerbi/', descricao: 'Modelo e páginas do painel em arquivos de texto' },
      ],
    },
    decisoes: [
      {
        titulo: 'Consultas fatiadas',
        texto:
          'A API do IBGE responde com erro acima de 100 mil valores. O projeto se limita a 40 mil e busca um mês por vez.',
      },
      {
        titulo: 'Carga incremental',
        texto:
          'Um manifesto registra cada mês baixado. A rodada seguinte busca os meses novos e refaz o último divulgado.',
      },
      {
        titulo: 'Valor ausente vira nulo, nunca zero',
        texto:
          'Nesta tabela, o traço do IBGE indica que o subitem não faz parte da cesta daquela localidade. O zero de verdade continua zero.',
      },
      {
        titulo: 'Taxas compostas, não somadas',
        texto:
          'Somar variações mensais dá um número errado. Para acumular a inflação, o cálculo multiplica os fatores de cada mês.',
      },
      {
        titulo: 'Focus antes da divulgação',
        texto:
          'Só vale a última pesquisa anterior ao dia em que o IPCA do mês saiu. Assim, a comparação não usa informação posterior.',
      },
      {
        titulo: 'Painel versionado em texto',
        texto:
          'O formato de projeto do Power BI (.pbip) deixa cada mudança visível no histórico do Git.',
      },
    ],
    comoRodar: {
      requisitos:
        'Python 3.12 ou mais recente para o pipeline e Power BI Desktop para o painel. Os comandos abaixo são para PowerShell.',
      passos: [
        {
          titulo: 'Clone o repositório',
          codigo: 'git clone https://github.com/KelvinFV/inflacao-ipca.git\ncd inflacao-ipca',
        },
        {
          titulo: 'Instale e rode o pipeline',
          codigo:
            'py -m venv .venv\n.venv\\Scripts\\python -m pip install -e ".[dev]"\n.venv\\Scripts\\python -m ipca tudo',
          texto: 'Os Parquet já estão em data/bi. Rode o pipeline para atualizá-los.',
        },
        {
          titulo: 'Abra o painel',
          texto:
            'Abra powerbi/inflacao-ipca.pbip no Power BI Desktop. Em Transformar dados > Editar parâmetros, ajuste PastaDados para o caminho completo de data\\bi e clique em Atualizar.',
        },
      ],
    },
    testes:
      'Os testes usam pytest e rodam sem internet. O GitHub Actions executa os testes e o ruff a cada push e pull request. O pipeline também confere os dados: a soma dos impactos dos nove grupos difere do índice geral em no máximo 0,0066, dentro da tolerância de 0,01. As medidas do Power BI foram comparadas com cálculos feitos à parte no DuckDB.',
    limitacoes: [
      'Não há versão online: o painel abre no Power BI Desktop.',
      'Os dados começam em janeiro de 2020. Períodos anteriores usam outra estrutura de categorias.',
      'O IPCA cobre 16 áreas urbanas, não todos os estados.',
      'O juro real é uma aproximação: a Selic descontada do IPCA dos 12 meses anteriores.',
    ],
  },
  {
    slug: 'combustiveis-anp',
    nome: 'Preços de Combustíveis',
    resumo:
      'Pipeline e painel de dados sobre os preços de gasolina comum, etanol e diesel S-10 pesquisados pela ANP em postos de todo o país, de dezembro de 2024 a novembro de 2026.',
    repositorio: 'https://github.com/KelvinFV/combustiveis-anp',
    imagens: [
      {
        arquivo: '/projetos/combustiveis-anp/resumo.webp',
        largura: 1200,
        altura: 840,
        legenda: 'Preço mediano e evolução mês a mês',
        alt: 'Resumo do painel com o preço mediano de gasolina, etanol e diesel em novembro de 2026 e um gráfico de linhas mês a mês',
      },
      {
        arquivo: '/projetos/combustiveis-anp/etanol-gasolina.webp',
        largura: 1200,
        altura: 840,
        legenda: 'Etanol abaixo de 70% da gasolina, por estado',
        alt: 'Mapa de calor por estado e mês, com pontos nos meses em que o etanol custou menos de 70% da gasolina',
      },
      {
        arquivo: '/projetos/combustiveis-anp/cidades-mg.webp',
        largura: 1200,
        altura: 840,
        legenda: 'Diferença de preço na mesma cidade',
        alt: 'Posto mais barato e mais caro de Belo Horizonte na mesma semana, com o preço da gasolina de cada um',
      },
    ],
    tecnologias: ['Python', 'SQL', 'DuckDB', 'Parquet', 'Streamlit', 'GitHub Actions'],
    destaques: [
      '1,67 milhão de linhas lidas, sem precisar de servidor de banco',
      'Uma consulta SQL para cada pergunta respondida no painel',
      'O diesel S-10 subiu nas 27 unidades da federação no período',
    ],
    visaoGeral: [
      'O painel mostra como os preços variaram em cada estado, onde se paga mais e menos, quando o etanol custou menos de 70% da gasolina, quanto a bandeira do posto pesa no preço e quanto se economiza escolhendo o posto certo em cidades de Minas Gerais.',
      'No país, a mediana do diesel S-10 foi de R$ 6,08 em dezembro de 2024 para R$ 7,25 em novembro de 2026. Mato Grosso do Sul teve etanol abaixo de 70% da gasolina nos 24 meses. Em Belo Horizonte, a diferença entre a gasolina mais cara e a mais barata foi de R$ 1,03 por litro na semana mediana.',
    ],
    arquitetura: {
      texto:
        'O pipeline baixa os arquivos da ANP, limpa e confere os dados com SQL no DuckDB e gera arquivos Parquet pequenos, que ficam no repositório. O painel em Streamlit lê só esses arquivos.',
      fluxo: [
        { nome: 'CSV da ANP', descricao: 'links listados em um manifesto' },
        { nome: 'DuckDB', descricao: 'transformação e qualidade em SQL' },
        { nome: 'Parquet por posto', descricao: 'dados limpos, só no computador' },
        { nome: 'Agregados', descricao: 'cerca de 0,6 MB no repositório' },
        { nome: 'Painel', descricao: 'Streamlit com as consultas de sql/' },
      ],
      modulos: [
        { nome: 'src/combustiveis/', descricao: 'Download, transformação, qualidade e linha de comando' },
        { nome: 'sql/', descricao: 'Uma consulta por pergunta' },
        { nome: 'data/agregados/', descricao: 'Dados que o painel lê' },
        { nome: 'manifesto/fontes.csv', descricao: 'Mês, grupo e link de cada arquivo da ANP' },
        { nome: 'tests/', descricao: 'Testes com uma amostra fictícia, sem internet' },
      ],
    },
    decisoes: [
      {
        titulo: 'DuckDB e Parquet, sem servidor',
        texto: 'O volume cabe com folga em um computador comum.',
      },
      {
        titulo: 'Carga repetível',
        texto:
          'Cada arquivo gera um Parquet próprio, substituído por inteiro. Rodar duas vezes não duplica dados nem baixa de novo o que já foi processado.',
      },
      {
        titulo: 'Mediana, com cada posto contando uma vez por mês',
        texto:
          'Um posto visitado quatro vezes não pesa mais que um visitado uma vez, e valores extremos distorcem menos.',
      },
      {
        titulo: 'Bandeiras comparadas dentro do município',
        texto:
          'Comparar médias nacionais misturaria o efeito da bandeira com o da região.',
      },
      {
        titulo: 'Pouco disco',
        texto:
          'Só os CSVs de um mês ficam no disco por vez, e são apagados após a conversão. Os dados limpos dos 24 meses ocupam cerca de 10 MB.',
      },
      {
        titulo: 'Codificação detectada em cada arquivo',
        texto:
          'A ANP não a documenta. Os arquivos conferidos são UTF-8 com BOM, e Latin-1 também é aceito.',
      },
    ],
    comoRodar: {
      requisitos:
        'Python 3.11 ou mais recente. O painel funciona logo após a instalação, porque os dados agregados estão no repositório. Os comandos abaixo são para PowerShell.',
      passos: [
        {
          titulo: 'Clone o repositório',
          codigo:
            'git clone https://github.com/KelvinFV/combustiveis-anp.git\ncd combustiveis-anp',
        },
        {
          titulo: 'Instale e abra o painel',
          codigo:
            'py -m venv .venv\n.\\.venv\\Scripts\\python.exe -m pip install -e ".[dev]"\n.\\.venv\\Scripts\\python.exe -m streamlit run streamlit_app.py',
          texto: 'O README do repositório traz os comandos de Linux e macOS.',
        },
      ],
    },
    testes:
      'Os testes usam pytest e uma amostra fictícia, sem internet. O pipeline também confere CNPJ, data, unidade e faixa de preço: das 1.667.506 linhas lidas, 1.111.182 são válidas, 556.318 estavam fora do escopo e 6 eram duplicatas.',
    limitacoes: [
      'A ANP pesquisa uma amostra de municípios e postos, que muda ao longo do tempo.',
      'Alguns estados têm poucos postos em certos produtos.',
      'O preço é o anunciado pelo posto, não necessariamente o pago.',
      'As medianas não são ponderadas por volume vendido e podem diferir das médias da ANP.',
    ],
  },
  {
    slug: 'dataflow-api',
    nome: 'DataFlow API',
    resumo:
      'Recebe vendas em CSV, valida cada linha, grava no PostgreSQL e entrega indicadores e alertas por API REST, CLI e dashboard em React.',
    repositorio: 'https://github.com/KelvinFV/dataflow-api',
    imagens: [
      {
        arquivo: '/projetos/dataflow-api/visao-geral.webp',
        largura: 1280,
        altura: 860,
        legenda: 'Indicadores do período e importação',
        alt: 'Dashboard do DataFlow com receita total, pedidos, ticket médio, itens vendidos e a área de importação de CSV',
      },
      {
        arquivo: '/projetos/dataflow-api/alertas-estoque.webp',
        largura: 1280,
        altura: 860,
        legenda: 'Alertas de estoque',
        alt: 'Lista de 13 produtos com alerta: 3 esgotados e 10 com estoque baixo',
      },
    ],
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
    imagens: [
      {
        arquivo: '/projetos/stockflow-api/painel.webp',
        largura: 1280,
        altura: 860,
        legenda: 'Visão geral do estoque',
        alt: 'Painel do StockFlow com produtos cadastrados, unidades em estoque, produtos para reposição e resumo de pedidos',
      },
      {
        arquivo: '/projetos/stockflow-api/pedidos.webp',
        largura: 1280,
        altura: 860,
        legenda: 'Pedidos e seus estados',
        alt: 'Lista de pedidos pendentes, confirmados e cancelados, com botões para confirmar e cancelar',
      },
    ],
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
