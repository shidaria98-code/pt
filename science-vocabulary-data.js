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

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.02.01",
    "slug": "respiracao-externa-e-celular-07",
    "title": "Respiração externa e respiração celular",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=13",
      "target": "Distinguir a respiração externa da respiração celular"
    }
  },
  {
    "id": "CN6.02.02",
    "slug": "ar-inspirado-e-expirado-08",
    "title": "O que muda no ar que respiramos?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=13",
      "target": "Interpretar a composição do ar inspirado e expirado e a função dos gases"
    }
  },
  {
    "id": "CN6.02.03",
    "slug": "branquias-e-pulmoes-09",
    "title": "Brânquias e pulmões",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=13",
      "target": "Relacionar os órgãos respiratórios com a sua função"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.respiracao-externa": {
    "pt": "Respiração externa",
    "ru": "Внешнее дыхание",
    "explanation_pt": "Trocas gasosas entre um organismo e o meio que o rodeia.",
    "explanation_ru": "Организм получает кислород из окружающей среды и отдаёт углекислый газ."
  },
  "science.respiracao-celular": {
    "pt": "Respiração celular",
    "ru": "Клеточное дыхание",
    "explanation_pt": "Processo que permite às células obter energia utilizável a partir de nutrientes.",
    "explanation_ru": "Клетки получают доступную для работы энергию из питательных веществ."
  },
  "science.ventilacao": {
    "pt": "Ventilação pulmonar",
    "ru": "Вентиляция лёгких",
    "explanation_pt": "Entrada e saída de ar dos pulmões.",
    "explanation_ru": "Движение воздуха в лёгкие и обратно при вдохе и выдохе."
  },
  "science.alveolos": {
    "pt": "Alvéolos pulmonares",
    "ru": "Лёгочные альвеолы",
    "explanation_pt": "Pequenos sacos de ar nos pulmões onde ocorrem trocas gasosas com o sangue.",
    "explanation_ru": "Мелкие пузырьки в лёгких. Здесь газы переходят между воздухом и кровью."
  },
  "science.trocas-gasosas": {
    "pt": "Trocas gasosas",
    "ru": "Газообмен",
    "explanation_pt": "Passagem de gases entre dois meios, como entre o ar e o sangue.",
    "explanation_ru": "Переход газов из одной среды в другую, например из воздуха в кровь."
  },
  "science.ar-inspirado": {
    "pt": "Ar inspirado",
    "ru": "Вдыхаемый воздух",
    "explanation_pt": "Ar que entra nas vias respiratórias durante a inspiração.",
    "explanation_ru": "Воздух, который поступает в дыхательные пути при вдохе."
  },
  "science.ar-expirado": {
    "pt": "Ar expirado",
    "ru": "Выдыхаемый воздух",
    "explanation_pt": "Ar que sai das vias respiratórias durante a expiração.",
    "explanation_ru": "Воздух, который выходит из дыхательных путей при выдохе."
  },
  "science.oxigenio": {
    "pt": "Oxigénio",
    "ru": "Кислород",
    "explanation_pt": "Gás do ar utilizado pelas células na respiração celular aeróbia.",
    "explanation_ru": "Газ из воздуха, который клетки используют, чтобы получать энергию из питательных веществ."
  },
  "science.dioxido-carbono": {
    "pt": "Dióxido de carbono",
    "ru": "Углекислый газ",
    "explanation_pt": "Gás produzido na respiração celular aeróbia e libertado para o exterior na expiração.",
    "explanation_ru": "Газ, который образуется при клеточном дыхании и выходит из организма при выдохе."
  },
  "science.azoto": {
    "pt": "Azoto",
    "ru": "Азот",
    "explanation_pt": "Gás mais abundante no ar atmosférico, cuja proporção muda pouco durante a respiração.",
    "explanation_ru": "Газ, которого в воздухе больше всего. Его доля при вдохе и выдохе почти не меняется."
  },
  "science.branquias": {
    "pt": "Brânquias",
    "ru": "Жабры",
    "explanation_pt": "Órgãos que permitem trocas gasosas com a água em muitos animais aquáticos.",
    "explanation_ru": "Органы, через которые водные животные получают растворённый в воде кислород."
  },
  "science.pulmoes": {
    "pt": "Pulmões",
    "ru": "Лёгкие",
    "explanation_pt": "Órgãos respiratórios onde ocorrem trocas gasosas entre o ar e o sangue nos mamíferos.",
    "explanation_ru": "Органы, где кислород переходит из воздуха в кровь, а углекислый газ выходит из крови в воздух."
  },
  "science.oxigenio-dissolvido": {
    "pt": "Oxigénio dissolvido",
    "ru": "Растворённый кислород",
    "explanation_pt": "Oxigénio presente na água em forma dissolvida.",
    "explanation_ru": "Кислород, который растворён в воде и который рыбы могут получать через жабры."
  },
  "science.capilares": {
    "pt": "Capilares sanguíneos",
    "ru": "Кровеносные капилляры",
    "explanation_pt": "Vasos sanguíneos muito finos onde se fazem trocas de substâncias.",
    "explanation_ru": "Очень тонкие сосуды, через стенки которых могут переходить газы и другие вещества."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.02.01": {
    "title": "Respiração externa e respiração celular",
    "url": "#aula/6/ciencias/respiracao-externa-e-celular-07",
    "terms": [
      "science.respiracao-externa",
      "science.respiracao-celular",
      "science.ventilacao",
      "science.alveolos",
      "science.trocas-gasosas",
      "science.glicose"
    ]
  },
  "CN6.02.02": {
    "title": "O que muda no ar que respiramos?",
    "url": "#aula/6/ciencias/ar-inspirado-e-expirado-08",
    "terms": [
      "science.ar-inspirado",
      "science.ar-expirado",
      "science.oxigenio",
      "science.dioxido-carbono",
      "science.azoto",
      "science.respiracao-celular"
    ]
  },
  "CN6.02.03": {
    "title": "Brânquias e pulmões",
    "url": "#aula/6/ciencias/branquias-e-pulmoes-09",
    "terms": [
      "science.branquias",
      "science.pulmoes",
      "science.oxigenio-dissolvido",
      "science.capilares",
      "science.alveolos",
      "science.trocas-gasosas"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.02.04",
    "slug": "ventilacao-pulmonar-10",
    "title": "Como entra e sai o ar dos pulmões?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=14",
      "target": "Órgãos respiratórios e mecanismo de ventilação pulmonar"
    }
  },
  {
    "id": "CN6.02.05",
    "slug": "trocas-gasosas-alveolos-tecidos-11",
    "title": "Trocas gasosas nos pulmões e nos tecidos",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=14",
      "target": "Comparar as trocas nos alvéolos e nos tecidos"
    }
  },
  {
    "id": "CN6.02.06",
    "slug": "constituintes-do-sangue-12",
    "title": "De que é feito o sangue?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=14",
      "target": "Relacionar os constituintes do sangue com as respetivas funções"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.traqueia": {
    "pt": "Traqueia",
    "ru": "Трахея",
    "explanation_pt": "Tubo que conduz o ar da laringe aos brônquios.",
    "explanation_ru": "Трубка, по которой воздух идёт от гортани к бронхам."
  },
  "science.bronquios": {
    "pt": "Brônquios",
    "ru": "Бронхи",
    "explanation_pt": "Ramos da traqueia que conduzem o ar para os pulmões.",
    "explanation_ru": "Две ветви трахеи, по которым воздух поступает в лёгкие."
  },
  "science.bronquiolos": {
    "pt": "Bronquíolos",
    "ru": "Бронхиолы",
    "explanation_pt": "Pequenas ramificações das vias respiratórias dentro dos pulmões.",
    "explanation_ru": "Мелкие ветви дыхательных путей внутри лёгких."
  },
  "science.diafragma": {
    "pt": "Diafragma",
    "ru": "Диафрагма",
    "explanation_pt": "Músculo que separa a cavidade torácica da abdominal e participa na ventilação.",
    "explanation_ru": "Мышца между грудной и брюшной полостями. Она двигается при вдохе и выдохе."
  },
  "science.inspiracao": {
    "pt": "Inspiração",
    "ru": "Вдох",
    "explanation_pt": "Entrada de ar nos pulmões.",
    "explanation_ru": "Поступление воздуха в лёгкие."
  },
  "science.expiracao": {
    "pt": "Expiração",
    "ru": "Выдох",
    "explanation_pt": "Saída de ar dos pulmões.",
    "explanation_ru": "Выход воздуха из лёгких."
  },
  "science.hematose-pulmonar": {
    "pt": "Hematose pulmonar",
    "ru": "Газообмен в лёгких",
    "explanation_pt": "Trocas de oxigénio e dióxido de carbono entre o ar alveolar e o sangue.",
    "explanation_ru": "Переход кислорода из альвеол в кровь и углекислого газа из крови в альвеолы."
  },
  "science.tecidos": {
    "pt": "Tecidos",
    "ru": "Ткани",
    "explanation_pt": "Conjuntos organizados de células que desempenham funções no organismo.",
    "explanation_ru": "Группы клеток, которые вместе выполняют определённую работу. Например, мышечная ткань сокращается."
  },
  "science.plasma": {
    "pt": "Plasma sanguíneo",
    "ru": "Плазма крови",
    "explanation_pt": "Parte líquida do sangue, que transporta substâncias dissolvidas.",
    "explanation_ru": "Жидкая часть крови, в которой переносятся растворённые вещества."
  },
  "science.globulos-vermelhos": {
    "pt": "Glóbulos vermelhos",
    "ru": "Эритроциты",
    "explanation_pt": "Células sanguíneas com hemoglobina que transportam oxigénio.",
    "explanation_ru": "Клетки крови, которые переносят кислород с помощью гемоглобина."
  },
  "science.globulos-brancos": {
    "pt": "Glóbulos brancos",
    "ru": "Лейкоциты",
    "explanation_pt": "Células sanguíneas que participam na defesa do organismo.",
    "explanation_ru": "Клетки крови, которые участвуют в защите организма."
  },
  "science.plaquetas": {
    "pt": "Plaquetas",
    "ru": "Тромбоциты",
    "explanation_pt": "Fragmentos celulares que ajudam a travar hemorragias.",
    "explanation_ru": "Мелкие фрагменты клеток, которые помогают остановить кровотечение."
  },
  "science.hemoglobina": {
    "pt": "Hemoglobina",
    "ru": "Гемоглобин",
    "explanation_pt": "Proteína dos glóbulos vermelhos que se liga ao oxigénio.",
    "explanation_ru": "Белок эритроцитов, который связывает кислород."
  },
  "science.coagulo": {
    "pt": "Coágulo",
    "ru": "Кровяной сгусток",
    "explanation_pt": "Massa que se forma quando o sangue coagula, ajudando a estancar a perda de sangue.",
    "explanation_ru": "Сгусток, который образуется при свёртывании крови и помогает остановить кровотечение."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.02.04": {
    "title": "Como entra e sai o ar dos pulmões?",
    "url": "#aula/6/ciencias/ventilacao-pulmonar-10",
    "terms": [
      "science.traqueia",
      "science.bronquios",
      "science.bronquiolos",
      "science.diafragma",
      "science.inspiracao",
      "science.expiracao",
      "science.ventilacao",
      "science.alveolos"
    ]
  },
  "CN6.02.05": {
    "title": "Trocas gasosas nos pulmões e nos tecidos",
    "url": "#aula/6/ciencias/trocas-gasosas-alveolos-tecidos-11",
    "terms": [
      "science.hematose-pulmonar",
      "science.tecidos",
      "science.alveolos",
      "science.capilares",
      "science.trocas-gasosas",
      "science.oxigenio",
      "science.dioxido-carbono"
    ]
  },
  "CN6.02.06": {
    "title": "De que é feito o sangue?",
    "url": "#aula/6/ciencias/constituintes-do-sangue-12",
    "terms": [
      "science.plasma",
      "science.globulos-vermelhos",
      "science.globulos-brancos",
      "science.plaquetas",
      "science.hemoglobina",
      "science.coagulo"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.03.01",
    "slug": "coracao-e-ciclo-cardiaco-13",
    "title": "O coração e o ciclo cardíaco",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=14",
      "target": "Estruturas do coração dos mamíferos e fases do ciclo cardíaco"
    }
  },
  {
    "id": "CN6.03.02",
    "slug": "arterias-veias-e-capilares-14",
    "title": "Artérias, veias e capilares",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=14",
      "target": "Estrutura, sentido do fluxo e função dos vasos sanguíneos"
    }
  },
  {
    "id": "CN6.03.03",
    "slug": "circulacao-pulmonar-e-sistemica-15",
    "title": "Circulação pulmonar e sistémica",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=14",
      "target": "Percurso do sangue e conteúdo de oxigénio nos dois circuitos"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.auriculas": {
    "pt": "Aurículas",
    "ru": "Предсердия",
    "explanation_pt": "Cavidades superiores do coração que recebem sangue das veias.",
    "explanation_ru": "Верхние камеры сердца. В них поступает кровь из вен."
  },
  "science.ventriculos": {
    "pt": "Ventrículos",
    "ru": "Желудочки сердца",
    "explanation_pt": "Cavidades inferiores que impulsionam o sangue para as artérias.",
    "explanation_ru": "Нижние камеры сердца. Они выталкивают кровь в артерии."
  },
  "science.septo-cardiaco": {
    "pt": "Septo cardíaco",
    "ru": "Перегородка сердца",
    "explanation_pt": "Parede que separa os lados direito e esquerdo do coração.",
    "explanation_ru": "Стенка между правой и левой половинами сердца."
  },
  "science.valvulas-cardiacas": {
    "pt": "Válvulas cardíacas",
    "ru": "Клапаны сердца",
    "explanation_pt": "Estruturas que regulam a passagem do sangue e impedem o seu refluxo.",
    "explanation_ru": "Пропускают кровь вперёд и закрываются, чтобы она не текла обратно."
  },
  "science.sistole": {
    "pt": "Sístole",
    "ru": "Систола",
    "explanation_pt": "Fase de contração de uma cavidade do coração.",
    "explanation_ru": "Фаза, в которой камера сердца сокращается."
  },
  "science.diastole": {
    "pt": "Diástole",
    "ru": "Диастола",
    "explanation_pt": "Fase de relaxamento de uma cavidade do coração.",
    "explanation_ru": "Фаза, в которой камера сердца расслабляется и может наполняться кровью."
  },
  "science.ciclo-cardiaco": {
    "pt": "Ciclo cardíaco",
    "ru": "Сердечный цикл",
    "explanation_pt": "Sequência de contrações e relaxamentos que se repete em cada batimento.",
    "explanation_ru": "Последовательность сокращений и расслаблений камер сердца за одно сердцебиение."
  },
  "science.arteria": {
    "pt": "Artéria",
    "ru": "Артерия",
    "explanation_pt": "Vaso sanguíneo que conduz sangue para fora do coração.",
    "explanation_ru": "Сосуд, по которому кровь движется от сердца."
  },
  "science.veia": {
    "pt": "Veia",
    "ru": "Вена",
    "explanation_pt": "Vaso sanguíneo que conduz sangue de volta ao coração.",
    "explanation_ru": "Сосуд, по которому кровь возвращается к сердцу."
  },
  "science.vaso-sanguineo": {
    "pt": "Vaso sanguíneo",
    "ru": "Кровеносный сосуд",
    "explanation_pt": "Canal por onde circula o sangue.",
    "explanation_ru": "Трубка в организме, по которой течёт кровь."
  },
  "science.circulacao-pulmonar": {
    "pt": "Circulação pulmonar",
    "ru": "Малый круг кровообращения",
    "explanation_pt": "Percurso do sangue do ventrículo direito aos pulmões e destes à aurícula esquerda.",
    "explanation_ru": "Кровь идёт из правого желудочка в лёгкие, а затем в левое предсердие."
  },
  "science.circulacao-sistemica": {
    "pt": "Circulação sistémica",
    "ru": "Большой круг кровообращения",
    "explanation_pt": "Percurso do sangue do ventrículo esquerdo aos tecidos do corpo e destes à aurícula direita.",
    "explanation_ru": "Кровь идёт из левого желудочка к тканям тела, а затем в правое предсердие."
  },
  "science.aorta": {
    "pt": "Aorta",
    "ru": "Аорта",
    "explanation_pt": "Artéria principal que leva sangue do ventrículo esquerdo à circulação sistémica.",
    "explanation_ru": "Главная артерия, по которой кровь выходит из левого желудочка к органам и тканям."
  },
  "science.veias-cavas": {
    "pt": "Veias cavas",
    "ru": "Полые вены",
    "explanation_pt": "Duas grandes veias que trazem sangue do corpo à aurícula direita.",
    "explanation_ru": "Две крупные вены, по которым кровь от тела поступает в правое предсердие."
  },
  "science.sangue-arterial": {
    "pt": "Sangue arterial",
    "ru": "Артериальная кровь",
    "explanation_pt": "Sangue com teor relativamente elevado de oxigénio.",
    "explanation_ru": "Кровь, в которой относительно много кислорода."
  },
  "science.sangue-venoso": {
    "pt": "Sangue venoso",
    "ru": "Венозная кровь",
    "explanation_pt": "Sangue com teor relativamente baixo de oxigénio.",
    "explanation_ru": "Кровь, в которой относительно мало кислорода."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.03.01": {
    "title": "O coração e o ciclo cardíaco",
    "url": "#aula/6/ciencias/coracao-e-ciclo-cardiaco-13",
    "terms": [
      "science.auriculas",
      "science.ventriculos",
      "science.septo-cardiaco",
      "science.valvulas-cardiacas",
      "science.sistole",
      "science.diastole",
      "science.ciclo-cardiaco"
    ]
  },
  "CN6.03.02": {
    "title": "Artérias, veias e capilares",
    "url": "#aula/6/ciencias/arterias-veias-e-capilares-14",
    "terms": [
      "science.arteria",
      "science.veia",
      "science.vaso-sanguineo",
      "science.capilares",
      "science.trocas-gasosas"
    ]
  },
  "CN6.03.03": {
    "title": "Circulação pulmonar e sistémica",
    "url": "#aula/6/ciencias/circulacao-pulmonar-e-sistemica-15",
    "terms": [
      "science.circulacao-pulmonar",
      "science.circulacao-sistemica",
      "science.aorta",
      "science.veias-cavas",
      "science.sangue-arterial",
      "science.sangue-venoso",
      "science.arteria",
      "science.veia",
      "science.capilares"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.04.01",
    "slug": "funcao-excretora-16",
    "title": "Porque precisamos de eliminar resíduos?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=15",
      "target": "Explicar a função excretora"
    }
  },
  {
    "id": "CN6.04.02",
    "slug": "pele-glandulas-e-suor-17",
    "title": "A pele e o suor",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=15",
      "target": "Estrutura da pele, formação do suor e função excretora"
    }
  },
  {
    "id": "CN6.04.03",
    "slug": "sistema-urinario-18",
    "title": "Dos rins à bexiga: o sistema urinário",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=15",
      "target": "Órgãos urinários e formação e composição da urina"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.excrecao": {
    "pt": "Excreção",
    "ru": "Выделение",
    "explanation_pt": "Eliminação de resíduos produzidos pela atividade das células e de substâncias em excesso.",
    "explanation_ru": "Организм выводит продукты работы клеток и лишние вещества, например избыток воды и солей."
  },
  "science.ureia": {
    "pt": "Ureia",
    "ru": "Мочевина",
    "explanation_pt": "Substância formada no fígado durante o processamento de resíduos relacionados com os aminoácidos e eliminada sobretudo na urina.",
    "explanation_ru": "Вещество образуется в печени, а выводится в основном с мочой."
  },
  "science.residuos-metabolicos": {
    "pt": "Resíduos metabólicos",
    "ru": "Продукты обмена веществ",
    "explanation_pt": "Substâncias produzidas pela atividade das células que o organismo precisa de eliminar.",
    "explanation_ru": "Вещества, которые образуются при работе клеток и должны выводиться из организма."
  },
  "science.epiderme": {
    "pt": "Epiderme",
    "ru": "Эпидермис",
    "explanation_pt": "Camada mais externa da pele, com função de barreira.",
    "explanation_ru": "Наружный слой кожи, который служит защитным барьером."
  },
  "science.derme": {
    "pt": "Derme",
    "ru": "Дерма",
    "explanation_pt": "Camada da pele sob a epiderme, onde existem vasos e glândulas.",
    "explanation_ru": "Слой кожи под эпидермисом. В нём находятся сосуды и железы."
  },
  "science.glandulas-sudoriparas": {
    "pt": "Glândulas sudoríparas",
    "ru": "Потовые железы",
    "explanation_pt": "Glândulas da pele que produzem suor.",
    "explanation_ru": "Железы в коже, которые образуют пот."
  },
  "science.suor": {
    "pt": "Suor",
    "ru": "Пот",
    "explanation_pt": "Líquido produzido pelas glândulas sudoríparas, constituído sobretudo por água e com sais dissolvidos.",
    "explanation_ru": "Жидкость, которую образуют потовые железы. В ней в основном вода и немного солей."
  },
  "science.evaporacao": {
    "pt": "Evaporação",
    "ru": "Испарение",
    "explanation_pt": "Passagem de um líquido ao estado gasoso pela sua superfície.",
    "explanation_ru": "Переход жидкости в газ с её поверхности. Например, вода в составе пота становится паром."
  },
  "science.rins": {
    "pt": "Rins",
    "ru": "Почки",
    "explanation_pt": "Órgãos que formam a urina e ajudam a regular a água e os sais no organismo.",
    "explanation_ru": "Органы, которые образуют мочу и регулируют количество воды и солей в организме."
  },
  "science.ureteres": {
    "pt": "Ureteres",
    "ru": "Мочеточники",
    "explanation_pt": "Tubos que conduzem a urina dos rins até à bexiga.",
    "explanation_ru": "Трубки, по которым моча идёт от почек к мочевому пузырю."
  },
  "science.bexiga": {
    "pt": "Bexiga",
    "ru": "Мочевой пузырь",
    "explanation_pt": "Órgão que armazena temporariamente a urina.",
    "explanation_ru": "Орган, в котором моча временно накапливается."
  },
  "science.uretra": {
    "pt": "Uretra",
    "ru": "Мочеиспускательный канал",
    "explanation_pt": "Canal que conduz a urina da bexiga até ao exterior.",
    "explanation_ru": "Канал, по которому моча выходит из мочевого пузыря наружу."
  },
  "science.urina": {
    "pt": "Urina",
    "ru": "Моча",
    "explanation_pt": "Líquido formado nos rins que contém água, ureia, sais e outras substâncias.",
    "explanation_ru": "Жидкость, которая образуется в почках. Содержит воду, мочевину, соли и другие вещества."
  },
  "science.filtracao-renal": {
    "pt": "Filtração renal",
    "ru": "Почечная фильтрация",
    "explanation_pt": "Passagem de parte da água e de substâncias pequenas do sangue para o líquido que será processado nos rins.",
    "explanation_ru": "Часть воды и мелких растворённых веществ переходит из крови в жидкость, из которой затем образуется моча."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.04.01": {
    "title": "Porque precisamos de eliminar resíduos?",
    "url": "#aula/6/ciencias/funcao-excretora-16",
    "terms": [
      "science.excrecao",
      "science.ureia",
      "science.residuos-metabolicos",
      "science.dioxido-carbono",
      "science.pulmoes"
    ]
  },
  "CN6.04.02": {
    "title": "A pele e o suor",
    "url": "#aula/6/ciencias/pele-glandulas-e-suor-17",
    "terms": [
      "science.epiderme",
      "science.derme",
      "science.glandulas-sudoriparas",
      "science.suor",
      "science.evaporacao",
      "science.ureia"
    ]
  },
  "CN6.04.03": {
    "title": "Dos rins à bexiga: o sistema urinário",
    "url": "#aula/6/ciencias/sistema-urinario-18",
    "terms": [
      "science.rins",
      "science.ureteres",
      "science.bexiga",
      "science.uretra",
      "science.urina",
      "science.filtracao-renal",
      "science.ureia",
      "science.excrecao"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.05.01",
    "slug": "fotossintese-e-respiracao-19",
    "title": "Fotossíntese e respiração celular",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=15",
      "target": "Relacionar a fotossíntese com a nutrição e a respiração celular"
    }
  },
  {
    "id": "CN6.05.02",
    "slug": "luz-e-fotossintese-20",
    "title": "Como testar o efeito da luz na fotossíntese?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=15",
      "target": "Interpretar uma experiência sobre fatores da fotossíntese"
    }
  },
  {
    "id": "CN6.05.03",
    "slug": "floresta-autoctone-21",
    "title": "Porque proteger a floresta autóctone?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=15",
      "target": "Relacionar plantas, biodiversidade e conservação da floresta autóctone"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.fotossintese": {
    "pt": "Fotossíntese",
    "ru": "Фотосинтез",
    "explanation_pt": "Processo em que a planta usa energia luminosa para produzir açúcares a partir de água e dióxido de carbono, libertando oxigénio.",
    "explanation_ru": "Растение использует энергию света, чтобы образовать сахара из воды и углекислого газа. При этом выделяется кислород."
  },
  "science.clorofila": {
    "pt": "Clorofila",
    "ru": "Хлорофилл",
    "explanation_pt": "Pigmento verde que absorve energia luminosa para a fotossíntese.",
    "explanation_ru": "Зелёный пигмент, который поглощает свет для фотосинтеза."
  },
  "science.cloroplastos": {
    "pt": "Cloroplastos",
    "ru": "Хлоропласты",
    "explanation_pt": "Estruturas das células vegetais onde ocorre a fotossíntese.",
    "explanation_ru": "Части растительной клетки, в которых происходит фотосинтез."
  },
  "science.estomas": {
    "pt": "Estomas",
    "ru": "Устьица",
    "explanation_pt": "Pequenas aberturas, sobretudo nas folhas, que permitem trocas gasosas.",
    "explanation_ru": "Мелкие отверстия, в основном на листьях, через которые растение обменивается газами со средой."
  },
  "science.amido": {
    "pt": "Amido",
    "ru": "Крахмал",
    "explanation_pt": "Substância que muitas plantas produzem a partir de açúcares e usam como reserva.",
    "explanation_ru": "Вещество, которое многие растения образуют из сахаров и хранят про запас."
  },
  "science.intensidade-luminosa": {
    "pt": "Intensidade da luz",
    "ru": "Интенсивность света",
    "explanation_pt": "Medida de quão forte é a iluminação num local.",
    "explanation_ru": "Показывает, насколько ярко освещено место, например поверхность листа."
  },
  "science.variavel-experimental": {
    "pt": "Variável experimental",
    "ru": "Переменная в опыте",
    "explanation_pt": "Fator que pode mudar, ser medido ou ser mantido constante numa experiência.",
    "explanation_ru": "Условие опыта, которое можно менять, измерять или сохранять одинаковым."
  },
  "science.indicador-indireto": {
    "pt": "Indicador indireto",
    "ru": "Косвенный показатель",
    "explanation_pt": "Observação ou medida que dá pistas sobre um processo sem o medir diretamente.",
    "explanation_ru": "Наблюдение, по которому судят о процессе, хотя сам процесс напрямую не измеряют."
  },
  "science.especie-autoctone": {
    "pt": "Espécie autóctone",
    "ru": "Местный вид",
    "explanation_pt": "Espécie que ocorre naturalmente na região em causa.",
    "explanation_ru": "Вид, который естественно встречается в данной местности."
  },
  "science.floresta-autoctone": {
    "pt": "Floresta autóctone",
    "ru": "Лес из местных видов",
    "explanation_pt": "Floresta formada predominantemente por espécies que ocorrem naturalmente na região.",
    "explanation_ru": "Лес, в котором преобладают виды, естественно встречающиеся в этой местности."
  },
  "science.biodiversidade": {
    "pt": "Biodiversidade",
    "ru": "Биоразнообразие",
    "explanation_pt": "Variedade de seres vivos e dos ecossistemas em que vivem.",
    "explanation_ru": "Разнообразие живых организмов и экосистем, в которых они живут."
  },
  "science.regeneracao-natural": {
    "pt": "Regeneração natural",
    "ru": "Естественное восстановление",
    "explanation_pt": "Recuperação da vegetação por processos como a germinação de sementes ou o rebentamento de plantas presentes no local.",
    "explanation_ru": "Растительность восстанавливается сама, например из семян или новых побегов сохранившихся растений."
  },
  "science.produtor": {
    "pt": "Produtor",
    "ru": "Производитель органических веществ",
    "explanation_pt": "Organismo que produz matéria orgânica a partir de substâncias inorgânicas, como uma planta por fotossíntese.",
    "explanation_ru": "Организм, который создаёт органические вещества из неорганических. Например, растение образует сахара при фотосинтезе."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.05.01": {
    "title": "Fotossíntese e respiração celular",
    "url": "#aula/6/ciencias/fotossintese-e-respiracao-19",
    "terms": [
      "science.fotossintese",
      "science.clorofila",
      "science.cloroplastos",
      "science.estomas",
      "science.amido",
      "science.respiracao-celular",
      "science.glicose",
      "science.dioxido-carbono",
      "science.oxigenio"
    ]
  },
  "CN6.05.02": {
    "title": "Como testar o efeito da luz na fotossíntese?",
    "url": "#aula/6/ciencias/luz-e-fotossintese-20",
    "terms": [
      "science.intensidade-luminosa",
      "science.variavel-experimental",
      "science.indicador-indireto",
      "science.fotossintese",
      "science.oxigenio"
    ]
  },
  "CN6.05.03": {
    "title": "Porque proteger a floresta autóctone?",
    "url": "#aula/6/ciencias/floresta-autoctone-21",
    "terms": [
      "science.especie-autoctone",
      "science.floresta-autoctone",
      "science.biodiversidade",
      "science.regeneracao-natural",
      "science.produtor",
      "science.fotossintese"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.06.01",
    "slug": "puberdade-22",
    "title": "Puberdade: o que muda no corpo?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=16",
      "target": "Distinguir caracteres sexuais primários e secundários"
    }
  },
  {
    "id": "CN6.06.02",
    "slug": "sistemas-reprodutores-23",
    "title": "Os sistemas reprodutores humanos",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=16",
      "target": "Relacionar órgãos dos sistemas reprodutores com as suas funções"
    }
  },
  {
    "id": "CN6.06.03",
    "slug": "ciclo-fecundacao-e-desenvolvimento-24",
    "title": "Do ciclo menstrual ao início do desenvolvimento",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=16",
      "target": "Relacionar ovulação e período fértil e explicar fecundação, nidação e anexos embrionários"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.puberdade": {
    "pt": "Puberdade",
    "ru": "Половое созревание",
    "explanation_pt": "Etapa do desenvolvimento em que ocorrem mudanças no corpo e amadurece o sistema reprodutor.",
    "explanation_ru": "Период, когда тело меняется и репродуктивная система созревает."
  },
  "science.hormonas": {
    "pt": "Hormonas",
    "ru": "Гормоны",
    "explanation_pt": "Substâncias produzidas pelo organismo que funcionam como sinais para diferentes órgãos e tecidos.",
    "explanation_ru": "Вещества, с помощью которых организм передаёт сигналы разным органам и тканям."
  },
  "science.caracteres-primarios": {
    "pt": "Caracteres sexuais primários",
    "ru": "Первичные половые признаки",
    "explanation_pt": "Características relacionadas com o próprio sistema reprodutor.",
    "explanation_ru": "Признаки, связанные со строением репродуктивных органов."
  },
  "science.caracteres-secundarios": {
    "pt": "Caracteres sexuais secundários",
    "ru": "Вторичные половые признаки",
    "explanation_pt": "Características que se desenvolvem ou tornam mais visíveis na puberdade e não são órgãos reprodutores.",
    "explanation_ru": "Изменения внешних признаков тела при половом созревании, например рост волос под мышками."
  },
  "science.ovarios": {
    "pt": "Ovários",
    "ru": "Яичники",
    "explanation_pt": "Órgãos que contêm ovócitos e produzem hormonas.",
    "explanation_ru": "Органы, в которых находятся яйцеклетки и вырабатываются гормоны."
  },
  "science.testiculos": {
    "pt": "Testículos",
    "ru": "Яички",
    "explanation_pt": "Órgãos que produzem espermatozoides e hormonas.",
    "explanation_ru": "Органы, которые образуют сперматозоиды и вырабатывают гормоны."
  },
  "science.ovocito": {
    "pt": "Ovócito",
    "ru": "Яйцеклетка",
    "explanation_pt": "Célula reprodutora feminina que pode ser libertada por um ovário durante a ovulação.",
    "explanation_ru": "Женская половая клетка, которая может выйти из яичника при овуляции."
  },
  "science.espermatozoide": {
    "pt": "Espermatozoide",
    "ru": "Сперматозоид",
    "explanation_pt": "Célula reprodutora masculina produzida nos testículos.",
    "explanation_ru": "Мужская половая клетка, которая образуется в яичках."
  },
  "science.trompas-uterinas": {
    "pt": "Trompas uterinas",
    "ru": "Маточные трубы",
    "explanation_pt": "Canais que podem receber um ovócito libertado por um ovário e conduzi-lo em direção ao útero.",
    "explanation_ru": "Трубки, в одну из которых может попасть яйцеклетка после выхода из яичника."
  },
  "science.utero": {
    "pt": "Útero",
    "ru": "Матка",
    "explanation_pt": "Órgão muscular onde se pode desenvolver um embrião.",
    "explanation_ru": "Мышечный орган, в котором может развиваться эмбрион."
  },
  "science.ciclo-menstrual": {
    "pt": "Ciclo menstrual",
    "ru": "Менструальный цикл",
    "explanation_pt": "Sequência de alterações nos ovários e no útero, contada a partir do primeiro dia da menstruação.",
    "explanation_ru": "Изменения в яичниках и матке. Началом цикла считают первый день менструации."
  },
  "science.ovulacao": {
    "pt": "Ovulação",
    "ru": "Овуляция",
    "explanation_pt": "Libertação de um ovócito por um ovário.",
    "explanation_ru": "Выход яйцеклетки из яичника."
  },
  "science.periodo-fertil": {
    "pt": "Período fértil",
    "ru": "Фертильный период",
    "explanation_pt": "Dias em torno da ovulação em que pode ocorrer fecundação.",
    "explanation_ru": "Дни вокруг овуляции, когда возможно оплодотворение."
  },
  "science.fecundacao": {
    "pt": "Fecundação",
    "ru": "Оплодотворение",
    "explanation_pt": "União de um espermatozoide com um ovócito que origina um zigoto.",
    "explanation_ru": "Слияние сперматозоида и яйцеклетки, в результате которого образуется зигота."
  },
  "science.endometrio": {
    "pt": "Endométrio",
    "ru": "Эндометрий",
    "explanation_pt": "Revestimento interno do útero.",
    "explanation_ru": "Внутренняя оболочка матки."
  },
  "science.nidacao": {
    "pt": "Nidação",
    "ru": "Имплантация",
    "explanation_pt": "Implantação do embrião no revestimento interno do útero.",
    "explanation_ru": "Прикрепление развивающегося эмбриона к внутренней оболочке матки."
  },
  "science.placenta": {
    "pt": "Placenta",
    "ru": "Плацента",
    "explanation_pt": "Órgão temporário que permite trocas entre a circulação da pessoa grávida e a do embrião ou feto.",
    "explanation_ru": "Временный орган, через который происходит обмен веществами между организмом беременной и эмбрионом или плодом."
  },
  "science.cordao-umbilical": {
    "pt": "Cordão umbilical",
    "ru": "Пуповина",
    "explanation_pt": "Estrutura que liga o embrião ou feto à placenta.",
    "explanation_ru": "Соединяет эмбрион или плод с плацентой."
  },
  "science.saco-amniotico": {
    "pt": "Saco amniótico",
    "ru": "Амниотический мешок",
    "explanation_pt": "Membranas que envolvem o embrião ou feto e contêm líquido amniótico.",
    "explanation_ru": "Оболочки, окружающие эмбрион или плод. Внутри находится околоплодная жидкость."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.06.01": {
    "title": "Puberdade: o que muda no corpo?",
    "url": "#aula/6/ciencias/puberdade-22",
    "terms": [
      "science.puberdade",
      "science.hormonas",
      "science.caracteres-primarios",
      "science.caracteres-secundarios"
    ]
  },
  "CN6.06.02": {
    "title": "Os sistemas reprodutores humanos",
    "url": "#aula/6/ciencias/sistemas-reprodutores-23",
    "terms": [
      "science.ovarios",
      "science.testiculos",
      "science.ovocito",
      "science.espermatozoide",
      "science.trompas-uterinas",
      "science.utero",
      "science.hormonas",
      "science.uretra"
    ]
  },
  "CN6.06.03": {
    "title": "Do ciclo menstrual ao início do desenvolvimento",
    "url": "#aula/6/ciencias/ciclo-fecundacao-e-desenvolvimento-24",
    "terms": [
      "science.ciclo-menstrual",
      "science.ovulacao",
      "science.periodo-fertil",
      "science.fecundacao",
      "science.endometrio",
      "science.nidacao",
      "science.placenta",
      "science.cordao-umbilical",
      "science.saco-amniotico",
      "science.ovocito",
      "science.espermatozoide",
      "science.trompas-uterinas",
      "science.utero"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.07.01",
    "slug": "flor-e-polinizacao-25",
    "title": "Da flor à polinização",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=16",
      "target": "Identificar partes da flor e relacionar agentes de polinização com o transporte do pólen"
    }
  },
  {
    "id": "CN6.07.02",
    "slug": "dispersao-de-sementes-26",
    "title": "Como viajam as sementes?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=16",
      "target": "Explicar a dispersão das sementes e as suas vantagens"
    }
  },
  {
    "id": "CN6.07.03",
    "slug": "germinacao-de-sementes-27",
    "title": "O que precisa uma semente para germinar?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=16",
      "target": "Relacionar a germinação com água, oxigénio e temperatura adequada"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.sepalas": {
    "pt": "Sépalas",
    "ru": "Чашелистики",
    "explanation_pt": "Peças florais que geralmente protegem o botão floral.",
    "explanation_ru": "Части цветка, которые обычно защищают бутон до раскрытия."
  },
  "science.petalas": {
    "pt": "Pétalas",
    "ru": "Лепестки",
    "explanation_pt": "Peças florais que podem atrair polinizadores pela cor, forma ou outros sinais.",
    "explanation_ru": "Части цветка, которые могут привлекать опылителей, например цветом или формой."
  },
  "science.estames": {
    "pt": "Estames",
    "ru": "Тычинки",
    "explanation_pt": "Órgãos da flor cujas anteras produzem pólen.",
    "explanation_ru": "Органы цветка, в пыльниках которых образуется пыльца."
  },
  "science.pistilo": {
    "pt": "Pistilo",
    "ru": "Пестик",
    "explanation_pt": "Estrutura reprodutora da flor constituída por estigma, estilete e ovário.",
    "explanation_ru": "Орган цветка, состоящий из рыльца, столбика и завязи."
  },
  "science.estigma": {
    "pt": "Estigma",
    "ru": "Рыльце пестика",
    "explanation_pt": "Parte do pistilo que recebe o pólen.",
    "explanation_ru": "Часть пестика, на которую попадает пыльца."
  },
  "science.polen": {
    "pt": "Pólen",
    "ru": "Пыльца",
    "explanation_pt": "Conjunto de grãos produzidos nas anteras e envolvidos na reprodução da planta.",
    "explanation_ru": "Мелкие зёрна, которые образуются в пыльниках и участвуют в размножении растения."
  },
  "science.polinizacao": {
    "pt": "Polinização",
    "ru": "Опыление",
    "explanation_pt": "Transferência de grãos de pólen da antera para o estigma.",
    "explanation_ru": "Перенос пыльцы с пыльника на рыльце пестика."
  },
  "science.dispersao-sementes": {
    "pt": "Dispersão de sementes",
    "ru": "Распространение семян",
    "explanation_pt": "Transporte de sementes para outros locais, por agentes como o vento, a água ou os animais.",
    "explanation_ru": "Перенос семян в другие места, например ветром, водой или животными."
  },
  "science.fruto": {
    "pt": "Fruto",
    "ru": "Плод",
    "explanation_pt": "Estrutura que geralmente se desenvolve a partir do ovário da flor e protege sementes.",
    "explanation_ru": "Часть растения, которая обычно образуется из завязи цветка и защищает семена."
  },
  "science.semente": {
    "pt": "Semente",
    "ru": "Семя",
    "explanation_pt": "Estrutura que contém o embrião da planta e pode germinar em condições adequadas.",
    "explanation_ru": "В семени находится зародыш растения. При подходящих условиях семя может прорасти."
  },
  "science.competicao": {
    "pt": "Competição",
    "ru": "Конкуренция",
    "explanation_pt": "Disputa por recursos limitados como água, luz ou espaço.",
    "explanation_ru": "Ситуация, когда растениям или другим организмам нужны одни и те же ограниченные ресурсы."
  },
  "science.germinacao": {
    "pt": "Germinação",
    "ru": "Прорастание",
    "explanation_pt": "Início do crescimento do embrião de uma semente.",
    "explanation_ru": "Начало роста зародыша внутри семени."
  },
  "science.radicula": {
    "pt": "Radícula",
    "ru": "Зародышевый корешок",
    "explanation_pt": "Estrutura do embrião que dá origem à primeira raiz.",
    "explanation_ru": "Часть зародыша, из которой развивается первый корень."
  },
  "science.plantula": {
    "pt": "Plântula",
    "ru": "Проросток",
    "explanation_pt": "Planta jovem que resulta da germinação de uma semente.",
    "explanation_ru": "Молодое растение, которое развивается из проросшего семени."
  },
  "science.reservas-semente": {
    "pt": "Reservas da semente",
    "ru": "Запас питательных веществ семени",
    "explanation_pt": "Substâncias armazenadas na semente que alimentam a plântula no início do crescimento.",
    "explanation_ru": "Вещества, запасённые в семени. Сначала проросток растёт за их счёт."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.07.01": {
    "title": "Da flor à polinização",
    "url": "#aula/6/ciencias/flor-e-polinizacao-25",
    "terms": [
      "science.sepalas",
      "science.petalas",
      "science.estames",
      "science.pistilo",
      "science.estigma",
      "science.polen",
      "science.polinizacao"
    ]
  },
  "CN6.07.02": {
    "title": "Como viajam as sementes?",
    "url": "#aula/6/ciencias/dispersao-de-sementes-26",
    "terms": [
      "science.dispersao-sementes",
      "science.fruto",
      "science.semente",
      "science.competicao"
    ]
  },
  "CN6.07.03": {
    "title": "O que precisa uma semente para germinar?",
    "url": "#aula/6/ciencias/germinacao-de-sementes-27",
    "terms": [
      "science.germinacao",
      "science.radicula",
      "science.plantula",
      "science.reservas-semente",
      "science.semente",
      "science.oxigenio"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.08.01",
    "slug": "microscopio-e-mundo-invisivel-28",
    "title": "O microscópio e o mundo invisível",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=16",
      "target": "Explicar como a evolução do microscópio permitiu novas observações"
    }
  },
  {
    "id": "CN6.08.02",
    "slug": "microrganismos-e-microbiota-29",
    "title": "Microrganismos: diversidade e microbiota",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=16",
      "target": "Distinguir grupos de microrganismos e comparar comensais e patogénicos"
    }
  },
  {
    "id": "CN6.08.03",
    "slug": "barreiras-naturais-e-higiene-30",
    "title": "Como se protege o organismo?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=17",
      "target": "Relacionar as barreiras naturais e os hábitos de higiene com a prevenção de infeções"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.microscopio-otico": {
    "pt": "Microscópio ótico",
    "ru": "Световой микроскоп",
    "explanation_pt": "Instrumento que usa luz e lentes para observar objetos muito pequenos.",
    "explanation_ru": "Прибор, который использует свет и линзы, чтобы рассмотреть очень мелкие объекты."
  },
  "science.microscopio-eletronico": {
    "pt": "Microscópio eletrónico",
    "ru": "Электронный микроскоп",
    "explanation_pt": "Instrumento que usa eletrões para produzir imagens com elevada resolução.",
    "explanation_ru": "Прибор, который использует электроны, чтобы получить изображение с очень мелкими деталями."
  },
  "science.ampliacao": {
    "pt": "Ampliação",
    "ru": "Увеличение",
    "explanation_pt": "Relação entre o tamanho aparente da imagem e o tamanho do objeto.",
    "explanation_ru": "Показывает, во сколько раз изображение кажется больше объекта."
  },
  "science.resolucao-microscopio": {
    "pt": "Resolução",
    "ru": "Разрешение микроскопа",
    "explanation_pt": "Capacidade de distinguir dois pormenores próximos como separados.",
    "explanation_ru": "Способность прибора показать две близкие детали как отдельные."
  },
  "science.microrganismo": {
    "pt": "Microrganismo",
    "ru": "Микроорганизм",
    "explanation_pt": "Organismo geralmente demasiado pequeno para ser observado a olho nu.",
    "explanation_ru": "Организм, который обычно слишком мал, чтобы увидеть его без микроскопа."
  },
  "science.bacteria": {
    "pt": "Bactéria",
    "ru": "Бактерия",
    "explanation_pt": "Microrganismo unicelular sem núcleo delimitado por membrana.",
    "explanation_ru": "Одноклеточный микроорганизм, у которого нет ядра, отделённого мембраной."
  },
  "science.levedura": {
    "pt": "Levedura",
    "ru": "Дрожжи",
    "explanation_pt": "Fungo constituído por uma única célula.",
    "explanation_ru": "Одноклеточный гриб."
  },
  "science.bolor": {
    "pt": "Bolor",
    "ru": "Плесень",
    "explanation_pt": "Fungo que geralmente forma estruturas filamentosas.",
    "explanation_ru": "Гриб, который обычно растёт в виде тонких нитей."
  },
  "science.microbiota": {
    "pt": "Microbiota",
    "ru": "Микробиота",
    "explanation_pt": "Comunidade de microrganismos que vivem num determinado ambiente.",
    "explanation_ru": "Сообщество микроорганизмов в определённом месте, например на коже или в кишечнике."
  },
  "science.comensal": {
    "pt": "Comensal",
    "ru": "Комменсал",
    "explanation_pt": "Organismo que beneficia da relação sem causar prejuízo ao hospedeiro nessa situação.",
    "explanation_ru": "Организм, который получает пользу и в этих условиях не причиняет вреда хозяину."
  },
  "science.patogenico": {
    "pt": "Patogénico",
    "ru": "Патогенный",
    "explanation_pt": "Capaz de causar doença.",
    "explanation_ru": "Способный вызвать заболевание."
  },
  "science.barreira-natural": {
    "pt": "Barreira natural",
    "ru": "Естественный барьер",
    "explanation_pt": "Estrutura ou condição do organismo que dificulta a entrada ou sobrevivência de microrganismos.",
    "explanation_ru": "Защита организма, которая мешает микроорганизмам попасть внутрь или выжить."
  },
  "science.muco": {
    "pt": "Muco",
    "ru": "Слизь",
    "explanation_pt": "Secreção que, nas vias respiratórias, ajuda a reter partículas.",
    "explanation_ru": "Выделение, которое в дыхательных путях помогает задерживать частицы."
  },
  "science.cilios-respiratorios": {
    "pt": "Cílios respiratórios",
    "ru": "Реснички дыхательных путей",
    "explanation_pt": "Estruturas móveis de certas células que ajudam a deslocar o muco nas vias respiratórias.",
    "explanation_ru": "Подвижные выросты клеток, которые помогают перемещать слизь по дыхательным путям."
  },
  "science.higiene": {
    "pt": "Higiene",
    "ru": "Гигиена",
    "explanation_pt": "Conjunto de hábitos que ajudam a proteger a saúde, como lavar as mãos.",
    "explanation_ru": "Привычки, которые помогают защищать здоровье, например мытьё рук."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.08.01": {
    "title": "O microscópio e o mundo invisível",
    "url": "#aula/6/ciencias/microscopio-e-mundo-invisivel-28",
    "terms": [
      "science.microscopio-otico",
      "science.microscopio-eletronico",
      "science.ampliacao",
      "science.resolucao-microscopio"
    ]
  },
  "CN6.08.02": {
    "title": "Microrganismos: diversidade e microbiota",
    "url": "#aula/6/ciencias/microrganismos-e-microbiota-29",
    "terms": [
      "science.microrganismo",
      "science.bacteria",
      "science.levedura",
      "science.bolor",
      "science.microbiota",
      "science.comensal",
      "science.patogenico"
    ]
  },
  "CN6.08.03": {
    "title": "Como se protege o organismo?",
    "url": "#aula/6/ciencias/barreiras-naturais-e-higiene-30",
    "terms": [
      "science.barreira-natural",
      "science.muco",
      "science.cilios-respiratorios",
      "science.higiene"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.08.04",
    "slug": "conservacao-dos-alimentos-31",
    "title": "Como se conservam os alimentos?",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=17",
      "target": "Relacionar métodos de conservação com a segurança alimentar"
    }
  },
  {
    "id": "CN6.08.05",
    "slug": "imunidade-e-vacinacao-32",
    "title": "Imunidade e vacinação",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=17",
      "target": "Explicar a memória imunitária e a finalidade da vacinação"
    }
  },
  {
    "id": "CN6.08.06",
    "slug": "medicamentos-e-antibioticos-33",
    "title": "Medicamentos e antibióticos: usar com responsabilidade",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=17",
      "target": "Distinguir antibióticos e medicamentos sem receita e interpretar o seu uso responsável"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.refrigeracao": {
    "pt": "Refrigeração",
    "ru": "Охлаждение",
    "explanation_pt": "Conservação a baixa temperatura sem congelar o alimento.",
    "explanation_ru": "Хранение при низкой температуре без замораживания."
  },
  "science.congelacao": {
    "pt": "Congelação",
    "ru": "Замораживание",
    "explanation_pt": "Conservação a uma temperatura que congela parte da água do alimento.",
    "explanation_ru": "Хранение при температуре, при которой часть воды в продукте превращается в лёд."
  },
  "science.secagem": {
    "pt": "Secagem",
    "ru": "Сушка",
    "explanation_pt": "Método que reduz a quantidade de água disponível no alimento.",
    "explanation_ru": "Способ хранения, при котором в продукте становится меньше доступной воды."
  },
  "science.pasteurizacao": {
    "pt": "Pasteurização",
    "ru": "Пастеризация",
    "explanation_pt": "Tratamento térmico controlado que reduz microrganismos nocivos em alimentos.",
    "explanation_ru": "Контролируемый нагрев продукта, который уменьшает количество вредных микроорганизмов."
  },
  "science.sistema-imunitario": {
    "pt": "Sistema imunitário",
    "ru": "Иммунная система",
    "explanation_pt": "Conjunto de células, estruturas e processos que contribuem para a defesa do organismo.",
    "explanation_ru": "Клетки, органы и процессы, которые вместе защищают организм."
  },
  "science.anticorpos": {
    "pt": "Anticorpos",
    "ru": "Антитела",
    "explanation_pt": "Proteínas de defesa que se ligam a estruturas específicas reconhecidas pelo sistema imunitário.",
    "explanation_ru": "Защитные белки, которые связываются с определёнными структурами, распознанными иммунной системой."
  },
  "science.memoria-imunitaria": {
    "pt": "Memória imunitária",
    "ru": "Иммунная память",
    "explanation_pt": "Capacidade de responder mais rapidamente a um agente já reconhecido.",
    "explanation_ru": "Способность иммунной системы быстрее отвечать на уже знакомого возбудителя."
  },
  "science.vacina": {
    "pt": "Vacina",
    "ru": "Вакцина",
    "explanation_pt": "Preparação que ajuda o sistema imunitário a reconhecer um agente e a preparar uma resposta.",
    "explanation_ru": "Препарат, который помогает иммунной системе распознавать возбудителя и готовиться к встрече с ним."
  },
  "science.imunizacao": {
    "pt": "Imunização",
    "ru": "Иммунизация",
    "explanation_pt": "Processo pelo qual se adquire proteção imunitária contra uma doença.",
    "explanation_ru": "Процесс формирования иммунной защиты от заболевания."
  },
  "science.antimicrobiano": {
    "pt": "Antimicrobiano",
    "ru": "Противомикробное средство",
    "explanation_pt": "Medicamento que atua contra um tipo de agente microbiano.",
    "explanation_ru": "Лекарство, действующее против определённого вида микроорганизмов."
  },
  "science.antibiotico": {
    "pt": "Antibiótico",
    "ru": "Антибиотик",
    "explanation_pt": "Medicamento usado contra bactérias sensíveis à sua ação.",
    "explanation_ru": "Лекарство, которое действует на чувствительные к нему бактерии."
  },
  "science.resistencia-antibioticos": {
    "pt": "Resistência aos antibióticos",
    "ru": "Устойчивость к антибиотикам",
    "explanation_pt": "Capacidade de bactérias sobreviverem à ação de um antibiótico.",
    "explanation_ru": "Способность бактерий выживать под действием антибиотика."
  },
  "science.folheto-informativo": {
    "pt": "Folheto informativo",
    "ru": "Инструкция к лекарству",
    "explanation_pt": "Documento que apresenta indicações, precauções e outras informações sobre um medicamento.",
    "explanation_ru": "Документ, в котором описаны применение лекарства, ограничения и возможные нежелательные эффекты."
  },
  "science.medicamento-sem-receita": {
    "pt": "Medicamento não sujeito a receita médica",
    "ru": "Безрецептурное лекарство",
    "explanation_pt": "Medicamento que pode ser dispensado sem receita médica.",
    "explanation_ru": "Лекарство, которое можно получить без рецепта."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.08.04": {
    "title": "Como se conservam os alimentos?",
    "url": "#aula/6/ciencias/conservacao-dos-alimentos-31",
    "terms": [
      "science.refrigeracao",
      "science.congelacao",
      "science.secagem",
      "science.pasteurizacao",
      "science.rotulo",
      "science.microrganismo"
    ]
  },
  "CN6.08.05": {
    "title": "Imunidade e vacinação",
    "url": "#aula/6/ciencias/imunidade-e-vacinacao-32",
    "terms": [
      "science.sistema-imunitario",
      "science.anticorpos",
      "science.memoria-imunitaria",
      "science.vacina",
      "science.imunizacao",
      "science.barreira-natural"
    ]
  },
  "CN6.08.06": {
    "title": "Medicamentos e antibióticos: usar com responsabilidade",
    "url": "#aula/6/ciencias/medicamentos-e-antibioticos-33",
    "terms": [
      "science.antimicrobiano",
      "science.antibiotico",
      "science.resistencia-antibioticos",
      "science.folheto-informativo",
      "science.medicamento-sem-receita",
      "science.bacteria"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN6.09.01",
    "slug": "alimentacao-preparacao-e-aditivos-34",
    "title": "Alimentação equilibrada, preparação e aditivos",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=12",
      "target": "Avaliar escolhas alimentares, técnicas de preparação e funções dos aditivos"
    }
  },
  {
    "id": "CN6.09.02",
    "slug": "habitos-e-saude-digestiva-35",
    "title": "Hábitos que ajudam o sistema digestivo",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=13",
      "target": "Relacionar fibras, água e hábitos do quotidiano com o funcionamento intestinal"
    }
  },
  {
    "id": "CN6.09.03",
    "slug": "saude-respiratoria-e-cardiovascular-36",
    "title": "Cuidar dos pulmões e do coração",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=14",
      "target": "Analisar fatores de risco respiratórios e cardiovasculares e medidas de prevenção"
    }
  },
  {
    "id": "CN6.09.04",
    "slug": "cuidados-pele-e-sistema-urinario-37",
    "title": "Cuidados com a pele e o sistema urinário",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=15",
      "target": "Justificar medidas de proteção da pele e cuidados com o sistema urinário"
    }
  },
  {
    "id": "CN6.09.05",
    "slug": "simulacao-chamada-112-38",
    "title": "Emergência: simular uma chamada para o 112",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=15",
      "target": "Simular o reconhecimento de uma emergência e o acionamento do 112"
    }
  },
  {
    "id": "CN6.09.06",
    "slug": "seivas-das-plantas-39",
    "title": "Da raiz à folha: as seivas das plantas",
    "year": "6",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_ciencias_naturais.pdf#page=15",
      "target": "Relacionar as substâncias transportadas com a fotossíntese"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.aditivo-alimentar": {
    "pt": "Aditivo alimentar",
    "ru": "Пищевая добавка",
    "explanation_pt": "Substância adicionada a um alimento para cumprir uma função tecnológica.",
    "explanation_ru": "Вещество, которое добавляют в продукт с определённой целью, например чтобы он дольше хранился."
  },
  "science.conservante": {
    "pt": "Conservante",
    "ru": "Консервант",
    "explanation_pt": "Aditivo que ajuda a prolongar a conservação de um alimento.",
    "explanation_ru": "Добавка, которая помогает продукту дольше храниться."
  },
  "science.antioxidante-alimentar": {
    "pt": "Antioxidante alimentar",
    "ru": "Пищевой антиоксидант",
    "explanation_pt": "Aditivo que atrasa alterações causadas pela oxidação.",
    "explanation_ru": "Добавка, которая замедляет изменения продукта из-за окисления."
  },
  "science.contaminacao-cruzada": {
    "pt": "Contaminação cruzada",
    "ru": "Перекрёстное загрязнение",
    "explanation_pt": "Transferência de contaminantes de um alimento, objeto ou superfície para outro.",
    "explanation_ru": "Перенос загрязнений с одного продукта, предмета или поверхности на другие."
  },
  "science.fibra-alimentar": {
    "pt": "Fibra alimentar",
    "ru": "Пищевые волокна",
    "explanation_pt": "Componentes de alimentos vegetais que não são digeridos pelas enzimas humanas e ajudam o funcionamento intestinal.",
    "explanation_ru": "Компоненты растительной пищи, которые человеческие ферменты не переваривают. Они помогают работе кишечника."
  },
  "science.hidratacao": {
    "pt": "Hidratação",
    "ru": "Поддержание водного баланса",
    "explanation_pt": "Manutenção de água suficiente no organismo.",
    "explanation_ru": "Поддержание достаточного количества воды в организме."
  },
  "science.fator-de-risco": {
    "pt": "Fator de risco",
    "ru": "Фактор риска",
    "explanation_pt": "Condição ou exposição associada a uma probabilidade maior de um problema de saúde.",
    "explanation_ru": "Условие или воздействие, которое повышает вероятность проблемы со здоровьем."
  },
  "science.indice-qualidade-ar": {
    "pt": "Índice de qualidade do ar",
    "ru": "Индекс качества воздуха",
    "explanation_pt": "Indicador que resume medições de poluentes atmosféricos.",
    "explanation_ru": "Показатель, который обобщает данные об уровне загрязнения воздуха."
  },
  "science.espirometro": {
    "pt": "Espirómetro",
    "ru": "Спирометр",
    "explanation_pt": "Aparelho utilizado para medir características do ar mobilizado na respiração.",
    "explanation_ru": "Прибор, который помогает оценить, как человек выдыхает воздух."
  },
  "science.radiacao-ultravioleta": {
    "pt": "Radiação ultravioleta",
    "ru": "Ультрафиолетовое излучение",
    "explanation_pt": "Parte da radiação solar que, em excesso, pode danificar a pele.",
    "explanation_ru": "Часть солнечного излучения. При чрезмерном воздействии может повредить кожу."
  },
  "science.emergencia-medica": {
    "pt": "Emergência médica",
    "ru": "Неотложная медицинская ситуация",
    "explanation_pt": "Situação em que é necessário pedir ajuda médica imediata.",
    "explanation_ru": "Ситуация, в которой необходимо немедленно вызвать медицинскую помощь."
  },
  "science.respiracao-agonal": {
    "pt": "Respiração agónica",
    "ru": "Агональное дыхание",
    "explanation_pt": "Suspiros anormais e irregulares que podem ocorrer numa paragem cardiorrespiratória.",
    "explanation_ru": "Редкие нерегулярные вздохи, которые могут быть признаком остановки кровообращения и дыхания."
  },
  "science.xilema": {
    "pt": "Xilema",
    "ru": "Ксилема",
    "explanation_pt": "Tecido que transporta água e sais minerais, principalmente desde as raízes.",
    "explanation_ru": "Ткань растения, по которой вода и минеральные вещества движутся преимущественно от корней."
  },
  "science.floema": {
    "pt": "Floema",
    "ru": "Флоэма",
    "explanation_pt": "Tecido que distribui açúcares entre partes da planta.",
    "explanation_ru": "Ткань растения, по которой сахара перемещаются между его частями."
  },
  "science.seiva-bruta": {
    "pt": "Seiva bruta",
    "ru": "Ксилемный сок",
    "explanation_pt": "Água com sais minerais transportada no xilema.",
    "explanation_ru": "Вода с растворёнными минеральными веществами, которая движется по ксилеме."
  },
  "science.seiva-elaborada": {
    "pt": "Seiva elaborada",
    "ru": "Флоэмный сок",
    "explanation_pt": "Líquido com açúcares dissolvidos transportado no floema.",
    "explanation_ru": "Жидкость с растворёнными сахарами, которая движется по флоэме."
  },
  "science.transpiracao-vegetal": {
    "pt": "Transpiração",
    "ru": "Транспирация",
    "explanation_pt": "Perda de água em forma de vapor, sobretudo através dos estomas.",
    "explanation_ru": "Испарение воды растением, преимущественно через устьица листьев."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN6.09.01": {
    "title": "Alimentação equilibrada, preparação e aditivos",
    "url": "#aula/6/ciencias/alimentacao-preparacao-e-aditivos-34",
    "terms": [
      "science.aditivo-alimentar",
      "science.conservante",
      "science.antioxidante-alimentar",
      "science.contaminacao-cruzada",
      "science.rotulo",
      "science.pasteurizacao"
    ]
  },
  "CN6.09.02": {
    "title": "Hábitos que ajudam o sistema digestivo",
    "url": "#aula/6/ciencias/habitos-e-saude-digestiva-35",
    "terms": [
      "science.fibra-alimentar",
      "science.hidratacao",
      "science.digestao",
      "science.intestino-grosso",
      "science.agua"
    ]
  },
  "CN6.09.03": {
    "title": "Cuidar dos pulmões e do coração",
    "url": "#aula/6/ciencias/saude-respiratoria-e-cardiovascular-36",
    "terms": [
      "science.fator-de-risco",
      "science.indice-qualidade-ar",
      "science.espirometro",
      "science.ventilacao",
      "science.ciclo-cardiaco"
    ]
  },
  "CN6.09.04": {
    "title": "Cuidados com a pele e o sistema urinário",
    "url": "#aula/6/ciencias/cuidados-pele-e-sistema-urinario-37",
    "terms": [
      "science.radiacao-ultravioleta",
      "science.epiderme",
      "science.rins",
      "science.bexiga",
      "science.hidratacao"
    ]
  },
  "CN6.09.05": {
    "title": "Emergência: simular uma chamada para o 112",
    "url": "#aula/6/ciencias/simulacao-chamada-112-38",
    "terms": [
      "science.emergencia-medica",
      "science.respiracao-agonal"
    ]
  },
  "CN6.09.06": {
    "title": "Da raiz à folha: as seivas das plantas",
    "url": "#aula/6/ciencias/seivas-das-plantas-39",
    "terms": [
      "science.xilema",
      "science.floema",
      "science.seiva-bruta",
      "science.seiva-elaborada",
      "science.transpiracao-vegetal",
      "science.estomas",
      "science.fotossintese"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN5.01.01",
    "slug": "terra-e-condicoes-para-a-vida-01",
    "title": "A Terra e as condições para a vida",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=12",
      "target": "Relacionar a vida com as condições da Terra e identificar os subsistemas terrestres"
    }
  },
  {
    "id": "CN5.01.02",
    "slug": "solo-formacao-e-propriedades-02",
    "title": "O solo: como se forma e para que serve?",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=12",
      "target": "Explicar a formação, os constituintes e as funções do solo"
    }
  },
  {
    "id": "CN5.01.03",
    "slug": "rochas-e-minerais-03",
    "title": "Rochas e minerais",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=13",
      "target": "Distinguir mineral de rocha, classificar rochas pela origem e reconhecer usos"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.atmosfera": {
    "pt": "Atmosfera",
    "ru": "Атмосфера",
    "explanation_pt": "Camada de gases que envolve a Terra.",
    "explanation_ru": "Слой газов, который окружает Землю."
  },
  "science.hidrosfera": {
    "pt": "Hidrosfera",
    "ru": "Гидросфера",
    "explanation_pt": "Conjunto da água presente na Terra nos seus diferentes estados.",
    "explanation_ru": "Вся вода на Земле, включая лёд и водяной пар."
  },
  "science.geosfera": {
    "pt": "Geosfera",
    "ru": "Геосфера",
    "explanation_pt": "Parte sólida da Terra, que inclui as rochas.",
    "explanation_ru": "Твёрдая часть Земли, включая горные породы."
  },
  "science.biosfera": {
    "pt": "Biosfera",
    "ru": "Биосфера",
    "explanation_pt": "Conjunto dos seres vivos e das zonas da Terra onde existe vida.",
    "explanation_ru": "Все живые организмы и области Земли, где есть жизнь."
  },
  "science.ambiente-aquatico": {
    "pt": "Ambiente aquático",
    "ru": "Водная среда",
    "explanation_pt": "Ambiente em que a água é o meio dominante para os seres vivos que nele habitam.",
    "explanation_ru": "Среда, в которой организмы живут преимущественно в воде."
  },
  "science.ambiente-terrestre": {
    "pt": "Ambiente terrestre",
    "ru": "Наземная среда",
    "explanation_pt": "Ambiente em terra firme, como um prado ou uma floresta.",
    "explanation_ru": "Среда на суше, например луг или лес."
  },
  "science.solo": {
    "pt": "Solo",
    "ru": "Почва",
    "explanation_pt": "Camada superficial que pode conter partículas minerais, matéria orgânica, água, ar e seres vivos.",
    "explanation_ru": "Верхний слой земли, в котором могут быть минеральные частицы, органическое вещество, вода, воздух и живые организмы."
  },
  "science.materia-organica-solo": {
    "pt": "Matéria orgânica do solo",
    "ru": "Органическое вещество почвы",
    "explanation_pt": "Material do solo que inclui restos de seres vivos em diferentes fases de decomposição.",
    "explanation_ru": "Часть почвы, в которую входят остатки организмов на разных стадиях разложения."
  },
  "science.permeabilidade-solo": {
    "pt": "Permeabilidade do solo",
    "ru": "Водопроницаемость почвы",
    "explanation_pt": "Facilidade com que a água atravessa o solo.",
    "explanation_ru": "Показывает, насколько легко вода проходит сквозь почву."
  },
  "science.erosao-solo": {
    "pt": "Erosão do solo",
    "ru": "Эрозия почвы",
    "explanation_pt": "Remoção e transporte de partículas do solo, por exemplo pela água ou pelo vento.",
    "explanation_ru": "Разрушение и перенос частиц почвы, например дождевой водой или ветром."
  },
  "science.mineral": {
    "pt": "Mineral",
    "ru": "Минерал",
    "explanation_pt": "Substância natural com composição e estrutura características.",
    "explanation_ru": "Природное вещество с характерным составом и строением."
  },
  "science.rocha": {
    "pt": "Rocha",
    "ru": "Горная порода",
    "explanation_pt": "Material natural constituído por um ou mais minerais.",
    "explanation_ru": "Природный материал, состоящий из одного или нескольких минералов."
  },
  "science.rocha-magmatica": {
    "pt": "Rocha magmática",
    "ru": "Магматическая горная порода",
    "explanation_pt": "Rocha formada pelo arrefecimento e solidificação de magma ou lava.",
    "explanation_ru": "Порода, которая образуется, когда магма или лава остывает и затвердевает."
  },
  "science.rocha-sedimentar": {
    "pt": "Rocha sedimentar",
    "ru": "Осадочная горная порода",
    "explanation_pt": "Rocha formada por processos à superfície, muitas vezes pela acumulação e consolidação de sedimentos.",
    "explanation_ru": "Порода, которая часто образуется при накоплении и уплотнении осадков."
  },
  "science.rocha-metamorfica": {
    "pt": "Rocha metamórfica",
    "ru": "Метаморфическая горная порода",
    "explanation_pt": "Rocha resultante da transformação de uma rocha anterior por pressão e/ou calor em estado sólido.",
    "explanation_ru": "Порода, которая образуется, когда уже существующая порода меняется под действием давления или тепла."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN5.01.01": {
    "title": "A Terra e as condições para a vida",
    "url": "#aula/5/ciencias/terra-e-condicoes-para-a-vida-01",
    "terms": [
      "science.atmosfera",
      "science.hidrosfera",
      "science.geosfera",
      "science.biosfera",
      "science.ambiente-aquatico",
      "science.ambiente-terrestre"
    ]
  },
  "CN5.01.02": {
    "title": "O solo: como se forma e para que serve?",
    "url": "#aula/5/ciencias/solo-formacao-e-propriedades-02",
    "terms": [
      "science.solo",
      "science.materia-organica-solo",
      "science.permeabilidade-solo",
      "science.erosao-solo"
    ]
  },
  "CN5.01.03": {
    "title": "Rochas e minerais",
    "url": "#aula/5/ciencias/rochas-e-minerais-03",
    "terms": [
      "science.mineral",
      "science.rocha",
      "science.rocha-magmatica",
      "science.rocha-sedimentar",
      "science.rocha-metamorfica"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN5.02.01",
    "slug": "ciclo-e-disponibilidade-da-agua-04",
    "title": "O ciclo e a disponibilidade da água",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=13",
      "target": "Interpretar a circulação e a disponibilidade de água na Terra"
    }
  },
  {
    "id": "CN5.02.02",
    "slug": "propriedades-e-funcoes-da-agua-05",
    "title": "Propriedades da água e funções nos seres vivos",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=13",
      "target": "Relacionar propriedades da água com funções nos seres vivos"
    }
  },
  {
    "id": "CN5.02.03",
    "slug": "agua-potavel-e-uso-sustentavel-06",
    "title": "Água potável e uso sustentável",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=13",
      "target": "Distinguir tipos de água, ler rótulos e avaliar medidas de proteção"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.ciclo-da-agua": {
    "pt": "Ciclo da água",
    "ru": "Круговорот воды",
    "explanation_pt": "Circulação contínua da água entre a superfície, o subsolo e a atmosfera.",
    "explanation_ru": "Постоянное перемещение воды между поверхностью Земли, подземными слоями и атмосферой."
  },
  "science.condensacao-agua": {
    "pt": "Condensação",
    "ru": "Конденсация",
    "explanation_pt": "Passagem do vapor de água ao estado líquido.",
    "explanation_ru": "Переход водяного пара в жидкость."
  },
  "science.precipitacao-agua": {
    "pt": "Precipitação",
    "ru": "Осадки",
    "explanation_pt": "Queda de água da atmosfera, por exemplo sob a forma de chuva ou neve.",
    "explanation_ru": "Вода, выпадающая из атмосферы, например в виде дождя или снега."
  },
  "science.infiltracao-agua": {
    "pt": "Infiltração",
    "ru": "Просачивание воды",
    "explanation_pt": "Entrada da água no solo ou nas rochas.",
    "explanation_ru": "Проникновение воды в почву или горные породы."
  },
  "science.escoamento-superficial": {
    "pt": "Escoamento superficial",
    "ru": "Поверхностный сток",
    "explanation_pt": "Deslocação da água sobre a superfície do terreno.",
    "explanation_ru": "Движение воды по поверхности земли."
  },
  "science.solvente": {
    "pt": "Solvente",
    "ru": "Растворитель",
    "explanation_pt": "Líquido que dissolve outra substância numa solução.",
    "explanation_ru": "Жидкость, в которой растворяется другое вещество."
  },
  "science.solucao-aquosa": {
    "pt": "Solução aquosa",
    "ru": "Водный раствор",
    "explanation_pt": "Mistura homogénea em que a água é o solvente.",
    "explanation_ru": "Однородная смесь, в которой вода служит растворителем."
  },
  "science.dissolucao": {
    "pt": "Dissolução",
    "ru": "Растворение",
    "explanation_pt": "Processo em que uma substância se distribui num solvente, formando uma solução.",
    "explanation_ru": "Процесс, при котором вещество распределяется в растворителе и образует однородную смесь."
  },
  "science.agua-potavel": {
    "pt": "Água potável",
    "ru": "Питьевая вода",
    "explanation_pt": "Água que cumpre os requisitos de qualidade para consumo humano.",
    "explanation_ru": "Вода, которая соответствует требованиям безопасности для питья."
  },
  "science.agua-mineral": {
    "pt": "Água mineral natural",
    "ru": "Природная минеральная вода",
    "explanation_pt": "Água de origem subterrânea com composição mineral característica.",
    "explanation_ru": "Подземная вода с характерным составом растворённых минеральных веществ."
  },
  "science.agua-salobra": {
    "pt": "Água salobra",
    "ru": "Солоноватая вода",
    "explanation_pt": "Água com salinidade intermédia entre a água doce e a água do mar.",
    "explanation_ru": "Вода, в которой соли больше, чем в пресной, но меньше, чем в морской."
  },
  "science.agua-contaminada": {
    "pt": "Água contaminada",
    "ru": "Загрязнённая вода",
    "explanation_pt": "Água que contém microrganismos ou substâncias que comprometem a sua qualidade.",
    "explanation_ru": "Вода, в которой есть микроорганизмы или вещества, ухудшающие её качество."
  },
  "science.captacao-agua": {
    "pt": "Captação de água",
    "ru": "Водозабор",
    "explanation_pt": "Recolha de água numa origem superficial ou subterrânea.",
    "explanation_ru": "Забор воды из поверхностного или подземного источника."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN5.02.01": {
    "title": "O ciclo e a disponibilidade da água",
    "url": "#aula/5/ciencias/ciclo-e-disponibilidade-da-agua-04",
    "terms": [
      "science.ciclo-da-agua",
      "science.condensacao-agua",
      "science.precipitacao-agua",
      "science.infiltracao-agua",
      "science.escoamento-superficial",
      "science.hidrosfera",
      "science.evaporacao"
    ]
  },
  "CN5.02.02": {
    "title": "Propriedades da água e funções nos seres vivos",
    "url": "#aula/5/ciencias/propriedades-e-funcoes-da-agua-05",
    "terms": [
      "science.solvente",
      "science.solucao-aquosa",
      "science.dissolucao",
      "science.agua",
      "science.hidratacao",
      "science.evaporacao"
    ]
  },
  "CN5.02.03": {
    "title": "Água potável e uso sustentável",
    "url": "#aula/5/ciencias/agua-potavel-e-uso-sustentavel-06",
    "terms": [
      "science.agua-potavel",
      "science.agua-mineral",
      "science.agua-salobra",
      "science.agua-contaminada",
      "science.captacao-agua",
      "science.rotulo"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN5.03.01",
    "slug": "composicao-do-ar-07",
    "title": "De que é feito o ar?",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=13",
      "target": "Identificar os gases do ar e algumas funções na atmosfera"
    }
  },
  {
    "id": "CN5.03.02",
    "slug": "propriedades-do-ar-08",
    "title": "O ar ocupa espaço e pode ser comprimido",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=13",
      "target": "Demonstrar propriedades do ar a partir de observações simples"
    }
  },
  {
    "id": "CN5.03.03",
    "slug": "qualidade-do-ar-09",
    "title": "Como podemos melhorar a qualidade do ar?",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=13",
      "target": "Interpretar dados sobre a qualidade do ar e reconhecer medidas de proteção"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.mistura-de-gases": {
    "pt": "Mistura de gases",
    "ru": "Смесь газов",
    "explanation_pt": "Conjunto de dois ou mais gases presentes no mesmo espaço.",
    "explanation_ru": "Два или больше газов, которые находятся в одном пространстве."
  },
  "science.ar-seco": {
    "pt": "Ar seco",
    "ru": "Сухой воздух",
    "explanation_pt": "Ar considerado sem o vapor de água.",
    "explanation_ru": "Воздух, состав которого рассматривают без водяного пара."
  },
  "science.vapor-de-agua": {
    "pt": "Vapor de água",
    "ru": "Водяной пар",
    "explanation_pt": "Água no estado gasoso.",
    "explanation_ru": "Вода в газообразном состоянии. Водяной пар невидим."
  },
  "science.combustao": {
    "pt": "Combustão",
    "ru": "Горение",
    "explanation_pt": "Transformação química que liberta energia e que, nos exemplos do dia a dia, ocorre com oxigénio.",
    "explanation_ru": "Химическое превращение, при котором выделяется энергия. В обычных примерах горения участвует кислород."
  },
  "science.compressibilidade": {
    "pt": "Compressibilidade",
    "ru": "Сжимаемость",
    "explanation_pt": "Propriedade que permite reduzir o volume de um material quando é comprimido.",
    "explanation_ru": "Свойство, благодаря которому объём вещества при сжатии уменьшается."
  },
  "science.volume": {
    "pt": "Volume",
    "ru": "Объём",
    "explanation_pt": "Quantidade de espaço ocupada por um corpo ou material.",
    "explanation_ru": "Количество пространства, которое занимает тело или вещество."
  },
  "science.massa": {
    "pt": "Massa",
    "ru": "Масса",
    "explanation_pt": "Grandeza que pode ser medida com uma balança e expressa em gramas ou quilogramas.",
    "explanation_ru": "Величина, которую измеряют весами и выражают, например, в граммах или килограммах."
  },
  "science.poluente-atmosferico": {
    "pt": "Poluente atmosférico",
    "ru": "Загрязнитель воздуха",
    "explanation_pt": "Substância ou partícula cuja presença no ar pode prejudicar a saúde ou o ambiente.",
    "explanation_ru": "Вещество или частица в воздухе, которые могут вредить здоровью или окружающей среде."
  },
  "science.particulas-finas": {
    "pt": "Partículas finas",
    "ru": "Мелкие частицы в воздухе",
    "explanation_pt": "Partículas muito pequenas em suspensão no ar, como as classificadas como PM2,5.",
    "explanation_ru": "Очень мелкие частицы, взвешенные в воздухе. Один из примеров — частицы PM2,5."
  },
  "science.emissoes-atmosfericas": {
    "pt": "Emissões para o ar",
    "ru": "Выбросы в воздух",
    "explanation_pt": "Libertação de substâncias ou partículas para a atmosfera.",
    "explanation_ru": "Поступление веществ или частиц в атмосферу, например с выхлопными газами."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN5.03.01": {
    "title": "De que é feito o ar?",
    "url": "#aula/5/ciencias/composicao-do-ar-07",
    "terms": [
      "science.mistura-de-gases",
      "science.ar-seco",
      "science.vapor-de-agua",
      "science.combustao",
      "science.azoto",
      "science.oxigenio",
      "science.dioxido-carbono",
      "science.atmosfera",
      "science.condensacao-agua"
    ]
  },
  "CN5.03.02": {
    "title": "O ar ocupa espaço e pode ser comprimido",
    "url": "#aula/5/ciencias/propriedades-do-ar-08",
    "terms": [
      "science.compressibilidade",
      "science.volume",
      "science.massa"
    ]
  },
  "CN5.03.03": {
    "title": "Como podemos melhorar a qualidade do ar?",
    "url": "#aula/5/ciencias/qualidade-do-ar-09",
    "terms": [
      "science.poluente-atmosferico",
      "science.particulas-finas",
      "science.emissoes-atmosfericas",
      "science.indice-qualidade-ar"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN5.04.01",
    "slug": "corpo-e-locomocao-dos-animais-10",
    "title": "Como os animais se deslocam no seu meio",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=14",
      "target": "Relacionar forma do corpo, revestimento e locomoção com o habitat"
    }
  },
  {
    "id": "CN5.04.02",
    "slug": "regimes-alimentares-e-habitats-11",
    "title": "O que comem os animais?",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=14",
      "target": "Relacionar regimes alimentares com alimentos disponíveis no habitat"
    }
  },
  {
    "id": "CN5.04.03",
    "slug": "adaptacoes-animais-12",
    "title": "Como os animais respondem ao ambiente",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=14",
      "target": "Distinguir adaptações morfológicas e comportamentais e relacioná-las com água, luz e temperatura"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.locomocao": {
    "pt": "Locomoção",
    "ru": "Передвижение",
    "explanation_pt": "Deslocação de um animal de um lugar para outro.",
    "explanation_ru": "Перемещение животного с одного места на другое."
  },
  "science.revestimento-corporal": {
    "pt": "Revestimento corporal",
    "ru": "Покров тела",
    "explanation_pt": "Estruturas que cobrem o corpo, como pelos, penas ou escamas.",
    "explanation_ru": "То, что покрывает тело животного, например шерсть, перья или чешуя."
  },
  "science.barbatana-caudal": {
    "pt": "Barbatana caudal",
    "ru": "Хвостовой плавник",
    "explanation_pt": "Barbatana situada na cauda de muitos peixes, importante na propulsão.",
    "explanation_ru": "Плавник на хвосте многих рыб, который помогает двигаться вперёд."
  },
  "science.membrana-interdigital": {
    "pt": "Membrana interdigital",
    "ru": "Перепонка между пальцами",
    "explanation_pt": "Membrana que une parte dos dedos e pode ajudar na natação.",
    "explanation_ru": "Перепонка соединяет пальцы и у некоторых животных помогает плавать."
  },
  "science.herbivoro": {
    "pt": "Herbívoro",
    "ru": "Растительноядное животное",
    "explanation_pt": "Animal cuja alimentação é predominantemente de origem vegetal.",
    "explanation_ru": "Животное, которое питается преимущественно растительной пищей."
  },
  "science.carnivoro": {
    "pt": "Carnívoro",
    "ru": "Плотоядное животное",
    "explanation_pt": "Animal que se alimenta predominantemente de outros animais.",
    "explanation_ru": "Животное, которое питается преимущественно другими животными."
  },
  "science.regime-alimentar": {
    "pt": "Regime alimentar",
    "ru": "Тип питания",
    "explanation_pt": "Conjunto de alimentos que um animal consome habitualmente.",
    "explanation_ru": "То, чем животное обычно питается."
  },
  "science.adaptacao-morfologica": {
    "pt": "Adaptação morfológica",
    "ru": "Морфологическая адаптация",
    "explanation_pt": "Característica da forma ou da estrutura corporal que favorece a vida num determinado meio.",
    "explanation_ru": "Особенность формы или строения тела, которая помогает жить в определённой среде."
  },
  "science.adaptacao-comportamental": {
    "pt": "Adaptação comportamental",
    "ru": "Поведенческая адаптация",
    "explanation_pt": "Comportamento que favorece a vida num determinado meio.",
    "explanation_ru": "Особенность поведения, которая помогает животному жить в определённой среде."
  },
  "science.fator-abiotico": {
    "pt": "Fator abiótico",
    "ru": "Фактор неживой природы",
    "explanation_pt": "Aspeto não vivo do meio, como a luz, a água ou a temperatura.",
    "explanation_ru": "Условие неживой среды, например свет, вода или температура."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN5.04.01": {
    "title": "Como os animais se deslocam no seu meio",
    "url": "#aula/5/ciencias/corpo-e-locomocao-dos-animais-10",
    "terms": [
      "science.locomocao",
      "science.revestimento-corporal",
      "science.barbatana-caudal",
      "science.membrana-interdigital",
      "science.ambiente-aquatico",
      "science.ambiente-terrestre"
    ]
  },
  "CN5.04.02": {
    "title": "O que comem os animais?",
    "url": "#aula/5/ciencias/regimes-alimentares-e-habitats-11",
    "terms": [
      "science.herbivoro",
      "science.carnivoro",
      "science.regime-alimentar",
      "science.omnivoro"
    ]
  },
  "CN5.04.03": {
    "title": "Como os animais respondem ao ambiente",
    "url": "#aula/5/ciencias/adaptacoes-animais-12",
    "terms": [
      "science.adaptacao-morfologica",
      "science.adaptacao-comportamental",
      "science.fator-abiotico"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN5.05.01",
    "slug": "reproducao-dos-animais-13",
    "title": "Como se reproduzem os animais?",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=14",
      "target": "Distinguir reprodução sexuada e assexuada e compreender o papel do acasalamento"
    }
  },
  {
    "id": "CN5.05.02",
    "slug": "oviparos-ovoviviparos-e-viviparos-14",
    "title": "Ovíparos, ovovivíparos e vivíparos",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=14",
      "target": "Comparar o local de desenvolvimento do embrião e a origem do alimento"
    }
  },
  {
    "id": "CN5.05.03",
    "slug": "metamorfose-completa-e-incompleta-15",
    "title": "Metamorfose completa e incompleta",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=14",
      "target": "Interpretar sequências de desenvolvimento de insetos com e sem fase de pupa"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.reproducao-sexuada": {
    "pt": "Reprodução sexuada",
    "ru": "Половое размножение",
    "explanation_pt": "Reprodução que envolve a união de gâmetas.",
    "explanation_ru": "Размножение, при котором сливаются половые клетки."
  },
  "science.reproducao-assexuada": {
    "pt": "Reprodução assexuada",
    "ru": "Бесполое размножение",
    "explanation_pt": "Reprodução em que um novo indivíduo surge sem união de gâmetas.",
    "explanation_ru": "Образование нового организма без слияния половых клеток."
  },
  "science.gameta": {
    "pt": "Gâmeta",
    "ru": "Половая клетка",
    "explanation_pt": "Célula reprodutora que pode unir-se a outra na fecundação.",
    "explanation_ru": "Клетка, которая может слиться с другой половой клеткой при оплодотворении."
  },
  "science.cortejo": {
    "pt": "Cortejo",
    "ru": "Брачное поведение",
    "explanation_pt": "Comportamentos que podem facilitar a aproximação de potenciais parceiros.",
    "explanation_ru": "Действия, которые могут помочь животным привлечь партнёра."
  },
  "science.caracteristica-hereditaria": {
    "pt": "Característica hereditária",
    "ru": "Наследственный признак",
    "explanation_pt": "Característica cuja transmissão entre gerações depende da informação hereditária.",
    "explanation_ru": "Признак, который может передаваться потомкам с наследственной информацией."
  },
  "science.oviparo": {
    "pt": "Ovíparo",
    "ru": "Яйцекладущее животное",
    "explanation_pt": "Animal que põe ovos nos quais o desenvolvimento pode prosseguir fora do corpo materno.",
    "explanation_ru": "Животное, которое откладывает яйца, и зародыш продолжает развиваться вне тела матери."
  },
  "science.ovoviviparo": {
    "pt": "Ovovivíparo",
    "ru": "Яйцеживородящее животное",
    "explanation_pt": "Animal cujos embriões se desenvolvem em ovos retidos no corpo materno e usam sobretudo as reservas do ovo.",
    "explanation_ru": "Животное, у которого яйца остаются в теле матери, а зародыш питается в основном запасами яйца."
  },
  "science.viviparo": {
    "pt": "Vivíparo",
    "ru": "Живородящее животное",
    "explanation_pt": "Animal cujas crias se desenvolvem dentro do organismo materno e nascem vivas. No exemplo dos mamíferos placentários, recebem nutrientes através da placenta.",
    "explanation_ru": "Животное, у которого детёныши развиваются внутри тела матери и рождаются живыми. У плацентарных млекопитающих зародыш получает питание через плаценту."
  },
  "science.embriao": {
    "pt": "Embrião",
    "ru": "Зародыш",
    "explanation_pt": "Organismo nas primeiras fases do desenvolvimento.",
    "explanation_ru": "Организм на ранних стадиях развития."
  },
  "science.metamorfose": {
    "pt": "Metamorfose",
    "ru": "Метаморфоз",
    "explanation_pt": "Conjunto de transformações do corpo durante o desenvolvimento de alguns animais.",
    "explanation_ru": "Изменения строения тела при развитии некоторых животных."
  },
  "science.larva": {
    "pt": "Larva",
    "ru": "Личинка",
    "explanation_pt": "Fase jovem que, na metamorfose completa, vem antes da pupa.",
    "explanation_ru": "Молодая стадия развития. При полном превращении она предшествует куколке."
  },
  "science.pupa": {
    "pt": "Pupa",
    "ru": "Куколка",
    "explanation_pt": "Fase entre a larva e o adulto na metamorfose completa dos insetos.",
    "explanation_ru": "Стадия между личинкой и взрослым насекомым при полном превращении."
  },
  "science.ninfa": {
    "pt": "Ninfa",
    "ru": "Нимфа",
    "explanation_pt": "Fase jovem de certos insetos que se assemelha ao adulto e cresce através de mudas.",
    "explanation_ru": "Молодая стадия некоторых насекомых. Нимфа похожа на взрослую особь и растёт, линяя."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN5.05.01": {
    "title": "Como se reproduzem os animais?",
    "url": "#aula/5/ciencias/reproducao-dos-animais-13",
    "terms": [
      "science.reproducao-sexuada",
      "science.reproducao-assexuada",
      "science.gameta",
      "science.cortejo",
      "science.caracteristica-hereditaria",
      "science.fecundacao"
    ]
  },
  "CN5.05.02": {
    "title": "Ovíparos, ovovivíparos e vivíparos",
    "url": "#aula/5/ciencias/oviparos-ovoviviparos-e-viviparos-14",
    "terms": [
      "science.oviparo",
      "science.ovoviviparo",
      "science.viviparo",
      "science.embriao",
      "science.placenta"
    ]
  },
  "CN5.05.03": {
    "title": "Metamorfose completa e incompleta",
    "url": "#aula/5/ciencias/metamorfose-completa-e-incompleta-15",
    "terms": [
      "science.metamorfose",
      "science.larva",
      "science.pupa",
      "science.ninfa"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN5.06.01",
    "slug": "solo-e-agua-nas-plantas-16",
    "title": "Solo e água: o que precisam as raízes?",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=14",
      "target": "Relacionar o solo e a água com o desenvolvimento das plantas"
    }
  },
  {
    "id": "CN5.06.02",
    "slug": "luz-e-temperatura-nas-plantas-17",
    "title": "Como influenciam a luz e a temperatura as plantas?",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=14",
      "target": "Interpretar efeitos da luz e da temperatura no desenvolvimento das plantas"
    }
  },
  {
    "id": "CN5.06.03",
    "slug": "experiencia-crescimento-das-plantas-18",
    "title": "Como comparar o crescimento das plantas?",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=14",
      "target": "Planear uma comparação e interpretar dados sobre o efeito da luz"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.raiz": {
    "pt": "Raiz",
    "ru": "Корень",
    "explanation_pt": "Órgão que geralmente fixa a planta e absorve água e sais minerais.",
    "explanation_ru": "Орган растения, который обычно закрепляет его и поглощает воду и минеральные вещества."
  },
  "science.drenagem-solo": {
    "pt": "Drenagem do solo",
    "ru": "Дренаж почвы",
    "explanation_pt": "Saída da água em excesso do solo ou do vaso.",
    "explanation_ru": "Отвод лишней воды из почвы или горшка."
  },
  "science.encharcamento": {
    "pt": "Encharcamento",
    "ru": "Переувлажнение почвы",
    "explanation_pt": "Condição em que o excesso de água preenche muitos espaços do solo que poderiam conter ar.",
    "explanation_ru": "Состояние, при котором лишняя вода заполняет множество промежутков в почве, вытесняя воздух."
  },
  "science.desenvolvimento-vegetal": {
    "pt": "Desenvolvimento da planta",
    "ru": "Развитие растения",
    "explanation_pt": "Mudanças que a planta apresenta ao longo do tempo, incluindo crescimento e formação de estruturas.",
    "explanation_ru": "Изменения растения со временем, включая рост и появление новых органов."
  },
  "science.condicoes-de-luz": {
    "pt": "Condições de luz",
    "ru": "Условия освещения",
    "explanation_pt": "Quantidade e duração da luz a que a planta fica exposta.",
    "explanation_ru": "Количество света и время, в течение которого растение его получает."
  },
  "science.controlo-de-condicoes": {
    "pt": "Controlo de condições",
    "ru": "Контроль условий опыта",
    "explanation_pt": "Manutenção de condições semelhantes, além do fator que se pretende testar.",
    "explanation_ru": "Сохранение одинаковых или сходных условий, кроме фактора, который проверяют."
  },
  "science.registo-de-observacao": {
    "pt": "Registo de observação",
    "ru": "Запись наблюдений",
    "explanation_pt": "Anotação do que se observou ou mediu, com os critérios usados.",
    "explanation_ru": "Запись того, что наблюдали или измерили, и того, как это делали."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN5.06.01": {
    "title": "Solo e água: o que precisam as raízes?",
    "url": "#aula/5/ciencias/solo-e-agua-nas-plantas-16",
    "terms": [
      "science.raiz",
      "science.drenagem-solo",
      "science.encharcamento",
      "science.solo",
      "science.agua",
      "science.minerais",
      "science.oxigenio"
    ]
  },
  "CN5.06.02": {
    "title": "Como influenciam a luz e a temperatura as plantas?",
    "url": "#aula/5/ciencias/luz-e-temperatura-nas-plantas-17",
    "terms": [
      "science.desenvolvimento-vegetal",
      "science.condicoes-de-luz",
      "science.fotossintese",
      "science.plantula",
      "science.reservas-semente",
      "science.fator-abiotico"
    ]
  },
  "CN5.06.03": {
    "title": "Como comparar o crescimento das plantas?",
    "url": "#aula/5/ciencias/experiencia-crescimento-das-plantas-18",
    "terms": [
      "science.controlo-de-condicoes",
      "science.registo-de-observacao",
      "science.variavel-experimental",
      "science.condicoes-de-luz"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN5.07.01",
    "slug": "biodiversidade-e-habitats-19",
    "title": "Biodiversidade: quem vive onde?",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=15",
      "target": "Caracterizar a biodiversidade e relacionar flora e fauna em diferentes habitats"
    }
  },
  {
    "id": "CN5.07.02",
    "slug": "especies-invasoras-20",
    "title": "Espécies exóticas e invasoras",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=15",
      "target": "Distinguir espécies autóctones, exóticas e invasoras e reconhecer efeitos locais"
    }
  },
  {
    "id": "CN5.07.03",
    "slug": "areas-protegidas-e-geodiversidade-21",
    "title": "Áreas protegidas: conservar seres vivos e paisagens",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=15",
      "target": "Relacionar ações humanas e conservação da biodiversidade e da geodiversidade"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.flora": {
    "pt": "Flora",
    "ru": "Флора",
    "explanation_pt": "Conjunto das plantas de uma área.",
    "explanation_ru": "Все растения, которые встречаются на определённой территории."
  },
  "science.fauna": {
    "pt": "Fauna",
    "ru": "Фауна",
    "explanation_pt": "Conjunto dos animais de uma área.",
    "explanation_ru": "Все животные, которые встречаются на определённой территории."
  },
  "science.abrigo": {
    "pt": "Abrigo",
    "ru": "Укрытие",
    "explanation_pt": "Local onde um organismo pode encontrar proteção.",
    "explanation_ru": "Место, где организм может укрыться и найти защиту."
  },
  "science.especie-exotica": {
    "pt": "Espécie exótica",
    "ru": "Чужеродный вид",
    "explanation_pt": "Espécie introduzida por ação humana numa área fora da sua distribuição natural.",
    "explanation_ru": "Вид, который оказался за пределами естественной области распространения из-за действий человека."
  },
  "science.especie-invasora": {
    "pt": "Espécie exótica invasora",
    "ru": "Инвазивный чужеродный вид",
    "explanation_pt": "Espécie exótica que se espalha e causa impactos negativos no ambiente.",
    "explanation_ru": "Чужеродный вид, который распространяется и наносит вред окружающей среде."
  },
  "science.area-protegida": {
    "pt": "Área protegida",
    "ru": "Охраняемая природная территория",
    "explanation_pt": "Espaço onde se aplicam medidas de conservação da natureza e dos seus valores naturais.",
    "explanation_ru": "Территория, на которой действуют меры по охране природных объектов и живых организмов."
  },
  "science.geodiversidade": {
    "pt": "Geodiversidade",
    "ru": "Геологическое разнообразие",
    "explanation_pt": "Variedade de rochas, minerais, solos e formas do relevo.",
    "explanation_ru": "Разнообразие горных пород, минералов, почв и форм рельефа."
  },
  "science.calcario": {
    "pt": "Calcário",
    "ru": "Известняк",
    "explanation_pt": "Rocha sedimentar em que predomina o carbonato de cálcio.",
    "explanation_ru": "Осадочная горная порода, состоящая преимущественно из карбоната кальция."
  },
  "science.conservacao-natureza": {
    "pt": "Conservação da natureza",
    "ru": "Охрана природы",
    "explanation_pt": "Ações que procuram manter ou recuperar espécies, habitats e outros valores naturais.",
    "explanation_ru": "Действия, которые помогают сохранять или восстанавливать виды, места их обитания и другие природные объекты."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN5.07.01": {
    "title": "Biodiversidade: quem vive onde?",
    "url": "#aula/5/ciencias/biodiversidade-e-habitats-19",
    "terms": [
      "science.flora",
      "science.fauna",
      "science.abrigo",
      "science.biodiversidade",
      "science.polinizacao"
    ]
  },
  "CN5.07.02": {
    "title": "Espécies exóticas e invasoras",
    "url": "#aula/5/ciencias/especies-invasoras-20",
    "terms": [
      "science.especie-exotica",
      "science.especie-invasora",
      "science.especie-autoctone",
      "science.competicao",
      "science.biodiversidade"
    ]
  },
  "CN5.07.03": {
    "title": "Áreas protegidas: conservar seres vivos e paisagens",
    "url": "#aula/5/ciencias/areas-protegidas-e-geodiversidade-21",
    "terms": [
      "science.area-protegida",
      "science.geodiversidade",
      "science.calcario",
      "science.conservacao-natureza",
      "science.biodiversidade",
      "science.abrigo"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN5.08.01",
    "slug": "celula-unidade-da-vida-22",
    "title": "A célula, unidade básica da vida",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=15",
      "target": "Reconhecer a célula como unidade básica e distinguir organismos unicelulares e multicelulares"
    }
  },
  {
    "id": "CN5.08.02",
    "slug": "celula-animal-e-vegetal-23",
    "title": "Comparar células animais e vegetais",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=15",
      "target": "Distinguir estruturas comuns e características das células vegetais"
    }
  },
  {
    "id": "CN5.08.03",
    "slug": "observar-celulas-ao-microscopio-24",
    "title": "Observar células ao microscópio",
    "year": "5",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_ciencias_naturais.pdf#page=15",
      "target": "Relacionar a evolução do microscópio com o conhecimento celular e registar observações"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.celula": {
    "pt": "Célula",
    "ru": "Клетка",
    "explanation_pt": "Unidade básica dos seres vivos.",
    "explanation_ru": "Основная единица строения и работы живого организма."
  },
  "science.unicelular": {
    "pt": "Unicelular",
    "ru": "Одноклеточный",
    "explanation_pt": "Constituído por uma única célula.",
    "explanation_ru": "Состоящий из одной клетки."
  },
  "science.multicelular": {
    "pt": "Multicelular",
    "ru": "Многоклеточный",
    "explanation_pt": "Constituído por muitas células.",
    "explanation_ru": "Состоящий из множества клеток."
  },
  "science.membrana-celular": {
    "pt": "Membrana celular",
    "ru": "Клеточная мембрана",
    "explanation_pt": "Estrutura que delimita a célula e regula a passagem de substâncias.",
    "explanation_ru": "Граница клетки, которая регулирует поступление и выход веществ."
  },
  "science.citoplasma": {
    "pt": "Citoplasma",
    "ru": "Цитоплазма",
    "explanation_pt": "Conteúdo celular situado entre a membrana e o núcleo numa célula que possui núcleo.",
    "explanation_ru": "Содержимое клетки между мембраной и ядром, если у клетки есть ядро."
  },
  "science.nucleo-celular": {
    "pt": "Núcleo celular",
    "ru": "Клеточное ядро",
    "explanation_pt": "Estrutura que contém a maior parte da informação hereditária numa célula animal ou vegetal típica.",
    "explanation_ru": "Часть типичной клетки растения или животного, где хранится основная часть наследственной информации."
  },
  "science.parede-celular": {
    "pt": "Parede celular",
    "ru": "Клеточная стенка",
    "explanation_pt": "Estrutura exterior à membrana que ajuda a dar suporte à célula vegetal.",
    "explanation_ru": "Слой снаружи мембраны, который поддерживает форму растительной клетки."
  },
  "science.celula-animal": {
    "pt": "Célula animal",
    "ru": "Животная клетка",
    "explanation_pt": "Célula de um animal, delimitada por membrana e sem parede celular.",
    "explanation_ru": "Клетка животного. У неё есть мембрана, но нет клеточной стенки."
  },
  "science.celula-vegetal": {
    "pt": "Célula vegetal",
    "ru": "Растительная клетка",
    "explanation_pt": "Célula de uma planta, com parede celular para além da membrana.",
    "explanation_ru": "Клетка растения, у которой снаружи мембраны есть клеточная стенка."
  },
  "science.ocular-microscopio": {
    "pt": "Ocular",
    "ru": "Окуляр",
    "explanation_pt": "Lente ou conjunto de lentes do microscópio por onde se observa a imagem.",
    "explanation_ru": "Часть микроскопа с линзами, в которую смотрят."
  },
  "science.objetiva-microscopio": {
    "pt": "Objetiva",
    "ru": "Объектив микроскопа",
    "explanation_pt": "Conjunto de lentes próximo da preparação microscópica.",
    "explanation_ru": "Линзы микроскопа, расположенные рядом с образцом."
  },
  "science.preparacao-microscopica": {
    "pt": "Preparação microscópica",
    "ru": "Микропрепарат",
    "explanation_pt": "Amostra pronta para ser observada ao microscópio.",
    "explanation_ru": "Образец, подготовленный для наблюдения под микроскопом."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN5.08.01": {
    "title": "A célula, unidade básica da vida",
    "url": "#aula/5/ciencias/celula-unidade-da-vida-22",
    "terms": [
      "science.celula",
      "science.unicelular",
      "science.multicelular",
      "science.membrana-celular",
      "science.citoplasma",
      "science.nucleo-celular",
      "science.parede-celular",
      "science.levedura"
    ]
  },
  "CN5.08.02": {
    "title": "Comparar células animais e vegetais",
    "url": "#aula/5/ciencias/celula-animal-e-vegetal-23",
    "terms": [
      "science.celula-animal",
      "science.celula-vegetal",
      "science.membrana-celular",
      "science.parede-celular",
      "science.nucleo-celular",
      "science.citoplasma",
      "science.cloroplastos"
    ]
  },
  "CN5.08.03": {
    "title": "Observar células ao microscópio",
    "url": "#aula/5/ciencias/observar-celulas-ao-microscopio-24",
    "terms": [
      "science.ocular-microscopio",
      "science.objetiva-microscopio",
      "science.preparacao-microscopica",
      "science.microscopio-otico",
      "science.ampliacao",
      "science.resolucao-microscopio",
      "science.registo-de-observacao"
    ]
  }
});

