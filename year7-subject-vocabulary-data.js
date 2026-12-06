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
  },
  {
    "id": "HIS7.01.02",
    "year": "7",
    "subject": "historia",
    "slug": "neolitico-e-sociedades-produtoras",
    "title": "O Neolítico e as sociedades produtoras",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/historia_3c_7a_ff.pdf#page=6",
      "target": "Agricultura, domesticação e sedentarização"
    }
  },
  {
    "id": "GEO7.01.02",
    "year": "7",
    "subject": "geografia",
    "slug": "latitude-e-longitude",
    "title": "Coordenadas geográficas: latitude e longitude",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=21",
      "target": "Localização absoluta através de coordenadas geográficas"
    }
  },
  {
    "id": "FQ7.01.02",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "distancias-no-universo",
    "title": "Distâncias no Universo: unidade astronómica e ano-luz",
    "curriculum": {
      "url": "https://dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=11",
      "target": "Interpretar e usar unidades de distância à escala do Universo"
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
  },
  "historia.sociedade-produtora": {
    "pt": "sociedade produtora",
    "ru": "производящее общество",
    "explanation_pt": "Comunidade que obtém parte dos alimentos que consome através da agricultura ou da criação de animais.",
    "explanation_ru": "Сообщество, которое выращивает растения или разводит животных для получения пищи."
  },
  "historia.domesticacao": {
    "pt": "domesticação",
    "ru": "одомашнивание",
    "explanation_pt": "Processo pelo qual populações de plantas ou animais se tornam adaptadas ao cultivo ou à criação por pessoas ao longo de gerações.",
    "explanation_ru": "Процесс, при котором растения или животные за несколько поколений приспосабливаются к выращиванию или разведению человеком."
  },
  "historia.sedentarizacao": {
    "pt": "sedentarização",
    "ru": "переход к оседлости",
    "explanation_pt": "Processo de fixação de uma comunidade num lugar durante períodos prolongados.",
    "explanation_ru": "Переход к длительной жизни на одном месте."
  },
  "geografia.latitude": {
    "pt": "latitude",
    "ru": "широта",
    "explanation_pt": "Distância angular de um lugar ao equador, para norte ou para sul.",
    "explanation_ru": "Угловое расстояние от экватора к северу или югу."
  },
  "geografia.longitude": {
    "pt": "longitude",
    "ru": "долгота",
    "explanation_pt": "Distância angular de um lugar ao meridiano de Greenwich, para este ou para oeste.",
    "explanation_ru": "Угловое расстояние от Гринвичского меридиана к востоку или западу."
  },
  "geografia.equador": {
    "pt": "equador",
    "ru": "экватор",
    "explanation_pt": "Paralelo de latitude 0° que separa os hemisférios Norte e Sul.",
    "explanation_ru": "Параллель с широтой 0°, которая разделяет Северное и Южное полушария."
  },
  "geografia.greenwich": {
    "pt": "meridiano de Greenwich",
    "ru": "Гринвичский меридиан",
    "explanation_pt": "Meridiano de referência que tem longitude 0°.",
    "explanation_ru": "Меридиан, от которого отсчитывают долготу."
  },
  "fisico-quimica.unidade-astronomica": {
    "pt": "unidade astronómica",
    "ru": "астрономическая единица",
    "explanation_pt": "Unidade de distância correspondente a cerca de 150 milhões de quilómetros.",
    "explanation_ru": "Единица расстояния, примерно равная 150 миллионам километров."
  },
  "fisico-quimica.ano-luz": {
    "pt": "ano-luz",
    "ru": "световой год",
    "explanation_pt": "Distância que a luz percorre no vácuo durante um ano.",
    "explanation_ru": "Расстояние, которое свет проходит в вакууме за один год."
  },
  "fisico-quimica.vacuo": {
    "pt": "vácuo",
    "ru": "вакуум",
    "explanation_pt": "Região do espaço sem matéria, no modelo ideal.",
    "explanation_ru": "В идеальной модели — область пространства без вещества."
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
  },
  "HIS7.01.02": {
    "title": "O Neolítico e as sociedades produtoras",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/neolitico-e-sociedades-produtoras",
    "terms": [
      "historia.sociedade-produtora",
      "historia.domesticacao",
      "historia.sedentarizacao"
    ]
  },
  "GEO7.01.02": {
    "title": "Coordenadas geográficas: latitude e longitude",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/latitude-e-longitude",
    "terms": [
      "geografia.latitude",
      "geografia.longitude",
      "geografia.equador",
      "geografia.greenwich"
    ]
  },
  "FQ7.01.02": {
    "title": "Distâncias no Universo: unidade astronómica e ano-luz",
    "year": "7",
    "subject": "fisico-quimica",
    "url": "#aula/7/fisico-quimica/distancias-no-universo",
    "terms": [
      "fisico-quimica.unidade-astronomica",
      "fisico-quimica.ano-luz",
      "fisico-quimica.vacuo"
    ]
  }
});

