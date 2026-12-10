// Conteúdo dos projetos e evidências disponíveis.
const publishedMedia = {
  "clickbus-1": "clickbus-dashboard.png",
  "clickbus-2": "clickbus-grafana.png",
  "study-agent-1": "study-agent-architecture.svg",
  "study-agent-2": "study-dashboard-hoje.jpg",
  "study-agent-3": "study-dashboard-estudar.jpg",
  "fraude-1": "fraude-1.jpg",
  "fraude-2": "fraude-2.jpg",
  "fraude-3": "fraude-3.jpg",
  "fraude-4": "fraude-4.jpg",
  "fraude-5": "fraude-5.jpg",
  "aulas-1": "aulas-gravando.jpg",
  "aulas-2": "aulas-transcricao.jpg",
  "aulas-3": "aulas-slides.jpg",
  "aulas-4": "aulas-apostila.jpg",
  "aulas-5": "aulas-architecture.svg"
};

const projects = {
  "study-agent": {
    "title": "StudyAgent / Hybrid RAG & Multimodal AI",
    "category": "IA e Engenharia de Dados",
    "type": "Tutor de IA Autônomo & RAG Híbrido",
    "status": "Em operação",
    "context": "Educação Superior / Ciência de Dados & IA",
    "intro": "Assistente de estudos que responde só com base no material do curso: RAG híbrido (vetores com HNSW + full-text em português, combinados por Reciprocal Rank Fusion), respostas com gpt-oss-120b no Groq, voz pelo Whisper e fotos analisadas pelo Gemini 2.5 Flash, tudo orquestrado no n8n.",
    "tags": [
      "gpt-oss-120b (Groq)",
      "Whisper large-v3",
      "Gemini 2.5 Flash",
      "gemini-embedding-001",
      "PostgreSQL",
      "pgvector",
      "HNSW Indexing",
      "Hybrid Search (RRF)",
      "n8n Workflows",
      "Telegram Bot API"
    ],
    "sections": [
      [
        "O Problema do 'Naive RAG' no Estudo Técnico",
        "Assistentes de IA educacionais convencionais falham em cursos de tecnologia avançados (Data Science e Engenharia de Software) porque quebram o texto em blocos arbitrários e usam apenas busca vetorial por cosseno. Quando o estudante faz perguntas sobre sintaxes exatas de CLI (ex: 'sqoop import'), comandos SQL ou flags de bancos de dados, a busca vetorial isolada alucina por não capturar termos léxicos exatos."
      ],
      [
        "1. Busca Híbrida & Reciprocal Rank Fusion (RRF)",
        "Implementação de um motor duplo no PostgreSQL (Supabase): busca semântica densa (vetores de 768 dimensões com text-embedding-004) combinada com busca lexical Full-Text Search (tsvector em português e índice GIN). As duas listas de resultados são intercaladas via fórmula matemática RRF (Reciprocal Rank Fusion), garantindo tanto entendimento conceitual quanto precisão cirúrgica de termos e comandos."
      ],
      [
        "2. Indexação HNSW vs. Degradação de IVFFlat",
        "Escolha arquitetural deliberada de grafos navegáveis hierárquicos (HNSW) sobre IVFFlat no pgvector. Enquanto o IVFFlat exige reindexações periódicas custosas à medida que novos PDFs de aulas são adicionados (perdendo recall rapidamente), o índice HNSW mantém mais de 98% de recall sem nenhuma manutenção manual."
      ],
      [
        "3. Solucionador Multimodal de Imagens (Vision Solver)",
        "Buffer binário no n8n que despacha fotos tiradas pelo Telegram (lousas de aula, diagramas de arquitetura, esquemas relacionais ou prints de erro no terminal) para o Gemini 2.5 Flash, que explica o que está na imagem ou aponta a causa do erro."
      ],
      [
        "4. Orquestração com Custo Zero ($0/mês)",
        "Pipeline completo com custo zero: n8n orquestrando webhooks e roteamentos, Supabase no plano gratuito como banco relacional e vetorial, LLM e voz no Groq (cerca de 1.000 requisições por dia, contra 20 do plano gratuito do Gemini na época) e o Gemini usado só para embeddings e imagens."
      ]
    ],
    "diagram": "study-agent-architecture.svg",
    "diagramCaption": "Arquitetura do StudyAgent: roteamento multimodal via Telegram e Web, orquestração n8n, Supabase com pgvector HNSW + FTS em português e respostas geradas pelo gpt-oss-120b no Groq.",
    "architecture": [
      [
        "Ingestão & Roteamento",
        "Webhook assíncrono no n8n separando fluxos de texto, PDFs acadêmicos (splitter semântico) e fotos/áudios."
      ],
      [
        "Motor Vetorial & Léxico",
        "Tabelas no Supabase com vetores 768d, índices HNSW e tsvector com pesos léxicos GIN."
      ],
      [
        "Fusão RRF",
        "Algoritmo SQL executando Reciprocal Rank Fusion para rankear o contexto mais relevante."
      ],
      [
        "Raciocínio & Resposta",
        "Resposta gerada pelo gpt-oss-120b (Groq) apenas com os trechos recuperados, citando matéria e arquivo, entregue no Telegram e no dashboard."
      ]
    ],
    "gallery": [
      "Arquitetura: pipeline de ingestão, roteamento assíncrono e recuperação híbrida",
      "Dashboard, aba Hoje: o próximo passo da fase, o checklist com o progresso e o Copilot para perguntar sobre o material", "Dashboard, aba Estudar: sessão de foco com timer, revisão de 2 minutos, quiz e caderno de erros"
    ],
    "link": "https://github.com/leticiamendesfr",
    "linkText": "Ver repositório no GitHub",
    "note": "Construído como assistente pessoal de aprendizado para a graduação em Data Science na FIAP.",
    "decisions": [
      [
        "RRF sobre Reranker Externo",
        "Optar por Reciprocal Rank Fusion direto no SQL em vez de chamar um modelo reranker externo (como Cohere), eliminando latência de rede e custos de API."
      ],
      [
        "HNSW para Manutenção Zero",
        "Garantir alta precisão contínua em bancos de vetores incrementais sem necessidade de rotinas de manutenção ou downtime."
      ],
      [
        "Multimodalidade Nativa",
        "Processar fotos de diagramas de aula diretamente pela API do Gemini em vez de depender de OCR frágil."
      ]
    ],
    "validation": [
      [
        "Testes com Material Real da FIAP",
        "Validado com centenas de páginas de apostilas, exercícios práticos de SQL/Python e diagramas de arquitetura de dados."
      ],
      [
        "Recall e Precisão Léxica",
        "Eliminação total de respostas errôneas em comandos técnicos e nomenclaturas exatas de engenharia de dados."
      ]
    ],
    "resources": [
      [
        "Abrir Arquitetura do RAG",
        "study-agent-architecture.svg"
      ]
    ],
    "brief": {
      "problem": "Como construir um tutor de IA verdadeiramente confiável para estudos avançados em Data Science sem alucinar comandos e diagramas?",
      "delivery": "Agente com RAG híbrido (HNSW + full-text via RRF), voz, análise de fotos e n8n operando a custo zero.",
      "focus": "Advanced RAG → HNSW & Reciprocal Rank Fusion → Multimodal Vision → Orquestração n8n",
      "learning": "Implementar padrões de engenharia de IA de nível de produção que superam as limitações do RAG ingênuo."
    }
  },
  "clickbus": {
    "title": "ClickBus / Data Flow",
    "category": "Ciência de dados & ML",
    "type": "Enterprise Challenge (FIAP + ClickBus)",
    "status": "Concluído",
    "context": "E-commerce de Viagens / Inteligência de Clientes",
    "intro": "Pipeline ponta a ponta de inteligência de clientes com 800k+ registros: segmentação RFM, coortes de retenção e modelos preditivos de recompra e rotas.",
    "tags": [
      "Python",
      "Pandas",
      "Scikit-learn",
      "PostgreSQL",
      "pgvector",
      "Grafana"
    ],
    "sections": [
      [
        "O Desafio de Negócio",
        "Desenvolvido no Enterprise Challenge da FIAP em parceria com a ClickBus sobre uma base real de mais de 800 mil registros de compras e viagens. O objetivo foi resolver três desafios críticos de Growth: decodificar o comportamento do consumidor, prever o momento exato de recompra e antecipar as rotas de maior probabilidade."
      ],
      [
        "Segmentação Avançada de Clientes (RFM & Coorte)",
        "Combinação de recência, frequência e valor monetário (RFM) com matrizes de coorte para identificar grupos estratégicos de alto valor ('Campeões', 'VIPs sazonais', 'Em Risco'). A solução permite que o time de CRM e Marketing estruture réguas de comunicação e ofertas altamente personalizadas."
      ],
      [
        "Modelagem Preditiva & Machine Learning",
        "Treinamento de modelos de classificação supervisionada (HistGradientBoostingClassifier) para estimar a propensão de recompra em janelas de 7 e 30 dias (classificação binária) e recomendação preditiva da próxima rota (classificação multiclasse), além de regressão para estimar dias até a próxima viagem."
      ],
      [
        "Arquitetura de Dados & Visualização",
        "Pipeline completo: engenharia de features em Python/Pandas, modelagem com Scikit-learn, persistência em PostgreSQL e camada de busca vetorial com pgvector e OpenAI Embeddings. A visualização executiva foi centralizada em dashboards dinâmicos no Grafana."
      ]
    ],
    "diagram": "clickbus-architecture.svg",
    "diagramCaption": "Arquitetura da solução: ingestão de dados brutos, engenharia de features, treinamento de modelos preditivos, persistência em banco relacional/vetorial e visualização analítica.",
    "architecture": [
      [
        "Ingestão & ETL",
        "Tratamento e limpeza de mais de 800 mil transações de passagens rodoviárias, tratando sazonalidade e dados faltantes."
      ],
      [
        "Feature Engineering & ML",
        "Criação de métricas de RFM, coortes e treinamento de modelos com Scikit-learn para predição de recompra e rotas."
      ],
      [
        "Camada de Dados",
        "PostgreSQL para armazenamento estruturado e pgvector para indexação e consultas semânticas."
      ],
      [
        "Visualização & Insights",
        "Dashboards analíticos no Grafana com acompanhamento de KPIs de retenção, ticket médio e clusters de clientes."
      ]
    ],
    "gallery": [
      "Dashboard: perfis RFM, matriz de coorte e migração entre segmentos",
      "Modelagem preditiva: probabilidades de recompra em 7/30 dias e rotas sugeridas"
    ],
    "link": "https://github.com/leticiamendesfr/desafio-clickbus-dataflow",
    "linkText": "Ver repositório no GitHub",
    "note": "Projeto desenvolvido em grupo no Enterprise Challenge da FIAP em parceria com a ClickBus.",
    "decisions": [
      [
        "RFM e Análise de Coorte",
        "Mapear a saúde da base e o ciclo de vida do cliente em vez de olhar apenas para o faturamento bruto isolado."
      ],
      [
        "Janelas Temporais de 7 e 30 dias",
        "Definição de horizontes acionáveis para campanhas de reengajamento antes que o cliente esfrie."
      ],
      [
        "Grafana para Decisão Executiva",
        "Centralização visual dos dados para permitir rápida tomada de decisão pelos times de negócio e marketing."
      ]
    ],
    "validation": [
      [
        "Base de Dados Real",
        "Validação com mais de 800 mil transações e comportamentos de compra da ClickBus."
      ],
      [
        "Métricas de Modelagem",
        "Avaliação de modelos supervisionados com separação criteriosa de bases de treino/teste e ajuste de hiperparâmetros."
      ]
    ],
    "resources": [
      [
        "Repositório no GitHub",
        "https://github.com/leticiamendesfr/desafio-clickbus-dataflow"
      ],
      [
        "Abrir Dashboard de Segmentação",
        "clickbus-dashboard.png"
      ],
      [
        "Abrir Painel Preditivo",
        "clickbus-grafana.png"
      ]
    ],
    "brief": {
      "problem": "Como decodificar o comportamento de compra de passageiros e prever a próxima viagem para guiar ações de Growth?",
      "delivery": "Pipeline de segmentação RFM, análise de coortes, modelos preditivos de recompra e rotas com visualização em Grafana.",
      "focus": "Engenharia de features → Machine Learning supervisionado → Dashboards de negócio",
      "learning": "Traduzir grandes volumes de dados transacionais em modelos preditivos que orientam decisões reais de retenção e produto."
    }
  },
  "fraude": {
    "title": "Detecção de fraudes em cartão de crédito",
    "category": "Ciência de dados / projeto individual",
    "type": "Classificação com dados desbalanceados",
    "status": "Concluído",
    "context": "Dataset público do Kaggle (transações europeias, 2 dias)",
    "intro": "Um modelo que aponta transações suspeitas, avaliado do jeito que importa para quem paga a conta: quanto dinheiro se perde com fraude que passa e quanto custa bloquear o cartão de um cliente honesto.",
    "tags": ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Random Forest", "Regressão Logística"],
    "sections": [
      ["O problema", "Fraude é rara: são 492 casos em 284.807 transações, 0,17% do total. Um modelo que diga que nenhuma compra é fraude acerta 99,83% das vezes e não serve para nada. Por isso, desde o começo, deixei a acurácia de lado e olhei para precisão, recall e PR-AUC."],
      ["O que os dados mostraram", "As fraudes não são compras enormes: a mediana é de cerca de $9 e a média de $122. Quem frauda compra valores comuns para não chamar atenção. De madrugada, as compras normais caem bastante e as fraudes não caem na mesma proporção. Entre as variáveis anonimizadas, V17, V14, V12 e V10 foram as mais ligadas à fraude."],
      ["Os modelos", "Separei treino e teste mantendo a mesma proporção de fraudes (estratificado) e padronizei valor e horário usando só o treino, para não vazar informação. Testei Regressão Logística e Random Forest, os dois com peso maior para a classe rara. A Random Forest ganhou com folga: PR-AUC de 0,859 contra 0,760. Ela pegou 73 das 98 fraudes do teste (recall de 74%) e errou só 3 bloqueios (precisão de 96%). A Regressão Logística pegava mais fraudes, mas bloqueava 1.386 clientes honestos."],
      ["A decisão pelo custo, não pela métrica", "O modelo devolve uma probabilidade, e o padrão é bloquear a partir de 50%. Fiz a conta do prejuízo: fraude que passa custa o valor da compra, e bloqueio indevido custa uma estimativa de $10 de atrito com o cliente. Testando vários limiares, o menor prejuízo aparece bloqueando a partir de 12%. No conjunto de teste, o custo cai de cerca de $4.500 (com 50%) para $2.060."],
      ["O que eu faria diferente", "Escolhi o limiar olhando o próprio conjunto de teste, então o $2.060 é otimista. O certo seria escolher numa validação separada e só confirmar no teste. O custo de $10 por bloqueio indevido também é uma suposição minha; com o número real de uma operadora, o limiar ideal muda."]
    ],
    "diagram": "fraude-4.jpg",
    "diagramCaption": "Matrizes de confusão dos dois modelos no conjunto de teste e curvas precision-recall: a Random Forest (PR-AUC 0,859) supera a Regressão Logística (0,760).",
    "architecture": [
      ["1. Entender os dados", "284.807 transações, nenhum valor faltando, 0,17% de fraude. Variáveis V1 a V28 já vêm anonimizadas (PCA)."],
      ["2. Análise exploratória", "Distribuição das classes em escala log, valor e horário das fraudes, correlação das variáveis com a fraude."],
      ["3. Preparação", "Divisão 80/20 estratificada e padronização de valor e horário só com o treino."],
      ["4. Modelagem", "Regressão Logística e Random Forest com class_weight balanceado, comparadas por precisão, recall e PR-AUC."],
      ["5. Decisão de negócio", "Curva de prejuízo por limiar: custo de fraude perdida contra custo de bloqueio indevido."]
    ],
    "gallery": [
      "O desbalanceamento: 284.315 transações legítimas contra 492 fraudes (escala logarítmica)",
      "Valor e horário: fraudes têm valores comuns e não diminuem de madrugada como as compras normais",
      "As variáveis mais ligadas à fraude; V17, V14, V12 e V10 com correlação negativa forte",
      "Matrizes de confusão e curvas precision-recall dos dois modelos",
      "Prejuízo total por limiar de bloqueio: o mínimo fica perto de 12%, bem abaixo do padrão de 50%"
    ],
    "link": "https://github.com/leticiamendesfr/deteccao-fraude-cartao",
    "linkText": "Ver notebook no GitHub",
    "note": "Projeto individual em Python, feito no Google Colab com o dataset público Credit Card Fraud Detection (Kaggle / ULB).",
    "decisions": [
      ["PR-AUC no lugar de acurácia", "Com 0,17% de fraude, acurácia alta não quer dizer nada; precisão e recall mostram quanto o modelo pega e quanto erra."],
      ["Peso maior para a classe rara", "Usei class_weight balanceado nos dois modelos em vez de descartar ou inventar linhas."],
      ["Padronizar só com o treino", "O scaler aprende com o treino e só é aplicado no teste, para o modelo não ver nada do teste antes da hora."],
      ["Limiar escolhido pelo prejuízo", "Troquei o corte padrão de 50% pelo que minimiza o custo de fraudes perdidas mais bloqueios indevidos."]
    ],
    "validation": [
      ["Teste separado", "56.962 transações (98 fraudes) nunca usadas no treino, com a mesma proporção de fraude."],
      ["Resultado da Random Forest", "Precisão 96%, recall 74%, PR-AUC 0,859; 3 bloqueios indevidos em quase 57 mil compras."],
      ["Limitação assumida", "O limiar foi escolhido no próprio teste, então o custo de $2.060 é otimista."]
    ],
    "resources": [],
    "brief": {
      "problem": "Como decidir quando bloquear uma transação se fraude é rara e os dois tipos de erro custam dinheiro?",
      "delivery": "Modelo Random Forest com limiar de bloqueio escolhido pelo menor prejuízo.",
      "focus": "Dados desbalanceados → PR-AUC → custo do erro → limiar de decisão",
      "learning": "A métrica certa depende do negócio: acurácia engana e o limiar padrão de 50% raramente é o melhor."
    }
  },
  "aulas": {
    "title": "Do vídeo à apostila",
    "category": "Ferramenta pessoal / em uso",
    "type": "Extensão do Chrome",
    "status": "Uso nos meus estudos; falta testar numa instalação limpa do Chrome",
    "context": "Estudar por cursos longos em vídeo",
    "intro": "Uma extensão do Chrome que escuta a aula comigo: transcreve em português, anota o minuto de cada trecho, guarda o slide que estava na tela e, no fim, me entrega uma apostila no Notion.",
    "tags": ["JavaScript", "Chrome Extensions MV3", "Gemini", "Whisper (Groq/OpenAI)", "Notion API", "Cloudflare Worker"],
    "sections": [
      ["Por que eu fiz", "Boa parte do que eu estudo está em cursos longos em vídeo, em plataformas de curso e no YouTube, com aulas de 10 minutos a 2 horas. Na hora de revisar, eu não conseguia achar onde o professor tinha explicado tal coisa. Acabava assistindo tudo de novo ou desistindo."],
      ["Como ela funciona no meu dia", "Abro a aula, aperto um atalho e sigo assistindo. A extensão vai cortando a fala nas pausas e transcrevendo cada pedaço. Cada trecho fica com o minuto do vídeo, o print do slide (só quando ele muda) e as anotações que eu faço na hora. Quando a aula acaba, peço a apostila e, com um clique, ela vai para o meu Notion."],
      ["O que ela faz que um transcritor comum não faz", "A maioria dos transcritores só ouve o áudio e devolve um bloco de texto. Esta também olha a tela: guarda o slide quando ele muda, copia o texto dele (tópicos, fórmulas, código) e escreve uma explicação curta quando aparece um diagrama ou gráfico. Funciona em qualquer site com vídeo, sem depender de legenda pronta. Dá um duplo clique num minuto da transcrição e o vídeo pula para aquele ponto. As minhas anotações ficam presas ao minuto em que eu escrevi. E dá para perguntar ao curso inteiro: a resposta cita a aula e o minuto, e quando o assunto não foi falado ela diz que não encontrou, em vez de inventar."],
      ["Uma apostila de verdade, não um resumo solto", "A apostila sai organizada em capítulos com o tempo de cada um, os conceitos e fórmulas dos slides, as minhas notas, um checklist prático e cinco perguntas de revisão com gabarito. No Notion, cada aula vira uma linha de um banco de dados, com status \"a revisar\", para eu controlar o que já estudei."],
      ["Feita para custar zero", "Uma regra minha desde o começo foi não pagar nada. Por isso ela não envia trechos de silêncio, alterna entre chaves e serviços (Gemini, Groq, OpenAI) quando um deles atinge o limite e só tira print quando o slide muda. Foi aqui que eu mais aprendi: muita coisa quebrava por limite de API, não por erro no código."],
      ["Sobre o nome", "Dentro da extensão ela se chama manent, de uma frase em latim: verba volant, scripta manent, que quer dizer \"as palavras faladas voam, as escritas permanecem\". É bem a ideia: a aula falada passa, a apostila fica."]
    ],
    "diagram": "aulas-architecture.svg",
    "diagramCaption": "O caminho de uma aula: a extensão captura a aba, corta a fala nas pausas, transcreve (trocando de serviço se um falhar), organiza num caderno pesquisável e publica a apostila no Notion.",
    "architecture": [
      ["Quem comanda", "Um service worker recebe o clique e os atalhos e é o único que grava os dados, numa fila, para nenhum trecho se perder."],
      ["Quem escuta", "Um documento invisível (offscreen) segura a captura de áudio e vídeo, corta os trechos e chama as APIs de transcrição."],
      ["O que eu vejo", "Um painel lateral com o caderno da aula, a busca, os downloads, a apostila e um chat sobre o conteúdo."],
      ["A ponte com o Notion", "Um Cloudflare Worker faz o login no Notion, para a chave secreta não ficar dentro da extensão."]
    ],
    "gallery": ["Gravando ao vivo: o vídeo à esquerda e o painel lateral transcrevendo, com o minuto de cada trecho", "A transcrição pronta, com o tempo de cada trecho e o campo para anotar no minuto da aula", "Os slides: a extensão guarda a tela quando ela muda, com o trecho falado naquele momento e um botão para voltar ao ponto do vídeo", "A apostila gerada da mesma aula: resumo, capítulos com tempo, texto dos slides, checklist e perguntas de revisão", "O caminho de uma aula dentro da extensão"],
    "link": "",
    "linkText": "",
    "note": "Projeto pessoal, que uso de verdade nos meus estudos. Os prints são de uma gravação real da primeira aula do curso gratuito de MySQL do Curso em Vídeo, no YouTube.",
    "decisions": [
      ["Só começa pelo ícone", "O Chrome só libera a captura da aba com um gesto da pessoa; por isso a gravação começa pelo ícone ou atalho, não por um botão do painel."],
      ["Corte nas pausas da fala", "Os trechos são cortados no silêncio, entre 25 e 42 segundos, para não partir palavras no meio."],
      ["Um único lugar grava os dados", "Só o service worker escreve no armazenamento, numa fila, para dois trechos não se atropelarem."],
      ["Print só quando o slide muda", "Economiza armazenamento e cota da API sem perder nenhum slide."]
    ],
    "validation": [
      ["Gravação real", "Os prints vêm de uma gravação de verdade da aula 1 de MySQL do Curso em Vídeo: 4 trechos, 2 slides e apostila gerada."],
      ["Uso diário", "Uso a extensão nos meus estudos; a versão atual é a 2.16."]
    ],
    "resources": [["Ver a extensão gravando", "aulas-gravando.jpg"], ["Ver print da transcrição", "aulas-transcricao.jpg"], ["Ver print dos slides", "aulas-slides.jpg"], ["Ver print da apostila", "aulas-apostila.jpg"], ["Abrir o diagrama", "aulas-architecture.svg"]],
    "brief": {
      "problem": "Como revisar um curso em vídeo sem precisar assistir tudo de novo?",
      "delivery": "Uma extensão que transcreve a aula, marca o tempo, guarda os slides e gera uma apostila no Notion.",
      "focus": "Aula → Transcrição → Caderno pesquisável → Apostila → Notion",
      "learning": "Construir algo útil dentro dos limites do Chrome e das cotas gratuitas, sem perder nenhum trecho da aula."
    }
  }
};