SCIENCE_LESSONS.push({
  "id": "CN5.08.04",
  "slug": "classificacao-e-chaves-dicotomicas-25",
  "title": "Classificar seres vivos com uma chave dicotómica",
  "year": "5",
  "subject": "ciencias",
  "curriculum": {
    "url": "https://www.obichinhodosaber.com/ciencias-da-natureza-5%C2%BA-12-classificacao-dos-seres-vivos/",
    "target": "Complemento · Classificação dos seres vivos",
    "label": "O Bichinho do Saber"
  }
});
Object.assign(HGP_WORDS, {
  "science.classificacao": {
    "pt": "Classificação",
    "ru": "Классификация",
    "explanation_pt": "Organização de seres vivos em grupos com base em características.",
    "explanation_ru": "Распределение живых организмов по группам на основе их признаков."
  },
  "science.criterio-classificacao": {
    "pt": "Critério de classificação",
    "ru": "Критерий классификации",
    "explanation_pt": "Característica usada para decidir em que grupo se coloca um organismo.",
    "explanation_ru": "Признак, по которому определяют, к какой группе относится организм."
  },
  "science.chave-dicotomica": {
    "pt": "Chave dicotómica",
    "ru": "Дихотомический ключ",
    "explanation_pt": "Sequência de passos em que se escolhe uma de duas opções para identificar um organismo ou grupo.",
    "explanation_ru": "Последовательность шагов с выбором одного из двух признаков, которая помогает определить организм или его группу."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN5.08.04": {
    "title": "Classificar seres vivos com uma chave dicotómica",
    "url": "#aula/5/ciencias/classificacao-e-chaves-dicotomicas-25",
    "terms": [
      "science.classificacao",
      "science.criterio-classificacao",
      "science.chave-dicotomica"
    ]
  }
});

