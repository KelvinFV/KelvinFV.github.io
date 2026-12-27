export const perfil = {
  nome: 'Kelvin Fernandes Veloso',
  cargo: 'Desenvolvedor Backend Júnior ou Analista de Dados Júnior',
  apresentacao:
    'Construo APIs e fluxos de dados que continuam corretos quando algo dá errado: arquivo repetido, linha inválida ou dois pedidos ao mesmo tempo.',
  sobre: [
    'Sou bacharel em Ciência da Computação pela Universidade Federal de Viçosa (UFV) e busco minha vaga em backend ou em análise de dados.',
    'Meus dois projetos partem do mesmo problema: pequenos negócios que controlam vendas, estoque e pedidos em planilhas. Em um deles trabalhei com Python e dados; no outro, com Java e transações. No TCC, comparei modelos de aprendizado de máquina para detectar cyberbullying.',
  ],
  formacao: {
    curso: 'Bacharelado em Ciência da Computação',
    instituicao: 'Universidade Federal de Viçosa (UFV)',
    periodo: '2019 a 2025',
  },
}

// PREENCHA AQUI. Enquanto um campo estiver vazio (''), ele não aparece no site.
export const contato = {
  github: 'https://github.com/KelvinFV',
  /** Exemplo: 'https://www.linkedin.com/in/seu-usuario' */
  linkedin: 'https://www.linkedin.com/in/kelvin-veloso-838533269/',
  /** Exemplo: 'voce@exemplo.com' */
  email: 'kelvinfernandesfv@gmail.com',
  /** Salve o PDF em public/curriculo.pdf e escreva '/curriculo.pdf' */
  curriculo: '/curriculo.pdf',
}

export const habilidades = [
  {
    area: 'Backend',
    itens: ['Python', 'FastAPI', 'Pydantic', 'Java', 'Spring Boot', 'Spring Security', 'API REST', 'JWT'],
  },
  {
    area: 'Bancos de dados',
    itens: ['PostgreSQL', 'SQL', 'SQLAlchemy', 'Alembic', 'Spring Data JPA', 'Flyway'],
  },
  {
    area: 'Dados e NLP',
    itens: ['scikit-learn', 'TF-IDF', 'BERT', 'BERTopic', 'NLTK'],
  },
  {
    area: 'Testes e entrega',
    itens: ['pytest', 'JUnit', 'Mockito', 'Vitest', 'Docker Compose', 'GitHub Actions'],
  },
  {
    area: 'Interface',
    itens: ['React', 'TypeScript', 'Vite'],
  },
]

export const pesquisa = {
  titulo:
    'Generalização em Modelos de NLP: Uma Análise de Transfer Learning na Identificação de Cyberbullying em Múltiplos Domínios',
  resumo: [
    'O trabalho testou se um modelo treinado para detectar cyberbullying em algumas plataformas funciona em outra que ele nunca viu. Reuni três datasets públicos em inglês, com 183.557 mensagens, e comparei duas formas de representar o texto, TF-IDF e BERT, em três classificadores.',
    'O melhor resultado foi do Random Forest com TF-IDF, com F1-Score de 0,897. O BERT foi usado sem ajuste fino (fine-tuning), por limite de hardware, então a comparação não mede todo o seu potencial.',
  ],
  conclusao:
    'O F1 caiu de forma acentuada em todos os testes com uma fonte desconhecida. A análise de tópicos com BERTopic ajudou a explicar: a agressão na Wikipédia gira em torno de disputas de edição, e a do Twitter, de ataques a grupos. Por isso, um bom número no próprio domínio não garante que o modelo sirva para outra plataforma.',
  resultados: [
    { modelo: 'Random Forest', tfidf: '0,897', bert: '0,865' },
    { modelo: 'Regressão Logística', tfidf: '0,866', bert: '0,842' },
    { modelo: 'SVM linear', tfidf: '0,858', bert: '0,844' },
  ],
}