Object.assign(HGP_WORDS, {
  "historia.arqueologia": {
    "pt": "Arqueologia",
    "ru": "археология",
    "explanation_pt": "Estudo das sociedades do passado através dos seus vestígios materiais.",
    "explanation_ru": "Изучение обществ прошлого по их вещественным следам."
  },
  "historia.fonte-historica": {
    "pt": "Fonte histórica",
    "ru": "исторический источник",
    "explanation_pt": "Vestígio, testemunho ou documento que permite formular perguntas sobre o passado.",
    "explanation_ru": "Находка, свидетельство или документ, по которым можно изучать прошлое."
  },
  "historia.paleolitico": {
    "pt": "Paleolítico",
    "ru": "палеолит",
    "explanation_pt": "Período da Pré-História associado ao uso de pedra talhada e ao modo de vida recoletor.",
    "explanation_ru": "Древний период предыстории, когда люди пользовались оббитыми каменными орудиями и добывали пищу охотой, рыболовством и собирательством."
  },
  "historia.periodizacao": {
    "pt": "Periodização",
    "ru": "периодизация",
    "explanation_pt": "Divisão do passado em períodos para facilitar o seu estudo.",
    "explanation_ru": "Деление прошлого на периоды, чтобы было удобнее его изучать."
  },
  "historia.milenio": {
    "pt": "Milénio",
    "ru": "тысячелетие",
    "explanation_pt": "Intervalo de mil anos.",
    "explanation_ru": "Период в тысячу лет."
  },
  "historia.arte-rupestre": {
    "pt": "Arte rupestre",
    "ru": "наскальное искусство",
    "explanation_pt": "Pinturas ou gravações realizadas em superfícies rochosas.",
    "explanation_ru": "Рисунки или изображения, вырезанные на камне."
  },
  "historia.ritos-magicos": {
    "pt": "Ritos mágicos",
    "ru": "магические обряды",
    "explanation_pt": "Práticas simbólicas associadas à crença de que se pode influenciar acontecimentos ou forças da natureza.",
    "explanation_ru": "Символические действия, с помощью которых, по верованиям людей, можно повлиять на события или силы природы."
  },
  "historia.neolitico": {
    "pt": "Neolítico",
    "ru": "неолит",
    "explanation_pt": "Período que, em várias regiões, se distingue pela adoção da agricultura e da criação de animais.",
    "explanation_ru": "Период, в который в разных регионах появились земледелие и скотоводство."
  },
  "historia.megalitismo": {
    "pt": "Megalitismo",
    "ru": "мегалитизм",
    "explanation_pt": "Construção de monumentos com grandes blocos de pedra, por exemplo antas e menires.",
    "explanation_ru": "Возведение сооружений из крупных каменных блоков, например дольменов и менгиров."
  }
});
HGP_WORD_LESSONS["HIS7.01.01"].terms = ["historia.recolecao","historia.nomadismo","historia.vestigio","historia.arqueologia","historia.fonte-historica","historia.paleolitico","historia.periodizacao","historia.milenio","historia.arte-rupestre","historia.ritos-magicos"];
HGP_WORD_LESSONS["HIS7.01.02"].terms = ["historia.sociedade-produtora","historia.domesticacao","historia.sedentarizacao","historia.neolitico","historia.megalitismo","historia.fonte-historica"];

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "HIS7.01.03",
    "year": "7",
    "subject": "historia",
    "slug": "egito-nilo-e-primeiras-civilizacoes",
    "title": "O Egito antigo: o Nilo, o poder e a escrita",
    "topic": "As primeiras civilizações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/historia_3c_7a_ff.pdf#page=7",
      "target": "Relacionar recursos, organização social e usos da escrita no Egito antigo"
    }
  },
  {
    "id": "GEO7.01.03",
    "year": "7",
    "subject": "geografia",
    "slug": "localizacao-relativa-e-pontos-cardeais",
    "title": "Localização relativa: os pontos cardeais",
    "topic": "Representação da Terra e localização",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=9",
      "target": "Localizar lugares de forma relativa e usar pontos cardeais e colaterais"
    }
  },
  {
    "id": "FQ7.01.03",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "terra-rotacao-translacao-estacoes",
    "title": "A Terra em movimento: dias, noites e estações",
    "topic": "Espaço",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=12",
      "target": "Explicar a alternância entre dia e noite e as estações a partir dos movimentos da Terra"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "historia.excedente": {
    "pt": "Excedente",
    "ru": "излишек",
    "explanation_pt": "Parte da produção que sobra depois de satisfeitas certas necessidades.",
    "explanation_ru": "Часть произведённого, которая остаётся после удовлетворения потребностей."
  },
  "historia.poder-sacralizado": {
    "pt": "Poder sacralizado",
    "ru": "сакрализованная власть",
    "explanation_pt": "Autoridade política legitimada por crenças religiosas.",
    "explanation_ru": "Власть, которую обосновывают религиозными верованиями."
  },
  "historia.hieroglifo": {
    "pt": "Hieróglifo",
    "ru": "иероглиф",
    "explanation_pt": "Sinal da escrita egípcia que pode representar um som, uma palavra ou ajudar a indicar um sentido.",
    "explanation_ru": "Знак египетского письма, который может передавать звук, слово или помогать уточнить смысл."
  },
  "historia.papiro": {
    "pt": "Papiro",
    "ru": "папирус",
    "explanation_pt": "Suporte de escrita feito a partir de uma planta que crescia junto do Nilo.",
    "explanation_ru": "Материал для письма из растения, которое росло у Нила."
  },
  "geografia.localizacao-relativa": {
    "pt": "Localização relativa",
    "ru": "относительное положение",
    "explanation_pt": "Posição de um lugar em relação a um ponto de referência.",
    "explanation_ru": "Положение места по отношению к другой точке."
  },
  "geografia.ponto-de-referencia": {
    "pt": "Ponto de referência",
    "ru": "точка отсчёта",
    "explanation_pt": "Lugar a partir do qual descrevemos a posição de outro.",
    "explanation_ru": "Место, относительно которого описывают положение другого места."
  },
  "geografia.ponto-colateral": {
    "pt": "Ponto colateral",
    "ru": "промежуточная сторона горизонта",
    "explanation_pt": "Direção entre dois pontos cardeais consecutivos, como nordeste ou sudoeste.",
    "explanation_ru": "Направление между соседними сторонами горизонта, например северо-восток."
  },
  "fisico-quimica.rotacao": {
    "pt": "Rotação",
    "ru": "вращение вокруг оси",
    "explanation_pt": "Movimento da Terra em torno do seu próprio eixo.",
    "explanation_ru": "Движение Земли вокруг собственной оси."
  },
  "fisico-quimica.translacao": {
    "pt": "Translação",
    "ru": "обращение вокруг Солнца",
    "explanation_pt": "Movimento da Terra ao longo da sua órbita em torno do Sol.",
    "explanation_ru": "Движение Земли по орбите вокруг Солнца."
  },
  "fisico-quimica.inclinacao-do-eixo": {
    "pt": "Inclinação do eixo",
    "ru": "наклон оси",
    "explanation_pt": "Inclinação do eixo de rotação em relação à perpendicular ao plano da órbita.",
    "explanation_ru": "Наклон оси вращения относительно перпендикуляра к плоскости орбиты."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "HIS7.01.03": {
    "title": "O Egito antigo: o Nilo, o poder e a escrita",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/egito-nilo-e-primeiras-civilizacoes",
    "terms": [
      "historia.excedente",
      "historia.poder-sacralizado",
      "historia.hieroglifo",
      "historia.papiro"
    ]
  },
  "GEO7.01.03": {
    "title": "Localização relativa: os pontos cardeais",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/localizacao-relativa-e-pontos-cardeais",
    "terms": [
      "geografia.localizacao-relativa",
      "geografia.ponto-de-referencia",
      "geografia.ponto-colateral"
    ]
  },
  "FQ7.01.03": {
    "title": "A Terra em movimento: dias, noites e estações",
    "year": "7",
    "subject": "fisico-quimica",
    "url": "#aula/7/fisico-quimica/terra-rotacao-translacao-estacoes",
    "terms": [
      "fisico-quimica.rotacao",
      "fisico-quimica.translacao",
      "fisico-quimica.inclinacao-do-eixo"
    ]
  }
});
