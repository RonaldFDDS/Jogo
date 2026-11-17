export const perguntas = [
  {
    caminho: "inicio",
    enunciado:
      "Você chegou para uma entrevista de emprego e foi recebido pela pessoa recrutadora. Como começa essa conversa?",
    alternativas: [
      {
        texto: "Cumprimentar com cordialidade, apresentar-se e agradecer pela oportunidade.",
        afirmacao: ["Cumprimentou a pessoa recrutadora e agradeceu pela oportunidade."],
        tipo: "entrada",
        pontos: 0,
        proxima: 1,
      },
      {
        texto: "Esperar a orientação para se sentar e iniciar a conversa com educação.",
        afirmacao: ["Aguardou a orientação e iniciou a conversa com educação."],
        tipo: "entrada",
        pontos: 0,
        proxima: 2,
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "A pessoa recrutadora pede que você fale um pouco sobre si. Qual resposta ajuda a começar bem?",
    alternativas: [
      {
        texto: "Resumir sua formação, experiências e habilidades relacionadas à vaga.",
        afirmacao: ["Apresentou sua formação e suas habilidades com foco na vaga."],
        tipo: "avancar",
        pontos: 2,
        proxima: 3,
      },
      {
        texto: "Contar uma experiência relevante e explicar o que aprendeu com ela.",
        afirmacao: ["Compartilhou uma experiência relevante e o que aprendeu com ela."],
        tipo: "salto",
        pontos: 1,
        proxima: 4,
      },
      {
        texto: "Falar por muito tempo sobre assuntos pessoais sem relacioná-los ao trabalho.",
        afirmacao: ["Desviou a apresentação dos assuntos importantes para a vaga."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "Uma apresentação objetiva ajuda a pessoa recrutadora a entender sua trajetória. Priorize informações profissionais que tenham relação com a vaga.",
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A entrevista começa com a pergunta: “Por que você se interessou por esta vaga?” Como responder?",
    alternativas: [
      {
        texto: "Relacionar suas habilidades aos requisitos e às atividades da oportunidade.",
        afirmacao: ["Relacionou suas habilidades às atividades da oportunidade."],
        tipo: "avancar",
        pontos: 2,
        proxima: 7,
      },
      {
        texto: "Explicar o que chamou sua atenção na empresa e o que espera contribuir.",
        afirmacao: ["Explicou seu interesse pela empresa e como espera contribuir."],
        tipo: "salto",
        pontos: 1,
        proxima: 8,
      },
      {
        texto: "Dizer que não conhece a vaga e que só está ali por qualquer salário.",
        afirmacao: ["Não demonstrou interesse ou preparo para a oportunidade."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "Demonstrar interesse e conhecer a oportunidade torna sua resposta mais convincente. Pesquise a vaga e conecte seus objetivos às atividades do cargo.",
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "A pessoa recrutadora pergunta sobre uma habilidade importante para a função. Como demonstrar que você a possui?",
    alternativas: [
      {
        texto: "Dar um exemplo concreto de uma situação em que usou essa habilidade.",
        afirmacao: ["Apresentou um exemplo concreto de suas habilidades."],
        tipo: "avancar",
        pontos: 2,
        proxima: 4,
      },
      {
        texto: "Explicar como essa habilidade pode ajudar nas tarefas da vaga.",
        afirmacao: ["Explicou como suas habilidades se aplicam às tarefas da vaga."],
        tipo: "salto",
        pontos: 1,
        proxima: 1,
      },
      {
        texto: "Afirmar que domina tudo, sem apresentar exemplos ou explicar como.",
        afirmacao: ["Fez afirmações sem apresentar exemplos que as sustentassem."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "Respostas específicas são mais confiáveis do que afirmações genéricas. Use exemplos reais e explique sua contribuição com clareza.",
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "Agora você precisa falar de uma experiência profissional, acadêmica ou projeto. O que fazer?",
    alternativas: [
      {
        texto: "Descrever a situação, sua responsabilidade, as ações e o resultado.",
        afirmacao: ["Explicou a situação, suas ações e o resultado alcançado."],
        tipo: "avancar",
        pontos: 2,
        proxima: 5,
      },
      {
        texto: "Escolher um exemplo relacionado à vaga e destacar o que aprendeu.",
        afirmacao: ["Escolheu uma experiência relevante e destacou seu aprendizado."],
        tipo: "salto",
        pontos: 1,
        proxima: 6,
      },
      {
        texto: "Inventar resultados e atribuir a si o trabalho de outras pessoas.",
        afirmacao: ["Apresentou informações que não correspondem à sua experiência."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "Honestidade é essencial em uma entrevista. Valorize sua contribuição real e explique com transparência o que você aprendeu.",
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "A conversa chega a um desafio que você enfrentou. Como mostrar maturidade ao falar sobre ele?",
    alternativas: [
      {
        texto: "Explicar o desafio, como agiu e o que faria igual ou diferente hoje.",
        afirmacao: ["Falou sobre um desafio e refletiu sobre o que aprendeu."],
        tipo: "avancar",
        pontos: 2,
        proxima: 6,
      },
      {
        texto: "Ser direto sobre a dificuldade e destacar como buscou uma solução.",
        afirmacao: ["Reconheceu uma dificuldade e explicou como buscou uma solução."],
        tipo: "salto",
        pontos: 1,
        proxima: 3,
      },
      {
        texto: "Culpar colegas e dizer que nunca comete erros.",
        afirmacao: ["Evitou assumir responsabilidade e refletir sobre a experiência."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "Falar de desafios com responsabilidade demonstra capacidade de aprender. Evite culpar outras pessoas ou afirmar que nunca precisa melhorar.",
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "A pessoa recrutadora pergunta sobre trabalho em equipe. Qual resposta é mais adequada?",
    alternativas: [
      {
        texto: "Compartilhar um exemplo de colaboração e explicar sua participação.",
        afirmacao: ["Deu um exemplo de colaboração e esclareceu sua participação."],
        tipo: "avancar",
        pontos: 2,
        proxima: 11,
      },
      {
        texto: "Explicar como costuma ouvir ideias e alinhar tarefas com a equipe.",
        afirmacao: ["Explicou como colabora e se comunica com uma equipe."],
        tipo: "salto",
        pontos: 1,
        proxima: 5,
      },
      {
        texto: "Dizer que prefere trabalhar em equipe, mas não consegue dar exemplos.",
        afirmacao: ["Deixou de sustentar sua resposta com exemplos ou detalhes."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "Sempre que possível, apoie sua resposta com exemplos. Conte como você colaborou, se comunicou e contribuiu para um objetivo comum.",
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A pessoa recrutadora pergunta o que você sabe sobre a vaga. Como responder?",
    alternativas: [
      {
        texto: "Citar responsabilidades da função e relacioná-las às suas experiências.",
        afirmacao: ["Relacionou as responsabilidades da vaga às suas experiências."],
        tipo: "avancar",
        pontos: 2,
        proxima: 8,
      },
      {
        texto: "Mencionar o que pesquisou sobre a empresa e fazer uma pergunta pertinente.",
        afirmacao: ["Mostrou que pesquisou a empresa e fez uma pergunta pertinente."],
        tipo: "salto",
        pontos: 1,
        proxima: 2,
      },
      {
        texto: "Admitir que não leu a descrição da vaga nem pesquisou sobre a empresa.",
        afirmacao: ["Demonstrou falta de preparação para a conversa."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "Conhecer a vaga ajuda você a dar respostas relevantes e mostra preparo. Leia a descrição e pesquise a empresa antes da entrevista.",
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A entrevista segue para suas qualidades e pontos a desenvolver. Como abordar essa pergunta?",
    alternativas: [
      {
        texto: "Citar uma qualidade útil para a vaga e uma habilidade que está desenvolvendo.",
        afirmacao: ["Apresentou qualidades e um ponto de desenvolvimento com honestidade."],
        tipo: "avancar",
        pontos: 2,
        proxima: 9,
      },
      {
        texto: "Explicar as ações concretas que usa para continuar aprendendo.",
        afirmacao: ["Explicou como está trabalhando para se desenvolver."],
        tipo: "salto",
        pontos: 1,
        proxima: 10,
      },
      {
        texto: "Dizer que não tem nenhum ponto a desenvolver.",
        afirmacao: ["Deixou de refletir sobre oportunidades de desenvolvimento."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "Autoconhecimento é importante. Escolha um ponto verdadeiro e explique o que já está fazendo para evoluir.",
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "Você quer falar sobre sua disponibilidade e expectativas. Qual é a melhor abordagem?",
    alternativas: [
      {
        texto: "Responder com clareza e honestidade, confirmando o que foi combinado.",
        afirmacao: ["Foi transparente sobre disponibilidade e expectativas."],
        tipo: "avancar",
        pontos: 2,
        proxima: 10,
      },
      {
        texto: "Pedir esclarecimentos sobre as condições da vaga quando necessário.",
        afirmacao: ["Pediu esclarecimentos de forma profissional."],
        tipo: "salto",
        pontos: 1,
        proxima: 7,
      },
      {
        texto: "Concordar com qualquer condição, mesmo sem entender o que foi proposto.",
        afirmacao: ["Aceitou condições sem confirmar se as havia compreendido."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "É melhor pedir esclarecimentos do que aceitar algo que você não compreendeu. Uma conversa profissional permite alinhar expectativas com respeito.",
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A entrevista está terminando. Como encerrar a conversa de maneira profissional?",
    alternativas: [
      {
        texto: "Agradecer pelo tempo, demonstrar interesse e perguntar sobre as próximas etapas.",
        afirmacao: ["Agradeceu pela conversa e perguntou sobre as próximas etapas."],
        tipo: "avancar",
        pontos: 2,
        proxima: 12,
      },
      {
        texto: "Confirmar se há mais alguma informação que a pessoa recrutadora precisa.",
        afirmacao: ["Abriu espaço para esclarecer dúvidas antes de encerrar."],
        tipo: "salto",
        pontos: 1,
        proxima: 9,
      },
      {
        texto: "Interromper a conversa e sair sem se despedir.",
        afirmacao: ["Encerrou a conversa sem uma despedida profissional."],
        tipo: "gameover",
        pontos: 0,
        disponivel: true,
        mensagem:
          "Uma despedida cordial completa a boa impressão. Agradeça pela oportunidade e encerre a conversa com respeito.",
      },
    ],
  },
  {
    caminho: "A",
    final: "conclusao",
    enunciado:
      "A recrutadora fecha o caderno e diz que a equipe retornará em breve com a decisão.",
    alternativas: [],
  },
  {
    caminho: "B",
    final: "conclusao",
    enunciado:
      "A recrutadora agradece a conversa e explica que a equipe entrará em contato com o resultado.",
    alternativas: [],
  },
];