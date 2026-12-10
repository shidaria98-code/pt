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

Object.assign(HGP_WORDS, {
  "historia.hominizacao-e-tecnicas": {
    "pt": "Hominização",
    "ru": "антропогенез",
    "explanation_pt": "Processo evolutivo de que resultaram os humanos atuais.",
    "explanation_ru": "Эволюционный процесс, в результате которого появились современные люди."
  },
  "historia.primeiras-civilizacoes-escrita-e-crencas": {
    "pt": "Núcleo urbano",
    "ru": "городской центр",
    "explanation_pt": "Centro de concentração de população e atividades.",
    "explanation_ru": "Место, где сосредоточены население и разные виды деятельности."
  },
  "historia.atenas-democracia-e-cultura": {
    "pt": "Pólis",
    "ru": "полис",
    "explanation_pt": "Cidade-estado grega com território e instituições próprias.",
    "explanation_ru": "Греческий город-государство со своей территорией и учреждениями."
  },
  "historia.imperio-romano-e-romanizacao": {
    "pt": "Romanização",
    "ru": "романизация",
    "explanation_pt": "Adoção e transformação local de práticas de origem romana.",
    "explanation_ru": "Распространение и местное освоение римских обычаев, языка и учреждений."
  },
  "historia.origem-e-difusao-do-cristianismo": {
    "pt": "Cristianismo",
    "ru": "христианство",
    "explanation_pt": "Religião monoteísta centrada na vida e ensinamentos de Jesus.",
    "explanation_ru": "Монотеистическая религия, основанная на жизни и учении Иисуса."
  },
  "historia.europa-medieval-seculos-vi-ix": {
    "pt": "Ruralização",
    "ru": "рурализация",
    "explanation_pt": "Aumento do peso da vida rural na economia e na sociedade.",
    "explanation_ru": "Рост роли деревни в экономике и обществе."
  },
  "historia.islao-e-mundo-muculmano": {
    "pt": "Hégira",
    "ru": "хиджра",
    "explanation_pt": "Migração de Maomé de Meca para Medina em 622.",
    "explanation_ru": "Переселение Мухаммеда из Мекки в Медину в 622 году."
  },
  "historia.senhorios-e-vassalidade": {
    "pt": "Vassalidade",
    "ru": "вассалитет",
    "explanation_pt": "Relação de compromisso entre um senhor e um vassalo.",
    "explanation_ru": "Отношения взаимных обязательств между сеньором и вассалом."
  },
  "historia.formacao-do-reino-de-portugal": {
    "pt": "Moçárabe",
    "ru": "мосараб",
    "explanation_pt": "Cristão que vivia sob domínio muçulmano na Península Ibérica.",
    "explanation_ru": "Христианин, живший под мусульманской властью на Пиренейском полуострове."
  },
  "historia.crescimento-urbano-e-poder-regio": {
    "pt": "Foral",
    "ru": "грамота форал",
    "explanation_pt": "Documento que regista regras, direitos e deveres de uma comunidade ou concelho.",
    "explanation_ru": "Грамота, закреплявшая местные правила, права и обязанности."
  },
  "historia.cultura-medieval-romanico-e-gotico": {
    "pt": "Gótico",
    "ru": "готика",
    "explanation_pt": "Estilo medieval associado a arcos quebrados, abóbadas de ogivas e maior abertura à luz.",
    "explanation_ru": "Средневековый стиль со стрельчатыми арками, нервюрными сводами и большими окнами."
  },
  "historia.crise-do-seculo-xiv-e-1383-1385": {
    "pt": "Crise dinástica",
    "ru": "династический кризис",
    "explanation_pt": "Conflito ou incerteza quanto à sucessão ao trono.",
    "explanation_ru": "Спор или неопределённость по поводу наследования престола."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "HIS7.01.04": {
    "title": "Da hominização às primeiras técnicas",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/hominizacao-e-tecnicas",
    "terms": [
      "historia.hominizacao-e-tecnicas"
    ]
  },
  "HIS7.01.05": {
    "title": "Primeiras civilizações: cidades, escrita e crenças",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/primeiras-civilizacoes-escrita-e-crencas",
    "terms": [
      "historia.primeiras-civilizacoes-escrita-e-crencas"
    ]
  },
  "HIS7.02.06": {
    "title": "Atenas no século V a.C.: democracia e cultura",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/atenas-democracia-e-cultura",
    "terms": [
      "historia.atenas-democracia-e-cultura"
    ]
  },
  "HIS7.02.07": {
    "title": "O Império Romano: território, sociedade e romanização",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/imperio-romano-e-romanizacao",
    "terms": [
      "historia.imperio-romano-e-romanizacao"
    ]
  },
  "HIS7.02.08": {
    "title": "Origem e difusão do cristianismo",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/origem-e-difusao-do-cristianismo",
    "terms": [
      "historia.origem-e-difusao-do-cristianismo"
    ]
  },
  "HIS7.03.09": {
    "title": "A Europa entre os séculos VI e IX",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/europa-medieval-seculos-vi-ix",
    "terms": [
      "historia.europa-medieval-seculos-vi-ix"
    ]
  },
  "HIS7.03.10": {
    "title": "O Islão e a expansão do mundo muçulmano",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/islao-e-mundo-muculmano",
    "terms": [
      "historia.islao-e-mundo-muculmano"
    ]
  },
  "HIS7.03.11": {
    "title": "Sociedade medieval: senhorios e vassalidade",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/senhorios-e-vassalidade",
    "terms": [
      "historia.senhorios-e-vassalidade"
    ]
  },
  "HIS7.03.12": {
    "title": "Península Ibérica e formação do reino de Portugal",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/formacao-do-reino-de-portugal",
    "terms": [
      "historia.formacao-do-reino-de-portugal"
    ]
  },
  "HIS7.04.13": {
    "title": "Economia urbana, concelhos e poder régio",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/crescimento-urbano-e-poder-regio",
    "terms": [
      "historia.crescimento-urbano-e-poder-regio"
    ]
  },
  "HIS7.04.14": {
    "title": "Cultura medieval: do românico ao gótico",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/cultura-medieval-romanico-e-gotico",
    "terms": [
      "historia.cultura-medieval-romanico-e-gotico"
    ]
  },
  "HIS7.04.15": {
    "title": "Da crise do século XIV à revolução de 1383–1385",
    "year": "7",
    "subject": "historia",
    "url": "#aula/7/historia/crise-do-seculo-xiv-e-1383-1385",
    "terms": [
      "historia.crise-do-seculo-xiv-e-1383-1385"
    ]
  }
});

const history7Original = YEAR7_SUBJECT_LESSONS.filter(lesson => lesson.subject === "historia");
const history7New = [
  {
    "id": "HIS7.01.04",
    "year": "7",
    "subject": "historia",
    "slug": "hominizacao-e-tecnicas",
    "title": "Da hominização às primeiras técnicas",
    "topic": "Das sociedades recoletoras às primeiras civilizações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=10",
      "target": "Da hominização às primeiras técnicas"
    }
  },
  {
    "id": "HIS7.01.05",
    "year": "7",
    "subject": "historia",
    "slug": "primeiras-civilizacoes-escrita-e-crencas",
    "title": "Primeiras civilizações: cidades, escrita e crenças",
    "topic": "Das sociedades recoletoras às primeiras civilizações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=11",
      "target": "Primeiras civilizações: cidades, escrita e crenças"
    }
  },
  {
    "id": "HIS7.02.06",
    "year": "7",
    "subject": "historia",
    "slug": "atenas-democracia-e-cultura",
    "title": "Atenas no século V a.C.: democracia e cultura",
    "topic": "A herança do Mediterrâneo antigo",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=12",
      "target": "Atenas no século V a.C.: democracia e cultura"
    }
  },
  {
    "id": "HIS7.02.07",
    "year": "7",
    "subject": "historia",
    "slug": "imperio-romano-e-romanizacao",
    "title": "O Império Romano: território, sociedade e romanização",
    "topic": "A herança do Mediterrâneo antigo",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=13",
      "target": "O Império Romano: território, sociedade e romanização"
    }
  },
  {
    "id": "HIS7.02.08",
    "year": "7",
    "subject": "historia",
    "slug": "origem-e-difusao-do-cristianismo",
    "title": "Origem e difusão do cristianismo",
    "topic": "A herança do Mediterrâneo antigo",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=14",
      "target": "Origem e difusão do cristianismo"
    }
  },
  {
    "id": "HIS7.03.09",
    "year": "7",
    "subject": "historia",
    "slug": "europa-medieval-seculos-vi-ix",
    "title": "A Europa entre os séculos VI e IX",
    "topic": "A formação da cristandade ocidental",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=14",
      "target": "A Europa entre os séculos VI e IX"
    }
  },
  {
    "id": "HIS7.03.10",
    "year": "7",
    "subject": "historia",
    "slug": "islao-e-mundo-muculmano",
    "title": "O Islão e a expansão do mundo muçulmano",
    "topic": "A formação da cristandade ocidental",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=15",
      "target": "O Islão e a expansão do mundo muçulmano"
    }
  },
  {
    "id": "HIS7.03.11",
    "year": "7",
    "subject": "historia",
    "slug": "senhorios-e-vassalidade",
    "title": "Sociedade medieval: senhorios e vassalidade",
    "topic": "A formação da cristandade ocidental",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=15",
      "target": "Sociedade medieval: senhorios e vassalidade"
    }
  },
  {
    "id": "HIS7.03.12",
    "year": "7",
    "subject": "historia",
    "slug": "formacao-do-reino-de-portugal",
    "title": "Península Ibérica e formação do reino de Portugal",
    "topic": "A formação da cristandade ocidental",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=16",
      "target": "Península Ibérica e formação do reino de Portugal"
    }
  },
  {
    "id": "HIS7.04.13",
    "year": "7",
    "subject": "historia",
    "slug": "crescimento-urbano-e-poder-regio",
    "title": "Economia urbana, concelhos e poder régio",
    "topic": "A Europa dos séculos XII a XIV e o caso português",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=17",
      "target": "Economia urbana, concelhos e poder régio"
    }
  },
  {
    "id": "HIS7.04.14",
    "year": "7",
    "subject": "historia",
    "slug": "cultura-medieval-romanico-e-gotico",
    "title": "Cultura medieval: do românico ao gótico",
    "topic": "A Europa dos séculos XII a XIV e o caso português",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=18",
      "target": "Cultura medieval: do românico ao gótico"
    }
  },
  {
    "id": "HIS7.04.15",
    "year": "7",
    "subject": "historia",
    "slug": "crise-do-seculo-xiv-e-1383-1385",
    "title": "Da crise do século XIV à revolução de 1383–1385",
    "topic": "A Europa dos séculos XII a XIV e o caso português",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=18",
      "target": "Da crise do século XIV à revolução de 1383–1385"
    }
  },
  {
    "id": "HIS7.REV",
    "year": "7",
    "subject": "historia",
    "slug": "revisao-final-historia-7",
    "title": "Revisão final de História",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_historia.pdf"
    }
  }
];
for (const lesson of history7Original) {
  lesson.topic = "Das sociedades recoletoras às primeiras civilizações";
  lesson.curriculum.url = "https://www.dge.mec.pt/sites/default/files/7_historia.pdf#page=" + (lesson.id === "HIS7.01.03" ? 11 : 10);
}
const history7Ordered = [history7New[0], ...history7Original, ...history7New.slice(1)];
YEAR7_SUBJECT_LESSONS.splice(0, YEAR7_SUBJECT_LESSONS.length,
  ...history7Ordered, ...YEAR7_SUBJECT_LESSONS.filter(lesson => lesson.subject !== "historia"));

