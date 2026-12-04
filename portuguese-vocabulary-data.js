const PORTUGUESE_LESSONS = [
  {
    "id": "PT6.01.01",
    "slug": "tema-e-ideia-principal-01",
    "title": "Tema e ideia principal",
    "year": "6",
    "subject": "portugues",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_portugues.pdf#page=18",
      "target": "Identificar o tema e a ideia principal de um texto expositivo"
    }
  },
  {
    "id": "PT6.01.02",
    "slug": "inferencias-e-pistas-02",
    "title": "Inferir a partir de pistas",
    "year": "6",
    "subject": "portugues",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_portugues.pdf#page=18",
      "target": "Fazer inferências justificadas a partir de um texto narrativo"
    }
  },
  {
    "id": "PT6.01.03",
    "slug": "pontos-de-vista-e-citacao-03",
    "title": "Pontos de vista e citações",
    "year": "6",
    "subject": "portugues",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_portugues.pdf#page=18",
      "target": "Identificar pontos de vista e selecionar passagens que sustentam a interpretação"
    }
  }
];
Object.assign(HGP_WORDS, {
  "portugues.tema": {
    "pt": "Tema",
    "ru": "Тема текста",
    "explanation_pt": "Assunto de que trata um texto.",
    "explanation_ru": "То, о чём говорится в тексте."
  },
  "portugues.ideia-principal": {
    "pt": "Ideia principal",
    "ru": "Главная мысль",
    "explanation_pt": "Informação mais importante que um texto ou uma parte do texto comunica sobre o tema.",
    "explanation_ru": "Самое важное, что текст или его часть сообщает о теме."
  },
  "portugues.pormenor": {
    "pt": "Pormenor",
    "ru": "Деталь текста",
    "explanation_pt": "Informação que acrescenta, explica ou exemplifica uma ideia.",
    "explanation_ru": "Подробность, которая дополняет, поясняет или иллюстрирует мысль."
  },
  "portugues.inferencia": {
    "pt": "Inferência",
    "ru": "Вывод по тексту",
    "explanation_pt": "Conclusão que o leitor constrói a partir de pistas do texto.",
    "explanation_ru": "Мысль, которую читатель выводит из подсказок текста."
  },
  "portugues.pista-textual": {
    "pt": "Pista textual",
    "ru": "Подсказка в тексте",
    "explanation_pt": "Palavra, frase ou acontecimento que ajuda a sustentar uma interpretação.",
    "explanation_ru": "Слово, фраза или событие, которые помогают обосновать понимание текста."
  },
  "portugues.informacao-explicita": {
    "pt": "Informação explícita",
    "ru": "Прямо сказанная информация",
    "explanation_pt": "Informação apresentada diretamente no texto.",
    "explanation_ru": "Информация, которая прямо написана в тексте."
  },
  "portugues.ponto-de-vista": {
    "pt": "Ponto de vista",
    "ru": "Точка зрения",
    "explanation_pt": "Posição ou perspetiva a partir da qual alguém apresenta um assunto.",
    "explanation_ru": "Позиция, с которой человек рассматривает и объясняет вопрос."
  },
  "portugues.citacao": {
    "pt": "Citação",
    "ru": "Цитата",
    "explanation_pt": "Reprodução exata de palavras de um texto ou de uma pessoa.",
    "explanation_ru": "Точное воспроизведение слов текста или человека."
  },
  "portugues.justificar": {
    "pt": "Justificar",
    "ru": "Обосновать",
    "explanation_pt": "Apresentar razões ou elementos do texto que apoiem uma resposta.",
    "explanation_ru": "Показать, почему ответ верен, опираясь на причины или слова текста."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "PT6.01.01": {
    "title": "Tema e ideia principal",
    "url": "#aula/6/portugues/tema-e-ideia-principal-01",
    "terms": [
      "portugues.tema",
      "portugues.ideia-principal",
      "portugues.pormenor"
    ]
  },
  "PT6.01.02": {
    "title": "Inferir a partir de pistas",
    "url": "#aula/6/portugues/inferencias-e-pistas-02",
    "terms": [
      "portugues.inferencia",
      "portugues.pista-textual",
      "portugues.informacao-explicita"
    ]
  },
  "PT6.01.03": {
    "title": "Pontos de vista e citações",
    "url": "#aula/6/portugues/pontos-de-vista-e-citacao-03",
    "terms": [
      "portugues.ponto-de-vista",
      "portugues.citacao",
      "portugues.justificar",
      "portugues.pista-textual"
    ]
  }
});