SCIENCE_LESSONS.push(...[
  {
    "id": "CN7.01.01",
    "slug": "geodiversidade-e-minerais-01",
    "title": "Geodiversidade e identificação de minerais",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=11",
      "target": "Geodiversidade e identificação de minerais"
    }
  },
  {
    "id": "CN7.01.02",
    "slug": "paisagens-erosao-e-rios-02",
    "title": "Paisagens, erosão e dinâmica dos rios",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=11",
      "target": "Paisagens, erosão e dinâmica dos rios"
    }
  },
  {
    "id": "CN7.01.03",
    "slug": "rochas-sedimentares-e-diagenese-03",
    "title": "Rochas sedimentares e diagénese",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=12",
      "target": "Rochas sedimentares e diagénese"
    }
  },
  {
    "id": "CN7.01.04",
    "slug": "fosseis-e-fossilizacao-04",
    "title": "Fósseis e fossilização",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=12",
      "target": "Fósseis e fossilização"
    }
  },
  {
    "id": "CN7.01.05",
    "slug": "tempo-geologico-e-datacao-relativa-05",
    "title": "Tempo geológico e datação relativa",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=12",
      "target": "Tempo geológico e datação relativa"
    }
  },
  {
    "id": "CN7.01.06",
    "slug": "deriva-continental-e-fundo-oceanico-06",
    "title": "Deriva continental e fundo oceânico",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=13",
      "target": "Deriva continental e fundo oceânico"
    }
  },
  {
    "id": "CN7.01.07",
    "slug": "placas-tectonicas-e-limites-07",
    "title": "Litosfera, placas e limites",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=13",
      "target": "Litosfera, placas e limites"
    }
  },
  {
    "id": "CN7.01.08",
    "slug": "dobras-falhas-e-montanhas-08",
    "title": "Dobras, falhas e montanhas",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=14",
      "target": "Dobras, falhas e montanhas"
    }
  },
  {
    "id": "CN7.01.09",
    "slug": "vulcanismo-magma-e-risco-09",
    "title": "Vulcanismo, magma e risco",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=14",
      "target": "Vulcanismo, magma e risco"
    }
  },
  {
    "id": "CN7.01.10",
    "slug": "rochas-magmaticas-metamorficas-e-ciclo-10",
    "title": "Rochas magmáticas, metamórficas e ciclo das rochas",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=14",
      "target": "Rochas magmáticas, metamórficas e ciclo das rochas"
    }
  },
  {
    "id": "CN7.01.11",
    "slug": "sismos-intensidade-e-isossistas-11",
    "title": "Sismos, epicentro e cartas de isossistas",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=15",
      "target": "Sismos, epicentro e cartas de isossistas"
    }
  },
  {
    "id": "CN7.01.12",
    "slug": "prevencao-e-risco-sismico-12",
    "title": "Risco sísmico e preparação",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=15",
      "target": "Risco sísmico e preparação"
    }
  },
  {
    "id": "CN7.01.13",
    "slug": "geologia-saude-e-sustentabilidade-13",
    "title": "Geologia, saúde e sustentabilidade",
    "year": "7",
    "subject": "ciencias",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=16",
      "target": "Geologia, saúde e sustentabilidade"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.cn7-01-1": {
    "pt": "Geodiversidade",
    "ru": "георазнообразие",
    "explanation_pt": "Variedade de minerais, rochas, solos, formas de relevo e processos geológicos.",
    "explanation_ru": "Разнообразие минералов, пород, почв, форм рельефа и геологических процессов."
  },
  "science.cn7-01-2": {
    "pt": "Clivagem",
    "ru": "спайность",
    "explanation_pt": "Tendência de um mineral para se partir segundo superfícies planas.",
    "explanation_ru": "Свойство минерала раскалываться по плоским поверхностям."
  },
  "science.cn7-02-1": {
    "pt": "Meteorização",
    "ru": "выветривание",
    "explanation_pt": "Alteração ou desagregação da rocha no lugar onde se encontra.",
    "explanation_ru": "Изменение или разрушение горной породы на месте."
  },
  "science.cn7-02-2": {
    "pt": "Deposição",
    "ru": "отложение",
    "explanation_pt": "Acumulação de materiais anteriormente transportados.",
    "explanation_ru": "Накопление материала после переноса."
  },
  "science.cn7-03-1": {
    "pt": "Diagénese",
    "ru": "диагенез",
    "explanation_pt": "Transformações dos sedimentos depois de depositados, incluindo compactação e cimentação em muitos casos.",
    "explanation_ru": "Изменения после отложения осадка, в том числе его уплотнение и цементация."
  },
  "science.cn7-03-2": {
    "pt": "Sedimentogénese",
    "ru": "седиментогенез",
    "explanation_pt": "Conjunto dos processos que produzem, transportam e depositam sedimentos.",
    "explanation_ru": "Образование, перенос и отложение осадков."
  },
  "science.cn7-04-1": {
    "pt": "Fóssil",
    "ru": "ископаемый остаток или след",
    "explanation_pt": "Resto ou vestígio de um organismo do passado conservado em materiais geológicos.",
    "explanation_ru": "Сохранившийся в геологическом материале остаток организма или след его жизнедеятельности."
  },
  "science.cn7-04-2": {
    "pt": "Fossilização",
    "ru": "фоссилизация",
    "explanation_pt": "Conjunto de processos que permitem conservar restos ou vestígios de seres vivos.",
    "explanation_ru": "Процессы, при которых сохраняются остатки или следы организмов."
  },
  "science.cn7-05-1": {
    "pt": "Datação relativa",
    "ru": "относительное датирование",
    "explanation_pt": "Ordenação de acontecimentos do mais antigo ao mais recente sem indicar idades numéricas.",
    "explanation_ru": "Установление порядка событий без определения их возраста в годах."
  },
  "science.cn7-05-2": {
    "pt": "Fóssil-guia",
    "ru": "руководящее ископаемое",
    "explanation_pt": "Fóssil útil para correlacionar camadas de idade semelhante.",
    "explanation_ru": "Ископаемое, по которому можно сопоставлять слои близкого возраста."
  },
  "science.cn7-06-1": {
    "pt": "Deriva continental",
    "ru": "дрейф континентов",
    "explanation_pt": "Hipótese segundo a qual os continentes mudaram de posição ao longo do tempo geológico.",
    "explanation_ru": "Гипотеза о перемещении континентов в геологическом прошлом."
  },
  "science.cn7-06-2": {
    "pt": "Dorsal oceânica",
    "ru": "срединно-океанический хребет",
    "explanation_pt": "Cadeia montanhosa submarina associada à formação de crosta oceânica.",
    "explanation_ru": "Подводная горная цепь, связанная с образованием океанической коры."
  },
  "science.cn7-07-1": {
    "pt": "Subducção",
    "ru": "субдукция",
    "explanation_pt": "Mergulho de uma placa litosférica sob outra.",
    "explanation_ru": "Погружение одной литосферной плиты под другую."
  },
  "science.cn7-07-2": {
    "pt": "Litosfera",
    "ru": "литосфера",
    "explanation_pt": "Camada rígida que inclui a crosta e a parte rígida superior do manto.",
    "explanation_ru": "Жёсткая оболочка, включающая кору и верхнюю жёсткую часть мантии."
  },
  "science.cn7-07-3": {
    "pt": "Astenosfera",
    "ru": "астеносфера",
    "explanation_pt": "Região do manto superior que se deforma lentamente sob a litosfera.",
    "explanation_ru": "Область верхней мантии под литосферой, которая медленно деформируется."
  },
  "science.cn7-08-1": {
    "pt": "Falha",
    "ru": "геологический разлом",
    "explanation_pt": "Fratura ao longo da qual houve deslocamento relativo.",
    "explanation_ru": "Трещина, по которой произошло смещение блоков породы."
  },
  "science.cn7-08-2": {
    "pt": "Dobra",
    "ru": "складка",
    "explanation_pt": "Encurvamento de camadas rochosas.",
    "explanation_ru": "Изгиб слоёв породы."
  },
  "science.cn7-09-1": {
    "pt": "Viscosidade do magma",
    "ru": "вязкость магмы",
    "explanation_pt": "Resistência do magma a escoar.",
    "explanation_ru": "Сопротивление магмы течению."
  },
  "science.cn7-09-2": {
    "pt": "Lava",
    "ru": "лава",
    "explanation_pt": "Material rochoso fundido que chega à superfície.",
    "explanation_ru": "Расплавленная порода, вышедшая на поверхность."
  },
  "science.cn7-10-1": {
    "pt": "Metamorfismo",
    "ru": "метаморфизм",
    "explanation_pt": "Transformação de uma rocha sob pressão e/ou temperatura, sem fusão total.",
    "explanation_ru": "Изменение породы под действием давления или температуры без полного плавления."
  },
  "science.cn7-10-2": {
    "pt": "Ciclo das rochas",
    "ru": "круговорот горных пород",
    "explanation_pt": "Conjunto de processos que ligam rochas sedimentares, magmáticas e metamórficas.",
    "explanation_ru": "Процессы, связывающие осадочные, магматические и метаморфические породы."
  },
  "science.cn7-11-1": {
    "pt": "Isossista",
    "ru": "изосейста",
    "explanation_pt": "Linha que liga locais onde se atribuiu a mesma intensidade sísmica.",
    "explanation_ru": "Линия, соединяющая места с одинаковой интенсивностью землетрясения."
  },
  "science.cn7-11-2": {
    "pt": "Hipocentro",
    "ru": "гипоцентр",
    "explanation_pt": "Ponto em profundidade onde se inicia a rutura associada a um sismo.",
    "explanation_ru": "Точка в глубине, где начинается разрыв при землетрясении."
  },
  "science.cn7-11-3": {
    "pt": "Epicentro",
    "ru": "эпицентр",
    "explanation_pt": "Ponto à superfície situado na vertical do hipocentro.",
    "explanation_ru": "Точка на поверхности над гипоцентром."
  },
  "science.cn7-12-1": {
    "pt": "Risco sísmico",
    "ru": "сейсмический риск",
    "explanation_pt": "Possibilidade de perdas associadas a sismos, tendo em conta perigo, exposição e vulnerabilidade.",
    "explanation_ru": "Возможные потери от землетрясений с учётом опасности, подверженности и уязвимости."
  },
  "science.cn7-12-2": {
    "pt": "Vulnerabilidade",
    "ru": "уязвимость",
    "explanation_pt": "Grau em que pessoas ou bens podem sofrer danos face a um perigo.",
    "explanation_ru": "Степень подверженности людей или объектов ущербу при опасном явлении."
  },
  "science.cn7-13-1": {
    "pt": "Água subterrânea",
    "ru": "подземная вода",
    "explanation_pt": "Água que ocupa poros e fraturas abaixo da superfície.",
    "explanation_ru": "Вода, заполняющая поры и трещины под поверхностью земли."
  },
  "science.cn7-13-2": {
    "pt": "Radão",
    "ru": "радон",
    "explanation_pt": "Gás radioativo de origem natural que pode acumular-se em espaços interiores.",
    "explanation_ru": "Природный радиоактивный газ, который может накапливаться в помещении."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN7.01.01": {
    "title": "Geodiversidade e identificação de minerais",
    "url": "#aula/7/ciencias/geodiversidade-e-minerais-01",
    "terms": [
      "science.cn7-01-1",
      "science.cn7-01-2"
    ]
  },
  "CN7.01.02": {
    "title": "Paisagens, erosão e dinâmica dos rios",
    "url": "#aula/7/ciencias/paisagens-erosao-e-rios-02",
    "terms": [
      "science.cn7-02-1",
      "science.cn7-02-2"
    ]
  },
  "CN7.01.03": {
    "title": "Rochas sedimentares e diagénese",
    "url": "#aula/7/ciencias/rochas-sedimentares-e-diagenese-03",
    "terms": [
      "science.cn7-03-1",
      "science.cn7-03-2"
    ]
  },
  "CN7.01.04": {
    "title": "Fósseis e fossilização",
    "url": "#aula/7/ciencias/fosseis-e-fossilizacao-04",
    "terms": [
      "science.cn7-04-1",
      "science.cn7-04-2"
    ]
  },
  "CN7.01.05": {
    "title": "Tempo geológico e datação relativa",
    "url": "#aula/7/ciencias/tempo-geologico-e-datacao-relativa-05",
    "terms": [
      "science.cn7-05-1",
      "science.cn7-05-2"
    ]
  },
  "CN7.01.06": {
    "title": "Deriva continental e fundo oceânico",
    "url": "#aula/7/ciencias/deriva-continental-e-fundo-oceanico-06",
    "terms": [
      "science.cn7-06-1",
      "science.cn7-06-2"
    ]
  },
  "CN7.01.07": {
    "title": "Litosfera, placas e limites",
    "url": "#aula/7/ciencias/placas-tectonicas-e-limites-07",
    "terms": [
      "science.cn7-07-1",
      "science.cn7-07-2",
      "science.cn7-07-3"
    ]
  },
  "CN7.01.08": {
    "title": "Dobras, falhas e montanhas",
    "url": "#aula/7/ciencias/dobras-falhas-e-montanhas-08",
    "terms": [
      "science.cn7-08-1",
      "science.cn7-08-2"
    ]
  },
  "CN7.01.09": {
    "title": "Vulcanismo, magma e risco",
    "url": "#aula/7/ciencias/vulcanismo-magma-e-risco-09",
    "terms": [
      "science.cn7-09-1",
      "science.cn7-09-2"
    ]
  },
  "CN7.01.10": {
    "title": "Rochas magmáticas, metamórficas e ciclo das rochas",
    "url": "#aula/7/ciencias/rochas-magmaticas-metamorficas-e-ciclo-10",
    "terms": [
      "science.cn7-10-1",
      "science.cn7-10-2"
    ]
  },
  "CN7.01.11": {
    "title": "Sismos, epicentro e cartas de isossistas",
    "url": "#aula/7/ciencias/sismos-intensidade-e-isossistas-11",
    "terms": [
      "science.cn7-11-1",
      "science.cn7-11-2",
      "science.cn7-11-3"
    ]
  },
  "CN7.01.12": {
    "title": "Risco sísmico e preparação",
    "url": "#aula/7/ciencias/prevencao-e-risco-sismico-12",
    "terms": [
      "science.cn7-12-1",
      "science.cn7-12-2"
    ]
  },
  "CN7.01.13": {
    "title": "Geologia, saúde e sustentabilidade",
    "url": "#aula/7/ciencias/geologia-saude-e-sustentabilidade-13",
    "terms": [
      "science.cn7-13-1",
      "science.cn7-13-2"
    ]
  }
});

