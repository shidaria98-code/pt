const SCIENCE_LESSONS = [
  {
    "id": "CN6.01.01",
    "slug": "alimentos-nutrientes-01",
    "title": "Alimentos e nutrientes",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=12",
      "target": "Nutrientes e funções no organismo"
    }
  },
  {
    "id": "CN6.01.02",
    "slug": "ler-rotulos-02",
    "title": "Como ler um rótulo alimentar",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=12",
      "target": "Interpretação de rótulos alimentares"
    }
  },
  {
    "id": "CN6.01.03",
    "slug": "digestao-03",
    "title": "Da boca ao intestino: a digestão",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=12",
      "target": "Transformações dos alimentos no sistema digestivo"
    }
  }
];

Object.assign(HGP_WORDS, {
  "science.alimento": {
    "pt": "Alimento",
    "ru": "Пищевой продукт",
    "explanation_pt": "Aquilo que comemos ou bebemos para nos alimentar.",
    "explanation_ru": "То, что мы едим или пьём. Например, хлеб, яблоко или молоко."
  },
  "science.nutriente": {
    "pt": "Nutriente",
    "ru": "Питательное вещество",
    "explanation_pt": "Substância presente nos alimentos que o organismo utiliza para funcionar.",
    "explanation_ru": "Вещество из пищи, которое организм использует для работы, роста и восстановления."
  },
  "science.glucidos": {
    "pt": "Glúcidos",
    "ru": "Углеводы",
    "explanation_pt": "Nutrientes como o amido e os açúcares, que podem fornecer energia.",
    "explanation_ru": "К ним относятся крахмал и сахара. Организм может получать из них энергию."
  },
  "science.proteinas": {
    "pt": "Proteínas",
    "ru": "Белки",
    "explanation_pt": "Nutrientes que fornecem materiais para construir e reparar tecidos.",
    "explanation_ru": "Белки дают организму материал для роста и восстановления тканей, например мышц."
  },
  "science.lipidos": {
    "pt": "Lípidos",
    "ru": "Липиды",
    "explanation_pt": "Grupo de substâncias que inclui as gorduras e que pode fornecer e armazenar energia.",
    "explanation_ru": "К липидам относятся жиры. Они дают энергию и помогают организму запасать её."
  },
  "science.vitaminas": {
    "pt": "Vitaminas",
    "ru": "Витамины",
    "explanation_pt": "Nutrientes necessários em pequenas quantidades para regular processos do organismo.",
    "explanation_ru": "Вещества, которые нужны в небольших количествах для нормальной работы организма."
  },
  "science.minerais": {
    "pt": "Sais minerais",
    "ru": "Минеральные вещества",
    "explanation_pt": "Nutrientes minerais, como o cálcio e o ferro, com diversas funções no organismo.",
    "explanation_ru": "Вещества вроде кальция и железа. Кальций нужен, например, для костей."
  },
  "science.agua": {
    "pt": "Água",
    "ru": "Вода",
    "explanation_pt": "Nutriente que ajuda a transportar substâncias e a regular a temperatura do corpo.",
    "explanation_ru": "Вода помогает переносить вещества в организме и поддерживать температуру тела."
  },
  "science.rotulo": {
    "pt": "Rótulo",
    "ru": "Этикетка",
    "explanation_pt": "Conjunto de informações que identifica e descreve um produto na embalagem.",
    "explanation_ru": "Информация на упаковке о том, что внутри и как хранить продукт."
  },
  "science.denominacao": {
    "pt": "Denominação do alimento",
    "ru": "Наименование продукта",
    "explanation_pt": "Nome que identifica o tipo de alimento apresentado na embalagem.",
    "explanation_ru": "Название, по которому можно понять, какой продукт внутри упаковки."
  },
  "science.alergenio": {
    "pt": "Alergénio",
    "ru": "Аллерген",
    "explanation_pt": "Substância capaz de desencadear uma reação alérgica em pessoas sensíveis.",
    "explanation_ru": "Вещество, способное вызвать аллергическую реакцию у человека с аллергией на него."
  },
  "science.quantidade": {
    "pt": "Quantidade líquida",
    "ru": "Масса или объём нетто",
    "explanation_pt": "Quantidade de produto contido na embalagem, sem contar a embalagem.",
    "explanation_ru": "Сколько самого продукта в упаковке. Вес упаковки сюда не входит."
  },
  "science.durabilidade": {
    "pt": "Data de durabilidade mínima",
    "ru": "Срок сохранения качества",
    "explanation_pt": "Data até à qual o alimento conserva as suas características próprias, se for armazenado corretamente.",
    "explanation_ru": "До этой даты продукт при правильном хранении сохраняет свои свойства, например вкус и текстуру."
  },
  "science.limite": {
    "pt": "Data-limite de consumo",
    "ru": "Предельный срок употребления",
    "explanation_pt": "Data indicada por «consumir até» em alimentos muito perecíveis.",
    "explanation_ru": "Дата после слов «употребить до». После неё продукт употреблять нельзя."
  },
  "science.digestao": {
    "pt": "Digestão",
    "ru": "Пищеварение",
    "explanation_pt": "Conjunto de transformações dos alimentos que permite ao organismo aproveitar os seus nutrientes.",
    "explanation_ru": "При пищеварении еда измельчается и меняется, чтобы организм мог использовать питательные вещества."
  },
  "science.mecanica": {
    "pt": "Transformação mecânica",
    "ru": "Механическое изменение",
    "explanation_pt": "Mudança no tamanho ou na forma do alimento sem alterar quimicamente as suas substâncias.",
    "explanation_ru": "Еда становится мельче или меняет форму. Сами вещества при этом химически не меняются."
  },
  "science.quimica": {
    "pt": "Transformação química",
    "ru": "Химическое превращение",
    "explanation_pt": "Transformação de substâncias dos alimentos em substâncias diferentes, por ação de enzimas na digestão.",
    "explanation_ru": "Ферменты превращают вещества из пищи в другие, более простые вещества."
  },
  "science.saliva": {
    "pt": "Saliva",
    "ru": "Слюна",
    "explanation_pt": "Líquido produzido na boca que humedece os alimentos e ajuda a iniciar a digestão do amido.",
    "explanation_ru": "Жидкость во рту. Она смачивает еду и начинает расщеплять крахмал."
  },
  "science.esofago": {
    "pt": "Esófago",
    "ru": "Пищевод",
    "explanation_pt": "Tubo muscular que conduz o bolo alimentar até ao estômago.",
    "explanation_ru": "Мышечная трубка, по которой проглоченная пища попадает в желудок."
  },
  "science.estomago": {
    "pt": "Estômago",
    "ru": "Желудок",
    "explanation_pt": "Órgão que mistura os alimentos com o suco gástrico e inicia a digestão das proteínas.",
    "explanation_ru": "Орган, который перемешивает пищу с желудочным соком. Здесь начинается расщепление белков."
  },
  "science.delgado": {
    "pt": "Intestino delgado",
    "ru": "Тонкий кишечник",
    "explanation_pt": "Porção do tubo digestivo onde se completa a maior parte da digestão e se absorve a maioria dos nutrientes.",
    "explanation_ru": "Здесь завершается основная часть пищеварения и всасывается большинство питательных веществ."
  },
  "science.absorcao": {
    "pt": "Absorção intestinal",
    "ru": "Всасывание в кишечнике",
    "explanation_pt": "Passagem de substâncias através da parede do intestino para o sangue ou para a linfa.",
    "explanation_ru": "Переход веществ через стенку кишечника в кровь или лимфу."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.01.01": {
    "title": "Alimentos e nutrientes",
    "url": "#aula/6/ciencias/alimentos-nutrientes-01",
    "terms": [
      "science.alimento",
      "science.nutriente",
      "science.glucidos",
      "science.proteinas",
      "science.lipidos",
      "science.vitaminas",
      "science.minerais",
      "science.agua"
    ]
  },
  "CN6.01.02": {
    "title": "Como ler um rótulo alimentar",
    "url": "#aula/6/ciencias/ler-rotulos-02",
    "terms": [
      "science.rotulo",
      "science.denominacao",
      "science.alergenio",
      "science.quantidade",
      "science.durabilidade",
      "science.limite"
    ]
  },
  "CN6.01.03": {
    "title": "Da boca ao intestino: a digestão",
    "url": "#aula/6/ciencias/digestao-03",
    "terms": [
      "science.digestao",
      "science.mecanica",
      "science.quimica",
      "science.saliva",
      "science.esofago",
      "science.estomago",
      "science.delgado",
      "science.absorcao"
    ]
  }
});
