export const perguntas = [
  {
    caminho: "A",
    enunciado:
      "Você chega à recepção. A recrutadora vem ao seu encontro e sorri. Como começa a entrevista?",
    alternativas: [
      {
        texto: "Chegar atrasado e reclamar que a empresa deveria ter esperado.",
        afirmacao: ["Você chegou atrasado e culpou a empresa."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora encerra a conversa. Pontualidade e respeito fazem parte da primeira impressão; desta vez, você não foi contratado(a).",
      },
      {
        texto: "Cumprimentar com cordialidade, apresentar-se e agradecer pela oportunidade.",
        afirmacao: ["Você se apresentou com cordialidade e agradeceu pela oportunidade."],
        tipo: "entrada",
        pontos: 2,
        proxima: 1,
      },
      {
        texto: "Esperar a orientação para se sentar e iniciar a conversa com educação.",
        afirmacao: ["Você esperou a orientação e iniciou a conversa com educação."],
        tipo: "entrada",
        pontos: 1,
        proxima: 1,
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "“Conte um pouco sobre você”, pede a recrutadora. Qual resposta dá o tom certo?",
    alternativas: [
      {
        texto: "Pedir um instante e voltar à apresentação para organizar melhor sua resposta.",
        afirmacao: ["Você pediu para retomar sua apresentação e organizou as ideias."],
        tipo: "voltar",
        pontos: 1,
        proxima: 0,
      },
      {
        texto: "Contar brevemente sua trajetória, sem destacar ainda o que se relaciona à vaga.",
        afirmacao: ["Você apresentou sua trajetória e pode conectá-la melhor à vaga."],
        tipo: "trocar",
        pontos: 1,
        proxima: 2,
      },
      {
        texto: "Resumir sua formação e destacar experiências ligadas à vaga.",
        afirmacao: ["Você apresentou sua trajetória com foco na vaga."],
        tipo: "trocar",
        pontos: 2,
        proxima: 2,
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "“Por que você quer trabalhar conosco?”, pergunta a recrutadora. O que você responde?",
    alternativas: [
      {
        texto: "Conectar seus objetivos e habilidades às responsabilidades da vaga.",
        afirmacao: ["Você conectou seus objetivos às responsabilidades da vaga."],
        tipo: "trocar",
        pontos: 2,
        proxima: 3,
      },
      {
        texto: "Voltar à sua apresentação para acrescentar uma experiência relevante.",
        afirmacao: ["Você voltou à apresentação e acrescentou uma experiência relevante."],
        tipo: "voltar",
        pontos: 1,
        proxima: 1,
      },
      {
        texto: "Dizer que a vaga parece interessante, mas ainda sem relacioná-la aos seus objetivos.",
        afirmacao: ["Você demonstrou interesse e pode explicar melhor como a vaga combina com seus objetivos."],
        tipo: "trocar",
        pontos: 1,
        proxima: 3,
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A recrutadora pergunta quais são seus pontos fortes. Como comprovar uma habilidade?",
    alternativas: [
      {
        texto: "Listar algumas habilidades, mas ainda sem dar exemplos concretos.",
        afirmacao: ["Você citou habilidades e pode fortalecê-las com exemplos."],
        tipo: "trocar",
        pontos: 1,
        proxima: 4,
      },
      {
        texto: "Contar um exemplo concreto e explicar o resultado que alcançou.",
        afirmacao: ["Você comprovou uma habilidade com um exemplo concreto."],
        tipo: "trocar",
        pontos: 2,
        proxima: 4,
      },
      {
        texto: "Voltar à resposta sobre seu interesse e incluir uma habilidade importante.",
        afirmacao: ["Você retomou sua resposta e destacou uma habilidade relevante."],
        tipo: "voltar",
        pontos: 1,
        proxima: 2,
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "“Como você trabalha em equipe?”, pergunta a recrutadora. Qual história contar?",
    alternativas: [
      {
        texto: "Dizer que fez sozinho o trabalho de toda a equipe.",
        afirmacao: ["Você tomou para si o mérito do trabalho de outras pessoas."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A falta de honestidade prejudica a confiança da equipe. Você não foi contratado(a) nesta seleção.",
      },
      {
        texto: "Voltar à resposta sobre seus pontos fortes e dar um exemplo de colaboração.",
        afirmacao: ["Você relacionou seus pontos fortes a uma experiência de equipe."],
        tipo: "voltar",
        pontos: 1,
        proxima: 3,
      },
      {
        texto: "Descrever uma colaboração e explicar qual foi sua contribuição.",
        afirmacao: ["Você explicou sua contribuição em uma experiência de equipe."],
        tipo: "trocar",
        pontos: 2,
        proxima: 5,
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A conversa chega a um desafio profissional. Como você conta o que aconteceu?",
    alternativas: [
      {
        texto: "Voltar à resposta sobre equipe e explicar como resolveram um problema juntos.",
        afirmacao: ["Você voltou ao exemplo de equipe e explicou como resolveram um problema."],
        tipo: "voltar",
        pontos: 1,
        proxima: 4,
      },
      {
        texto: "Culpar os colegas e afirmar que você nunca erra.",
        afirmacao: ["Você evitou assumir responsabilidade pelo desafio."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora procura alguém capaz de aprender com desafios. A entrevista termina sem contratação.",
      },
      {
        texto: "Explicar a situação, suas ações e o que aprendeu com o resultado.",
        afirmacao: ["Você relatou um desafio e mostrou o que aprendeu."],
        tipo: "trocar",
        pontos: 2,
        proxima: 6,
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "“O que você ainda precisa desenvolver?”, pergunta a recrutadora. O que dizer?",
    alternativas: [
      {
        texto: "Citar um ponto real e explicar o que está fazendo para melhorar.",
        afirmacao: ["Você demonstrou autoconhecimento e iniciativa para melhorar."],
        tipo: "trocar",
        pontos: 2,
        proxima: 7,
      },
      {
        texto: "Citar um ponto genérico, sem explicar como está trabalhando para melhorar.",
        afirmacao: ["Você identificou uma oportunidade de desenvolvimento, mas pode detalhar seu plano."],
        tipo: "trocar",
        pontos: 1,
        proxima: 7,
      },
      {
        texto: "Voltar ao desafio que contou e explicar o que faria diferente hoje.",
        afirmacao: ["Você refletiu novamente sobre o desafio e o que faria diferente."],
        tipo: "voltar",
        pontos: 1,
        proxima: 5,
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A recrutadora apresenta um problema inesperado do dia a dia da função. Como agir?",
    alternativas: [
      {
        texto: "Confirmar as prioridades com a equipe antes de escolher uma solução.",
        afirmacao: ["Você demonstrou cuidado ao alinhar prioridades antes de agir."],
        tipo: "trocar",
        pontos: 1,
        proxima: 8,
      },
      {
        texto: "Voltar à resposta sobre desenvolvimento e contar como aprendeu algo novo.",
        afirmacao: ["Você retomou seu plano de desenvolvimento com um exemplo."],
        tipo: "voltar",
        pontos: 1,
        proxima: 6,
      },
      {
        texto: "Explicar como entenderia o problema, buscaria opções e avaliaria resultados.",
        afirmacao: ["Você apresentou um processo claro para resolver problemas."],
        tipo: "trocar",
        pontos: 2,
        proxima: 8,
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "“E se você discordar de alguém da equipe?”, pergunta a recrutadora. O que faria?",
    alternativas: [
      {
        texto: "Voltar ao problema anterior e explicar como pediria ajuda à equipe.",
        afirmacao: ["Você explicou como buscaria apoio para resolver um problema."],
        tipo: "voltar",
        pontos: 1,
        proxima: 7,
      },
      {
        texto: "Ouvir a outra pessoa, expor seu ponto com respeito e buscar um acordo.",
        afirmacao: ["Você mostrou como lidaria com divergências de forma respeitosa."],
        tipo: "trocar",
        pontos: 2,
        proxima: 9,
      },
      {
        texto: "Insistir que sua opinião vale mais e se recusar a conversar.",
        afirmacao: ["Você se recusou a dialogar diante de uma divergência."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A falta de diálogo dificulta o trabalho em equipe. A recrutadora decide não seguir com sua candidatura.",
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A vaga usa uma ferramenta que você ainda não conhece. Como responder?",
    alternativas: [
      {
        texto: "Voltar à conversa sobre divergências e explicar como aprenderia com a equipe.",
        afirmacao: ["Você relacionou colaboração e aprendizado."],
        tipo: "voltar",
        pontos: 1,
        proxima: 8,
      },
      {
        texto: "Fingir que domina a ferramenta e inventar experiências.",
        afirmacao: ["Você inventou uma experiência profissional."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora percebe a inconsistência e encerra a conversa. Você não foi contratado(a).",
      },
      {
        texto: "Ser honesto e explicar como aprenderia a usar a ferramenta.",
        afirmacao: ["Você foi honesto e mostrou disposição para aprender."],
        tipo: "trocar",
        pontos: 2,
        proxima: 10,
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "“Como você organiza várias tarefas com o mesmo prazo?”, pergunta a recrutadora.",
    alternativas: [
      {
        texto: "Esconder atrasos até que alguém perceba que uma tarefa não foi feita.",
        afirmacao: ["Você escolheria esconder um atraso em vez de comunicá-lo."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A falta de comunicação pode comprometer o trabalho da equipe. Você não foi contratado(a) nesta seleção.",
      },
      {
        texto: "Definir prioridades, combinar prazos e comunicar qualquer impedimento.",
        afirmacao: ["Você explicou como prioriza tarefas e comunica prazos."],
        tipo: "trocar",
        pontos: 2,
        proxima: 11,
      },
      {
        texto: "Voltar à pergunta sobre a ferramenta e explicar como organizaria seu aprendizado.",
        afirmacao: ["Você mostrou como organizaria o tempo para aprender algo novo."],
        tipo: "voltar",
        pontos: 1,
        proxima: 9,
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A recrutadora pergunta como você reage a um feedback difícil.",
    alternativas: [
      {
        texto: "Ouvir, pedir exemplos e combinar ações para melhorar.",
        afirmacao: ["Você mostrou abertura para receber feedback e melhorar."],
        tipo: "trocar",
        pontos: 2,
        proxima: 12,
      },
      {
        texto: "Voltar à resposta sobre prazos e contar como avisaria sobre um atraso.",
        afirmacao: ["Você explicou como comunicaria um impedimento com antecedência."],
        tipo: "voltar",
        pontos: 1,
        proxima: 10,
      },
      {
        texto: "Interromper a recrutadora e dizer que críticas são sempre injustas.",
        afirmacao: ["Você rejeitou qualquer possibilidade de aprender com feedback."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora não viu abertura para receber orientações. Sua candidatura não seguirá adiante.",
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "“O que você pode acrescentar à nossa equipe?”, pergunta a recrutadora.",
    alternativas: [
      {
        texto: "Dizer que a empresa deveria agradecer por você aceitar a vaga.",
        afirmacao: ["Você desrespeitou a equipe e a oportunidade."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora encerra a entrevista após a resposta desrespeitosa. Você não foi contratado(a).",
      },
      {
        texto: "Voltar ao feedback e contar como aplicaria uma orientação no trabalho.",
        afirmacao: ["Você deu um exemplo de como transforma feedback em ação."],
        tipo: "voltar",
        pontos: 1,
        proxima: 11,
      },
      {
        texto: "Relacionar suas experiências às necessidades da equipe e ao que quer aprender.",
        afirmacao: ["Você explicou como pode contribuir e continuar aprendendo."],
        tipo: "trocar",
        pontos: 2,
        proxima: 13,
      },
    ],
  },
  {
    caminho: "B",
    enunciado:
      "A recrutadora pergunta se você tem dúvidas sobre a vaga. O que pergunta?",
    alternativas: [
      {
        texto: "Perguntar como são os benefícios e o horário da vaga.",
        afirmacao: ["Você esclareceu condições práticas importantes da oportunidade."],
        tipo: "trocar",
        pontos: 1,
        proxima: 14,
      },
      {
        texto: "Voltar à resposta sobre sua contribuição e pedir mais detalhes sobre a equipe.",
        afirmacao: ["Você pediu mais informações para entender melhor a equipe."],
        tipo: "voltar",
        pontos: 1,
        proxima: 12,
      },
      {
        texto: "Perguntar como é o dia a dia da função e como o sucesso será avaliado.",
        afirmacao: ["Você fez perguntas relevantes sobre a função e as expectativas."],
        tipo: "trocar",
        pontos: 2,
        proxima: 14,
      },
    ],
  },
  {
    caminho: "A",
    enunciado:
      "A entrevista está chegando ao fim. Como você se despede?",
    alternativas: [
      {
        texto: "Agradecer pelo tempo, confirmar as próximas etapas e se despedir com cordialidade.",
        afirmacao: ["Você encerrou a entrevista com cordialidade e interesse."],
        tipo: "trocar",
        pontos: 2,
        proxima: 15,
      },
      {
        texto: "Voltar à pergunta sobre suas dúvidas e fazer uma última pergunta.",
        afirmacao: ["Você voltou para esclarecer uma última dúvida sobre a vaga."],
        tipo: "voltar",
        pontos: 1,
        proxima: 13,
      },
      {
        texto: "Interromper a recrutadora e sair sem se despedir.",
        afirmacao: ["Você encerrou a entrevista de maneira desrespeitosa."],
        tipo: "gameover",
        pontos: 0,
        mensagem:
          "A recrutadora encerra o processo após a despedida desrespeitosa. Você não foi contratado(a).",
      },
    ],
  },
  {
    caminho: "B",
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
