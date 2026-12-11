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

PORTUGUESE_LESSONS.push(...[
  {
    "id": "PT7.01.01",
    "year": "7",
    "subject": "portugues",
    "slug": "escuta-factos-e-argumentos",
    "title": "Escutar e tomar notas: factos, opiniões e argumentos",
    "topic": "Oralidade",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=16",
      "target": "Escutar e tomar notas: factos, opiniões e argumentos"
    }
  },
  {
    "id": "PT7.01.02",
    "year": "7",
    "subject": "portugues",
    "slug": "apresentacao-e-interacao",
    "title": "Apresentação oral e participação num debate",
    "topic": "Oralidade",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=17",
      "target": "Apresentação oral e participação num debate"
    }
  },
  {
    "id": "PT7.01.03",
    "year": "7",
    "subject": "portugues",
    "slug": "ler-noticias-entrevistas-e-exposicoes",
    "title": "Ler notícias, entrevistas e textos informativos",
    "topic": "Leitura",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=17",
      "target": "Ler notícias, entrevistas e textos informativos"
    }
  },
  {
    "id": "PT7.01.04",
    "year": "7",
    "subject": "portugues",
    "slug": "publicidade-intencao-e-provas",
    "title": "Publicidade: intenção, público e provas",
    "topic": "Leitura",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=18",
      "target": "Publicidade: intenção, público e provas"
    }
  },
  {
    "id": "PT7.01.05",
    "year": "7",
    "subject": "portugues",
    "slug": "narrativa-narrador-e-personagens",
    "title": "Narrativa: narrador, ação, tempo e espaço",
    "topic": "Educação literária",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=19",
      "target": "Narrativa: narrador, ação, tempo e espaço"
    }
  },
  {
    "id": "PT7.01.06",
    "year": "7",
    "subject": "portugues",
    "slug": "poesia-teatro-e-recursos-expressivos",
    "title": "Poesia, teatro e recursos expressivos",
    "topic": "Educação literária",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=20",
      "target": "Poesia, teatro e recursos expressivos"
    }
  },
  {
    "id": "PT7.01.07",
    "year": "7",
    "subject": "portugues",
    "slug": "resumo-exposicao-e-comentario",
    "title": "Escrever resumo, exposição e comentário",
    "topic": "Escrita",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=21",
      "target": "Escrever resumo, exposição e comentário"
    }
  },
  {
    "id": "PT7.01.08",
    "year": "7",
    "subject": "portugues",
    "slug": "classes-palavras-e-oracoes",
    "title": "Classes de palavras e orações subordinadas",
    "topic": "Gramática",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=23",
      "target": "Classes de palavras e orações subordinadas"
    }
  },
  {
    "id": "PT7.01.09",
    "year": "7",
    "subject": "portugues",
    "slug": "verbos-conjuntivo-e-pronomes",
    "title": "Tempos verbais, conjuntivo e pronomes átonos",
    "topic": "Gramática",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=23",
      "target": "Tempos verbais, conjuntivo e pronomes átonos"
    }
  },
  {
    "id": "PT7.01.10",
    "year": "7",
    "subject": "portugues",
    "slug": "modificadores-formacao-e-pontuacao",
    "title": "Modificadores, formação de palavras e pontuação",
    "topic": "Gramática",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=23",
      "target": "Modificadores, formação de palavras e pontuação"
    }
  },
  {
    "id": "PT7.REV",
    "year": "7",
    "subject": "portugues",
    "slug": "revisao-final-portugues-7",
    "title": "Revisão final de Português",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_portugues.pdf#page=16",
      "target": "Revisão final de Português"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "portugues7.escuta-factos-e-argumentos": {
    "pt": "Inferência",
    "ru": "вывод по косвенным признакам",
    "explanation_pt": "Conclusão construída a partir de pistas.",
    "explanation_ru": "Вывод, сделанный по косвенным подсказкам."
  },
  "portugues7.apresentacao-e-interacao": {
    "pt": "Prosódia",
    "ru": "просодия",
    "explanation_pt": "Conjunto de aspetos da fala como entoação, ritmo e pausas.",
    "explanation_ru": "Интонация, ритм, громкость и паузы в речи."
  },
  "portugues7.ler-noticias-entrevistas-e-exposicoes": {
    "pt": "Ideia principal",
    "ru": "главная мысль",
    "explanation_pt": "Informação que melhor sintetiza o essencial de um texto ou parte dele.",
    "explanation_ru": "То, что текст сообщает о своей теме в первую очередь."
  },
  "portugues7.publicidade-intencao-e-provas": {
    "pt": "Persuasão",
    "ru": "убеждение",
    "explanation_pt": "Tentativa de levar alguém a aceitar uma ideia ou tomar uma decisão.",
    "explanation_ru": "Попытка убедить человека принять мысль или совершить действие."
  },
  "portugues7.narrativa-narrador-e-personagens": {
    "pt": "Narrador participante",
    "ru": "рассказчик-участник",
    "explanation_pt": "Narrador que faz parte da história que conta.",
    "explanation_ru": "Рассказчик, который сам участвует в событиях."
  },
  "portugues7.poesia-teatro-e-recursos-expressivos": {
    "pt": "Hipérbole",
    "ru": "гипербола",
    "explanation_pt": "Exagero intencional que reforça um efeito expressivo.",
    "explanation_ru": "Намеренное преувеличение для выразительности."
  },
  "portugues7.resumo-exposicao-e-comentario": {
    "pt": "Coerência",
    "ru": "связность смысла",
    "explanation_pt": "Organização de ideias que permite compreender o texto como um todo.",
    "explanation_ru": "Смысловая связь частей текста, благодаря которой его легко понять."
  },
  "portugues7.classes-palavras-e-oracoes": {
    "pt": "Oração subordinada",
    "ru": "придаточное предложение",
    "explanation_pt": "Oração dependente de outra estrutura da frase.",
    "explanation_ru": "Часть сложного предложения, которая зависит от другой его части."
  },
  "portugues7.verbos-conjuntivo-e-pronomes": {
    "pt": "Conjuntivo",
    "ru": "сослагательное наклонение",
    "explanation_pt": "Modo usado em estruturas como desejo, dúvida ou condição, conforme o contexto.",
    "explanation_ru": "Наклонение, употребляемое, например, при выражении желания, сомнения или условия."
  },
  "portugues7.modificadores-formacao-e-pontuacao": {
    "pt": "Derivação",
    "ru": "словообразование с помощью аффиксов",
    "explanation_pt": "Processo de formação de palavras, por exemplo, acrescentando um prefixo ou sufixo a uma base.",
    "explanation_ru": "Образование нового слова с помощью приставки или суффикса."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "PT7.01.01": {
    "title": "Escutar e tomar notas: factos, opiniões e argumentos",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/escuta-factos-e-argumentos",
    "terms": [
      "portugues7.escuta-factos-e-argumentos"
    ]
  },
  "PT7.01.02": {
    "title": "Apresentação oral e participação num debate",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/apresentacao-e-interacao",
    "terms": [
      "portugues7.apresentacao-e-interacao"
    ]
  },
  "PT7.01.03": {
    "title": "Ler notícias, entrevistas e textos informativos",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/ler-noticias-entrevistas-e-exposicoes",
    "terms": [
      "portugues7.ler-noticias-entrevistas-e-exposicoes"
    ]
  },
  "PT7.01.04": {
    "title": "Publicidade: intenção, público e provas",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/publicidade-intencao-e-provas",
    "terms": [
      "portugues7.publicidade-intencao-e-provas"
    ]
  },
  "PT7.01.05": {
    "title": "Narrativa: narrador, ação, tempo e espaço",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/narrativa-narrador-e-personagens",
    "terms": [
      "portugues7.narrativa-narrador-e-personagens"
    ]
  },
  "PT7.01.06": {
    "title": "Poesia, teatro e recursos expressivos",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/poesia-teatro-e-recursos-expressivos",
    "terms": [
      "portugues7.poesia-teatro-e-recursos-expressivos"
    ]
  },
  "PT7.01.07": {
    "title": "Escrever resumo, exposição e comentário",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/resumo-exposicao-e-comentario",
    "terms": [
      "portugues7.resumo-exposicao-e-comentario"
    ]
  },
  "PT7.01.08": {
    "title": "Classes de palavras e orações subordinadas",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/classes-palavras-e-oracoes",
    "terms": [
      "portugues7.classes-palavras-e-oracoes"
    ]
  },
  "PT7.01.09": {
    "title": "Tempos verbais, conjuntivo e pronomes átonos",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/verbos-conjuntivo-e-pronomes",
    "terms": [
      "portugues7.verbos-conjuntivo-e-pronomes"
    ]
  },
  "PT7.01.10": {
    "title": "Modificadores, formação de palavras e pontuação",
    "year": "7",
    "subject": "portugues",
    "url": "#aula/7/portugues/modificadores-formacao-e-pontuacao",
    "terms": [
      "portugues7.modificadores-formacao-e-pontuacao"
    ]
  }
});

PORTUGUESE_LESSONS.push({
  "id": "PT5.01.01",
  "year": "5",
  "subject": "portugues",
  "slug": "do-texto-informativo-ao-resumo",
  "title": "Do texto informativo ao resumo",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/5_portugues.pdf#page=18",
    "target": "Identificar ideias principais, fazer inferências e resumir um texto informativo"
  }
});