for (const lesson of YEAR7_SUBJECT_LESSONS) {
  if (lesson.subject === "geografia") lesson.topic = "A Terra: estudos e representações";
}
YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "GEO7.01.04",
    "year": "7",
    "subject": "geografia",
    "slug": "paisagens-e-trabalho-de-campo",
    "title": "Paisagens: observar, esboçar e comparar",
    "topic": "A Terra: estudos e representações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=16",
      "target": "Paisagens: observar, esboçar e comparar"
    }
  },
  {
    "id": "GEO7.01.05",
    "year": "7",
    "subject": "geografia",
    "slug": "globo-projecoes-e-websig",
    "title": "Do globo ao mapa: projeções e mapas digitais",
    "topic": "A Terra: estudos e representações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=17",
      "target": "Do globo ao mapa: projeções e mapas digitais"
    }
  },
  {
    "id": "GEO7.01.06",
    "year": "7",
    "subject": "geografia",
    "slug": "portugal-e-uniao-europeia",
    "title": "Portugal na Europa e na União Europeia",
    "topic": "A Terra: estudos e representações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=18",
      "target": "Portugal na Europa e na União Europeia"
    }
  },
  {
    "id": "GEO7.02.07",
    "year": "7",
    "subject": "geografia",
    "slug": "tempo-clima-e-mapas-climaticos",
    "title": "Tempo, clima e mapas climáticos",
    "topic": "Meio natural",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=18",
      "target": "Tempo, clima e mapas climáticos"
    }
  },
  {
    "id": "GEO7.02.08",
    "year": "7",
    "subject": "geografia",
    "slug": "zonas-climaticas-e-biomas",
    "title": "Zonas climáticas e biomas",
    "topic": "Meio natural",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=18",
      "target": "Zonas climáticas e biomas"
    }
  },
  {
    "id": "GEO7.02.09",
    "year": "7",
    "subject": "geografia",
    "slug": "relevo-perfis-e-bacias",
    "title": "Relevo, perfis topográficos e bacias hidrográficas",
    "topic": "Meio natural",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=19",
      "target": "Relevo, perfis topográficos e bacias hidrográficas"
    }
  },
  {
    "id": "GEO7.02.10",
    "year": "7",
    "subject": "geografia",
    "slug": "erosao-fluvial-e-costeira",
    "title": "Rios e litoral: erosão, transporte e deposição",
    "topic": "Meio natural",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=19",
      "target": "Rios e litoral: erosão, transporte e deposição"
    }
  },
  {
    "id": "GEO7.02.11",
    "year": "7",
    "subject": "geografia",
    "slug": "gestao-da-agua-e-do-litoral",
    "title": "Gestão sustentável da água e do litoral",
    "topic": "Meio natural",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=20",
      "target": "Gestão sustentável da água e do litoral"
    }
  },
  {
    "id": "GEO7.REV",
    "year": "7",
    "subject": "geografia",
    "slug": "revisao-final-geografia-7",
    "title": "Revisão final de Geografia",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_geografia.pdf#page=16",
      "target": "Revisão final de Geografia"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "geografia.paisagens-e-trabalho-de-campo": {
    "pt": "Unidade de paisagem",
    "ru": "единица ландшафта",
    "explanation_pt": "Área com um conjunto reconhecível de elementos e usos.",
    "explanation_ru": "Территория с узнаваемым сочетанием природных элементов и способов использования."
  },
  "geografia.globo-projecoes-e-websig": {
    "pt": "Projeção cartográfica",
    "ru": "картографическая проекция",
    "explanation_pt": "Método de representar a superfície curva da Terra num plano.",
    "explanation_ru": "Способ изобразить изогнутую поверхность Земли на плоскости."
  },
  "geografia.portugal-e-uniao-europeia": {
    "pt": "União Europeia",
    "ru": "Европейский союз",
    "explanation_pt": "União de países europeus com instituições e políticas comuns.",
    "explanation_ru": "Объединение европейских стран с общими институтами и политикой."
  },
  "geografia.tempo-clima-e-mapas-climaticos": {
    "pt": "Isoieta",
    "ru": "изогиета",
    "explanation_pt": "Linha que liga pontos com igual precipitação num dado período.",
    "explanation_ru": "Линия, соединяющая места с одинаковым количеством осадков за период."
  },
  "geografia.zonas-climaticas-e-biomas": {
    "pt": "Bioma",
    "ru": "биом",
    "explanation_pt": "Grande conjunto ecológico com vegetação característica, associado a condições ambientais.",
    "explanation_ru": "Крупная природная система с характерной растительностью и условиями среды."
  },
  "geografia.relevo-perfis-e-bacias": {
    "pt": "Bacia hidrográfica",
    "ru": "речной бассейн",
    "explanation_pt": "Área a partir da qual a água escoa para um rio principal e os seus afluentes.",
    "explanation_ru": "Территория, с которой вода стекает в реку и её притоки."
  },
  "geografia.erosao-fluvial-e-costeira": {
    "pt": "Deposição",
    "ru": "накопление наносов",
    "explanation_pt": "Acumulação de materiais que a água, o vento ou outro agente transportou.",
    "explanation_ru": "Накопление материала, перенесённого водой, ветром или другим агентом."
  },
  "geografia.gestao-da-agua-e-do-litoral": {
    "pt": "Caudal ecológico",
    "ru": "экологический расход воды",
    "explanation_pt": "Regime de escoamento necessário para sustentar os ecossistemas de um curso de água.",
    "explanation_ru": "Режим стока, необходимый для сохранения речной экосистемы."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "GEO7.01.04": {
    "title": "Paisagens: observar, esboçar e comparar",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/paisagens-e-trabalho-de-campo",
    "terms": [
      "geografia.paisagens-e-trabalho-de-campo"
    ]
  },
  "GEO7.01.05": {
    "title": "Do globo ao mapa: projeções e mapas digitais",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/globo-projecoes-e-websig",
    "terms": [
      "geografia.globo-projecoes-e-websig"
    ]
  },
  "GEO7.01.06": {
    "title": "Portugal na Europa e na União Europeia",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/portugal-e-uniao-europeia",
    "terms": [
      "geografia.portugal-e-uniao-europeia"
    ]
  },
  "GEO7.02.07": {
    "title": "Tempo, clima e mapas climáticos",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/tempo-clima-e-mapas-climaticos",
    "terms": [
      "geografia.tempo-clima-e-mapas-climaticos"
    ]
  },
  "GEO7.02.08": {
    "title": "Zonas climáticas e biomas",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/zonas-climaticas-e-biomas",
    "terms": [
      "geografia.zonas-climaticas-e-biomas"
    ]
  },
  "GEO7.02.09": {
    "title": "Relevo, perfis topográficos e bacias hidrográficas",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/relevo-perfis-e-bacias",
    "terms": [
      "geografia.relevo-perfis-e-bacias"
    ]
  },
  "GEO7.02.10": {
    "title": "Rios e litoral: erosão, transporte e deposição",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/erosao-fluvial-e-costeira",
    "terms": [
      "geografia.erosao-fluvial-e-costeira"
    ]
  },
  "GEO7.02.11": {
    "title": "Gestão sustentável da água e do litoral",
    "year": "7",
    "subject": "geografia",
    "url": "#aula/7/geografia/gestao-da-agua-e-do-litoral",
    "terms": [
      "geografia.gestao-da-agua-e-do-litoral"
    ]
  }
});