SCIENCE_LESSONS.push({
  "id": "CN7.01.14",
  "slug": "estrutura-interna-da-terra-14",
  "title": "Como conhecemos o interior da Terra?",
  "year": "7",
  "subject": "ciencias",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=15",
    "target": "Relacionar evidências sísmicas e vulcânicas com a estrutura interna da Terra."
  }
});
Object.assign(HGP_WORDS, {
  "science.cn7-14-1": {
    "pt": "onda P",
    "ru": "P-волна",
    "explanation_pt": "Onda sísmica que se propaga em sólidos e líquidos.",
    "explanation_ru": "Сейсмическая волна, которая распространяется в твёрдых телах и жидкостях."
  },
  "science.cn7-14-2": {
    "pt": "onda S",
    "ru": "S-волна",
    "explanation_pt": "Onda sísmica de corte que se propaga em sólidos e não atravessa líquidos.",
    "explanation_ru": "Поперечная сейсмическая волна, которая распространяется в твёрдых телах и не проходит через жидкости."
  },
  "science.cn7-14-3": {
    "pt": "núcleo externo",
    "ru": "внешнее ядро",
    "explanation_pt": "Camada líquida entre o manto e o núcleo interno.",
    "explanation_ru": "Жидкий слой между мантией и внутренним ядром."
  },
  "science.cn7-14-4": {
    "pt": "xenólito",
    "ru": "ксенолит",
    "explanation_pt": "Fragmento de rocha incorporado e transportado pelo magma sem se fundir por completo.",
    "explanation_ru": "Обломок горной породы, захваченный магмой и не расплавившийся полностью."
  },
  "science.cn7-conveccao-manto": {
    "pt": "convecção no manto",
    "ru": "конвекция в мантии",
    "explanation_pt": "Movimento lento de material do manto relacionado com diferenças de temperatura e densidade.",
    "explanation_ru": "Медленное движение вещества мантии, связанное с различиями температуры и плотности."
  },
  "science.cn7-tsunami": {
    "pt": "tsunami",
    "ru": "цунами",
    "explanation_pt": "Série de ondas geradas por um deslocamento brusco de água, por exemplo devido à deformação do fundo marinho durante um sismo.",
    "explanation_ru": "Серия волн, возникающих при резком перемещении воды, например при смещении морского дна во время землетрясения."
  },
  "science.cn7-carta-geologica": {
    "pt": "carta geológica",
    "ru": "геологическая карта",
    "explanation_pt": "Mapa que representa as unidades geológicas e a sua distribuição por meio de cores e símbolos explicados na legenda.",
    "explanation_ru": "Карта, которая показывает распространение геологических образований цветами и значками, объяснёнными в легенде."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN7.01.07": {
    "title": "Litosfera, placas e limites",
    "url": "#aula/7/ciencias/placas-tectonicas-e-limites-07",
    "terms": [
      "science.cn7-07-1",
      "science.cn7-07-2",
      "science.cn7-07-3",
      "science.cn7-conveccao-manto"
    ]
  },
  "CN7.01.12": {
    "title": "Risco sísmico e preparação",
    "url": "#aula/7/ciencias/prevencao-e-risco-sismico-12",
    "terms": [
      "science.cn7-12-1",
      "science.cn7-12-2",
      "science.cn7-tsunami"
    ]
  },
  "CN7.01.10": {
    "title": "Rochas magmáticas, metamórficas e ciclo das rochas",
    "url": "#aula/7/ciencias/rochas-magmaticas-metamorficas-e-ciclo-10",
    "terms": [
      "science.cn7-10-1",
      "science.cn7-10-2",
      "science.cn7-carta-geologica"
    ]
  },
  "CN7.01.14": {
    "title": "Como conhecemos o interior da Terra?",
    "url": "#aula/7/ciencias/estrutura-interna-da-terra-14",
    "terms": [
      "science.cn7-14-1",
      "science.cn7-14-2",
      "science.cn7-14-3",
      "science.cn7-14-4"
    ]
  }
});

