const YEAR7_SUBJECT_LESSONS = [
  {
    "id": "HIS7.01.01",
    "year": "7",
    "subject": "historia",
    "slug": "sociedades-recoletoras",
    "title": "As sociedades recoletoras do Paleolítico",
    "curriculum": {
      "url": "https://curriculonacional.dge.mec.pt/organizacao-curricular/historia-7o-ano",
      "target": "Modos de vida das sociedades recoletoras e leitura de vestígios"
    }
  },
  {
    "id": "GEO7.01.01",
    "year": "7",
    "subject": "geografia",
    "slug": "ler-mapas-e-escalas",
    "title": "Ler um mapa: legenda, orientação e escala",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=21",
      "target": "Elementos fundamentais do mapa e leitura de escalas"
    }
  },
  {
    "id": "FQ7.01.01",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "terra-sistema-solar-e-via-lactea",
    "title": "A Terra, o Sistema Solar e a Via Láctea",
    "curriculum": {
      "url": "https://dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=11",
      "target": "Organização dos corpos celestes e localização da Terra no Universo"
    }
  }
];

Object.assign(HGP_WORDS, {
  "historia.recolecao": {
    "pt": "recoleção",
    "ru": "собирательство",
    "explanation_pt": "Recolha de recursos disponíveis na natureza, como frutos e sementes.",
    "explanation_ru": "Сбор того, что есть в природе, например плодов и семян."
  },
  "historia.nomadismo": {
    "pt": "nomadismo",
    "ru": "кочевой образ жизни",
    "explanation_pt": "Modo de vida em que um grupo muda de lugar de residência.",
    "explanation_ru": "Образ жизни, при котором группа меняет места проживания."
  },
  "historia.vestigio": {
    "pt": "vestígio arqueológico",
    "ru": "археологическая находка",
    "explanation_pt": "Resto material que ajuda a investigar a atividade humana do passado.",
    "explanation_ru": "Материальный след, который помогает узнать о жизни людей в прошлом."
  },
  "geografia.legenda": {
    "pt": "legenda",
    "ru": "легенда карты",
    "explanation_pt": "Conjunto de símbolos e cores do mapa com os respetivos significados.",
    "explanation_ru": "Список условных обозначений и их значений."
  },
  "geografia.orientacao": {
    "pt": "orientação",
    "ru": "ориентирование",
    "explanation_pt": "Identificação das direções em relação aos pontos cardeais.",
    "explanation_ru": "Определение направлений по сторонам света."
  },
  "geografia.escala": {
    "pt": "escala numérica",
    "ru": "численный масштаб",
    "explanation_pt": "Relação entre uma distância no mapa e a distância correspondente no terreno, na mesma unidade.",
    "explanation_ru": "Отношение расстояния на карте к расстоянию на местности в тех же единицах."
  },
  "fisico-quimica.estrela": {
    "pt": "estrela",
    "ru": "звезда",
    "explanation_pt": "Corpo celeste que emite luz própria, como o Sol.",
    "explanation_ru": "Небесное тело, которое излучает собственный свет, например Солнце."
  },
  "fisico-quimica.satelite-natural": {
    "pt": "satélite natural",
    "ru": "естественный спутник",
    "explanation_pt": "Corpo celeste que orbita naturalmente um planeta ou outro corpo menor do que uma estrela.",
    "explanation_ru": "Небесное тело, которое обращается вокруг планеты или другого тела, не являющегося звездой."
  },
  "fisico-quimica.galaxia": {
    "pt": "galáxia",
    "ru": "галактика",
    "explanation_pt": "Grande conjunto de estrelas, gás e poeira ligados pela gravidade.",
    "explanation_ru": "Большая система звёзд, газа и пыли, удерживаемых тяготением."
  },
  "fisico-quimica.exoplaneta": {
    "pt": "exoplaneta",
    "ru": "экзопланета",
    "explanation_pt": "Planeta que se encontra fora do Sistema Solar.",
    "explanation_ru": "Планета за пределами Солнечной системы."
  }
});

Object.assign(HGP_WORD_LESSONS, {
  "HIS7.01.01": {
    "title": "As sociedades recoletoras do Paleolítico",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/sociedades-recoletoras",
    "terms": [
      "historia.recolecao",
      "historia.nomadismo",
      "historia.vestigio"
    ]
  },
  "GEO7.01.01": {
    "title": "Ler um mapa: legenda, orientação e escala",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/ler-mapas-e-escalas",
    "terms": [
      "geografia.legenda",
      "geografia.orientacao",
      "geografia.escala"
    ]
  },
  "FQ7.01.01": {
    "title": "A Terra, o Sistema Solar e a Via Láctea",
    "year": "7",
    "subject": "fisico-quimica",
    "url": "#aula/7/fisico-quimica/terra-sistema-solar-e-via-lactea",
    "terms": [
      "fisico-quimica.estrela",
      "fisico-quimica.satelite-natural",
      "fisico-quimica.galaxia",
      "fisico-quimica.exoplaneta"
    ]
  }
});