for (const lesson of YEAR7_SUBJECT_LESSONS) {
  if (lesson.subject === "fisico-quimica") lesson.topic = "Espaço";
}
YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "FQ7.01.04",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "sistema-solar-e-escalas",
    "title": "Sistema Solar: corpos, órbitas e escalas",
    "topic": "Espaço",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=12",
      "target": "Sistema Solar: corpos, órbitas e escalas"
    }
  },
  {
    "id": "FQ7.01.05",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "lua-fases-e-eclipses",
    "title": "Fases da Lua, eclipses e sombras",
    "topic": "Espaço",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=12",
      "target": "Fases da Lua, eclipses e sombras"
    }
  },
  {
    "id": "FQ7.01.06",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "gravidade-peso-e-massa",
    "title": "Forças, gravidade, massa e peso",
    "topic": "Espaço",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=13",
      "target": "Forças, gravidade, massa e peso"
    }
  },
  {
    "id": "FQ7.02.07",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "laboratorio-e-classificacao-de-materiais",
    "title": "Laboratório: segurança e propriedades dos materiais",
    "topic": "Materiais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=13",
      "target": "Laboratório: segurança e propriedades dos materiais"
    }
  },
  {
    "id": "FQ7.02.08",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "substancias-misturas-e-solucoes",
    "title": "Substâncias, misturas e soluções",
    "topic": "Materiais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=14",
      "target": "Substâncias, misturas e soluções"
    }
  },
  {
    "id": "FQ7.02.09",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "concentracao-e-preparacao-de-solucoes",
    "title": "Concentração e preparação de soluções",
    "topic": "Materiais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=15",
      "target": "Concentração e preparação de soluções"
    }
  },
  {
    "id": "FQ7.02.10",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "transformacoes-fisicas-e-quimicas",
    "title": "Transformações físicas, químicas e mudanças de estado",
    "topic": "Materiais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=15",
      "target": "Transformações físicas, químicas e mudanças de estado"
    }
  },
  {
    "id": "FQ7.02.11",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "fusao-ebulicao-e-curvas-de-aquecimento",
    "title": "Pontos de fusão e ebulição: ler um gráfico",
    "topic": "Materiais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=16",
      "target": "Pontos de fusão e ebulição: ler um gráfico"
    }
  },
  {
    "id": "FQ7.02.12",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "massa-volumica-e-testes",
    "title": "Massa volúmica e identificação de materiais",
    "topic": "Materiais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=16",
      "target": "Massa volúmica e identificação de materiais"
    }
  },
  {
    "id": "FQ7.02.13",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "separacao-de-misturas",
    "title": "Separação de misturas: escolher a técnica",
    "topic": "Materiais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=17",
      "target": "Separação de misturas: escolher a técnica"
    }
  },
  {
    "id": "FQ7.03.14",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "fontes-transferencias-e-calor",
    "title": "Energia: fontes, transferências e calor",
    "topic": "Energia",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=17",
      "target": "Energia: fontes, transferências e calor"
    }
  },
  {
    "id": "FQ7.REV",
    "year": "7",
    "subject": "fisico-quimica",
    "slug": "revisao-final-fisico-quimica-7",
    "title": "Revisão final de Físico-Química",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_fisico_quimica.pdf#page=11",
      "target": "Revisão final de Físico-Química"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "fq7.sistema-solar-e-escalas": {
    "pt": "Período de translação",
    "ru": "период обращения",
    "explanation_pt": "Tempo necessário para completar uma órbita.",
    "explanation_ru": "Время одного полного оборота по орбите."
  },
  "fq7.lua-fases-e-eclipses": {
    "pt": "Eclipse",
    "ru": "затмение",
    "explanation_pt": "Fenómeno em que um astro bloqueia a luz que chega a outro ou impede a sua observação.",
    "explanation_ru": "Явление, при котором одно небесное тело заслоняет другое или перекрывает падающий на него свет."
  },
  "fq7.gravidade-peso-e-massa": {
    "pt": "Peso",
    "ru": "вес",
    "explanation_pt": "Força gravítica exercida sobre um corpo.",
    "explanation_ru": "Сила, с которой небесное тело притягивает предмет."
  },
  "fq7.laboratorio-e-classificacao-de-materiais": {
    "pt": "Pictograma de perigo",
    "ru": "пиктограмма опасности",
    "explanation_pt": "Símbolo de um rótulo que identifica um tipo de perigo.",
    "explanation_ru": "Символ на этикетке, который указывает тип опасности."
  },
  "fq7.substancias-misturas-e-solucoes": {
    "pt": "Soluto",
    "ru": "растворённое вещество",
    "explanation_pt": "Componente dissolvido num solvente.",
    "explanation_ru": "Вещество, растворённое в растворителе."
  },
  "fq7.concentracao-e-preparacao-de-solucoes": {
    "pt": "Concentração mássica",
    "ru": "массовая концентрация",
    "explanation_pt": "Massa de soluto por unidade de volume de solução.",
    "explanation_ru": "Масса растворённого вещества на единицу объёма раствора."
  },
  "fq7.transformacoes-fisicas-e-quimicas": {
    "pt": "Transformação química",
    "ru": "химическое превращение",
    "explanation_pt": "Processo em que se formam novas substâncias.",
    "explanation_ru": "Процесс, при котором образуются новые вещества."
  },
  "fq7.fusao-ebulicao-e-curvas-de-aquecimento": {
    "pt": "Ponto de ebulição",
    "ru": "температура кипения",
    "explanation_pt": "Temperatura à qual ocorre ebulição a uma determinada pressão.",
    "explanation_ru": "Температура, при которой жидкость кипит при заданном давлении."
  },
  "fq7.massa-volumica-e-testes": {
    "pt": "Massa volúmica",
    "ru": "плотность",
    "explanation_pt": "Quociente entre a massa de um corpo e o seu volume.",
    "explanation_ru": "Отношение массы тела к его объёму."
  },
  "fq7.separacao-de-misturas": {
    "pt": "Filtração",
    "ru": "фильтрование",
    "explanation_pt": "Separação de partículas em suspensão passando uma mistura por um filtro.",
    "explanation_ru": "Отделение взвешенных частиц с помощью фильтра."
  },
  "fq7.fontes-transferencias-e-calor": {
    "pt": "Calor",
    "ru": "теплота",
    "explanation_pt": "Energia transferida em virtude de uma diferença de temperatura.",
    "explanation_ru": "Энергия, передаваемая из-за разности температур."
  }
});
Object.assign(HGP_WORD_LESSONS, []);

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "EN7.01.01",
    "year": "7",
    "subject": "ingles",
    "slug": "introductions-and-school",
    "title": "Introducing yourself at school",
    "topic": "School and everyday life",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ingles.pdf#page=14",
      "target": "Introducing yourself at school"
    }
  },
  {
    "id": "EN7.01.02",
    "year": "7",
    "subject": "ingles",
    "slug": "routines-free-time-and-frequency",
    "title": "Routines, free time and frequency",
    "topic": "School and everyday life",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ingles.pdf#page=16",
      "target": "Routines, free time and frequency"
    }
  },
  {
    "id": "EN7.01.03",
    "year": "7",
    "subject": "ingles",
    "slug": "home-neighbourhood-and-directions",
    "title": "Home, neighbourhood and directions",
    "topic": "School and everyday life",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ingles.pdf#page=17",
      "target": "Home, neighbourhood and directions"
    }
  },
  {
    "id": "EN7.01.04",
    "year": "7",
    "subject": "ingles",
    "slug": "past-events-and-short-stories",
    "title": "Past events and short stories",
    "topic": "Stories and plans",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ingles.pdf#page=16",
      "target": "Past events and short stories"
    }
  },
  {
    "id": "EN7.01.05",
    "year": "7",
    "subject": "ingles",
    "slug": "future-plans-and-invitations",
    "title": "Future plans, invitations and replies",
    "topic": "Stories and plans",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ingles.pdf#page=16",
      "target": "Future plans, invitations and replies"
    }
  },
  {
    "id": "EN7.01.06",
    "year": "7",
    "subject": "ingles",
    "slug": "notices-listening-and-mediation",
    "title": "Notices, listening and passing on a message",
    "topic": "Communication and culture",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ingles.pdf#page=18",
      "target": "Notices, listening and passing on a message"
    }
  },
  {
    "id": "EN7.01.07",
    "year": "7",
    "subject": "ingles",
    "slug": "cities-culture-and-online-posts",
    "title": "Cities, cultural experiences and online posts",
    "topic": "Communication and culture",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ingles.pdf#page=17",
      "target": "Cities, cultural experiences and online posts"
    }
  },
  {
    "id": "EN7.REV",
    "year": "7",
    "subject": "ingles",
    "slug": "revisao-final-ingles-7",
    "title": "Final review: English in everyday situations",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ingles.pdf#page=14",
      "target": "Final review: English in everyday situations"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "ingles7.introductions-and-school": {
    "pt": "classmate",
    "ru": "одноклассник",
    "explanation_pt": "Colega da mesma turma.",
    "explanation_ru": "Ученик из того же класса."
  },
  "ingles7.routines-free-time-and-frequency": {
    "pt": "once a week",
    "ru": "раз в неделю",
    "explanation_pt": "Uma vez por semana.",
    "explanation_ru": "Действие происходит один раз в неделю."
  },
  "ingles7.home-neighbourhood-and-directions": {
    "pt": "opposite",
    "ru": "напротив",
    "explanation_pt": "Mesmo em frente, do outro lado.",
    "explanation_ru": "Прямо напротив, с другой стороны."
  },
  "ingles7.past-events-and-short-stories": {
    "pt": "last weekend",
    "ru": "в прошлые выходные",
    "explanation_pt": "No fim de semana anterior.",
    "explanation_ru": "В выходные перед текущей неделей."
  },
  "ingles7.future-plans-and-invitations": {
    "pt": "That sounds great!",
    "ru": "Звучит здорово!",
    "explanation_pt": "Resposta positiva a uma sugestão.",
    "explanation_ru": "Положительный ответ на предложение."
  },
  "ingles7.notices-listening-and-mediation": {
    "pt": "cancelled",
    "ru": "отменён",
    "explanation_pt": "Que deixou de estar marcado para acontecer.",
    "explanation_ru": "Запланированное событие больше не состоится."
  },
  "ingles7.cities-culture-and-online-posts": {
    "pt": "both",
    "ru": "оба, и тот и другой",
    "explanation_pt": "Usa-se para falar de dois elementos em conjunto.",
    "explanation_ru": "Слово, которое объединяет два предмета или места."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "EN7.01.01": {
    "title": "Introducing yourself at school",
    "year": "7",
    "subject": "ingles",
    "url": "#aula/7/ingles/introductions-and-school",
    "terms": [
      "ingles7.introductions-and-school"
    ]
  },
  "EN7.01.02": {
    "title": "Routines, free time and frequency",
    "year": "7",
    "subject": "ingles",
    "url": "#aula/7/ingles/routines-free-time-and-frequency",
    "terms": [
      "ingles7.routines-free-time-and-frequency"
    ]
  },
  "EN7.01.03": {
    "title": "Home, neighbourhood and directions",
    "year": "7",
    "subject": "ingles",
    "url": "#aula/7/ingles/home-neighbourhood-and-directions",
    "terms": [
      "ingles7.home-neighbourhood-and-directions"
    ]
  },
  "EN7.01.04": {
    "title": "Past events and short stories",
    "year": "7",
    "subject": "ingles",
    "url": "#aula/7/ingles/past-events-and-short-stories",
    "terms": [
      "ingles7.past-events-and-short-stories"
    ]
  },
  "EN7.01.05": {
    "title": "Future plans, invitations and replies",
    "year": "7",
    "subject": "ingles",
    "url": "#aula/7/ingles/future-plans-and-invitations",
    "terms": [
      "ingles7.future-plans-and-invitations"
    ]
  },
  "EN7.01.06": {
    "title": "Notices, listening and passing on a message",
    "year": "7",
    "subject": "ingles",
    "url": "#aula/7/ingles/notices-listening-and-mediation",
    "terms": [
      "ingles7.notices-listening-and-mediation"
    ]
  },
  "EN7.01.07": {
    "title": "Cities, cultural experiences and online posts",
    "year": "7",
    "subject": "ingles",
    "url": "#aula/7/ingles/cities-culture-and-online-posts",
    "terms": [
      "ingles7.cities-culture-and-online-posts"
    ]
  }
});

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "EV7.01.01",
    "year": "7",
    "subject": "visual",
    "slug": "linha-forma-e-textura",
    "title": "Linha, forma e textura",
    "topic": "Apropriação e reflexão",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/educacao_visual_3c_ff.pdf",
      "target": "Linha, forma e textura"
    }
  },
  {
    "id": "EV7.01.02",
    "year": "7",
    "subject": "visual",
    "slug": "cor-valor-e-contraste",
    "title": "Cor, valor tonal e contraste",
    "topic": "Apropriação e reflexão",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/educacao_visual_3c_ff.pdf",
      "target": "Cor, valor tonal e contraste"
    }
  },
  {
    "id": "EV7.01.03",
    "year": "7",
    "subject": "visual",
    "slug": "composicao-e-hierarquia",
    "title": "Composição, enquadramento e hierarquia visual",
    "topic": "Interpretação e comunicação",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/educacao_visual_3c_ff.pdf",
      "target": "Composição, enquadramento e hierarquia visual"
    }
  },
  {
    "id": "EV7.01.04",
    "year": "7",
    "subject": "visual",
    "slug": "ler-imagens-observar-e-interpretar",
    "title": "Ler imagens: descrição, contexto e interpretação",
    "topic": "Interpretação e comunicação",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/educacao_visual_3c_ff.pdf",
      "target": "Ler imagens: descrição, contexto e interpretação"
    }
  },
  {
    "id": "EV7.01.05",
    "year": "7",
    "subject": "visual",
    "slug": "desenho-observacao-proporcao-e-volume",
    "title": "Desenho de observação: proporção, luz e volume",
    "topic": "Experimentação e criação",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/educacao_visual_3c_ff.pdf",
      "target": "Desenho de observação: proporção, luz e volume"
    }
  },
  {
    "id": "EV7.01.06",
    "year": "7",
    "subject": "visual",
    "slug": "cartaz-projeto-e-revisao",
    "title": "Projeto visual: criar e rever um cartaz",
    "topic": "Experimentação e criação",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/educacao_visual_3c_ff.pdf",
      "target": "Projeto visual: criar e rever um cartaz"
    }
  },
  {
    "id": "EV7.REV",
    "year": "7",
    "subject": "visual",
    "slug": "revisao-final-educacao-visual-7",
    "title": "Revisão final de Educação Visual",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/educacao_visual_3c_ff.pdf",
      "target": "Revisão final de Educação Visual"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "visual7.linha-forma-e-textura": {
    "pt": "Textura",
    "ru": "фактура",
    "explanation_pt": "Aspeto visual ou tátil de uma superfície.",
    "explanation_ru": "Зрительное или осязаемое качество поверхности."
  },
  "visual7.cor-valor-e-contraste": {
    "pt": "Valor tonal",
    "ru": "тональная светлота",
    "explanation_pt": "Grau de claro ou escuro de uma área.",
    "explanation_ru": "Степень светлоты или темноты участка изображения."
  },
  "visual7.composicao-e-hierarquia": {
    "pt": "Hierarquia visual",
    "ru": "визуальная иерархия",
    "explanation_pt": "Organização que orienta a ordem em que os elementos são notados.",
    "explanation_ru": "Организация, которая направляет внимание зрителя от главного к второстепенному."
  },
  "visual7.ler-imagens-observar-e-interpretar": {
    "pt": "Enquadramento",
    "ru": "кадрирование",
    "explanation_pt": "Seleção do que entra e fica fora dos limites de uma imagem.",
    "explanation_ru": "Выбор того, что попадает в границы изображения."
  },
  "visual7.desenho-observacao-proporcao-e-volume": {
    "pt": "Proporção",
    "ru": "пропорция",
    "explanation_pt": "Relação de tamanho entre partes de um objeto ou imagem.",
    "explanation_ru": "Соотношение размеров частей предмета или изображения."
  },
  "visual7.cartaz-projeto-e-revisao": {
    "pt": "Esboço",
    "ru": "эскиз",
    "explanation_pt": "Versão rápida usada para experimentar uma ideia antes da execução final.",
    "explanation_ru": "Быстрый предварительный рисунок для проверки идеи."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "EV7.01.01": {
    "title": "Linha, forma e textura",
    "year": "7",
    "subject": "visual",
    "url": "#aula/7/visual/linha-forma-e-textura",
    "terms": [
      "visual7.linha-forma-e-textura"
    ]
  },
  "EV7.01.02": {
    "title": "Cor, valor tonal e contraste",
    "year": "7",
    "subject": "visual",
    "url": "#aula/7/visual/cor-valor-e-contraste",
    "terms": [
      "visual7.cor-valor-e-contraste"
    ]
  },
  "EV7.01.03": {
    "title": "Composição, enquadramento e hierarquia visual",
    "year": "7",
    "subject": "visual",
    "url": "#aula/7/visual/composicao-e-hierarquia",
    "terms": [
      "visual7.composicao-e-hierarquia"
    ]
  },
  "EV7.01.04": {
    "title": "Ler imagens: descrição, contexto e interpretação",
    "year": "7",
    "subject": "visual",
    "url": "#aula/7/visual/ler-imagens-observar-e-interpretar",
    "terms": [
      "visual7.ler-imagens-observar-e-interpretar"
    ]
  },
  "EV7.01.05": {
    "title": "Desenho de observação: proporção, luz e volume",
    "year": "7",
    "subject": "visual",
    "url": "#aula/7/visual/desenho-observacao-proporcao-e-volume",
    "terms": [
      "visual7.desenho-observacao-proporcao-e-volume"
    ]
  },
  "EV7.01.06": {
    "title": "Projeto visual: criar e rever um cartaz",
    "year": "7",
    "subject": "visual",
    "url": "#aula/7/visual/cartaz-projeto-e-revisao",
    "terms": [
      "visual7.cartaz-projeto-e-revisao"
    ]
  }
});

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "ET7.01.01",
    "year": "7",
    "subject": "tecnologica",
    "slug": "necessidade-e-requisitos",
    "title": "Da necessidade aos requisitos",
    "topic": "Processos tecnológicos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_8_9_educacao_tecnologica.pdf#page=14",
      "target": "Da necessidade aos requisitos"
    }
  },
  {
    "id": "ET7.01.02",
    "year": "7",
    "subject": "tecnologica",
    "slug": "desenho-cotado-e-prototipo",
    "title": "Desenho cotado, protótipo e teste",
    "topic": "Processos tecnológicos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_8_9_educacao_tecnologica.pdf#page=14",
      "target": "Desenho cotado, protótipo e teste"
    }
  },
  {
    "id": "ET7.01.03",
    "year": "7",
    "subject": "tecnologica",
    "slug": "materiais-propriedades-e-unioes",
    "title": "Materiais, propriedades e uniões",
    "topic": "Recursos e utilizações tecnológicas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_8_9_educacao_tecnologica.pdf#page=15",
      "target": "Materiais, propriedades e uniões"
    }
  },
  {
    "id": "ET7.01.04",
    "year": "7",
    "subject": "tecnologica",
    "slug": "mecanismos-e-comandos",
    "title": "Mecanismos e comandos: da alavanca ao sistema",
    "topic": "Recursos e utilizações tecnológicas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_8_9_educacao_tecnologica.pdf#page=16",
      "target": "Mecanismos e comandos: da alavanca ao sistema"
    }
  },
  {
    "id": "ET7.01.05",
    "year": "7",
    "subject": "tecnologica",
    "slug": "ciclo-de-vida-e-reparacao",
    "title": "Ciclo de vida, reparação e consumo",
    "topic": "Tecnologia e sociedade",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_8_9_educacao_tecnologica.pdf#page=16",
      "target": "Ciclo de vida, reparação e consumo"
    }
  },
  {
    "id": "ET7.01.06",
    "year": "7",
    "subject": "tecnologica",
    "slug": "energia-e-escolhas-tecnologicas",
    "title": "Energia e escolhas tecnológicas",
    "topic": "Tecnologia e sociedade",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_8_9_educacao_tecnologica.pdf#page=16",
      "target": "Energia e escolhas tecnológicas"
    }
  },
  {
    "id": "ET7.REV",
    "year": "7",
    "subject": "tecnologica",
    "slug": "projeto-final-educacao-tecnologica-7",
    "title": "Projeto final: um organizador de cartões",
    "topic": "Projeto final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_8_9_educacao_tecnologica.pdf#page=14",
      "target": "Projeto final: um organizador de cartões"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "tecnologica7.necessidade-e-requisitos": {
    "pt": "Requisito",
    "ru": "требование",
    "explanation_pt": "Condição que uma solução tem de cumprir.",
    "explanation_ru": "Условие, которому должно отвечать решение."
  },
  "tecnologica7.desenho-cotado-e-prototipo": {
    "pt": "Cota",
    "ru": "размер на чертеже",
    "explanation_pt": "Indicação numérica de uma dimensão num desenho.",
    "explanation_ru": "Число на чертеже, показывающее размер."
  },
  "tecnologica7.materiais-propriedades-e-unioes": {
    "pt": "Rigidez",
    "ru": "жёсткость",
    "explanation_pt": "Resistência à deformação sob uma força.",
    "explanation_ru": "Сопротивление изменению формы под действием силы."
  },
  "tecnologica7.mecanismos-e-comandos": {
    "pt": "Fulcro",
    "ru": "точка опоры",
    "explanation_pt": "Ponto em torno do qual roda uma alavanca.",
    "explanation_ru": "Точка, вокруг которой поворачивается рычаг."
  },
  "tecnologica7.ciclo-de-vida-e-reparacao": {
    "pt": "Ciclo de vida",
    "ru": "жизненный цикл",
    "explanation_pt": "Etapas desde a obtenção dos materiais até ao fim de uso de um produto.",
    "explanation_ru": "Этапы от получения материалов до завершения использования изделия."
  },
  "tecnologica7.energia-e-escolhas-tecnologicas": {
    "pt": "Consumo energético",
    "ru": "энергопотребление",
    "explanation_pt": "Quantidade de energia utilizada durante um período.",
    "explanation_ru": "Количество энергии, использованной за определённое время."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "ET7.01.01": {
    "title": "Da necessidade aos requisitos",
    "year": "7",
    "subject": "tecnologica",
    "url": "#aula/7/tecnologica/necessidade-e-requisitos",
    "terms": [
      "tecnologica7.necessidade-e-requisitos"
    ]
  },
  "ET7.01.02": {
    "title": "Desenho cotado, protótipo e teste",
    "year": "7",
    "subject": "tecnologica",
    "url": "#aula/7/tecnologica/desenho-cotado-e-prototipo",
    "terms": [
      "tecnologica7.desenho-cotado-e-prototipo"
    ]
  },
  "ET7.01.03": {
    "title": "Materiais, propriedades e uniões",
    "year": "7",
    "subject": "tecnologica",
    "url": "#aula/7/tecnologica/materiais-propriedades-e-unioes",
    "terms": [
      "tecnologica7.materiais-propriedades-e-unioes"
    ]
  },
  "ET7.01.04": {
    "title": "Mecanismos e comandos: da alavanca ao sistema",
    "year": "7",
    "subject": "tecnologica",
    "url": "#aula/7/tecnologica/mecanismos-e-comandos",
    "terms": [
      "tecnologica7.mecanismos-e-comandos"
    ]
  },
  "ET7.01.05": {
    "title": "Ciclo de vida, reparação e consumo",
    "year": "7",
    "subject": "tecnologica",
    "url": "#aula/7/tecnologica/ciclo-de-vida-e-reparacao",
    "terms": [
      "tecnologica7.ciclo-de-vida-e-reparacao"
    ]
  },
  "ET7.01.06": {
    "title": "Energia e escolhas tecnológicas",
    "year": "7",
    "subject": "tecnologica",
    "url": "#aula/7/tecnologica/energia-e-escolhas-tecnologicas",
    "terms": [
      "tecnologica7.energia-e-escolhas-tecnologicas"
    ]
  }
});

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "TIC7.01.01",
    "year": "7",
    "subject": "tic",
    "slug": "privacidade-e-partilha",
    "title": "Privacidade e permissões de partilha",
    "topic": "Segurança e cidadania digital",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/tic_3c_7a_ff.pdf",
      "target": "Privacidade e permissões de partilha"
    }
  },
  {
    "id": "TIC7.01.02",
    "year": "7",
    "subject": "tic",
    "slug": "imagens-autoria-e-licenca",
    "title": "Imagens, autoria e licenças",
    "topic": "Segurança e cidadania digital",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/tic_3c_7a_ff.pdf",
      "target": "Imagens, autoria e licenças"
    }
  },
  {
    "id": "TIC7.01.03",
    "year": "7",
    "subject": "tic",
    "slug": "pesquisar-e-verificar-fontes",
    "title": "Pesquisar e verificar fontes",
    "topic": "Investigar e pesquisar",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/tic_3c_7a_ff.pdf",
      "target": "Pesquisar e verificar fontes"
    }
  },
  {
    "id": "TIC7.01.04",
    "year": "7",
    "subject": "tic",
    "slug": "documentos-colaborativos",
    "title": "Escrever e rever um documento em equipa",
    "topic": "Comunicar e colaborar",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/tic_3c_7a_ff.pdf",
      "target": "Escrever e rever um documento em equipa"
    }
  },
  {
    "id": "TIC7.01.05",
    "year": "7",
    "subject": "tic",
    "slug": "algoritmos-condicoes-repeticao",
    "title": "Algoritmos, condições e repetição",
    "topic": "Criar e inovar",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/tic_3c_7a_ff.pdf",
      "target": "Algoritmos, condições e repetição"
    }
  },
  {
    "id": "TIC7.01.06",
    "year": "7",
    "subject": "tic",
    "slug": "dados-grafico-e-apresentacao",
    "title": "Dados, gráficos e apresentação digital",
    "topic": "Criar e inovar",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/tic_3c_7a_ff.pdf",
      "target": "Dados, gráficos e apresentação digital"
    }
  },
  {
    "id": "TIC7.REV",
    "year": "7",
    "subject": "tic",
    "slug": "projeto-final-tic-7",
    "title": "Projeto final: guia digital da biblioteca",
    "topic": "Projeto final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/tic_3c_7a_ff.pdf",
      "target": "Projeto final: guia digital da biblioteca"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "tic7.privacidade-e-partilha": {
    "pt": "Permissão de acesso",
    "ru": "разрешение на доступ",
    "explanation_pt": "Regra que indica quem pode ver ou alterar um ficheiro.",
    "explanation_ru": "Правило, определяющее, кто может просматривать или редактировать файл."
  },
  "tic7.imagens-autoria-e-licenca": {
    "pt": "Licença",
    "ru": "лицензия",
    "explanation_pt": "Condições estabelecidas para usar uma obra.",
    "explanation_ru": "Условия, на которых разрешено использовать произведение."
  },
  "tic7.pesquisar-e-verificar-fontes": {
    "pt": "Fonte primária",
    "ru": "первичный источник",
    "explanation_pt": "Registo produzido diretamente no contexto que se investiga.",
    "explanation_ru": "Материал, созданный непосредственно в изучаемой ситуации."
  },
  "tic7.documentos-colaborativos": {
    "pt": "Histórico de versões",
    "ru": "история версий",
    "explanation_pt": "Registo das alterações de um documento ao longo do tempo.",
    "explanation_ru": "Запись изменений документа во времени."
  },
  "tic7.algoritmos-condicoes-repeticao": {
    "pt": "Algoritmo",
    "ru": "алгоритм",
    "explanation_pt": "Sequência de instruções para realizar uma tarefa.",
    "explanation_ru": "Последовательность инструкций для выполнения задачи."
  },
  "tic7.dados-grafico-e-apresentacao": {
    "pt": "Legenda",
    "ru": "легенда диаграммы",
    "explanation_pt": "Explicação do que significam cores ou símbolos num gráfico.",
    "explanation_ru": "Пояснение значений цветов и символов на диаграмме."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "TIC7.01.01": {
    "title": "Privacidade e permissões de partilha",
    "year": "7",
    "subject": "tic",
    "url": "#aula/7/tic/privacidade-e-partilha",
    "terms": [
      "tic7.privacidade-e-partilha"
    ]
  },
  "TIC7.01.02": {
    "title": "Imagens, autoria e licenças",
    "year": "7",
    "subject": "tic",
    "url": "#aula/7/tic/imagens-autoria-e-licenca",
    "terms": [
      "tic7.imagens-autoria-e-licenca"
    ]
  },
  "TIC7.01.03": {
    "title": "Pesquisar e verificar fontes",
    "year": "7",
    "subject": "tic",
    "url": "#aula/7/tic/pesquisar-e-verificar-fontes",
    "terms": [
      "tic7.pesquisar-e-verificar-fontes"
    ]
  },
  "TIC7.01.04": {
    "title": "Escrever e rever um documento em equipa",
    "year": "7",
    "subject": "tic",
    "url": "#aula/7/tic/documentos-colaborativos",
    "terms": [
      "tic7.documentos-colaborativos"
    ]
  },
  "TIC7.01.05": {
    "title": "Algoritmos, condições e repetição",
    "year": "7",
    "subject": "tic",
    "url": "#aula/7/tic/algoritmos-condicoes-repeticao",
    "terms": [
      "tic7.algoritmos-condicoes-repeticao"
    ]
  },
  "TIC7.01.06": {
    "title": "Dados, gráficos e apresentação digital",
    "year": "7",
    "subject": "tic",
    "url": "#aula/7/tic/dados-grafico-e-apresentacao",
    "terms": [
      "tic7.dados-grafico-e-apresentacao"
    ]
  }
});

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "CID7.01.01",
    "year": "7",
    "subject": "cidadania",
    "slug": "direitos-e-acessibilidade",
    "title": "Direitos humanos e acesso à escola",
    "topic": "Direitos e participação",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/cidadania-desenvolvimento.pdf#page=6",
      "target": "Direitos humanos e acesso à escola"
    }
  },
  {
    "id": "CID7.01.02",
    "year": "7",
    "subject": "cidadania",
    "slug": "democracia-e-decisao-coletiva",
    "title": "Democracia e decisão coletiva",
    "topic": "Direitos e participação",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/cidadania-desenvolvimento.pdf#page=6",
      "target": "Democracia e decisão coletiva"
    }
  },
  {
    "id": "CID7.01.03",
    "year": "7",
    "subject": "cidadania",
    "slug": "diversidade-e-dialogo-intercultural",
    "title": "Diversidade cultural e diálogo",
    "topic": "Direitos e participação",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/cidadania-desenvolvimento.pdf#page=6",
      "target": "Diversidade cultural e diálogo"
    }
  },
  {
    "id": "CID7.01.04",
    "year": "7",
    "subject": "cidadania",
    "slug": "desperdicio-e-desenvolvimento-sustentavel",
    "title": "Desenvolvimento sustentável: desperdício na escola",
    "topic": "Escolhas e bem-estar",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/cidadania-desenvolvimento.pdf#page=6",
      "target": "Desenvolvimento sustentável: desperdício na escola"
    }
  },
  {
    "id": "CID7.01.05",
    "year": "7",
    "subject": "cidadania",
    "slug": "orcamento-e-escolhas",
    "title": "Literacia financeira: orçamento de um projeto",
    "topic": "Escolhas e bem-estar",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/cidadania-desenvolvimento.pdf#page=6",
      "target": "Literacia financeira: orçamento de um projeto"
    }
  },
  {
    "id": "CID7.01.06",
    "year": "7",
    "subject": "cidadania",
    "slug": "bem-estar-e-redes-de-apoio",
    "title": "Saúde e bem-estar: redes de apoio",
    "topic": "Escolhas e bem-estar",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/cidadania-desenvolvimento.pdf#page=6",
      "target": "Saúde e bem-estar: redes de apoio"
    }
  },
  {
    "id": "CID7.01.07",
    "year": "7",
    "subject": "cidadania",
    "slug": "media-fonte-e-contexto",
    "title": "Media: verificar antes de partilhar",
    "topic": "Informação e segurança",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/cidadania-desenvolvimento.pdf#page=6",
      "target": "Media: verificar antes de partilhar"
    }
  },
  {
    "id": "CID7.01.08",
    "year": "7",
    "subject": "cidadania",
    "slug": "mapa-de-risco-no-percurso-escolar",
    "title": "Risco e segurança rodoviária: ler o percurso escolar",
    "topic": "Informação e segurança",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/cidadania-desenvolvimento.pdf#page=6",
      "target": "Risco e segurança rodoviária: ler o percurso escolar"
    }
  },
  {
    "id": "CID7.REV",
    "year": "7",
    "subject": "cidadania",
    "slug": "projeto-final-cidadania-7",
    "title": "Projeto final: melhorar um espaço da escola",
    "topic": "Projeto final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/cidadania-desenvolvimento.pdf#page=6",
      "target": "Projeto final: melhorar um espaço da escola"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "cidadania7.direitos-e-acessibilidade": {
    "pt": "Acessibilidade",
    "ru": "доступность",
    "explanation_pt": "Condições que permitem a participação de pessoas com necessidades diversas.",
    "explanation_ru": "Условия, позволяющие людям с разными потребностями участвовать наравне с другими."
  },
  "cidadania7.democracia-e-decisao-coletiva": {
    "pt": "Participação",
    "ru": "участие",
    "explanation_pt": "Envolvimento no debate e na tomada de decisões coletivas.",
    "explanation_ru": "Участие в обсуждении и принятии общих решений."
  },
  "cidadania7.diversidade-e-dialogo-intercultural": {
    "pt": "Estereótipo",
    "ru": "стереотип",
    "explanation_pt": "Ideia simplificada atribuída a todas as pessoas de um grupo.",
    "explanation_ru": "Упрощённое представление, которое приписывают всем членам группы."
  },
  "cidadania7.desperdicio-e-desenvolvimento-sustentavel": {
    "pt": "Indicador",
    "ru": "показатель",
    "explanation_pt": "Medida que ajuda a acompanhar uma situação ao longo do tempo.",
    "explanation_ru": "Величина, по которой можно отследить изменения."
  },
  "cidadania7.orcamento-e-escolhas": {
    "pt": "Orçamento",
    "ru": "бюджет",
    "explanation_pt": "Plano que relaciona os recursos disponíveis com a despesa prevista.",
    "explanation_ru": "План, сопоставляющий доступные средства с расходами."
  },
  "cidadania7.bem-estar-e-redes-de-apoio": {
    "pt": "Rede de apoio",
    "ru": "круг поддержки",
    "explanation_pt": "Pessoas ou serviços a que se pode recorrer para pedir ajuda.",
    "explanation_ru": "Люди и службы, к которым можно обратиться за поддержкой."
  },
  "cidadania7.media-fonte-e-contexto": {
    "pt": "Contexto",
    "ru": "контекст",
    "explanation_pt": "Circunstâncias que ajudam a interpretar uma mensagem ou imagem.",
    "explanation_ru": "Обстоятельства, помогающие понять сообщение или изображение."
  },
  "cidadania7.mapa-de-risco-no-percurso-escolar": {
    "pt": "Visibilidade",
    "ru": "видимость",
    "explanation_pt": "Possibilidade de ver e de ser visto num local.",
    "explanation_ru": "Возможность видеть других и быть замеченным."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CID7.01.01": {
    "title": "Direitos humanos e acesso à escola",
    "year": "7",
    "subject": "cidadania",
    "url": "#aula/7/cidadania/direitos-e-acessibilidade",
    "terms": [
      "cidadania7.direitos-e-acessibilidade"
    ]
  },
  "CID7.01.02": {
    "title": "Democracia e decisão coletiva",
    "year": "7",
    "subject": "cidadania",
    "url": "#aula/7/cidadania/democracia-e-decisao-coletiva",
    "terms": [
      "cidadania7.democracia-e-decisao-coletiva"
    ]
  },
  "CID7.01.03": {
    "title": "Diversidade cultural e diálogo",
    "year": "7",
    "subject": "cidadania",
    "url": "#aula/7/cidadania/diversidade-e-dialogo-intercultural",
    "terms": [
      "cidadania7.diversidade-e-dialogo-intercultural"
    ]
  },
  "CID7.01.04": {
    "title": "Desenvolvimento sustentável: desperdício na escola",
    "year": "7",
    "subject": "cidadania",
    "url": "#aula/7/cidadania/desperdicio-e-desenvolvimento-sustentavel",
    "terms": [
      "cidadania7.desperdicio-e-desenvolvimento-sustentavel"
    ]
  },
  "CID7.01.05": {
    "title": "Literacia financeira: orçamento de um projeto",
    "year": "7",
    "subject": "cidadania",
    "url": "#aula/7/cidadania/orcamento-e-escolhas",
    "terms": [
      "cidadania7.orcamento-e-escolhas"
    ]
  },
  "CID7.01.06": {
    "title": "Saúde e bem-estar: redes de apoio",
    "year": "7",
    "subject": "cidadania",
    "url": "#aula/7/cidadania/bem-estar-e-redes-de-apoio",
    "terms": [
      "cidadania7.bem-estar-e-redes-de-apoio"
    ]
  },
  "CID7.01.07": {
    "title": "Media: verificar antes de partilhar",
    "year": "7",
    "subject": "cidadania",
    "url": "#aula/7/cidadania/media-fonte-e-contexto",
    "terms": [
      "cidadania7.media-fonte-e-contexto"
    ]
  },
  "CID7.01.08": {
    "title": "Risco e segurança rodoviária: ler o percurso escolar",
    "year": "7",
    "subject": "cidadania",
    "url": "#aula/7/cidadania/mapa-de-risco-no-percurso-escolar",
    "terms": [
      "cidadania7.mapa-de-risco-no-percurso-escolar"
    ]
  }
});

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "ES7.01.01",
    "year": "7",
    "subject": "espanhol",
    "slug": "saludos-y-presentaciones",
    "title": "Saludos y presentaciones",
    "topic": "Primeros contactos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_espanhol.pdf",
      "target": "Saludos y presentaciones"
    }
  },
  {
    "id": "ES7.01.02",
    "year": "7",
    "subject": "espanhol",
    "slug": "clase-y-horario",
    "title": "La clase y el horario",
    "topic": "Primeros contactos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_espanhol.pdf",
      "target": "La clase y el horario"
    }
  },
  {
    "id": "ES7.01.03",
    "year": "7",
    "subject": "espanhol",
    "slug": "familia-y-rutinas",
    "title": "Familia y rutinas",
    "topic": "La vida cotidiana",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_espanhol.pdf",
      "target": "Familia y rutinas"
    }
  },
  {
    "id": "ES7.01.04",
    "year": "7",
    "subject": "espanhol",
    "slug": "gustos-y-planes",
    "title": "Gustos, tiempo libre y planes",
    "topic": "La vida cotidiana",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_espanhol.pdf",
      "target": "Gustos, tiempo libre y planes"
    }
  },
  {
    "id": "ES7.01.05",
    "year": "7",
    "subject": "espanhol",
    "slug": "barrio-y-direcciones",
    "title": "El barrio y las indicaciones",
    "topic": "Moverse y comunicarse",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_espanhol.pdf",
      "target": "El barrio y las indicaciones"
    }
  },
  {
    "id": "ES7.01.06",
    "year": "7",
    "subject": "espanhol",
    "slug": "avisos-y-mensajes-breves",
    "title": "Avisos y mensajes breves",
    "topic": "Moverse y comunicarse",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_espanhol.pdf",
      "target": "Avisos y mensajes breves"
    }
  },
  {
    "id": "ES7.REV",
    "year": "7",
    "subject": "espanhol",
    "slug": "revisao-final-espanhol-7",
    "title": "Repaso final: un día en el barrio",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_espanhol.pdf",
      "target": "Repaso final: un día en el barrio"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "espanhol7.saludos-y-presentaciones": {
    "pt": "hasta luego",
    "ru": "до встречи",
    "explanation_pt": "Despedida usada quando esperas voltar a ver a pessoa.",
    "explanation_ru": "По-русски: до встречи."
  },
  "espanhol7.clase-y-horario": {
    "pt": "asignatura",
    "ru": "учебный предмет",
    "explanation_pt": "Disciplina estudada na escola.",
    "explanation_ru": "По-русски: учебный предмет."
  },
  "espanhol7.familia-y-rutinas": {
    "pt": "desayunar",
    "ru": "завтракать",
    "explanation_pt": "Tomar o pequeno-almoço.",
    "explanation_ru": "По-русски: завтракать."
  },
  "espanhol7.gustos-y-planes": {
    "pt": "me apetece",
    "ru": "мне хочется",
    "explanation_pt": "Forma de dizer que tens vontade de fazer ou consumir algo.",
    "explanation_ru": "По-русски: мне хочется."
  },
  "espanhol7.barrio-y-direcciones": {
    "pt": "enfrente de",
    "ru": "напротив",
    "explanation_pt": "Do outro lado, em frente a um lugar.",
    "explanation_ru": "По-русски: напротив."
  },
  "espanhol7.avisos-y-mensajes-breves": {
    "pt": "cerrado",
    "ru": "закрыто",
    "explanation_pt": "Que não está aberto ao público.",
    "explanation_ru": "По-русски: закрыто."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "ES7.01.01": {
    "title": "Saludos y presentaciones",
    "year": "7",
    "subject": "espanhol",
    "url": "#aula/7/espanhol/saludos-y-presentaciones",
    "terms": [
      "espanhol7.saludos-y-presentaciones"
    ]
  },
  "ES7.01.02": {
    "title": "La clase y el horario",
    "year": "7",
    "subject": "espanhol",
    "url": "#aula/7/espanhol/clase-y-horario",
    "terms": [
      "espanhol7.clase-y-horario"
    ]
  },
  "ES7.01.03": {
    "title": "Familia y rutinas",
    "year": "7",
    "subject": "espanhol",
    "url": "#aula/7/espanhol/familia-y-rutinas",
    "terms": [
      "espanhol7.familia-y-rutinas"
    ]
  },
  "ES7.01.04": {
    "title": "Gustos, tiempo libre y planes",
    "year": "7",
    "subject": "espanhol",
    "url": "#aula/7/espanhol/gustos-y-planes",
    "terms": [
      "espanhol7.gustos-y-planes"
    ]
  },
  "ES7.01.05": {
    "title": "El barrio y las indicaciones",
    "year": "7",
    "subject": "espanhol",
    "url": "#aula/7/espanhol/barrio-y-direcciones",
    "terms": [
      "espanhol7.barrio-y-direcciones"
    ]
  },
  "ES7.01.06": {
    "title": "Avisos y mensajes breves",
    "year": "7",
    "subject": "espanhol",
    "url": "#aula/7/espanhol/avisos-y-mensajes-breves",
    "terms": [
      "espanhol7.avisos-y-mensajes-breves"
    ]
  }
});

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "FR7.01.01",
    "year": "7",
    "subject": "frances",
    "slug": "saluer-et-se-presenter",
    "title": "Saluer et se présenter",
    "topic": "Premiers contacts",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_frances.pdf",
      "target": "Saluer et se présenter"
    }
  },
  {
    "id": "FR7.01.02",
    "year": "7",
    "subject": "frances",
    "slug": "emploi-du-temps-et-consignes",
    "title": "L’école : emploi du temps et consignes",
    "topic": "Premiers contacts",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_frances.pdf",
      "target": "L’école : emploi du temps et consignes"
    }
  },
  {
    "id": "FR7.01.03",
    "year": "7",
    "subject": "frances",
    "slug": "famille-et-routines",
    "title": "Famille, habitudes et journée",
    "topic": "Vie quotidienne",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_frances.pdf",
      "target": "Famille, habitudes et journée"
    }
  },
  {
    "id": "FR7.01.04",
    "year": "7",
    "subject": "frances",
    "slug": "gouts-et-invitations",
    "title": "Goûts, loisirs et invitations",
    "topic": "Vie quotidienne",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_frances.pdf",
      "target": "Goûts, loisirs et invitations"
    }
  },
  {
    "id": "FR7.01.05",
    "year": "7",
    "subject": "frances",
    "slug": "quartier-et-itineraires",
    "title": "Le quartier : demander et indiquer le chemin",
    "topic": "S’orienter et communiquer",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_frances.pdf",
      "target": "Le quartier : demander et indiquer le chemin"
    }
  },
  {
    "id": "FR7.01.06",
    "year": "7",
    "subject": "frances",
    "slug": "annonces-et-mediation",
    "title": "Annonces et messages courts",
    "topic": "S’orienter et communiquer",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_frances.pdf",
      "target": "Annonces et messages courts"
    }
  },
  {
    "id": "FR7.REV",
    "year": "7",
    "subject": "frances",
    "slug": "revisao-final-frances-7",
    "title": "Bilan : un rendez-vous à la médiathèque",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_frances.pdf",
      "target": "Bilan : un rendez-vous à la médiathèque"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "frances7.saluer-et-se-presenter": {
    "pt": "je m’appelle",
    "ru": "меня зовут",
    "explanation_pt": "Expressão usada para dizer o nome.",
    "explanation_ru": "Фраза для представления по имени."
  },
  "frances7.emploi-du-temps-et-consignes": {
    "pt": "emploi du temps",
    "ru": "расписание",
    "explanation_pt": "Organização das aulas por dia e hora.",
    "explanation_ru": "Список занятий по дням и времени."
  },
  "frances7.famille-et-routines": {
    "pt": "se lever",
    "ru": "вставать",
    "explanation_pt": "Sair da cama ou pôr-se de pé.",
    "explanation_ru": "Подниматься с кровати или вставать на ноги."
  },
  "frances7.gouts-et-invitations": {
    "pt": "ça te dit ?",
    "ru": "как тебе такая идея?",
    "explanation_pt": "Pergunta informal para convidar ou propor uma atividade.",
    "explanation_ru": "Неформальный вопрос, которым предлагают что-то сделать."
  },
  "frances7.quartier-et-itineraires": {
    "pt": "en face de",
    "ru": "напротив",
    "explanation_pt": "Do outro lado, em frente a um local.",
    "explanation_ru": "С другой стороны, прямо напротив места."
  },
  "frances7.annonces-et-mediation": {
    "pt": "fermé",
    "ru": "закрытый",
    "explanation_pt": "Que não está aberto ao público.",
    "explanation_ru": "Место закрыто для посещения."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "FR7.01.01": {
    "title": "Saluer et se présenter",
    "year": "7",
    "subject": "frances",
    "url": "#aula/7/frances/saluer-et-se-presenter",
    "terms": [
      "frances7.saluer-et-se-presenter"
    ]
  },
  "FR7.01.02": {
    "title": "L’école : emploi du temps et consignes",
    "year": "7",
    "subject": "frances",
    "url": "#aula/7/frances/emploi-du-temps-et-consignes",
    "terms": [
      "frances7.emploi-du-temps-et-consignes"
    ]
  },
  "FR7.01.03": {
    "title": "Famille, habitudes et journée",
    "year": "7",
    "subject": "frances",
    "url": "#aula/7/frances/famille-et-routines",
    "terms": [
      "frances7.famille-et-routines"
    ]
  },
  "FR7.01.04": {
    "title": "Goûts, loisirs et invitations",
    "year": "7",
    "subject": "frances",
    "url": "#aula/7/frances/gouts-et-invitations",
    "terms": [
      "frances7.gouts-et-invitations"
    ]
  },
  "FR7.01.05": {
    "title": "Le quartier : demander et indiquer le chemin",
    "year": "7",
    "subject": "frances",
    "url": "#aula/7/frances/quartier-et-itineraires",
    "terms": [
      "frances7.quartier-et-itineraires"
    ]
  },
  "FR7.01.06": {
    "title": "Annonces et messages courts",
    "year": "7",
    "subject": "frances",
    "url": "#aula/7/frances/annonces-et-mediation",
    "terms": [
      "frances7.annonces-et-mediation"
    ]
  }
});

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "DE7.01.01",
    "year": "7",
    "subject": "alemao",
    "slug": "sich-vorstellen",
    "title": "Hallo! Sich vorstellen",
    "topic": "Erste Kontakte",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_alemao.pdf",
      "target": "Hallo! Sich vorstellen"
    }
  },
  {
    "id": "DE7.01.02",
    "year": "7",
    "subject": "alemao",
    "slug": "schule-und-stundenplan",
    "title": "Schule und Stundenplan",
    "topic": "Erste Kontakte",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_alemao.pdf",
      "target": "Schule und Stundenplan"
    }
  },
  {
    "id": "DE7.01.03",
    "year": "7",
    "subject": "alemao",
    "slug": "familie-und-tagesablauf",
    "title": "Familie und Tagesablauf",
    "topic": "Mein Alltag",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_alemao.pdf",
      "target": "Familie und Tagesablauf"
    }
  },
  {
    "id": "DE7.01.04",
    "year": "7",
    "subject": "alemao",
    "slug": "hobbys-und-verabredungen",
    "title": "Hobbys und Verabredungen",
    "topic": "Mein Alltag",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_alemao.pdf",
      "target": "Hobbys und Verabredungen"
    }
  },
  {
    "id": "DE7.01.05",
    "year": "7",
    "subject": "alemao",
    "slug": "stadt-und-weg",
    "title": "In der Stadt: nach dem Weg fragen",
    "topic": "Unterwegs und im Gespräch",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_alemao.pdf",
      "target": "In der Stadt: nach dem Weg fragen"
    }
  },
  {
    "id": "DE7.01.06",
    "year": "7",
    "subject": "alemao",
    "slug": "hinweise-und-kurze-nachrichten",
    "title": "Hinweise und kurze Nachrichten",
    "topic": "Unterwegs und im Gespräch",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_alemao.pdf",
      "target": "Hinweise und kurze Nachrichten"
    }
  },
  {
    "id": "DE7.REV",
    "year": "7",
    "subject": "alemao",
    "slug": "revisao-final-alemao-7",
    "title": "Wiederholung: ein Treffen in der Bibliothek",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_alemao.pdf",
      "target": "Wiederholung: ein Treffen in der Bibliothek"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "alemao7.sich-vorstellen": {
    "pt": "Ich heiße …",
    "ru": "Меня зовут …",
    "explanation_pt": "Expressão para dizer o nome.",
    "explanation_ru": "Фраза, с которой можно назвать своё имя."
  },
  "alemao7.schule-und-stundenplan": {
    "pt": "der Stundenplan",
    "ru": "расписание уроков",
    "explanation_pt": "Organização das aulas por dia e hora.",
    "explanation_ru": "Таблица уроков по дням и времени."
  },
  "alemao7.familie-und-tagesablauf": {
    "pt": "aufstehen",
    "ru": "вставать",
    "explanation_pt": "Levantar-se da cama ou pôr-se de pé.",
    "explanation_ru": "Подниматься с кровати или вставать на ноги."
  },
  "alemao7.hobbys-und-verabredungen": {
    "pt": "gern",
    "ru": "охотно, с удовольствием",
    "explanation_pt": "Advérbio que indica que se gosta de fazer algo.",
    "explanation_ru": "Наречие, которое показывает, что действие нравится."
  },
  "alemao7.stadt-und-weg": {
    "pt": "geradeaus",
    "ru": "прямо",
    "explanation_pt": "Em frente, sem virar.",
    "explanation_ru": "Вперёд без поворота."
  },
  "alemao7.hinweise-und-kurze-nachrichten": {
    "pt": "geschlossen",
    "ru": "закрыто",
    "explanation_pt": "Que não está aberto ao público.",
    "explanation_ru": "Закрыто для посещения."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "DE7.01.01": {
    "title": "Hallo! Sich vorstellen",
    "year": "7",
    "subject": "alemao",
    "url": "#aula/7/alemao/sich-vorstellen",
    "terms": [
      "alemao7.sich-vorstellen"
    ]
  },
  "DE7.01.02": {
    "title": "Schule und Stundenplan",
    "year": "7",
    "subject": "alemao",
    "url": "#aula/7/alemao/schule-und-stundenplan",
    "terms": [
      "alemao7.schule-und-stundenplan"
    ]
  },
  "DE7.01.03": {
    "title": "Familie und Tagesablauf",
    "year": "7",
    "subject": "alemao",
    "url": "#aula/7/alemao/familie-und-tagesablauf",
    "terms": [
      "alemao7.familie-und-tagesablauf"
    ]
  },
  "DE7.01.04": {
    "title": "Hobbys und Verabredungen",
    "year": "7",
    "subject": "alemao",
    "url": "#aula/7/alemao/hobbys-und-verabredungen",
    "terms": [
      "alemao7.hobbys-und-verabredungen"
    ]
  },
  "DE7.01.05": {
    "title": "In der Stadt: nach dem Weg fragen",
    "year": "7",
    "subject": "alemao",
    "url": "#aula/7/alemao/stadt-und-weg",
    "terms": [
      "alemao7.stadt-und-weg"
    ]
  },
  "DE7.01.06": {
    "title": "Hinweise und kurze Nachrichten",
    "year": "7",
    "subject": "alemao",
    "url": "#aula/7/alemao/hinweise-und-kurze-nachrichten",
    "terms": [
      "alemao7.hinweise-und-kurze-nachrichten"
    ]
  }
});

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "EF7.01.01",
    "year": "7",
    "subject": "fisica",
    "slug": "jogos-coletivos-e-cooperacao",
    "title": "Jogos coletivos: criar espaço e cooperar",
    "topic": "Atividades físicas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_educacao_fisica.pdf",
      "target": "Jogos coletivos: criar espaço e cooperar"
    }
  },
  {
    "id": "EF7.01.02",
    "year": "7",
    "subject": "fisica",
    "slug": "atletismo-estafetas-e-ritmo",
    "title": "Atletismo: estafetas e ritmo de corrida",
    "topic": "Atividades físicas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_educacao_fisica.pdf",
      "target": "Atletismo: estafetas e ritmo de corrida"
    }
  },
  {
    "id": "EF7.01.03",
    "year": "7",
    "subject": "fisica",
    "slug": "ginastica-e-sequencias",
    "title": "Ginástica: ler e preparar uma sequência",
    "topic": "Atividades físicas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_educacao_fisica.pdf",
      "target": "Ginástica: ler e preparar uma sequência"
    }
  },
  {
    "id": "EF7.01.04",
    "year": "7",
    "subject": "fisica",
    "slug": "raquetes-ritmo-e-orientacao",
    "title": "Raquetes, ritmo e orientação",
    "topic": "Atividades físicas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_educacao_fisica.pdf",
      "target": "Raquetes, ritmo e orientação"
    }
  },
  {
    "id": "EF7.01.05",
    "year": "7",
    "subject": "fisica",
    "slug": "aptidao-fisica-e-progresso",
    "title": "Aptidão física: interpretar resultados e observar progresso",
    "topic": "Aptidão física",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_educacao_fisica.pdf",
      "target": "Aptidão física: interpretar resultados e observar progresso"
    }
  },
  {
    "id": "EF7.01.06",
    "year": "7",
    "subject": "fisica",
    "slug": "regras-seguranca-e-autoavaliacao",
    "title": "Regras, preparação e autoavaliação",
    "topic": "Conhecimentos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_educacao_fisica.pdf",
      "target": "Regras, preparação e autoavaliação"
    }
  },
  {
    "id": "EF7.REV",
    "year": "7",
    "subject": "fisica",
    "slug": "revisao-final-educacao-fisica-7",
    "title": "Revisão final: o que aprendi na aula",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_educacao_fisica.pdf",
      "target": "Revisão final: o que aprendi na aula"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "fisica7.jogos-coletivos-e-cooperacao": {
    "pt": "Desmarcação",
    "ru": "выход на свободную позицию",
    "explanation_pt": "Movimento para ficar disponível para receber a bola.",
    "explanation_ru": "Движение, чтобы открыться для передачи."
  },
  "fisica7.atletismo-estafetas-e-ritmo": {
    "pt": "Estafeta",
    "ru": "эстафета",
    "explanation_pt": "Prova em que cada elemento da equipa realiza um troço.",
    "explanation_ru": "Соревнование, в котором каждый участник команды проходит свой отрезок."
  },
  "fisica7.ginastica-e-sequencias": {
    "pt": "Equilíbrio",
    "ru": "равновесие",
    "explanation_pt": "Capacidade de controlar a posição do corpo.",
    "explanation_ru": "Способность удерживать и контролировать положение тела."
  },
  "fisica7.raquetes-ritmo-e-orientacao": {
    "pt": "Referência",
    "ru": "ориентир",
    "explanation_pt": "Elemento que ajuda a identificar uma posição ou um percurso.",
    "explanation_ru": "Объект, по которому можно определить место или маршрут."
  },
  "fisica7.aptidao-fisica-e-progresso": {
    "pt": "Resistência",
    "ru": "выносливость",
    "explanation_pt": "Capacidade de manter um esforço ao longo do tempo.",
    "explanation_ru": "Способность поддерживать нагрузку в течение времени."
  },
  "fisica7.regras-seguranca-e-autoavaliacao": {
    "pt": "Autoavaliação",
    "ru": "самооценка",
    "explanation_pt": "Análise do próprio desempenho para decidir o que melhorar.",
    "explanation_ru": "Анализ своей работы, чтобы выбрать, что улучшить."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "EF7.01.01": {
    "title": "Jogos coletivos: criar espaço e cooperar",
    "year": "7",
    "subject": "fisica",
    "url": "#aula/7/fisica/jogos-coletivos-e-cooperacao",
    "terms": [
      "fisica7.jogos-coletivos-e-cooperacao"
    ]
  },
  "EF7.01.02": {
    "title": "Atletismo: estafetas e ritmo de corrida",
    "year": "7",
    "subject": "fisica",
    "url": "#aula/7/fisica/atletismo-estafetas-e-ritmo",
    "terms": [
      "fisica7.atletismo-estafetas-e-ritmo"
    ]
  },
  "EF7.01.03": {
    "title": "Ginástica: ler e preparar uma sequência",
    "year": "7",
    "subject": "fisica",
    "url": "#aula/7/fisica/ginastica-e-sequencias",
    "terms": [
      "fisica7.ginastica-e-sequencias"
    ]
  },
  "EF7.01.04": {
    "title": "Raquetes, ritmo e orientação",
    "year": "7",
    "subject": "fisica",
    "url": "#aula/7/fisica/raquetes-ritmo-e-orientacao",
    "terms": [
      "fisica7.raquetes-ritmo-e-orientacao"
    ]
  },
  "EF7.01.05": {
    "title": "Aptidão física: interpretar resultados e observar progresso",
    "year": "7",
    "subject": "fisica",
    "url": "#aula/7/fisica/aptidao-fisica-e-progresso",
    "terms": [
      "fisica7.aptidao-fisica-e-progresso"
    ]
  },
  "EF7.01.06": {
    "title": "Regras, preparação e autoavaliação",
    "year": "7",
    "subject": "fisica",
    "url": "#aula/7/fisica/regras-seguranca-e-autoavaliacao",
    "terms": [
      "fisica7.regras-seguranca-e-autoavaliacao"
    ]
  }
});

