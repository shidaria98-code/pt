const MATH_LESSONS = [
  {
    "year": "5",
    "subject": "matematica",
    "slug": "fracoes-introducao",
    "title": "Frações: partes de um todo"
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "fracoes-equivalentes-02",
    "title": "Frações equivalentes",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=36",
      "target": "Reconhecer e construir frações equivalentes"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "comparar-e-ordenar-fracoes-03",
    "title": "Comparar e ordenar frações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=37",
      "target": "Comparar e ordenar frações e escolher uma estratégia de comparação"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "fracoes-na-reta-numerica-04",
    "title": "Frações na reta numérica",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=37",
      "target": "Representar frações na reta numérica, incluindo valores superiores à unidade"
    }
  }
];
Object.assign(HGP_WORDS, {
  "fracao": {
    "pt": "fração",
    "ru": "дробь",
    "explanation_ru": "Число, которое показывает часть целого, например 3/4.",
    "explanation_pt": "Número que pode representar partes iguais de um todo. Por exemplo, 3/4 representa três quartos."
  },
  "numerador": {
    "pt": "numerador",
    "ru": "числитель",
    "explanation_ru": "Верхнее число дроби: сколько равных частей рассматриваем.",
    "explanation_pt": "Número que fica por cima do traço da fração e indica quantas partes iguais consideramos."
  },
  "denominador": {
    "pt": "denominador",
    "ru": "знаменатель",
    "explanation_ru": "Нижнее число дроби: на сколько равных частей разделено целое.",
    "explanation_pt": "Número que fica por baixo do traço da fração e indica em quantas partes iguais dividimos a unidade."
  },
  "partes-iguais": {
    "pt": "partes iguais",
    "ru": "равные части",
    "explanation_ru": "Части одинакового размера; для плоской фигуры — одинаковой площади.",
    "explanation_pt": "Partes com a mesma medida. Numa figura plana, têm a mesma área."
  },
  "metade": {
    "pt": "metade",
    "ru": "половина",
    "explanation_ru": "Одна из двух равных частей целого.",
    "explanation_pt": "Uma das duas partes iguais de um todo."
  },
  "fracoes-equivalentes": {
    "pt": "frações equivalentes",
    "ru": "равные дроби",
    "explanation_pt": "Frações que representam o mesmo número.",
    "explanation_ru": "Дроби с одинаковым значением, например 1/2 и 2/4."
  },
  "simplificar-fracao": {
    "pt": "simplificar uma fração",
    "ru": "сократить дробь",
    "explanation_pt": "Dividir o numerador e o denominador pelo mesmo divisor comum maior do que 1.",
    "explanation_ru": "Разделить числитель и знаменатель на одно и то же число больше 1 без остатка."
  },
  "denominador-comum": {
    "pt": "denominador comum",
    "ru": "общий знаменатель",
    "explanation_pt": "Denominador igual usado para escrever duas ou mais frações equivalentes às originais.",
    "explanation_ru": "Одинаковый знаменатель, к которому приводят несколько дробей, сохраняя их значения."
  },
  "ordem-crescente": {
    "pt": "ordem crescente",
    "ru": "порядок возрастания",
    "explanation_pt": "Ordem do menor para o maior.",
    "explanation_ru": "Порядок от меньшего числа к большему."
  },
  "reta-numerica": {
    "pt": "reta numérica",
    "ru": "числовая прямая",
    "explanation_pt": "Reta em que cada número é representado por um ponto.",
    "explanation_ru": "Прямая, на которой каждому числу соответствует точка."
  },
  "intervalos-iguais": {
    "pt": "intervalos iguais",
    "ru": "равные промежутки",
    "explanation_pt": "Partes da reta com o mesmo comprimento.",
    "explanation_ru": "Участки прямой одинаковой длины."
  },
  "unidade-reta": {
    "pt": "unidade na reta",
    "ru": "единичный отрезок",
    "explanation_pt": "Distância entre os pontos 0 e 1 da reta numérica.",
    "explanation_ru": "Расстояние между точками 0 и 1 на числовой прямой."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT5.01.01": {
    "title": "Frações: partes de um todo",
    "url": "#aula/5/matematica/fracoes-introducao",
    "terms": [
      "fracao",
      "numerador",
      "denominador",
      "partes-iguais",
      "metade"
    ]
  },
  "MAT5.01.02": {
    "title": "Frações equivalentes",
    "url": "#aula/5/matematica/fracoes-equivalentes-02",
    "terms": [
      "fracao",
      "numerador",
      "denominador",
      "partes-iguais",
      "fracoes-equivalentes",
      "simplificar-fracao"
    ]
  },
  "MAT5.01.03": {
    "title": "Comparar e ordenar frações",
    "url": "#aula/5/matematica/comparar-e-ordenar-fracoes-03",
    "terms": [
      "fracoes-equivalentes",
      "metade",
      "numerador",
      "denominador",
      "denominador-comum",
      "ordem-crescente"
    ]
  },
  "MAT5.01.04": {
    "title": "Frações na reta numérica",
    "url": "#aula/5/matematica/fracoes-na-reta-numerica-04",
    "terms": [
      "fracao",
      "metade",
      "fracoes-equivalentes",
      "reta-numerica",
      "intervalos-iguais",
      "unidade-reta"
    ]
  }
});
