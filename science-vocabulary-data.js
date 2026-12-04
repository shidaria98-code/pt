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

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.01.04",
    "slug": "dentes-e-carie-04",
    "title": "Os dentes e a prevenção da cárie",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=13",
      "target": "Tipos de dentes, funções e prevenção da cárie"
    }
  },
  {
    "id": "CN6.01.05",
    "slug": "absorcao-e-assimilacao-05",
    "title": "Absorção e assimilação dos nutrientes",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=13",
      "target": "Absorção, assimilação e destino dos resíduos"
    }
  },
  {
    "id": "CN6.01.06",
    "slug": "digestao-nos-animais-06",
    "title": "Como digerem os alimentos diferentes animais?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=13",
      "target": "Comparação dos sistemas digestivos e relação com a alimentação"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.incisivos": {
    "pt": "Incisivos",
    "ru": "Резцы",
    "explanation_pt": "Dentes da frente que cortam os alimentos.",
    "explanation_ru": "Передние зубы, которыми откусывают кусок."
  },
  "science.caninos": {
    "pt": "Caninos",
    "ru": "Клыки",
    "explanation_pt": "Dentes pontiagudos que ajudam a rasgar os alimentos.",
    "explanation_ru": "Заострённые зубы, которыми можно разрывать пищу."
  },
  "science.pre-molares": {
    "pt": "Pré-molares",
    "ru": "Малые коренные зубы",
    "explanation_pt": "Dentes entre os caninos e os molares que ajudam a esmagar e triturar.",
    "explanation_ru": "Зубы между клыками и большими коренными. Они помогают измельчать пищу."
  },
  "science.molares": {
    "pt": "Molares",
    "ru": "Большие коренные зубы",
    "explanation_pt": "Dentes posteriores de superfície larga que trituram os alimentos.",
    "explanation_ru": "Задние зубы с широкой поверхностью, которыми пережёвывают пищу."
  },
  "science.esmalte": {
    "pt": "Esmalte dentário",
    "ru": "Зубная эмаль",
    "explanation_pt": "Camada externa e dura que protege a coroa do dente.",
    "explanation_ru": "Твёрдый наружный слой, который защищает видимую часть зуба."
  },
  "science.placa-bacteriana": {
    "pt": "Placa bacteriana",
    "ru": "Зубной налёт",
    "explanation_pt": "Película aderente que contém bactérias e se forma na superfície dos dentes.",
    "explanation_ru": "Плёнка с бактериями, которая образуется на поверхности зубов."
  },
  "science.carie": {
    "pt": "Cárie dentária",
    "ru": "Кариес",
    "explanation_pt": "Lesão do dente associada à perda de minerais devido a ataques ácidos repetidos.",
    "explanation_ru": "Повреждение зуба. При частом воздействии кислот зуб теряет минералы, и в нём может образоваться полость."
  },
  "science.assimilacao": {
    "pt": "Assimilação",
    "ru": "Усвоение питательных веществ клетками",
    "explanation_pt": "Utilização dos nutrientes pelas células do organismo.",
    "explanation_ru": "Клетки используют поступившие вещества для получения энергии, роста и восстановления."
  },
  "science.glicose": {
    "pt": "Glicose",
    "ru": "Глюкоза",
    "explanation_pt": "Açúcar simples que as células podem utilizar para obter energia.",
    "explanation_ru": "Простой сахар, из которого клетки могут получать энергию."
  },
  "science.aminoacidos": {
    "pt": "Aminoácidos",
    "ru": "Аминокислоты",
    "explanation_pt": "Substâncias que as células usam para construir proteínas.",
    "explanation_ru": "Вещества, из которых клетки строят белки."
  },
  "science.linfa": {
    "pt": "Linfa",
    "ru": "Лимфа",
    "explanation_pt": "Líquido que circula nos vasos linfáticos.",
    "explanation_ru": "Жидкость, которая течёт по лимфатическим сосудам."
  },
  "science.intestino-grosso": {
    "pt": "Intestino grosso",
    "ru": "Толстый кишечник",
    "explanation_pt": "Parte final do tubo digestivo onde se absorve parte da água e se formam as fezes.",
    "explanation_ru": "Здесь всасывается часть оставшейся воды и формируются каловые массы."
  },
  "science.papo": {
    "pt": "Papo",
    "ru": "Зоб",
    "explanation_pt": "Dilatação do esófago que armazena temporariamente o alimento em algumas aves.",
    "explanation_ru": "Расширение пищевода у некоторых птиц, где пища задерживается на время."
  },
  "science.moela": {
    "pt": "Moela",
    "ru": "Мышечный желудок птицы",
    "explanation_pt": "Parte musculosa do estômago das aves que ajuda a triturar os alimentos.",
    "explanation_ru": "Сильные мышцы этой части желудка перетирают корм."
  },
  "science.ruminante": {
    "pt": "Ruminante",
    "ru": "Жвачное животное",
    "explanation_pt": "Mamífero que volta a mastigar alimento previamente engolido.",
    "explanation_ru": "Млекопитающее, которое возвращает часть проглоченной пищи в рот и снова её жуёт."
  },
  "science.rumen": {
    "pt": "Rúmen",
    "ru": "Рубец",
    "explanation_pt": "Compartimento do estômago dos ruminantes onde microrganismos ajudam a transformar alimentos vegetais.",
    "explanation_ru": "Отдел желудка жвачных, где микроорганизмы помогают перерабатывать растительную пищу."
  },
  "science.ruminacao": {
    "pt": "Ruminação",
    "ru": "Пережёвывание жвачки",
    "explanation_pt": "Processo em que o alimento previamente engolido volta à boca, é mastigado e segue de novo para o estômago.",
    "explanation_ru": "Животное возвращает часть проглоченной пищи в рот, снова жуёт и проглатывает."
  },
  "science.omnivoro": {
    "pt": "Omnívoro",
    "ru": "Всеядное животное",
    "explanation_pt": "Animal que se alimenta de produtos de origem vegetal e animal.",
    "explanation_ru": "Животное, которое ест пищу и растительного, и животного происхождения."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.01.04": {
    "title": "Os dentes e a prevenção da cárie",
    "url": "#aula/6/ciencias/dentes-e-carie-04",
    "terms": [
      "science.incisivos",
      "science.caninos",
      "science.pre-molares",
      "science.molares",
      "science.esmalte",
      "science.placa-bacteriana",
      "science.carie"
    ]
  },
  "CN6.01.05": {
    "title": "Absorção e assimilação dos nutrientes",
    "url": "#aula/6/ciencias/absorcao-e-assimilacao-05",
    "terms": [
      "science.digestao",
      "science.absorcao",
      "science.delgado",
      "science.assimilacao",
      "science.glicose",
      "science.aminoacidos",
      "science.linfa",
      "science.intestino-grosso"
    ]
  },
  "CN6.01.06": {
    "title": "Como digerem os alimentos diferentes animais?",
    "url": "#aula/6/ciencias/digestao-nos-animais-06",
    "terms": [
      "science.papo",
      "science.moela",
      "science.ruminante",
      "science.rumen",
      "science.ruminacao",
      "science.omnivoro"
    ]
  }
});