YEAR7_SUBJECT_LESSONS.push(...[
  {
    "id": "EMRC7.01.01",
    "year": "7",
    "subject": "emr",
    "slug": "universo-e-origens",
    "title": "Origens do universo: ciência e perguntas de sentido",
    "topic": "Origens",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/emrc_3c_7a.pdf",
      "target": "Origens do universo: ciência e perguntas de sentido"
    }
  },
  {
    "id": "EMRC7.01.02",
    "year": "7",
    "subject": "emr",
    "slug": "criacao-e-responsabilidade",
    "title": "Criação e responsabilidade pelo mundo",
    "topic": "Origens",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/emrc_3c_7a.pdf",
      "target": "Criação e responsabilidade pelo mundo"
    }
  },
  {
    "id": "EMRC7.01.03",
    "year": "7",
    "subject": "emr",
    "slug": "tradicoes-e-praticas",
    "title": "Tradições religiosas: comparar com cuidado",
    "topic": "As religiões",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/emrc_3c_7a.pdf",
      "target": "Tradições religiosas: comparar com cuidado"
    }
  },
  {
    "id": "EMRC7.01.04",
    "year": "7",
    "subject": "emr",
    "slug": "liberdade-de-consciencia-e-dialogo",
    "title": "Liberdade de consciência e diálogo inter-religioso",
    "topic": "As religiões",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/emrc_3c_7a.pdf",
      "target": "Liberdade de consciência e diálogo inter-religioso"
    }
  },
  {
    "id": "EMRC7.01.05",
    "year": "7",
    "subject": "emr",
    "slug": "amizade-e-limites",
    "title": "Amizade, afetos e limites",
    "topic": "Riqueza e sentido dos afetos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/emrc_3c_7a.pdf",
      "target": "Amizade, afetos e limites"
    }
  },
  {
    "id": "EMRC7.01.06",
    "year": "7",
    "subject": "emr",
    "slug": "escuta-e-apoio",
    "title": "Escuta, empatia e apoio",
    "topic": "Riqueza e sentido dos afetos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/emrc_3c_7a.pdf",
      "target": "Escuta, empatia e apoio"
    }
  },
  {
    "id": "EMRC7.01.07",
    "year": "7",
    "subject": "emr",
    "slug": "conflitos-e-mediacao",
    "title": "Conflitos: da escuta a um acordo",
    "topic": "A paz universal",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/emrc_3c_7a.pdf",
      "target": "Conflitos: da escuta a um acordo"
    }
  },
  {
    "id": "EMRC7.01.08",
    "year": "7",
    "subject": "emr",
    "slug": "paz-justica-e-cooperacao",
    "title": "Paz, justiça e cooperação",
    "topic": "A paz universal",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/emrc_3c_7a.pdf",
      "target": "Paz, justiça e cooperação"
    }
  },
  {
    "id": "EMRC7.REV",
    "year": "7",
    "subject": "emr",
    "slug": "revisao-final-emrc-7",
    "title": "Revisão final de EMRC",
    "topic": "Revisão final",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/Curriculo/Aprendizagens_Essenciais/3_ciclo/emrc_3c_7a.pdf",
      "target": "Revisão final de EMRC"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "emrc7.universo-e-origens": {
    "pt": "Modelo científico",
    "ru": "научная модель",
    "explanation_pt": "Explicação ou representação que pode ser confrontada com observações.",
    "explanation_ru": "Объяснение или представление, которое можно сопоставить с наблюдениями."
  },
  "emrc7.criacao-e-responsabilidade": {
    "pt": "Criação",
    "ru": "творение",
    "explanation_pt": "Na tradição cristã, relação do mundo e da vida com Deus, entendido como criador.",
    "explanation_ru": "В христианской традиции — представление о Боге как Творце мира и жизни."
  },
  "emrc7.tradicoes-e-praticas": {
    "pt": "Tradição religiosa",
    "ru": "религиозная традиция",
    "explanation_pt": "Conjunto de crenças, narrativas e práticas transmitidas numa comunidade.",
    "explanation_ru": "Верования, повествования и практики, передаваемые в общине."
  },
  "emrc7.liberdade-de-consciencia-e-dialogo": {
    "pt": "Diálogo inter-religioso",
    "ru": "межрелигиозный диалог",
    "explanation_pt": "Conversa respeitosa entre pessoas ou comunidades de tradições religiosas diferentes.",
    "explanation_ru": "Уважительный разговор между людьми или общинами разных религиозных традиций."
  },
  "emrc7.amizade-e-limites": {
    "pt": "Reciprocidade",
    "ru": "взаимность",
    "explanation_pt": "Relação em que as pessoas têm em conta umas as outras.",
    "explanation_ru": "Отношения, в которых люди учитывают интересы друг друга."
  },
  "emrc7.escuta-e-apoio": {
    "pt": "Empatia",
    "ru": "эмпатия",
    "explanation_pt": "Esforço para compreender a experiência de outra pessoa.",
    "explanation_ru": "Стремление понять, что переживает другой человек."
  },
  "emrc7.conflitos-e-mediacao": {
    "pt": "Mediação",
    "ru": "медиация",
    "explanation_pt": "Apoio de uma terceira pessoa para ajudar as partes a dialogar.",
    "explanation_ru": "Помощь третьей стороны в разговоре и поиске решения."
  },
  "emrc7.paz-justica-e-cooperacao": {
    "pt": "Justiça",
    "ru": "справедливость",
    "explanation_pt": "Princípio que orienta decisões atentas aos direitos e às condições das pessoas.",
    "explanation_ru": "Принцип учёта прав людей и условий, в которых они находятся."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "EMRC7.01.01": {
    "title": "Origens do universo: ciência e perguntas de sentido",
    "year": "7",
    "subject": "emr",
    "url": "#aula/7/emr/universo-e-origens",
    "terms": [
      "emrc7.universo-e-origens"
    ]
  },
  "EMRC7.01.02": {
    "title": "Criação e responsabilidade pelo mundo",
    "year": "7",
    "subject": "emr",
    "url": "#aula/7/emr/criacao-e-responsabilidade",
    "terms": [
      "emrc7.criacao-e-responsabilidade"
    ]
  },
  "EMRC7.01.03": {
    "title": "Tradições religiosas: comparar com cuidado",
    "year": "7",
    "subject": "emr",
    "url": "#aula/7/emr/tradicoes-e-praticas",
    "terms": [
      "emrc7.tradicoes-e-praticas"
    ]
  },
  "EMRC7.01.04": {
    "title": "Liberdade de consciência e diálogo inter-religioso",
    "year": "7",
    "subject": "emr",
    "url": "#aula/7/emr/liberdade-de-consciencia-e-dialogo",
    "terms": [
      "emrc7.liberdade-de-consciencia-e-dialogo"
    ]
  },
  "EMRC7.01.05": {
    "title": "Amizade, afetos e limites",
    "year": "7",
    "subject": "emr",
    "url": "#aula/7/emr/amizade-e-limites",
    "terms": [
      "emrc7.amizade-e-limites"
    ]
  },
  "EMRC7.01.06": {
    "title": "Escuta, empatia e apoio",
    "year": "7",
    "subject": "emr",
    "url": "#aula/7/emr/escuta-e-apoio",
    "terms": [
      "emrc7.escuta-e-apoio"
    ]
  },
  "EMRC7.01.07": {
    "title": "Conflitos: da escuta a um acordo",
    "year": "7",
    "subject": "emr",
    "url": "#aula/7/emr/conflitos-e-mediacao",
    "terms": [
      "emrc7.conflitos-e-mediacao"
    ]
  },
  "EMRC7.01.08": {
    "title": "Paz, justiça e cooperação",
    "year": "7",
    "subject": "emr",
    "url": "#aula/7/emr/paz-justica-e-cooperacao",
    "terms": [
      "emrc7.paz-justica-e-cooperacao"
    ]
  }
});