SCIENCE_LESSONS.push({
  "id": "CN7.01.15",
  "slug": "revisao-final-ciencias-15",
  "title": "Revisão final: Terra em transformação",
  "year": "7",
  "subject": "ciencias"
});

const science7Final = SCIENCE_LESSONS.find(lesson => lesson.year === "7" && lesson.slug === "revisao-final-ciencias-15");
science7Final.topic = "Revisão final";
SCIENCE_LESSONS.splice(SCIENCE_LESSONS.indexOf(science7Final), 0, ...[
  {
    "id": "CN7.01.16",
    "year": "7",
    "subject": "ciencias",
    "slug": "rochas-e-paisagens-de-portugal-16",
    "title": "Rochas e paisagens de Portugal: ler um mapa geológico",
    "topic": "Rochas e história da Terra",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=15",
      "target": "Rochas e paisagens de Portugal: ler um mapa geológico"
    }
  },
  {
    "id": "CN7.01.17",
    "year": "7",
    "subject": "ciencias",
    "slug": "trabalho-de-campo-e-registo-geologico-17",
    "title": "Trabalho de campo: observar, registar e interpretar",
    "topic": "Rochas e história da Terra",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=15",
      "target": "Trabalho de campo: observar, registar e interpretar"
    }
  },
  {
    "id": "CN7.01.18",
    "year": "7",
    "subject": "ciencias",
    "slug": "recursos-geologicos-e-decisoes-18",
    "title": "Recursos geológicos: avaliar usos e impactos",
    "topic": "Dinâmica interna e história da Terra",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_ciencias_naturais.pdf#page=16",
      "target": "Recursos geológicos: avaliar usos e impactos"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "science.cn7-16-1": {
    "pt": "Carta geológica",
    "ru": "геологическая карта",
    "explanation_pt": "Mapa que representa a distribuição de unidades geológicas e outras informações, como falhas.",
    "explanation_ru": "Карта, показывающая, где залегают разные геологические образования."
  },
  "science.cn7-17-1": {
    "pt": "Afloramento",
    "ru": "обнажение горной породы",
    "explanation_pt": "Parte de uma rocha ou unidade geológica visível à superfície.",
    "explanation_ru": "Место, где горная порода выходит на поверхность."
  },
  "science.cn7-18-1": {
    "pt": "Reabilitação",
    "ru": "восстановление территории",
    "explanation_pt": "Conjunto de medidas para melhorar as condições e os usos possíveis de uma área afetada.",
    "explanation_ru": "Восстановление территории после деятельности, которая её изменила."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "CN7.01.16": {
    "title": "Rochas e paisagens de Portugal: ler um mapa geológico",
    "year": "7",
    "subject": "ciencias",
    "url": "#aula/7/ciencias/rochas-e-paisagens-de-portugal-16",
    "terms": [
      "science.cn7-16-1"
    ]
  },
  "CN7.01.17": {
    "title": "Trabalho de campo: observar, registar e interpretar",
    "year": "7",
    "subject": "ciencias",
    "url": "#aula/7/ciencias/trabalho-de-campo-e-registo-geologico-17",
    "terms": [
      "science.cn7-17-1"
    ]
  },
  "CN7.01.18": {
    "title": "Recursos geológicos: avaliar usos e impactos",
    "year": "7",
    "subject": "ciencias",
    "url": "#aula/7/ciencias/recursos-geologicos-e-decisoes-18",
    "terms": [
      "science.cn7-18-1"
    ]
  }
});
