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

MATH_LESSONS.push(...[
  {
    "year": "5",
    "subject": "matematica",
    "slug": "adicionar-fracoes-05",
    "title": "Adicionar frações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=39",
      "target": "Adicionar frações quando um denominador é múltiplo do outro"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "subtrair-fracoes-06",
    "title": "Subtrair frações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=39",
      "target": "Subtrair frações e interpretar o resultado num problema"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "multiplicar-fracoes-e-naturais-07",
    "title": "Multiplicar frações e números naturais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=39",
      "target": "Interpretar a multiplicação como adição repetida e a fração como operador"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "adicao-fracoes": {
    "pt": "adição de frações",
    "ru": "сложение дробей",
    "explanation_pt": "Operação que reúne quantidades fracionárias da mesma unidade.",
    "explanation_ru": "Действие, при котором складывают дробные количества, выраженные в одной единице."
  },
  "multiplo-denominador": {
    "pt": "múltiplo",
    "ru": "кратное",
    "explanation_pt": "Número que se obtém multiplicando outro número por um número natural.",
    "explanation_ru": "Число, которое получается при умножении другого числа на натуральное число."
  },
  "subtracao-fracoes": {
    "pt": "subtração de frações",
    "ru": "вычитание дробей",
    "explanation_pt": "Operação usada para retirar ou comparar quantidades representadas por frações.",
    "explanation_ru": "Действие, которое показывает остаток или разницу между дробными количествами."
  },
  "diferenca": {
    "pt": "diferença",
    "ru": "разность",
    "explanation_pt": "Resultado de uma subtração.",
    "explanation_ru": "Результат вычитания."
  },
  "fracao-operador": {
    "pt": "fração como operador",
    "ru": "дробь как оператор",
    "explanation_pt": "Uso de uma fração para determinar uma parte de uma quantidade.",
    "explanation_ru": "Дробь показывает, какую часть заданного количества нужно найти."
  },
  "produto": {
    "pt": "produto",
    "ru": "произведение",
    "explanation_pt": "Resultado de uma multiplicação.",
    "explanation_ru": "Результат умножения."
  },
  "adicao-sucessiva": {
    "pt": "adição sucessiva",
    "ru": "повторное сложение",
    "explanation_pt": "Soma em que se repete a mesma parcela várias vezes.",
    "explanation_ru": "Сложение, при котором одно и то же слагаемое повторяется несколько раз."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT5.01.05": {
    "title": "Adicionar frações",
    "url": "#aula/5/matematica/adicionar-fracoes-05",
    "terms": [
      "denominador-comum",
      "fracoes-equivalentes",
      "numerador",
      "denominador",
      "adicao-fracoes",
      "multiplo-denominador"
    ]
  },
  "MAT5.01.06": {
    "title": "Subtrair frações",
    "url": "#aula/5/matematica/subtrair-fracoes-06",
    "terms": [
      "denominador-comum",
      "fracoes-equivalentes",
      "subtracao-fracoes",
      "diferenca"
    ]
  },
  "MAT5.01.07": {
    "title": "Multiplicar frações e números naturais",
    "url": "#aula/5/matematica/multiplicar-fracoes-e-naturais-07",
    "terms": [
      "fracao",
      "numerador",
      "denominador",
      "fracao-operador",
      "produto",
      "adicao-sucessiva"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "5",
    "subject": "matematica",
    "slug": "fracoes-decimais-percentagens-08",
    "title": "Frações, decimais e percentagens",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=37",
      "target": "Relacionar frações, decimais e percentagens"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "comparar-decimais-na-reta-09",
    "title": "Comparar decimais na reta numérica",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=37",
      "target": "Comparar, ordenar e representar decimais na reta numérica"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "aproximar-e-arredondar-decimais-10",
    "title": "Aproximar e arredondar decimais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=38",
      "target": "Determinar aproximações por defeito e por excesso e arredondar até às centésimas"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "decimal": {
    "pt": "número decimal",
    "ru": "десятичная дробь",
    "explanation_pt": "Número que pode ser escrito com vírgula e um número finito de algarismos depois dela.",
    "explanation_ru": "Число, которое можно записать с конечным количеством цифр после запятой."
  },
  "percentagem": {
    "pt": "percentagem",
    "ru": "процент",
    "explanation_pt": "Forma de exprimir uma quantidade em relação a cem.",
    "explanation_ru": "Способ записать, сколько частей приходится на сто."
  },
  "centesima": {
    "pt": "centésima",
    "ru": "сотая доля",
    "explanation_pt": "Uma de cem partes iguais da unidade.",
    "explanation_ru": "Одна из ста равных частей целого."
  },
  "decima": {
    "pt": "décima",
    "ru": "десятая доля",
    "explanation_pt": "Uma de dez partes iguais da unidade.",
    "explanation_ru": "Одна из десяти равных частей целого."
  },
  "milesima": {
    "pt": "milésima",
    "ru": "тысячная доля",
    "explanation_pt": "Uma de mil partes iguais da unidade.",
    "explanation_ru": "Одна из тысячи равных частей целого."
  },
  "parte-decimal": {
    "pt": "parte decimal",
    "ru": "дробная часть",
    "explanation_pt": "Parte de um número correspondente às décimas, centésimas e outras subdivisões da unidade.",
    "explanation_ru": "Часть числа меньше единицы, которую записывают цифрами после запятой."
  },
  "aproximacao-por-defeito": {
    "pt": "aproximação por defeito",
    "ru": "приближение снизу",
    "explanation_pt": "Maior valor, com a precisão pedida, que não ultrapassa o número dado.",
    "explanation_ru": "Наибольшее число с нужной точностью, которое не превышает исходное."
  },
  "aproximacao-por-excesso": {
    "pt": "aproximação por excesso",
    "ru": "приближение сверху",
    "explanation_pt": "Menor valor, com a precisão pedida, que não fica abaixo do número dado.",
    "explanation_ru": "Наименьшее число с нужной точностью, которое не меньше исходного."
  },
  "arredondamento": {
    "pt": "arredondamento",
    "ru": "округление",
    "explanation_pt": "Escolha do valor mais próximo com a precisão pedida, seguindo uma regra nos casos de empate.",
    "explanation_ru": "Выбор ближайшего числа с нужной точностью. Если расстояния равны, применяется правило округления."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT5.01.08": {
    "title": "Frações, decimais e percentagens",
    "url": "#aula/5/matematica/fracoes-decimais-percentagens-08",
    "terms": [
      "fracao",
      "metade",
      "fracoes-equivalentes",
      "decimal",
      "percentagem",
      "centesima"
    ]
  },
  "MAT5.01.09": {
    "title": "Comparar decimais na reta numérica",
    "url": "#aula/5/matematica/comparar-decimais-na-reta-09",
    "terms": [
      "decimal",
      "centesima",
      "reta-numerica",
      "ordem-crescente",
      "decima",
      "milesima",
      "parte-decimal"
    ]
  },
  "MAT5.01.10": {
    "title": "Aproximar e arredondar decimais",
    "url": "#aula/5/matematica/aproximar-e-arredondar-decimais-10",
    "terms": [
      "centesima",
      "milesima",
      "aproximacao-por-defeito",
      "aproximacao-por-excesso",
      "arredondamento"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "5",
    "subject": "matematica",
    "slug": "multiplicar-decimais-11",
    "title": "Multiplicar números decimais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=40",
      "target": "Multiplicar decimais e explicar o valor das casas decimais"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "dividir-decimais-por-naturais-12",
    "title": "Dividir decimais por números naturais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=41",
      "target": "Dividir decimais por naturais e verificar o quociente pela multiplicação"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "dividir-por-decimais-13",
    "title": "Dividir por números decimais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=41",
      "target": "Relacionar a divisão por 0,1, 0,01 e 0,001 com a multiplicação e dividir por outros decimais"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "fator-multiplicacao": {
    "pt": "fator",
    "ru": "множитель",
    "explanation_pt": "Cada um dos números que se multiplicam para obter um produto.",
    "explanation_ru": "Каждое из чисел, которые перемножают."
  },
  "dividendo": {
    "pt": "dividendo",
    "ru": "делимое",
    "explanation_pt": "Número que se divide.",
    "explanation_ru": "Число, которое делят."
  },
  "divisor": {
    "pt": "divisor",
    "ru": "делитель",
    "explanation_pt": "Número pelo qual se divide.",
    "explanation_ru": "Число, на которое делят."
  },
  "quociente": {
    "pt": "quociente",
    "ru": "частное",
    "explanation_pt": "Resultado de uma divisão.",
    "explanation_ru": "Результат деления."
  },
  "quociente-invariante": {
    "pt": "conservação do quociente",
    "ru": "сохранение частного",
    "explanation_pt": "Ao multiplicar o dividendo e o divisor pelo mesmo número positivo, o resultado da divisão mantém-se.",
    "explanation_ru": "Если умножить делимое и делитель на одно и то же положительное число, частное не изменится."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT5.01.11": {
    "title": "Multiplicar números decimais",
    "url": "#aula/5/matematica/multiplicar-decimais-11",
    "terms": [
      "produto",
      "decima",
      "centesima",
      "milesima",
      "fator-multiplicacao"
    ]
  },
  "MAT5.01.12": {
    "title": "Dividir decimais por números naturais",
    "url": "#aula/5/matematica/dividir-decimais-por-naturais-12",
    "terms": [
      "decimal",
      "decima",
      "dividendo",
      "divisor",
      "quociente"
    ]
  },
  "MAT5.01.13": {
    "title": "Dividir por números decimais",
    "url": "#aula/5/matematica/dividir-por-decimais-13",
    "terms": [
      "divisor",
      "dividendo",
      "quociente",
      "decima",
      "centesima",
      "milesima",
      "quociente-invariante"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "5",
    "subject": "matematica",
    "slug": "multiplos-e-divisores-14",
    "title": "Múltiplos e divisores",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=34",
      "target": "Identificar múltiplos e divisores e justificar as suas relações"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "criterios-de-divisibilidade-15",
    "title": "Critérios de divisibilidade",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=34",
      "target": "Usar critérios de divisibilidade para identificar múltiplos e divisores"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "numeros-primos-e-compostos-16",
    "title": "Números primos e compostos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=35",
      "target": "Identificar números primos menores que 100 e aplicá-los em problemas"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "divisao-exata": {
    "pt": "divisão exata",
    "ru": "деление без остатка",
    "explanation_pt": "Divisão inteira cujo resto é zero.",
    "explanation_ru": "Деление, при котором остаток равен нулю."
  },
  "resto-divisao": {
    "pt": "resto da divisão",
    "ru": "остаток от деления",
    "explanation_pt": "Quantidade que sobra numa divisão inteira.",
    "explanation_ru": "То, что остаётся после деления на целые равные группы."
  },
  "criterio-divisibilidade": {
    "pt": "critério de divisibilidade",
    "ru": "признак делимости",
    "explanation_pt": "Regra para reconhecer se um número é divisível por outro sem efetuar a divisão completa.",
    "explanation_ru": "Правило, по которому можно проверить делимость без выполнения полного деления."
  },
  "algarismo-das-unidades": {
    "pt": "algarismo das unidades",
    "ru": "цифра единиц",
    "explanation_pt": "Último algarismo de um número inteiro escrito na base dez.",
    "explanation_ru": "Последняя цифра целого числа в десятичной записи."
  },
  "numero-primo": {
    "pt": "número primo",
    "ru": "простое число",
    "explanation_pt": "Número natural com exatamente dois divisores positivos.",
    "explanation_ru": "Натуральное число, у которого ровно два положительных делителя."
  },
  "numero-composto": {
    "pt": "número composto",
    "ru": "составное число",
    "explanation_pt": "Número natural maior do que 1 que tem mais de dois divisores positivos.",
    "explanation_ru": "Натуральное число больше 1, у которого больше двух положительных делителей."
  },
  "crivo": {
    "pt": "crivo",
    "ru": "решето",
    "explanation_pt": "Método para encontrar primos, eliminando múltiplos numa lista de números.",
    "explanation_ru": "Способ найти простые числа, вычёркивая кратные из списка."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT5.02.01": {
    "title": "Múltiplos e divisores",
    "url": "#aula/5/matematica/multiplos-e-divisores-14",
    "terms": [
      "multiplo-denominador",
      "divisor",
      "fator-multiplicacao",
      "divisao-exata",
      "resto-divisao"
    ]
  },
  "MAT5.02.02": {
    "title": "Critérios de divisibilidade",
    "url": "#aula/5/matematica/criterios-de-divisibilidade-15",
    "terms": [
      "divisao-exata",
      "multiplo-denominador",
      "criterio-divisibilidade",
      "algarismo-das-unidades"
    ]
  },
  "MAT5.02.03": {
    "title": "Números primos e compostos",
    "url": "#aula/5/matematica/numeros-primos-e-compostos-16",
    "terms": [
      "divisor",
      "criterio-divisibilidade",
      "numero-primo",
      "numero-composto",
      "crivo"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "5",
    "subject": "matematica",
    "slug": "potencias-base-e-expoente-17",
    "title": "Potências: base e expoente",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=35",
      "target": "Interpretar uma potência como um produto de fatores iguais"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "potencias-de-base-dez-18",
    "title": "Potências de base 10",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=36",
      "target": "Passar entre potências de base 10 e a escrita dos números"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "crescimento-com-potencias-19",
    "title": "Crescimento em etapas e potências",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=35",
      "target": "Modelar situações em que se multiplica repetidamente pelo mesmo número"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "potencia": {
    "pt": "potência",
    "ru": "степень",
    "explanation_pt": "Forma de escrever um produto de fatores iguais, usando uma base e um expoente.",
    "explanation_ru": "Запись произведения одинаковых множителей с помощью основания и показателя."
  },
  "base-potencia": {
    "pt": "base de uma potência",
    "ru": "основание степени",
    "explanation_pt": "Número que se repete como fator.",
    "explanation_ru": "Число, которое повторяется как множитель."
  },
  "expoente": {
    "pt": "expoente",
    "ru": "показатель степени",
    "explanation_pt": "Neste contexto, número de vezes que a base aparece como fator.",
    "explanation_ru": "Здесь показывает, сколько раз основание записывают как множитель."
  },
  "potencia-base-dez": {
    "pt": "potência de base 10",
    "ru": "степень числа 10",
    "explanation_pt": "Potência em que o número que se repete como fator é 10.",
    "explanation_ru": "Степень, в которой повторяющийся множитель равен 10."
  },
  "duplicacao": {
    "pt": "duplicação",
    "ru": "удвоение",
    "explanation_pt": "Multiplicação de uma quantidade por 2.",
    "explanation_ru": "Умножение количества на 2."
  },
  "crescimento-multiplicativo": {
    "pt": "crescimento multiplicativo",
    "ru": "рост с постоянным множителем",
    "explanation_pt": "Crescimento em que, de passo para passo, a quantidade é multiplicada pelo mesmo fator maior do que 1.",
    "explanation_ru": "Рост, при котором на каждом шаге количество умножают на одно и то же число больше 1."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT5.02.04": {
    "title": "Potências: base e expoente",
    "url": "#aula/5/matematica/potencias-base-e-expoente-17",
    "terms": [
      "produto",
      "fator-multiplicacao",
      "potencia",
      "base-potencia",
      "expoente"
    ]
  },
  "MAT5.02.05": {
    "title": "Potências de base 10",
    "url": "#aula/5/matematica/potencias-de-base-dez-18",
    "terms": [
      "potencia",
      "base-potencia",
      "expoente",
      "potencia-base-dez"
    ]
  },
  "MAT5.02.06": {
    "title": "Crescimento em etapas e potências",
    "url": "#aula/5/matematica/crescimento-com-potencias-19",
    "terms": [
      "potencia",
      "expoente",
      "fator-multiplicacao",
      "duplicacao",
      "crescimento-multiplicativo"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "5",
    "subject": "matematica",
    "slug": "regularidades-e-sequencias-20",
    "title": "Regularidades e sequências",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=46",
      "target": "Identificar uma lei de formação e continuar sequências"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "termo-geral-e-posicao-21",
    "title": "Da posição ao termo geral",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=46",
      "target": "Representar uma sequência por uma regra direta e verificar se um número lhe pertence"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "expressoes-com-letras-22",
    "title": "Expressões com letras",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=47",
      "target": "Traduzir situações em expressões e calcular o valor por substituição"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "sequencia-numerica": {
    "pt": "sequência numérica",
    "ru": "числовая последовательность",
    "explanation_pt": "Lista ordenada de números, em que cada número ocupa uma posição.",
    "explanation_ru": "Числа, записанные в определённом порядке. У каждого числа есть своё место."
  },
  "termo-sequencia": {
    "pt": "termo de uma sequência",
    "ru": "член последовательности",
    "explanation_pt": "Elemento que ocupa uma posição numa sequência.",
    "explanation_ru": "Элемент, который стоит на определённом месте в последовательности."
  },
  "lei-formacao": {
    "pt": "lei de formação",
    "ru": "правило построения",
    "explanation_pt": "Regra que indica como obter os termos de uma sequência.",
    "explanation_ru": "Правило, по которому можно получить члены последовательности."
  },
  "posicao-sequencia": {
    "pt": "posição",
    "ru": "номер члена",
    "explanation_pt": "Lugar ocupado por um termo na sequência.",
    "explanation_ru": "Место члена в последовательности."
  },
  "termo-geral": {
    "pt": "termo geral",
    "ru": "формула общего члена",
    "explanation_pt": "Regra que permite calcular um termo a partir da sua posição.",
    "explanation_ru": "Правило, по которому можно вычислить член по его номеру."
  },
  "expressao-algebrica": {
    "pt": "expressão algébrica",
    "ru": "алгебраическое выражение",
    "explanation_pt": "Expressão que combina números, letras e operações.",
    "explanation_ru": "Запись, в которой есть числа, буквы и математические действия."
  },
  "variavel-algebra": {
    "pt": "variável",
    "ru": "переменная",
    "explanation_pt": "Letra que representa um número que pode assumir valores diferentes.",
    "explanation_ru": "Буква, которая может принимать разные числовые значения."
  },
  "substituicao-algebra": {
    "pt": "substituição",
    "ru": "подстановка",
    "explanation_pt": "Troca de uma letra por um valor na expressão.",
    "explanation_ru": "Замена буквы её числовым значением в выражении."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT5.03.01": {
    "title": "Regularidades e sequências",
    "url": "#aula/5/matematica/regularidades-e-sequencias-20",
    "terms": [
      "duplicacao",
      "sequencia-numerica",
      "termo-sequencia",
      "lei-formacao"
    ]
  },
  "MAT5.03.02": {
    "title": "Da posição ao termo geral",
    "url": "#aula/5/matematica/termo-geral-e-posicao-21",
    "terms": [
      "sequencia-numerica",
      "termo-sequencia",
      "lei-formacao",
      "divisao-exata",
      "posicao-sequencia",
      "termo-geral"
    ]
  },
  "MAT5.03.03": {
    "title": "Expressões com letras",
    "url": "#aula/5/matematica/expressoes-com-letras-22",
    "terms": [
      "produto",
      "expressao-algebrica",
      "variavel-algebra",
      "substituicao-algebra"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "5",
    "subject": "matematica",
    "slug": "expressoes-equivalentes-23",
    "title": "Expressões equivalentes",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=47",
      "target": "Reconhecer expressões equivalentes num mesmo contexto"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "distributiva-e-formas-equivalentes-24",
    "title": "Duas formas de contar: a distributiva",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=47",
      "target": "Justificar equivalências usando a propriedade distributiva e decompondo quantidades"
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "testar-equivalencia-e-contraexemplos-25",
    "title": "Testar equivalências e encontrar contraexemplos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=47",
      "target": "Distinguir a verificação de casos particulares de uma justificação geral"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "expressoes-equivalentes": {
    "pt": "expressões equivalentes",
    "ru": "равносильные выражения",
    "explanation_pt": "Expressões que têm o mesmo valor para todos os valores permitidos da variável.",
    "explanation_ru": "Выражения, значения которых совпадают при всех допустимых значениях переменной."
  },
  "valor-permitido-algebra": {
    "pt": "valor permitido",
    "ru": "допустимое значение",
    "explanation_pt": "Valor que a variável pode assumir no contexto do problema.",
    "explanation_ru": "Значение, которое переменная может принимать по смыслу задачи."
  },
  "propriedade-distributiva": {
    "pt": "propriedade distributiva",
    "ru": "распределительное свойство",
    "explanation_pt": "Regra que permite multiplicar uma soma multiplicando cada parcela e somando os produtos.",
    "explanation_ru": "При умножении суммы можно умножить каждое слагаемое отдельно и сложить результаты."
  },
  "parenteses": {
    "pt": "parênteses",
    "ru": "скобки",
    "explanation_pt": "Sinais que agrupam uma parte da expressão.",
    "explanation_ru": "Знаки, которые объединяют часть выражения."
  },
  "contraexemplo-algebra": {
    "pt": "contraexemplo",
    "ru": "контрпример",
    "explanation_pt": "Caso que mostra que uma afirmação apresentada como geral é falsa.",
    "explanation_ru": "Пример, который опровергает утверждение, заявленное как верное во всех случаях."
  },
  "justificacao-geral": {
    "pt": "justificação geral",
    "ru": "обоснование для всех случаев",
    "explanation_pt": "Explicação que se aplica a todos os valores permitidos, não apenas aos que foram testados.",
    "explanation_ru": "Объяснение, которое работает для всех допустимых значений, а не только для проверенных."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT5.03.04": {
    "title": "Expressões equivalentes",
    "url": "#aula/5/matematica/expressoes-equivalentes-23",
    "terms": [
      "expressao-algebrica",
      "variavel-algebra",
      "substituicao-algebra",
      "expressoes-equivalentes",
      "valor-permitido-algebra"
    ]
  },
  "MAT5.03.05": {
    "title": "Duas formas de contar: a distributiva",
    "url": "#aula/5/matematica/distributiva-e-formas-equivalentes-24",
    "terms": [
      "expressoes-equivalentes",
      "produto",
      "propriedade-distributiva",
      "parenteses"
    ]
  },
  "MAT5.03.06": {
    "title": "Testar equivalências e encontrar contraexemplos",
    "url": "#aula/5/matematica/testar-equivalencia-e-contraexemplos-25",
    "terms": [
      "expressoes-equivalentes",
      "substituicao-algebra",
      "propriedade-distributiva",
      "contraexemplo-algebra",
      "justificacao-geral"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "6",
    "subject": "matematica",
    "slug": "decomposicao-em-fatores-primos-01",
    "title": "Decomposição em fatores primos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=34",
      "target": "Decompor números naturais em fatores primos e reconhecer a unicidade da decomposição"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "maximo-divisor-comum-02",
    "title": "Máximo divisor comum",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=35",
      "target": "Determinar o m.d.c. e aplicá-lo a problemas de agrupamento"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "minimo-multiplo-comum-03",
    "title": "Mínimo múltiplo comum",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=35",
      "target": "Determinar o m.m.c. e distinguir problemas de coincidência e de agrupamento"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "fator-primo": {
    "pt": "fator primo",
    "ru": "простой множитель",
    "explanation_pt": "Número primo que aparece na decomposição de um número em produto.",
    "explanation_ru": "Простое число, которое входит в разложение числа на множители."
  },
  "decomposicao-fatores-primos": {
    "pt": "decomposição em fatores primos",
    "ru": "разложение на простые множители",
    "explanation_pt": "Escrita de um número natural maior do que 1 como produto de números primos.",
    "explanation_ru": "Запись натурального числа больше 1 в виде произведения простых чисел."
  },
  "divisor-comum": {
    "pt": "divisor comum",
    "ru": "общий делитель",
    "explanation_pt": "Divisor positivo de dois ou mais números ao mesmo tempo.",
    "explanation_ru": "Положительное число, на которое без остатка делится каждое из данных чисел."
  },
  "maximo-divisor-comum": {
    "pt": "máximo divisor comum",
    "ru": "наибольший общий делитель",
    "explanation_pt": "Maior divisor positivo comum a dois ou mais números.",
    "explanation_ru": "Наибольшее число, которое является делителем каждого из данных чисел."
  },
  "multiplo-comum": {
    "pt": "múltiplo comum",
    "ru": "общее кратное",
    "explanation_pt": "Número que é múltiplo de dois ou mais números ao mesmo tempo.",
    "explanation_ru": "Число, которое кратно каждому из данных чисел."
  },
  "minimo-multiplo-comum": {
    "pt": "mínimo múltiplo comum",
    "ru": "наименьшее общее кратное",
    "explanation_pt": "Menor múltiplo positivo comum a dois ou mais números.",
    "explanation_ru": "Самое маленькое положительное число, которое кратно каждому из данных чисел."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.01.01": {
    "title": "Decomposição em fatores primos",
    "url": "#aula/6/matematica/decomposicao-em-fatores-primos-01",
    "terms": [
      "numero-primo",
      "numero-composto",
      "potencia",
      "fator-primo",
      "decomposicao-fatores-primos"
    ]
  },
  "MAT6.01.02": {
    "title": "Máximo divisor comum",
    "url": "#aula/6/matematica/maximo-divisor-comum-02",
    "terms": [
      "divisor",
      "decomposicao-fatores-primos",
      "expoente",
      "divisor-comum",
      "maximo-divisor-comum"
    ]
  },
  "MAT6.01.03": {
    "title": "Mínimo múltiplo comum",
    "url": "#aula/6/matematica/minimo-multiplo-comum-03",
    "terms": [
      "multiplo-denominador",
      "maximo-divisor-comum",
      "decomposicao-fatores-primos",
      "multiplo-comum",
      "minimo-multiplo-comum"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "6",
    "subject": "matematica",
    "slug": "potencias-com-a-mesma-base-04",
    "title": "Potências com a mesma base",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=35",
      "target": "Multiplicar e dividir potências com a mesma base"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "potencias-com-o-mesmo-expoente-05",
    "title": "Potências com o mesmo expoente",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=35",
      "target": "Multiplicar e dividir potências com o mesmo expoente"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "escolher-regras-de-potencias-06",
    "title": "Escolher a regra certa para potências",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=35",
      "target": "Selecionar e justificar regras de potências e completar igualdades"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "potencias-mesma-base": {
    "pt": "potências com a mesma base",
    "ru": "степени с одинаковым основанием",
    "explanation_pt": "Potências em que o número que se repete como fator é o mesmo.",
    "explanation_ru": "Степени, в которых повторяется один и тот же множитель."
  },
  "potencias-mesmo-expoente": {
    "pt": "potências com o mesmo expoente",
    "ru": "степени с одинаковым показателем",
    "explanation_pt": "Potências em que o número de fatores repetidos é o mesmo.",
    "explanation_ru": "Степени, в которых основания записаны множителями одинаковое число раз."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.01.04": {
    "title": "Potências com a mesma base",
    "url": "#aula/6/matematica/potencias-com-a-mesma-base-04",
    "terms": [
      "potencia",
      "base-potencia",
      "expoente",
      "quociente",
      "potencias-mesma-base"
    ]
  },
  "MAT6.01.05": {
    "title": "Potências com o mesmo expoente",
    "url": "#aula/6/matematica/potencias-com-o-mesmo-expoente-05",
    "terms": [
      "base-potencia",
      "expoente",
      "produto",
      "divisor",
      "potencias-mesmo-expoente"
    ]
  },
  "MAT6.01.06": {
    "title": "Escolher a regra certa para potências",
    "url": "#aula/6/matematica/escolher-regras-de-potencias-06",
    "terms": [
      "potencias-mesma-base",
      "potencias-mesmo-expoente",
      "produto",
      "quociente",
      "contraexemplo-algebra"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "6",
    "subject": "matematica",
    "slug": "fracoes-irredutiveis-07",
    "title": "Frações irredutíveis",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=36",
      "target": "Determinar a fração irredutível equivalente"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "somar-e-subtrair-fracoes-08",
    "title": "Somar e subtrair frações com denominadores diferentes",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=36",
      "target": "Adicionar e subtrair frações usando um denominador comum"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "multiplicar-fracoes-e-inversos-09",
    "title": "Multiplicar frações e reconhecer inversos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=36",
      "target": "Multiplicar frações, interpretar um modelo de área e reconhecer inversos"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "dividir-fracoes-10",
    "title": "Dividir frações: quantas vezes cabe?",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=37",
      "target": "Interpretar a divisão de frações e multiplicar pelo inverso do divisor"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "fracao-irredutivel": {
    "pt": "fração irredutível",
    "ru": "несократимая дробь",
    "explanation_pt": "Fração cujo numerador e denominador têm máximo divisor comum igual a 1.",
    "explanation_ru": "Дробь, у числителя и знаменателя которой НОД равен 1."
  },
  "inverso-multiplicativo": {
    "pt": "inverso de um número",
    "ru": "обратное число",
    "explanation_pt": "Número que, multiplicado pelo número original, dá 1. O zero não tem inverso.",
    "explanation_ru": "Число, которое при умножении на исходное даёт 1. У нуля обратного числа нет."
  },
  "divisao-fracoes": {
    "pt": "divisão de frações",
    "ru": "деление дробей",
    "explanation_pt": "Operação em que se pode multiplicar o dividendo pelo inverso do divisor não nulo.",
    "explanation_ru": "Действие, которое можно выполнить, умножив делимое на число, обратное ненулевому делителю."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.02.01": {
    "title": "Frações irredutíveis",
    "url": "#aula/6/matematica/fracoes-irredutiveis-07",
    "terms": [
      "simplificar-fracao",
      "maximo-divisor-comum",
      "fracoes-equivalentes",
      "fracao-irredutivel"
    ]
  },
  "MAT6.02.02": {
    "title": "Somar e subtrair frações com denominadores diferentes",
    "url": "#aula/6/matematica/somar-e-subtrair-fracoes-08",
    "terms": [
      "denominador-comum",
      "minimo-multiplo-comum",
      "adicao-fracoes",
      "subtracao-fracoes"
    ]
  },
  "MAT6.02.03": {
    "title": "Multiplicar frações e reconhecer inversos",
    "url": "#aula/6/matematica/multiplicar-fracoes-e-inversos-09",
    "terms": [
      "numerador",
      "denominador",
      "produto",
      "fracao-irredutivel",
      "inverso-multiplicativo"
    ]
  },
  "MAT6.02.04": {
    "title": "Dividir frações: quantas vezes cabe?",
    "url": "#aula/6/matematica/dividir-fracoes-10",
    "terms": [
      "inverso-multiplicativo",
      "dividendo",
      "divisor",
      "quociente",
      "divisao-fracoes"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "6",
    "subject": "matematica",
    "slug": "potencias-de-base-fracionaria-11",
    "title": "Potências de base fracionária",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=38",
      "target": "Calcular potências de base fracionária e interpretar reduções sucessivas"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "expressoes-numericas-e-prioridades-12",
    "title": "Expressões numéricas e ordem das operações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=38",
      "target": "Representar situações e calcular expressões com parênteses, potências e as quatro operações"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "calculo-mental-com-fracoes-13",
    "title": "Cálculo mental com frações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=39",
      "target": "Aplicar propriedades da adição e da multiplicação para simplificar cálculos com frações"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "base-fracionaria": {
    "pt": "base fracionária",
    "ru": "дробное основание",
    "explanation_pt": "Fração que funciona como base de uma potência.",
    "explanation_ru": "Дробь, которую повторяют как множитель при возведении в степень."
  },
  "expressao-numerica": {
    "pt": "expressão numérica",
    "ru": "числовое выражение",
    "explanation_pt": "Escrita com números, operações e, quando necessário, parênteses.",
    "explanation_ru": "Запись из чисел и действий, при необходимости со скобками."
  },
  "prioridade-operacoes": {
    "pt": "prioridade das operações",
    "ru": "порядок действий",
    "explanation_pt": "Regras que determinam quais as operações a efetuar primeiro numa expressão.",
    "explanation_ru": "Правила, которые показывают, какие действия выполняют первыми."
  },
  "reagrupar-calculo": {
    "pt": "reagrupar",
    "ru": "перегруппировать",
    "explanation_pt": "Organizar parcelas ou fatores em grupos diferentes, sem alterar a soma ou o produto.",
    "explanation_ru": "Объединить слагаемые или множители по-другому, не меняя сумму или произведение."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.02.05": {
    "title": "Potências de base fracionária",
    "url": "#aula/6/matematica/potencias-de-base-fracionaria-11",
    "terms": [
      "base-potencia",
      "expoente",
      "potencia",
      "parenteses",
      "base-fracionaria"
    ]
  },
  "MAT6.02.06": {
    "title": "Expressões numéricas e ordem das operações",
    "url": "#aula/6/matematica/expressoes-numericas-e-prioridades-12",
    "terms": [
      "parenteses",
      "potencia",
      "expressao-numerica",
      "prioridade-operacoes"
    ]
  },
  "MAT6.02.07": {
    "title": "Cálculo mental com frações",
    "url": "#aula/6/matematica/calculo-mental-com-fracoes-13",
    "terms": [
      "inverso-multiplicativo",
      "adicao-fracoes",
      "produto",
      "reagrupar-calculo"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "6",
    "subject": "matematica",
    "slug": "sequencias-com-fracoes-e-potencias-14",
    "title": "Sequências com frações e potências",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=40",
      "target": "Descrever sequências crescentes e decrescentes e verificar se um número é um termo"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "razao-proporcao-e-constante-15",
    "title": "Razão, proporção e constante",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=41",
      "target": "Interpretar razões e proporções e determinar a constante de proporcionalidade"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "proporcionalidade-direta-tabela-e-formula-16",
    "title": "Proporcionalidade direta: da tabela à fórmula",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=42",
      "target": "Distinguir relações proporcionais e resolver problemas com valores em falta"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "sequencia-decrescente": {
    "pt": "sequência decrescente",
    "ru": "убывающая последовательность",
    "explanation_pt": "Sequência em que cada termo é menor do que o anterior.",
    "explanation_ru": "Последовательность, в которой каждый следующий член меньше предыдущего."
  },
  "razao-matematica": {
    "pt": "razão",
    "ru": "отношение",
    "explanation_pt": "Quociente que compara duas quantidades numa ordem definida.",
    "explanation_ru": "Частное, которое сравнивает две величины в заданном порядке."
  },
  "proporcao-matematica": {
    "pt": "proporção",
    "ru": "пропорция",
    "explanation_pt": "Igualdade entre duas razões.",
    "explanation_ru": "Равенство двух отношений."
  },
  "constante-proporcionalidade": {
    "pt": "constante de proporcionalidade",
    "ru": "коэффициент пропорциональности",
    "explanation_pt": "Número fixo pelo qual se multiplica uma grandeza para obter a outra numa relação de proporcionalidade direta.",
    "explanation_ru": "Постоянное число, на которое умножают одну величину, чтобы получить другую при прямой пропорциональности."
  },
  "proporcionalidade-direta": {
    "pt": "proporcionalidade direta",
    "ru": "прямая пропорциональность",
    "explanation_pt": "Relação em que uma grandeza se obtém multiplicando a outra por uma constante.",
    "explanation_ru": "Зависимость, при которой одну величину получают умножением другой на постоянное число."
  },
  "valor-omisso": {
    "pt": "valor omisso",
    "ru": "пропущенное значение",
    "explanation_pt": "Valor em falta que se pode encontrar pela relação entre os dados.",
    "explanation_ru": "Недостающее значение, которое можно найти по связи между данными."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.03.01": {
    "title": "Sequências com frações e potências",
    "url": "#aula/6/matematica/sequencias-com-fracoes-e-potencias-14",
    "terms": [
      "lei-formacao",
      "termo-geral",
      "base-fracionaria",
      "expoente",
      "sequencia-decrescente"
    ]
  },
  "MAT6.03.02": {
    "title": "Razão, proporção e constante",
    "url": "#aula/6/matematica/razao-proporcao-e-constante-15",
    "terms": [
      "fracoes-equivalentes",
      "razao-matematica",
      "proporcao-matematica",
      "constante-proporcionalidade"
    ]
  },
  "MAT6.03.03": {
    "title": "Proporcionalidade direta: da tabela à fórmula",
    "url": "#aula/6/matematica/proporcionalidade-direta-tabela-e-formula-16",
    "terms": [
      "constante-proporcionalidade",
      "expressao-algebrica",
      "proporcionalidade-direta",
      "valor-omisso"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "6",
    "subject": "matematica",
    "slug": "questoes-estatisticas-e-recolha-17",
    "title": "Questões estatísticas e recolha de dados",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=44",
      "target": "Formular uma questão sobre uma característica contínua e planear a recolha de dados"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "dados-continuos-em-classes-18",
    "title": "Dados contínuos em classes",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=45",
      "target": "Organizar medições em intervalos de igual amplitude"
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "tabelas-de-frequencias-por-classes-19",
    "title": "Tabelas de frequências por classes",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=46",
      "target": "Construir e verificar tabelas com frequências absolutas e relativas por classes"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "questao-estatistica-continua": {
    "pt": "questão estatística",
    "ru": "статистический вопрос",
    "explanation_pt": "Pergunta que se investiga recolhendo dados que podem variar entre observações.",
    "explanation_ru": "Вопрос, на который отвечают, собирая данные. Результаты отдельных наблюдений могут различаться."
  },
  "dados-continuos": {
    "pt": "dados quantitativos contínuos",
    "ru": "непрерывные количественные данные",
    "explanation_pt": "Valores de uma medição que podem assumir qualquer valor dentro de um intervalo, mesmo que sejam registados com arredondamento.",
    "explanation_ru": "Результаты измерения, которые могут принимать любое значение внутри промежутка, даже если их записывают с округлением."
  },
  "classe-dados": {
    "pt": "classe de dados",
    "ru": "интервал группировки",
    "explanation_pt": "Intervalo que reúne valores para facilitar a leitura dos dados.",
    "explanation_ru": "Промежуток, в который объединяют значения, чтобы данные было легче читать."
  },
  "amplitude-classe": {
    "pt": "amplitude de uma classe",
    "ru": "ширина интервала",
    "explanation_pt": "Diferença entre o limite superior e o limite inferior de uma classe.",
    "explanation_ru": "Разность между верхней и нижней границами интервала."
  },
  "frequencia-absoluta-classe": {
    "pt": "frequência absoluta de uma classe",
    "ru": "абсолютная частота интервала",
    "explanation_pt": "Número de observações com valores que pertencem à classe.",
    "explanation_ru": "Число наблюдений, значения которых попали в интервал."
  },
  "frequencia-relativa-classe": {
    "pt": "frequência relativa de uma classe",
    "ru": "относительная частота интервала",
    "explanation_pt": "Frequência absoluta da classe dividida pelo número total de observações. Pode ser expressa como percentagem.",
    "explanation_ru": "Доля наблюдений в интервале. Чтобы её найти, делим число наблюдений в интервале на общее число наблюдений."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.04.01": {
    "title": "Questões estatísticas e recolha de dados",
    "url": "#aula/6/matematica/questoes-estatisticas-e-recolha-17",
    "terms": [
      "questao-estatistica-continua",
      "dados-continuos"
    ]
  },
  "MAT6.04.02": {
    "title": "Dados contínuos em classes",
    "url": "#aula/6/matematica/dados-continuos-em-classes-18",
    "terms": [
      "dados-continuos",
      "classe-dados",
      "amplitude-classe"
    ]
  },
  "MAT6.04.03": {
    "title": "Tabelas de frequências por classes",
    "url": "#aula/6/matematica/tabelas-de-frequencias-por-classes-19",
    "terms": [
      "frequencia-absoluta-classe",
      "frequencia-relativa-classe",
      "classe-dados"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "6",
    "subject": "matematica",
    "slug": "graficos-de-linha-20",
    "title": "Gráficos de linha: ler a evolução",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=46",
      "target": "Representar e interpretar a evolução temporal com título, legenda e fonte."
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "histogramas-21",
    "title": "Histogramas: das classes aos retângulos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=47",
      "target": "Construir e interpretar histogramas com classes de igual amplitude."
    }
  }
]);
Object.assign(HGP_WORDS, {
  "grafico-de-linha": {
    "pt": "gráfico de linha",
    "ru": "линейный график",
    "explanation_pt": "Gráfico com pontos ligados por segmentos que permite acompanhar a evolução de uma grandeza ao longo do tempo.",
    "explanation_ru": "График, на котором точки соединены отрезками. Он помогает проследить, как величина меняется со временем."
  },
  "escala-grafico": {
    "pt": "escala",
    "ru": "шкала графика",
    "explanation_pt": "Relação entre a distância no eixo e a diferença de valores que ela representa.",
    "explanation_ru": "Правило, по которому расстояние на оси соответствует разности между значениями."
  },
  "legenda-grafico": {
    "pt": "legenda",
    "ru": "легенда графика",
    "explanation_pt": "Chave que explica o significado das cores, linhas ou símbolos de um gráfico.",
    "explanation_ru": "Подсказка, которая объясняет, что обозначают цвета, линии и символы графика."
  },
  "histograma": {
    "pt": "histograma",
    "ru": "гистограмма",
    "explanation_pt": "Gráfico que agrupa valores numéricos em intervalos. Com classes de igual largura, a altura de cada retângulo pode indicar a frequência da classe.",
    "explanation_ru": "График, который группирует числа по интервалам. При одинаковой ширине интервалов высота каждого прямоугольника может показывать частоту."
  },
  "fonte-dados-grafico": {
    "pt": "fonte dos dados",
    "ru": "источник данных",
    "explanation_pt": "Indicação de onde vieram os dados usados num gráfico ou numa tabela.",
    "explanation_ru": "Указание, откуда взяты данные для графика или таблицы."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.04.04": {
    "title": "Gráficos de linha: ler a evolução",
    "url": "#aula/6/matematica/graficos-de-linha-20",
    "terms": [
      "grafico-de-linha",
      "escala-grafico",
      "legenda-grafico",
      "fonte-dados-grafico"
    ]
  },
  "MAT6.04.05": {
    "title": "Histogramas: das classes aos retângulos",
    "url": "#aula/6/matematica/histogramas-21",
    "terms": [
      "histograma",
      "classe-dados",
      "amplitude-classe",
      "frequencia-absoluta-classe"
    ]
  }
});

MATH_LESSONS.push({
  "year": "6",
  "subject": "matematica",
  "slug": "leitura-critica-de-graficos-22",
  "title": "Leitura crítica de gráficos: o efeito da escala",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=48",
    "target": "Comparar gráficos com escalas diferentes e verificar conclusões apresentadas nos media."
  }
});
Object.assign(HGP_WORDS, {
  "eixo-vertical-grafico": {
    "pt": "eixo vertical",
    "ru": "вертикальная ось",
    "explanation_pt": "Eixo que, neste gráfico, indica os valores da grandeza medida.",
    "explanation_ru": "Ось, на которой в этом графике отмечены значения измеряемой величины."
  },
  "eixo-truncado-grafico": {
    "pt": "eixo truncado",
    "ru": "усечённая ось",
    "explanation_pt": "Eixo em que se omite parte do intervalo de valores. Por exemplo, um eixo que mostra apenas os valores de 46 a 54 alunos.",
    "explanation_ru": "Ось, на которой опущена часть диапазона значений. Например, на оси показаны только отметки от 46 до 54 учеников."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.04.06": {
    "title": "Leitura crítica de gráficos: o efeito da escala",
    "url": "#aula/6/matematica/leitura-critica-de-graficos-22",
    "terms": [
      "escala-grafico",
      "fonte-dados-grafico",
      "eixo-vertical-grafico",
      "eixo-truncado-grafico"
    ]
  }
});

MATH_LESSONS.push({
  "year": "6",
  "subject": "matematica",
  "slug": "classe-modal-e-interpretacao-dos-dados-23",
  "title": "Classe modal e interpretação dos dados",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=49",
    "target": "Identificar uma ou mais classes modais e interpretar o seu significado."
  }
});
Object.assign(HGP_WORDS, {
  "classe-modal": {
    "pt": "classe modal",
    "ru": "модальный интервал",
    "explanation_pt": "Intervalo cuja frequência é a mais alta da distribuição. Se várias classes tiverem a mesma frequência máxima, todas são modais.",
    "explanation_ru": "Интервал с наибольшей частотой. Если несколько интервалов делят первое место, каждый из них модальный."
  },
  "distribuicao-de-dados": {
    "pt": "distribuição dos dados",
    "ru": "распределение данных",
    "explanation_pt": "Forma como as observações se repartem pelos valores ou pelas classes.",
    "explanation_ru": "То, как наблюдения распределены по отдельным значениям или интервалам."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.04.07": {
    "title": "Classe modal e interpretação dos dados",
    "url": "#aula/6/matematica/classe-modal-e-interpretacao-dos-dados-23",
    "terms": [
      "classe-modal",
      "distribuicao-de-dados",
      "frequencia-absoluta-classe",
      "histograma"
    ]
  }
});

MATH_LESSONS.push({
  "year": "6",
  "subject": "matematica",
  "slug": "dos-dados-ao-relatorio-24",
  "title": "Dos dados ao relatório: comparar e comunicar",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=50",
    "target": "Selecionar medidas-resumo, interpretar resultados e comunicá-los em relatórios e infográficos."
  }
});
Object.assign(HGP_WORDS, {
  "medida-resumo-dados": {
    "pt": "medida-resumo",
    "ru": "сводный показатель",
    "explanation_pt": "Valor que destaca um aspeto de um conjunto de dados, como a média ou a percentagem acima de um limite.",
    "explanation_ru": "Число, которое показывает одну из особенностей набора данных, например среднее или долю значений выше порога."
  },
  "relatorio-estatistico": {
    "pt": "relatório estatístico",
    "ru": "статистический отчёт",
    "explanation_pt": "Texto que apresenta a pergunta do estudo, os dados usados, os resultados e as conclusões.",
    "explanation_ru": "Текст, в котором указаны вопрос исследования, использованные данные, результаты и выводы."
  },
  "infografico-estatistico": {
    "pt": "infográfico",
    "ru": "инфографика",
    "explanation_pt": "Apresentação visual que combina números, texto e elementos gráficos para comunicar resultados.",
    "explanation_ru": "Наглядное представление результатов с помощью чисел, текста и графических элементов."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.04.08": {
    "title": "Dos dados ao relatório: comparar e comunicar",
    "url": "#aula/6/matematica/dos-dados-ao-relatorio-24",
    "terms": [
      "medida-resumo-dados",
      "relatorio-estatistico",
      "infografico-estatistico",
      "frequencia-relativa-classe",
      "fonte-dados-grafico"
    ]
  }
});

MATH_LESSONS.push({
  "year": "6",
  "subject": "matematica",
  "slug": "probabilidade-e-resultados-equiprovaveis-25",
  "title": "Probabilidade: resultados equiprováveis",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=52",
    "target": "Identificar resultados equiprováveis e comparar acontecimentos com a mesma possibilidade de ocorrer."
  }
});
Object.assign(HGP_WORDS, {
  "experiencia-aleatoria": {
    "pt": "experiência aleatória",
    "ru": "случайный эксперимент",
    "explanation_pt": "Experiência cujo resultado não sabemos de antemão, embora possamos indicar resultados possíveis.",
    "explanation_ru": "Действие, для которого можно перечислить возможные исходы, но заранее неизвестно, какой выпадет."
  },
  "resultado-possivel": {
    "pt": "resultado possível",
    "ru": "возможный исход",
    "explanation_pt": "Um dos resultados que podem ocorrer numa realização da experiência.",
    "explanation_ru": "Один из результатов, которые могут получиться при одной попытке."
  },
  "resultados-equiprovaveis": {
    "pt": "resultados equiprováveis",
    "ru": "равновозможные исходы",
    "explanation_pt": "Resultados que têm a mesma probabilidade de ocorrer.",
    "explanation_ru": "Исходы с одинаковой вероятностью."
  },
  "acontecimento-probabilidade": {
    "pt": "acontecimento",
    "ru": "событие",
    "explanation_pt": "Algo que pode acontecer na experiência. Por exemplo, sair um número par ao lançar um dado.",
    "explanation_ru": "То, что может произойти в эксперименте. Например, на кубике выпадет чётное число."
  },
  "probabilidade-acontecimento": {
    "pt": "probabilidade",
    "ru": "вероятность",
    "explanation_pt": "Medida que indica a possibilidade de um acontecimento ocorrer.",
    "explanation_ru": "Величина, которая показывает, насколько возможно наступление события."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.05.01": {
    "title": "Probabilidade: resultados equiprováveis",
    "url": "#aula/6/matematica/probabilidade-e-resultados-equiprovaveis-25",
    "terms": [
      "experiencia-aleatoria",
      "resultado-possivel",
      "resultados-equiprovaveis",
      "acontecimento-probabilidade",
      "probabilidade-acontecimento"
    ]
  }
});

MATH_LESSONS.push({
  "year": "6",
  "subject": "matematica",
  "slug": "poligonos-concavos-e-convexos-26",
  "title": "Polígonos côncavos e convexos",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=53",
    "target": "Distinguir polígonos côncavos e convexos usando segmentos entre pontos interiores."
  }
});
Object.assign(HGP_WORDS, {
  "poligono-convexo": {
    "pt": "polígono convexo",
    "ru": "выпуклый многоугольник",
    "explanation_pt": "Polígono em que o segmento entre quaisquer dois pontos interiores fica todo dentro da figura.",
    "explanation_ru": "Многоугольник, в котором отрезок между любыми двумя внутренними точками целиком лежит внутри фигуры."
  },
  "poligono-concavo": {
    "pt": "polígono côncavo",
    "ru": "вогнутый многоугольник",
    "explanation_pt": "Polígono em que existe pelo menos um par de pontos interiores cujo segmento passa em parte pelo exterior da figura.",
    "explanation_ru": "Многоугольник, в котором можно найти две внутренние точки так, что часть отрезка между ними проходит снаружи фигуры."
  },
  "segmento-de-reta": {
    "pt": "segmento de reta",
    "ru": "отрезок",
    "explanation_pt": "Parte de uma reta compreendida entre dois pontos, incluindo esses pontos.",
    "explanation_ru": "Часть прямой между двумя точками вместе с этими точками."
  },
  "ponto-interior-poligono": {
    "pt": "ponto interior",
    "ru": "внутренняя точка",
    "explanation_pt": "Ponto situado dentro da figura, fora do seu contorno.",
    "explanation_ru": "Точка, которая находится внутри фигуры, вне её границы."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.06.01": {
    "title": "Polígonos côncavos e convexos",
    "url": "#aula/6/matematica/poligonos-concavos-e-convexos-26",
    "terms": [
      "poligono-convexo",
      "poligono-concavo",
      "segmento-de-reta",
      "ponto-interior-poligono"
    ]
  }
});

MATH_LESSONS.push({
  "year": "6",
  "subject": "matematica",
  "slug": "poligonos-regulares-e-irregulares-27",
  "title": "Polígonos regulares e irregulares",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=53",
    "target": "Distinguir polígonos regulares de irregulares e resolver problemas de perímetro."
  }
});
Object.assign(HGP_WORDS, {
  "poligono-regular": {
    "pt": "polígono regular",
    "ru": "правильный многоугольник",
    "explanation_pt": "Polígono com todos os lados do mesmo comprimento e todos os ângulos internos da mesma amplitude.",
    "explanation_ru": "Многоугольник, у которого все стороны равны и все внутренние углы равны."
  },
  "poligono-irregular": {
    "pt": "polígono irregular",
    "ru": "неправильный многоугольник",
    "explanation_pt": "Polígono em que há lados de comprimentos diferentes ou ângulos internos de amplitudes diferentes.",
    "explanation_ru": "Многоугольник, у которого отличаются длины сторон, величины внутренних углов или и то и другое."
  },
  "lados-congruentes": {
    "pt": "lados congruentes",
    "ru": "равные стороны",
    "explanation_pt": "Lados que têm o mesmo comprimento.",
    "explanation_ru": "Стороны одинаковой длины."
  },
  "angulos-congruentes": {
    "pt": "ângulos congruentes",
    "ru": "равные углы",
    "explanation_pt": "Ângulos que têm a mesma amplitude.",
    "explanation_ru": "Углы одной величины, например два угла по 90°."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.06.02": {
    "title": "Polígonos regulares e irregulares",
    "url": "#aula/6/matematica/poligonos-regulares-e-irregulares-27",
    "terms": [
      "poligono-regular",
      "poligono-irregular",
      "lados-congruentes",
      "angulos-congruentes"
    ]
  }
});

MATH_LESSONS.push({
  "year": "6",
  "subject": "matematica",
  "slug": "circunferencia-pi-e-area-do-circulo-28",
  "title": "Circunferência, π e área do círculo",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=54",
    "target": "Relacionar o comprimento da circunferência e o diâmetro através de π e resolver problemas de perímetro e área do círculo."
  }
});
Object.assign(HGP_WORDS, {
  "circunferencia": {
    "pt": "circunferência",
    "ru": "окружность",
    "explanation_pt": "Linha fechada cujos pontos estão todos à mesma distância do centro.",
    "explanation_ru": "Замкнутая линия, все точки которой равноудалены от центра."
  },
  "circulo-geometria": {
    "pt": "círculo",
    "ru": "круг",
    "explanation_pt": "Região plana limitada por uma circunferência, incluindo o seu contorno.",
    "explanation_ru": "Часть плоскости внутри окружности вместе с её границей."
  },
  "raio-do-circulo": {
    "pt": "raio",
    "ru": "радиус",
    "explanation_pt": "Segmento que une o centro a um ponto da circunferência, ou o seu comprimento.",
    "explanation_ru": "Отрезок от центра до точки окружности или длина этого отрезка."
  },
  "diametro-do-circulo": {
    "pt": "diâmetro",
    "ru": "диаметр",
    "explanation_pt": "Segmento que une dois pontos da circunferência e passa pelo centro, ou o seu comprimento. Mede o dobro do raio.",
    "explanation_ru": "Отрезок, который соединяет две точки окружности и проходит через центр, или его длина. Диаметр вдвое длиннее радиуса."
  },
  "numero-pi": {
    "pt": "número π",
    "ru": "число π",
    "explanation_pt": "Razão constante entre o comprimento de uma circunferência e o seu diâmetro. É aproximadamente 3,14.",
    "explanation_ru": "Постоянное отношение длины окружности к диаметру. Приблизительно равно 3,14."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.06.03": {
    "title": "Circunferência, π e área do círculo",
    "url": "#aula/6/matematica/circunferencia-pi-e-area-do-circulo-28",
    "terms": [
      "circunferencia",
      "circulo-geometria",
      "raio-do-circulo",
      "diametro-do-circulo",
      "numero-pi"
    ]
  }
});

MATH_LESSONS.push({
  "year": "6",
  "subject": "matematica",
  "slug": "angulos-complementares-e-suplementares-29",
  "title": "Ângulos complementares e suplementares",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=55",
    "target": "Classificar ângulos complementares e suplementares e reconhecer a invariância da soma."
  }
});
Object.assign(HGP_WORDS, {
  "angulos-complementares": {
    "pt": "ângulos complementares",
    "ru": "дополнительные до 90° углы",
    "explanation_pt": "Dois ângulos cuja soma das amplitudes é 90°.",
    "explanation_ru": "Два угла, сумма которых равна 90°."
  },
  "angulos-suplementares": {
    "pt": "ângulos suplementares",
    "ru": "дополнительные до 180° углы",
    "explanation_pt": "Dois ângulos cuja soma das amplitudes é 180°.",
    "explanation_ru": "Два угла, сумма которых равна 180°."
  },
  "amplitude-de-um-angulo": {
    "pt": "amplitude de um ângulo",
    "ru": "величина угла",
    "explanation_pt": "Medida da abertura entre os dois lados do ângulo, expressa, por exemplo, em graus.",
    "explanation_ru": "Мера раскрытия между сторонами угла. Её можно выразить в градусах."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.06.04": {
    "title": "Ângulos complementares e suplementares",
    "url": "#aula/6/matematica/angulos-complementares-e-suplementares-29",
    "terms": [
      "angulos-complementares",
      "angulos-suplementares",
      "amplitude-de-um-angulo"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "6",
    "subject": "matematica",
    "slug": "angulos-do-triangulo-30",
    "title": "Ângulos internos e externos do triângulo",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=55",
      "target": "Relacionar os ângulos internos e externos de um triângulo."
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "volume-do-cubo-e-do-paralelepipedo-31",
    "title": "Volume, unidades, cubo e paralelepípedo",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=56",
      "target": "Medir volumes, relacionar dm³ e litro e calcular o volume do cubo e do paralelepípedo."
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "volume-do-cilindro-32",
    "title": "Volume do cilindro e de sólidos compostos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=57",
      "target": "Calcular volumes de cilindros e de sólidos que se podem decompor."
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "rotacao-no-plano-33",
    "title": "Rotação no plano: centro, ângulo e sentido",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=58",
      "target": "Construir imagens por rotação de pontos, triângulos e quadriláteros."
    }
  },
  {
    "year": "6",
    "subject": "matematica",
    "slug": "simetria-das-rosaceas-34",
    "title": "Rosáceas: simetria de rotação e de reflexão",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/6_matematica.pdf#page=59",
      "target": "Analisar e construir rosáceas por rotação e identificar eixos de reflexão."
    }
  }
]);
Object.assign(HGP_WORDS, {
  "angulo-interno-triangulo": {
    "pt": "ângulo interno",
    "ru": "внутренний угол",
    "explanation_pt": "Ângulo formado por dois lados do triângulo no seu interior.",
    "explanation_ru": "Угол между двумя сторонами внутри треугольника."
  },
  "angulo-externo-triangulo": {
    "pt": "ângulo externo",
    "ru": "внешний угол",
    "explanation_pt": "Ângulo formado por um lado e pelo prolongamento do lado vizinho.",
    "explanation_ru": "Угол между стороной треугольника и продолжением соседней стороны."
  },
  "volume-geometria": {
    "pt": "volume",
    "ru": "объём",
    "explanation_pt": "Medida do espaço ocupado por um corpo.",
    "explanation_ru": "Мера пространства, которое занимает тело."
  },
  "cubo-unitario-volume": {
    "pt": "cubo unitário",
    "ru": "единичный куб",
    "explanation_pt": "Cubo usado como unidade de volume, com aresta de uma unidade de comprimento.",
    "explanation_ru": "Куб с ребром длиной в одну единицу. Его используют как единицу объёма."
  },
  "decimetro-cubico": {
    "pt": "decímetro cúbico",
    "ru": "кубический дециметр",
    "explanation_pt": "Volume de um cubo com 1 dm de aresta. Corresponde a 1 litro.",
    "explanation_ru": "Объём куба с ребром 1 дм. Равен одному литру."
  },
  "base-do-cilindro": {
    "pt": "base do cilindro",
    "ru": "основание цилиндра",
    "explanation_pt": "Cada um dos dois círculos iguais e paralelos que limitam o cilindro.",
    "explanation_ru": "Один из двух одинаковых кругов, лежащих в параллельных плоскостях на концах цилиндра."
  },
  "altura-do-cilindro": {
    "pt": "altura do cilindro",
    "ru": "высота цилиндра",
    "explanation_pt": "Distância perpendicular entre os planos das duas bases.",
    "explanation_ru": "Расстояние между плоскостями оснований, измеренное по перпендикуляру."
  },
  "solido-composto": {
    "pt": "sólido composto",
    "ru": "составное тело",
    "explanation_pt": "Sólido que podes separar em partes mais simples para calcular o seu volume.",
    "explanation_ru": "Тело, которое можно разделить на более простые части, чтобы вычислить объём."
  },
  "rotacao-no-plano": {
    "pt": "rotação",
    "ru": "поворот",
    "explanation_pt": "Transformação que roda uma figura à volta de um ponto segundo um ângulo e um sentido.",
    "explanation_ru": "Преобразование, при котором фигуру поворачивают вокруг точки на заданный угол в заданном направлении."
  },
  "centro-de-rotacao": {
    "pt": "centro de rotação",
    "ru": "центр поворота",
    "explanation_pt": "Ponto fixo à volta do qual se faz a rotação.",
    "explanation_ru": "Неподвижная точка, вокруг которой выполняют поворот."
  },
  "sentido-da-rotacao": {
    "pt": "sentido da rotação",
    "ru": "направление поворота",
    "explanation_pt": "Indicação de que se roda no sentido dos ponteiros do relógio ou no sentido contrário.",
    "explanation_ru": "Указание, выполняется ли поворот по часовой стрелке или против неё."
  },
  "rosacea-geometria": {
    "pt": "rosácea",
    "ru": "розетка",
    "explanation_pt": "Padrão que se organiza em torno de um centro, frequentemente formado pela repetição de um motivo.",
    "explanation_ru": "Узор вокруг центра, часто собранный из повторяющегося мотива."
  },
  "simetria-de-rotacao": {
    "pt": "simetria de rotação",
    "ru": "поворотная симметрия",
    "explanation_pt": "Propriedade de uma figura que coincide consigo própria após uma rotação menor do que uma volta completa e maior do que zero.",
    "explanation_ru": "Свойство фигуры совпадать с собой при повороте на угол больше нуля и меньше полного оборота."
  },
  "eixo-de-simetria": {
    "pt": "eixo de simetria",
    "ru": "ось симметрии",
    "explanation_pt": "Reta que divide uma figura em partes que se correspondem por reflexão.",
    "explanation_ru": "Прямая, по разные стороны от которой части фигуры зеркально соответствуют друг другу."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT6.06.05": {
    "title": "Ângulos internos e externos do triângulo",
    "url": "#aula/6/matematica/angulos-do-triangulo-30",
    "terms": [
      "angulo-interno-triangulo",
      "angulo-externo-triangulo"
    ]
  },
  "MAT6.06.06": {
    "title": "Volume, unidades, cubo e paralelepípedo",
    "url": "#aula/6/matematica/volume-do-cubo-e-do-paralelepipedo-31",
    "terms": [
      "volume-geometria",
      "cubo-unitario-volume",
      "decimetro-cubico"
    ]
  },
  "MAT6.06.07": {
    "title": "Volume do cilindro e de sólidos compostos",
    "url": "#aula/6/matematica/volume-do-cilindro-32",
    "terms": [
      "base-do-cilindro",
      "altura-do-cilindro",
      "solido-composto"
    ]
  },
  "MAT6.06.08": {
    "title": "Rotação no plano: centro, ângulo e sentido",
    "url": "#aula/6/matematica/rotacao-no-plano-33",
    "terms": [
      "rotacao-no-plano",
      "centro-de-rotacao",
      "sentido-da-rotacao"
    ]
  },
  "MAT6.06.09": {
    "title": "Rosáceas: simetria de rotação e de reflexão",
    "url": "#aula/6/matematica/simetria-das-rosaceas-34",
    "terms": [
      "rosacea-geometria",
      "simetria-de-rotacao",
      "eixo-de-simetria"
    ]
  }
});

MATH_LESSONS.push({
  "year": "6",
  "subject": "matematica",
  "slug": "revisao-final-35",
  "title": "Revisão final"
});

MATH_LESSONS.push(...[
  {
    "year": "5",
    "subject": "matematica",
    "slug": "perguntas-recolha-e-frequencias-26",
    "title": "Perguntas, recolha e tabelas de frequências",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=50",
      "target": "Formular perguntas estatísticas, selecionar métodos de recolha e calcular frequências."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "graficos-circulares-e-de-barras-27",
    "title": "Gráficos circulares e de barras",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=52",
      "target": "Representar frequências relativas em gráficos circulares e de barras."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "barras-justapostas-e-leitura-critica-28",
    "title": "Barras justapostas e leitura crítica",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=53",
      "target": "Construir gráficos de barras justapostas e avaliar escalas e conclusões."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "media-moda-e-conclusoes-29",
    "title": "Média, moda e conclusões",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=55",
      "target": "Calcular e interpretar a média, escolher medidas e retirar conclusões."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "poster-de-um-estudo-estatistico-30",
    "title": "Do inquérito ao póster digital",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=57",
      "target": "Organizar um estudo e comunicar dados e conclusões num póster."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "linha-de-probabilidade-31",
    "title": "Probabilidade: da frequência à estimativa",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=58",
      "target": "Estimar e interpretar probabilidades numa escala de 0% a 100%."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "retas-semirretas-e-segmentos-32",
    "title": "Retas, semirretas e segmentos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=60",
      "target": "Distinguir representações e identificar posições relativas de retas."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "medir-e-construir-angulos-33",
    "title": "Medir, estimar e construir ângulos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=61",
      "target": "Estimar, medir e construir ângulos com transferidor."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "classificar-e-construir-triangulos-34",
    "title": "Classificar e construir triângulos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=61",
      "target": "Classificar triângulos e verificar quando três comprimentos permitem construí-los."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "congruencia-de-triangulos-35",
    "title": "Congruência de triângulos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=62",
      "target": "Aplicar critérios de congruência e identificar os elementos correspondentes."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "areas-de-paralelogramos-e-triangulos-36",
    "title": "Áreas: figuras equivalentes, paralelogramos e triângulos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=63",
      "target": "Justificar as fórmulas das áreas e distinguir a altura do lado inclinado."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "poliedros-prismas-e-cubos-37",
    "title": "Poliedros, prismas e cubos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=63",
      "target": "Identificar faces, arestas e vértices e relacionar classes de prismas."
    }
  },
  {
    "year": "5",
    "subject": "matematica",
    "slug": "planificacoes-de-poliedros-38",
    "title": "Planificações de poliedros",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/5_matematica.pdf#page=64",
      "target": "Reconhecer, testar e construir planificações de poliedros."
    }
  }
]);
Object.assign(HGP_WORDS, {
  "mat5-26-termo-1": {
    "pt": "pergunta estatística",
    "ru": "статистический вопрос",
    "explanation_pt": "Pergunta cuja resposta exige recolher e analisar dados que podem variar.",
    "explanation_ru": "Вопрос, для ответа на который нужно собрать и изучить данные."
  },
  "mat5-26-termo-2": {
    "pt": "frequência absoluta",
    "ru": "абсолютная частота",
    "explanation_pt": "Número de vezes que uma categoria ou valor aparece.",
    "explanation_ru": "Сколько раз встречается значение или категория."
  },
  "mat5-26-termo-3": {
    "pt": "frequência relativa",
    "ru": "относительная частота",
    "explanation_pt": "Frequência absoluta dividida pelo total de observações.",
    "explanation_ru": "Число наблюдений категории, делённое на общее число наблюдений."
  },
  "mat5-27-termo-1": {
    "pt": "gráfico circular",
    "ru": "круговая диаграмма",
    "explanation_pt": "Gráfico em que os setores representam partes de um total.",
    "explanation_ru": "Диаграмма, на которой секторы показывают доли целого."
  },
  "mat5-27-termo-2": {
    "pt": "escala vertical",
    "ru": "шкала вертикальной оси",
    "explanation_pt": "Marcas que indicam os valores no eixo vertical.",
    "explanation_ru": "Отметки, показывающие значения на вертикальной оси."
  },
  "mat5-28-termo-1": {
    "pt": "barras justapostas",
    "ru": "сгруппированные столбцы",
    "explanation_pt": "Barras lado a lado para comparar grupos na mesma categoria.",
    "explanation_ru": "Столбцы рядом друг с другом для сравнения групп в одной категории."
  },
  "mat5-28-termo-2": {
    "pt": "ponto percentual",
    "ru": "процентный пункт",
    "explanation_pt": "Unidade usada para indicar a diferença entre duas percentagens.",
    "explanation_ru": "Единица разницы между двумя процентами."
  },
  "mat5-29-termo-1": {
    "pt": "média aritmética",
    "ru": "среднее арифметическое",
    "explanation_pt": "Soma dos valores dividida pelo número de valores.",
    "explanation_ru": "Сумма значений, делённая на их количество."
  },
  "mat5-29-termo-2": {
    "pt": "moda estatística",
    "ru": "мода",
    "explanation_pt": "Valor ou categoria que aparece com maior frequência.",
    "explanation_ru": "Значение или категория, которые встречаются чаще всего."
  },
  "mat5-30-termo-1": {
    "pt": "póster digital",
    "ru": "цифровой плакат",
    "explanation_pt": "Apresentação breve que junta a pergunta, os dados, um gráfico e a conclusão de um estudo.",
    "explanation_ru": "Короткое представление исследования с вопросом, данными, диаграммой и выводом."
  },
  "mat5-31-termo-1": {
    "pt": "estimativa de probabilidade",
    "ru": "оценка вероятности",
    "explanation_pt": "Valor aproximado que indica quão provável é um acontecimento.",
    "explanation_ru": "Приблизительное число, показывающее, насколько вероятно событие."
  },
  "mat5-31-termo-2": {
    "pt": "escala de probabilidade",
    "ru": "шкала вероятности",
    "explanation_pt": "Escala de 0% (impossível) a 100% (certo), com 50% a meio.",
    "explanation_ru": "Шкала от 0% для невозможного события до 100% для достоверного. 50% находится посередине."
  },
  "mat5-32-termo-1": {
    "pt": "reta",
    "ru": "прямая",
    "explanation_pt": "Linha que se prolonga sem fim nos dois sentidos.",
    "explanation_ru": "Линия, бесконечная в обоих направлениях."
  },
  "mat5-32-termo-2": {
    "pt": "semirreta",
    "ru": "луч",
    "explanation_pt": "Parte de uma reta com origem e sem fim num sentido.",
    "explanation_ru": "Часть прямой с начальной точкой, продолжающаяся бесконечно в одном направлении."
  },
  "mat5-32-termo-3": {
    "pt": "retas perpendiculares",
    "ru": "перпендикулярные прямые",
    "explanation_pt": "Retas que se cruzam formando ângulos de 90°.",
    "explanation_ru": "Прямые, пересекающиеся под углом 90°."
  },
  "mat5-33-termo-1": {
    "pt": "transferidor",
    "ru": "транспортир",
    "explanation_pt": "Instrumento para medir ou construir ângulos em graus.",
    "explanation_ru": "Инструмент для измерения и построения углов в градусах."
  },
  "mat5-33-termo-2": {
    "pt": "grau de angulo",
    "ru": "градус",
    "explanation_pt": "Unidade de amplitude angular. Uma volta completa tem 360 graus.",
    "explanation_ru": "Единица величины угла. В полном обороте 360 градусов."
  },
  "mat5-34-termo-1": {
    "pt": "triângulo isósceles",
    "ru": "равнобедренный треугольник",
    "explanation_pt": "Triângulo com pelo menos dois lados de igual comprimento.",
    "explanation_ru": "Треугольник, у которого как минимум две стороны равны."
  },
  "mat5-34-termo-2": {
    "pt": "desigualdade triangular",
    "ru": "неравенство треугольника",
    "explanation_pt": "O comprimento do maior lado tem de ser menor do que a soma dos outros dois.",
    "explanation_ru": "Длина самой длинной стороны должна быть меньше суммы двух других."
  },
  "mat5-35-termo-1": {
    "pt": "triângulos congruentes",
    "ru": "равные треугольники",
    "explanation_pt": "Triângulos que se sobrepõem exatamente, mesmo que seja preciso rodar ou virar um deles.",
    "explanation_ru": "Треугольники, которые можно точно совместить перемещением, поворотом или отражением."
  },
  "mat5-35-termo-2": {
    "pt": "ângulo compreendido",
    "ru": "угол между сторонами",
    "explanation_pt": "Ângulo formado pelos dois lados indicados.",
    "explanation_ru": "Угол, который образуют две указанные стороны."
  },
  "mat5-36-termo-1": {
    "pt": "figuras equivalentes em área",
    "ru": "равновеликие фигуры",
    "explanation_pt": "Figuras que têm a mesma área, mesmo que tenham formas diferentes.",
    "explanation_ru": "Фигуры одинаковой площади, даже если их формы различаются."
  },
  "mat5-36-termo-2": {
    "pt": "altura relativa à base",
    "ru": "высота к основанию",
    "explanation_pt": "Distância perpendicular entre a base e o vértice ou lado oposto.",
    "explanation_ru": "Расстояние по перпендикуляру от основания до противоположной вершины или стороны."
  },
  "mat5-37-termo-1": {
    "pt": "poliedro",
    "ru": "многогранник",
    "explanation_pt": "Sólido limitado por faces poligonais.",
    "explanation_ru": "Тело, ограниченное гранями-многоугольниками."
  },
  "mat5-37-termo-2": {
    "pt": "prisma",
    "ru": "призма",
    "explanation_pt": "Poliedro com duas bases poligonais iguais e paralelas, ligadas por faces laterais.",
    "explanation_ru": "Многогранник с двумя равными параллельными основаниями и соединяющими их боковыми гранями."
  },
  "mat5-37-termo-3": {
    "pt": "aresta de poliedro",
    "ru": "ребро многогранника",
    "explanation_pt": "Segmento comum a duas faces de um poliedro.",
    "explanation_ru": "Отрезок, общий для двух граней многогранника."
  },
  "mat5-38-termo-1": {
    "pt": "planificação de poliedro",
    "ru": "развёртка многогранника",
    "explanation_pt": "Disposição plana das faces que permite montar o sólido por dobragem.",
    "explanation_ru": "Плоское расположение граней, которое складывается в многогранник."
  },
  "mat5-38-termo-2": {
    "pt": "faces opostas",
    "ru": "противоположные грани",
    "explanation_pt": "No cubo, pares de faces paralelas que não partilham arestas."
  },
  "mat5-38-termo-3": {
    "pt": "У куба это параллельные грани без общего ребра."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT5.04.01": {
    "title": "Perguntas, recolha e tabelas de frequências",
    "url": "#aula/5/matematica/perguntas-recolha-e-frequencias-26",
    "terms": [
      "mat5-26-termo-1",
      "mat5-26-termo-2",
      "mat5-26-termo-3"
    ]
  },
  "MAT5.04.02": {
    "title": "Gráficos circulares e de barras",
    "url": "#aula/5/matematica/graficos-circulares-e-de-barras-27",
    "terms": [
      "mat5-27-termo-1",
      "mat5-27-termo-2"
    ]
  },
  "MAT5.04.03": {
    "title": "Barras justapostas e leitura crítica",
    "url": "#aula/5/matematica/barras-justapostas-e-leitura-critica-28",
    "terms": [
      "mat5-28-termo-1",
      "mat5-28-termo-2"
    ]
  },
  "MAT5.04.04": {
    "title": "Média, moda e conclusões",
    "url": "#aula/5/matematica/media-moda-e-conclusoes-29",
    "terms": [
      "mat5-29-termo-1",
      "mat5-29-termo-2"
    ]
  },
  "MAT5.04.05": {
    "title": "Do inquérito ao póster digital",
    "url": "#aula/5/matematica/poster-de-um-estudo-estatistico-30",
    "terms": [
      "mat5-30-termo-1",
      "fonte-dados-grafico"
    ]
  },
  "MAT5.05.01": {
    "title": "Probabilidade: da frequência à estimativa",
    "url": "#aula/5/matematica/linha-de-probabilidade-31",
    "terms": [
      "mat5-31-termo-1",
      "mat5-31-termo-2"
    ]
  },
  "MAT5.06.01": {
    "title": "Retas, semirretas e segmentos",
    "url": "#aula/5/matematica/retas-semirretas-e-segmentos-32",
    "terms": [
      "mat5-32-termo-1",
      "mat5-32-termo-2",
      "mat5-32-termo-3"
    ]
  },
  "MAT5.06.02": {
    "title": "Medir, estimar e construir ângulos",
    "url": "#aula/5/matematica/medir-e-construir-angulos-33",
    "terms": [
      "mat5-33-termo-1",
      "mat5-33-termo-2"
    ]
  },
  "MAT5.06.03": {
    "title": "Classificar e construir triângulos",
    "url": "#aula/5/matematica/classificar-e-construir-triangulos-34",
    "terms": [
      "mat5-34-termo-1",
      "mat5-34-termo-2"
    ]
  },
  "MAT5.06.04": {
    "title": "Congruência de triângulos",
    "url": "#aula/5/matematica/congruencia-de-triangulos-35",
    "terms": [
      "mat5-35-termo-1",
      "mat5-35-termo-2"
    ]
  },
  "MAT5.06.05": {
    "title": "Áreas: figuras equivalentes, paralelogramos e triângulos",
    "url": "#aula/5/matematica/areas-de-paralelogramos-e-triangulos-36",
    "terms": [
      "mat5-36-termo-1",
      "mat5-36-termo-2"
    ]
  },
  "MAT5.06.06": {
    "title": "Poliedros, prismas e cubos",
    "url": "#aula/5/matematica/poliedros-prismas-e-cubos-37",
    "terms": [
      "mat5-37-termo-1",
      "mat5-37-termo-2",
      "mat5-37-termo-3"
    ]
  },
  "MAT5.06.07": {
    "title": "Planificações de poliedros",
    "url": "#aula/5/matematica/planificacoes-de-poliedros-38",
    "terms": [
      "mat5-38-termo-1",
      "mat5-38-termo-2",
      "mat5-38-termo-3"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "7",
    "subject": "matematica",
    "slug": "inteiros-na-reta-numerica-01",
    "title": "Números inteiros na reta numérica",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=35",
      "target": "Números inteiros na reta numérica"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "simetrico-e-valor-absoluto-02",
    "title": "Simétrico e valor absoluto",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=35",
      "target": "Simétrico e valor absoluto"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "mat7-numero-inteiro": {
    "pt": "número inteiro",
    "ru": "целое число",
    "explanation_pt": "Número do conjunto ℤ, que inclui os negativos inteiros, o zero e os positivos inteiros.",
    "explanation_ru": "Число из множества ℤ: отрицательное целое, ноль или положительное целое."
  },
  "mat7-valor-absoluto-inteiro": {
    "pt": "valor absoluto",
    "ru": "модуль",
    "explanation_pt": "Distância entre o ponto que representa um número e o zero na reta numérica.",
    "explanation_ru": "Расстояние от точки, обозначающей число, до нуля на числовой прямой."
  },
  "mat7-simetrico-inteiro": {
    "pt": "simétrico de um número",
    "ru": "противоположное число",
    "explanation_pt": "Número situado à mesma distância de zero, do outro lado da reta. O simétrico de zero é zero.",
    "explanation_ru": "Число, расположенное на том же расстоянии от нуля с другой стороны. Противоположное нулю — ноль."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT7.01.01": {
    "title": "Números inteiros na reta numérica",
    "url": "#aula/7/matematica/inteiros-na-reta-numerica-01",
    "terms": [
      "mat7-numero-inteiro"
    ]
  },
  "MAT7.01.02": {
    "title": "Simétrico e valor absoluto",
    "url": "#aula/7/matematica/simetrico-e-valor-absoluto-02",
    "terms": [
      "mat7-valor-absoluto-inteiro",
      "mat7-simetrico-inteiro"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "7",
    "subject": "matematica",
    "slug": "adicao-de-inteiros-03",
    "title": "Adição de números inteiros",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=35",
      "target": "Adição de números inteiros"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "subtracao-de-inteiros-04",
    "title": "Subtração de números inteiros",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=36",
      "target": "Subtração de números inteiros"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "notacao-cientifica-01",
    "title": "Notação científica e potências de dez",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=39",
      "target": "Notação científica e potências de dez"
    }
  },
  {
    "year": "9",
    "subject": "matematica",
    "slug": "numeros-reais-e-irracionais-01",
    "title": "Números reais e irracionais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/9_matematica.pdf#page=35",
      "target": "Números reais e irracionais"
    }
  },
  {
    "year": "10",
    "subject": "matematica-a",
    "slug": "metodo-de-hondt-01",
    "title": "Método de Hondt: votos e mandatos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/es_10_matematica_a.pdf#page=31",
      "target": "Método de Hondt: votos e mandatos"
    }
  },
  {
    "year": "11",
    "subject": "matematica-a",
    "slug": "sucessoes-termo-geral-e-recorrencia-01",
    "title": "Sucessões: termo geral e recorrência",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/es_11_matematica_a.pdf#page=37",
      "target": "Sucessões: termo geral e recorrência"
    }
  },
  {
    "year": "12",
    "subject": "matematica-a",
    "slug": "probabilidade-espaco-amostral-01",
    "title": "Probabilidade: espaço amostral e acontecimentos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/es_12_matematica_a.pdf#page=33",
      "target": "Probabilidade: espaço amostral e acontecimentos"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "mat7-adicao-de-inteiros-03-termo": {
    "pt": "Parcela",
    "ru": "слагаемое",
    "explanation_pt": "Cada número que se adiciona numa soma.",
    "explanation_ru": "Каждое число, которое участвует в сложении."
  },
  "mat7-subtracao-de-inteiros-04-termo": {
    "pt": "Subtrativo",
    "ru": "вычитаемое",
    "explanation_pt": "Número que se subtrai a outro na diferença.",
    "explanation_ru": "Число, которое вычитают из другого."
  },
  "mat8-notacao-cientifica-01-termo": {
    "pt": "Notação científica",
    "ru": "стандартный вид числа",
    "explanation_pt": "Escrita de um número positivo como a × 10ⁿ, com 1 ≤ a < 10 e n inteiro.",
    "explanation_ru": "Запись положительного числа как a × 10ⁿ, где 1 ≤ a < 10, а n целое."
  },
  "mat9-numeros-reais-e-irracionais-01-termo": {
    "pt": "Número irracional",
    "ru": "иррациональное число",
    "explanation_pt": "Número real que não pode ser representado como razão de dois inteiros e tem dízima infinita não periódica.",
    "explanation_ru": "Действительное число, которое нельзя записать дробью из целых чисел. Его десятичная запись бесконечна и непериодична."
  },
  "mat10-metodo-de-hondt-01-termo": {
    "pt": "Quociente eleitoral",
    "ru": "избирательное частное",
    "explanation_pt": "Resultado de dividir os votos de uma lista por um divisor usado na distribuição de mandatos.",
    "explanation_ru": "Результат деления числа голосов списка на делитель, используемый при распределении мандатов."
  },
  "mat11-sucessoes-termo-geral-e-recorrencia-01-termo": {
    "pt": "Definição por recorrência",
    "ru": "рекуррентное задание",
    "explanation_pt": "Definição que indica termos iniciais e uma regra para obter termos seguintes a partir de anteriores.",
    "explanation_ru": "Начальные члены и правило получения следующих членов из предыдущих."
  },
  "mat12-probabilidade-espaco-amostral-01-termo": {
    "pt": "Espaço amostral",
    "ru": "пространство элементарных исходов",
    "explanation_pt": "Conjunto de todos os resultados possíveis de uma experiência aleatória.",
    "explanation_ru": "Множество всех возможных исходов случайного эксперимента."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT7.01.03": {
    "title": "Adição de números inteiros",
    "url": "#aula/7/matematica/adicao-de-inteiros-03",
    "terms": [
      "mat7-adicao-de-inteiros-03-termo"
    ]
  },
  "MAT7.01.04": {
    "title": "Subtração de números inteiros",
    "url": "#aula/7/matematica/subtracao-de-inteiros-04",
    "terms": [
      "mat7-subtracao-de-inteiros-04-termo"
    ]
  },
  "MAT8.01.01": {
    "title": "Notação científica e potências de dez",
    "url": "#aula/8/matematica/notacao-cientifica-01",
    "terms": [
      "mat8-notacao-cientifica-01-termo"
    ]
  },
  "MAT9.01.01": {
    "title": "Números reais e irracionais",
    "url": "#aula/9/matematica/numeros-reais-e-irracionais-01",
    "terms": [
      "mat9-numeros-reais-e-irracionais-01-termo"
    ]
  },
  "MAT10.01.01": {
    "title": "Método de Hondt: votos e mandatos",
    "url": "#aula/10/matematica-a/metodo-de-hondt-01",
    "terms": [
      "mat10-metodo-de-hondt-01-termo"
    ]
  },
  "MAT11.01.01": {
    "title": "Sucessões: termo geral e recorrência",
    "url": "#aula/11/matematica-a/sucessoes-termo-geral-e-recorrencia-01",
    "terms": [
      "mat11-sucessoes-termo-geral-e-recorrencia-01-termo"
    ]
  },
  "MAT12.01.01": {
    "title": "Probabilidade: espaço amostral e acontecimentos",
    "url": "#aula/12/matematica-a/probabilidade-espaco-amostral-01",
    "terms": [
      "mat12-probabilidade-espaco-amostral-01-termo"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "8",
    "subject": "matematica",
    "slug": "numeros-racionais-e-dizimas-02",
    "title": "Números racionais e dízimas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=35",
      "target": "Números racionais e dízimas"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "multiplicar-e-dividir-racionais-03",
    "title": "Multiplicação e divisão de racionais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=35",
      "target": "Multiplicação e divisão de racionais"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "potencias-de-base-racional-04",
    "title": "Potências de base racional e expoente inteiro",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=36",
      "target": "Potências de base racional e expoente inteiro"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "expressoes-e-calculo-mental-05",
    "title": "Expressões com racionais e cálculo mental",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=38",
      "target": "Expressões com racionais e cálculo mental"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "raizes-quadradas-06",
    "title": "Quadrados perfeitos e raízes quadradas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=38",
      "target": "Quadrados perfeitos e raízes quadradas"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "raizes-cubicas-07",
    "title": "Cubos perfeitos e raízes cúbicas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=39",
      "target": "Cubos perfeitos e raízes cúbicas"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "mat8-numeros-racionais-e-dizimas-02-termo": {
    "pt": "Dízima periódica",
    "ru": "периодическая десятичная дробь",
    "explanation_pt": "Representação decimal infinita em que um bloco de algarismos se repete.",
    "explanation_ru": "Бесконечная десятичная запись, в которой повторяется одна и та же группа цифр."
  },
  "mat8-multiplicar-e-dividir-racionais-03-termo": {
    "pt": "Quociente de racionais",
    "ru": "частное рациональных чисел",
    "explanation_pt": "Resultado de dividir um racional por outro diferente de zero.",
    "explanation_ru": "Результат деления одного рационального числа на другое ненулевое."
  },
  "mat8-potencias-de-base-racional-04-termo": {
    "pt": "Expoente negativo",
    "ru": "отрицательный показатель степени",
    "explanation_pt": "Para uma base a diferente de zero, a⁻ⁿ é o inverso de aⁿ.",
    "explanation_ru": "Для ненулевого основания a степень a⁻ⁿ обратна aⁿ."
  },
  "mat8-expressoes-e-calculo-mental-05-termo": {
    "pt": "Propriedade distributiva",
    "ru": "распределительное свойство",
    "explanation_pt": "Multiplicar uma soma por um número equivale a multiplicar cada parcela e depois somar.",
    "explanation_ru": "При умножении суммы на число можно умножить каждое слагаемое отдельно и сложить результаты."
  },
  "mat8-raizes-quadradas-06-termo": {
    "pt": "Raiz quadrada",
    "ru": "квадратный корень",
    "explanation_pt": "Raiz quadrada de a ≥ 0 é o número não negativo cujo quadrado é a.",
    "explanation_ru": "Квадратный корень из a ≥ 0 — неотрицательное число, квадрат которого равен a."
  },
  "mat8-raizes-cubicas-07-termo": {
    "pt": "Raiz cúbica",
    "ru": "кубический корень",
    "explanation_pt": "Número cujo cubo é igual ao radicando.",
    "explanation_ru": "Число, куб которого равен подкоренному числу."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT8.01.02": {
    "title": "Números racionais e dízimas",
    "url": "#aula/8/matematica/numeros-racionais-e-dizimas-02",
    "terms": [
      "mat8-numeros-racionais-e-dizimas-02-termo"
    ]
  },
  "MAT8.01.03": {
    "title": "Multiplicação e divisão de racionais",
    "url": "#aula/8/matematica/multiplicar-e-dividir-racionais-03",
    "terms": [
      "mat8-multiplicar-e-dividir-racionais-03-termo"
    ]
  },
  "MAT8.01.04": {
    "title": "Potências de base racional e expoente inteiro",
    "url": "#aula/8/matematica/potencias-de-base-racional-04",
    "terms": [
      "mat8-potencias-de-base-racional-04-termo"
    ]
  },
  "MAT8.01.05": {
    "title": "Expressões com racionais e cálculo mental",
    "url": "#aula/8/matematica/expressoes-e-calculo-mental-05",
    "terms": [
      "mat8-expressoes-e-calculo-mental-05-termo"
    ]
  },
  "MAT8.01.06": {
    "title": "Quadrados perfeitos e raízes quadradas",
    "url": "#aula/8/matematica/raizes-quadradas-06",
    "terms": [
      "mat8-raizes-quadradas-06-termo"
    ]
  },
  "MAT8.01.07": {
    "title": "Cubos perfeitos e raízes cúbicas",
    "url": "#aula/8/matematica/raizes-cubicas-07",
    "terms": [
      "mat8-raizes-cubicas-07-termo"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "8",
    "subject": "matematica",
    "slug": "monomios-e-polinomios-08",
    "title": "Monómios e polinómios",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=40",
      "target": "Monómios e polinómios"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "operacoes-com-polinomios-09",
    "title": "Adicionar e multiplicar polinómios",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=40",
      "target": "Adicionar e multiplicar polinómios"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "equacoes-do-primeiro-grau-10",
    "title": "Equações do 1.º grau a uma incógnita",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=41",
      "target": "Equações do 1.º grau a uma incógnita"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "formulas-e-equacoes-duas-incognitas-11",
    "title": "Fórmulas e equações com duas incógnitas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=42",
      "target": "Fórmulas e equações com duas incógnitas"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "sistemas-por-substituicao-12",
    "title": "Sistemas de equações: substituição e gráficos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=42",
      "target": "Sistemas de equações: substituição e gráficos"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "funcoes-afins-13",
    "title": "Funções afins: tabela, expressão e gráfico",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=43",
      "target": "Funções afins: tabela, expressão e gráfico"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "mat8-monomios-e-polinomios-08-termo": {
    "pt": "Monómio",
    "ru": "одночлен",
    "explanation_pt": "Expressão formada por um coeficiente e um produto de variáveis com expoentes inteiros não negativos.",
    "explanation_ru": "Выражение из числового коэффициента и произведения переменных в целых неотрицательных степенях."
  },
  "mat8-operacoes-com-polinomios-09-termo": {
    "pt": "Termos semelhantes",
    "ru": "подобные слагаемые",
    "explanation_pt": "Monómios com a mesma parte literal.",
    "explanation_ru": "Одночлены с одинаковой буквенной частью."
  },
  "mat8-equacoes-do-primeiro-grau-10-termo": {
    "pt": "Equações equivalentes",
    "ru": "равносильные уравнения",
    "explanation_pt": "Equações com o mesmo conjunto de soluções.",
    "explanation_ru": "Уравнения с одним и тем же множеством решений."
  },
  "mat8-formulas-e-equacoes-duas-incognitas-11-termo": {
    "pt": "Equação literal",
    "ru": "уравнение с буквенными параметрами",
    "explanation_pt": "Igualdade com várias letras na qual se pode isolar uma letra escolhida.",
    "explanation_ru": "Равенство с несколькими буквами, в котором можно выразить одну из них."
  },
  "mat8-sistemas-por-substituicao-12-termo": {
    "pt": "Sistema de equações",
    "ru": "система уравнений",
    "explanation_pt": "Conjunto de equações cujas soluções têm de satisfazer todas as igualdades ao mesmo tempo.",
    "explanation_ru": "Несколько уравнений, которым решение должно удовлетворять одновременно."
  },
  "mat8-funcoes-afins-13-termo": {
    "pt": "Função afim",
    "ru": "аффинная функция",
    "explanation_pt": "Função da forma f(x) = ax + b; o gráfico em ℝ é uma reta.",
    "explanation_ru": "Функция вида f(x) = ax + b. Её график на ℝ — прямая."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT8.02.01": {
    "title": "Monómios e polinómios",
    "url": "#aula/8/matematica/monomios-e-polinomios-08",
    "terms": [
      "mat8-monomios-e-polinomios-08-termo"
    ]
  },
  "MAT8.02.02": {
    "title": "Adicionar e multiplicar polinómios",
    "url": "#aula/8/matematica/operacoes-com-polinomios-09",
    "terms": [
      "mat8-operacoes-com-polinomios-09-termo"
    ]
  },
  "MAT8.02.03": {
    "title": "Equações do 1.º grau a uma incógnita",
    "url": "#aula/8/matematica/equacoes-do-primeiro-grau-10",
    "terms": [
      "mat8-equacoes-do-primeiro-grau-10-termo"
    ]
  },
  "MAT8.02.04": {
    "title": "Fórmulas e equações com duas incógnitas",
    "url": "#aula/8/matematica/formulas-e-equacoes-duas-incognitas-11",
    "terms": [
      "mat8-formulas-e-equacoes-duas-incognitas-11-termo"
    ]
  },
  "MAT8.02.05": {
    "title": "Sistemas de equações: substituição e gráficos",
    "url": "#aula/8/matematica/sistemas-por-substituicao-12",
    "terms": [
      "mat8-sistemas-por-substituicao-12-termo"
    ]
  },
  "MAT8.02.06": {
    "title": "Funções afins: tabela, expressão e gráfico",
    "url": "#aula/8/matematica/funcoes-afins-13",
    "terms": [
      "mat8-funcoes-afins-13-termo"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "8",
    "subject": "matematica",
    "slug": "recolha-e-classes-de-dados-14",
    "title": "Recolha e agrupamento de dados discretos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=46",
      "target": "Recolha e agrupamento de dados discretos"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "mediana-e-quartis-15",
    "title": "Mediana e quartis",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=49",
      "target": "Mediana e quartis"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "amplitude-e-amplitude-interquartil-16",
    "title": "Amplitude e amplitude interquartil",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=49",
      "target": "Amplitude e amplitude interquartil"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "diagramas-de-extremos-e-quartis-17",
    "title": "Diagramas de extremos e quartis",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=47",
      "target": "Diagramas de extremos e quartis"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "comparar-dados-e-comunicar-18",
    "title": "Comparar distribuições e comunicar resultados",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=50",
      "target": "Comparar distribuições e comunicar resultados"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "mat8-recolha-e-classes-de-dados-14-termo": {
    "pt": "Variável quantitativa discreta",
    "ru": "дискретная количественная переменная",
    "explanation_pt": "Característica registada por contagem ou por valores separados.",
    "explanation_ru": "Числовой признак, который принимает отдельные значения, например результаты подсчёта."
  },
  "mat8-mediana-e-quartis-15-termo": {
    "pt": "Quartil",
    "ru": "квартиль",
    "explanation_pt": "Valor que localiza uma divisão dos dados ordenados em partes; Q₂ é a mediana.",
    "explanation_ru": "Значение, задающее границу части упорядоченных данных. Q₂ — медиана."
  },
  "mat8-amplitude-e-amplitude-interquartil-16-termo": {
    "pt": "Amplitude interquartil",
    "ru": "межквартильный размах",
    "explanation_pt": "Diferença Q₃ − Q₁ que mede a largura da parte central da distribuição.",
    "explanation_ru": "Разность Q₃ − Q₁, которая показывает ширину центральной части распределения."
  },
  "mat8-diagramas-de-extremos-e-quartis-17-termo": {
    "pt": "Diagrama de extremos e quartis",
    "ru": "диаграмма размаха",
    "explanation_pt": "Representação do mínimo, Q₁, mediana, Q₃ e máximo numa escala comum.",
    "explanation_ru": "Изображение минимума, Q₁, медианы, Q₃ и максимума на общей шкале."
  },
  "mat8-comparar-dados-e-comunicar-18-termo": {
    "pt": "Distribuição de dados",
    "ru": "распределение данных",
    "explanation_pt": "Forma como os valores observados se repartem ao longo da escala.",
    "explanation_ru": "То, как наблюдаемые значения распределяются по шкале."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT8.03.01": {
    "title": "Recolha e agrupamento de dados discretos",
    "url": "#aula/8/matematica/recolha-e-classes-de-dados-14",
    "terms": [
      "mat8-recolha-e-classes-de-dados-14-termo"
    ]
  },
  "MAT8.03.02": {
    "title": "Mediana e quartis",
    "url": "#aula/8/matematica/mediana-e-quartis-15",
    "terms": [
      "mat8-mediana-e-quartis-15-termo"
    ]
  },
  "MAT8.03.03": {
    "title": "Amplitude e amplitude interquartil",
    "url": "#aula/8/matematica/amplitude-e-amplitude-interquartil-16",
    "terms": [
      "mat8-amplitude-e-amplitude-interquartil-16-termo"
    ]
  },
  "MAT8.03.04": {
    "title": "Diagramas de extremos e quartis",
    "url": "#aula/8/matematica/diagramas-de-extremos-e-quartis-17",
    "terms": [
      "mat8-diagramas-de-extremos-e-quartis-17-termo"
    ]
  },
  "MAT8.03.05": {
    "title": "Comparar distribuições e comunicar resultados",
    "url": "#aula/8/matematica/comparar-dados-e-comunicar-18",
    "terms": [
      "mat8-comparar-dados-e-comunicar-18-termo"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "8",
    "subject": "matematica",
    "slug": "experiencia-aleatoria-e-espaco-amostral-19",
    "title": "Experiência aleatória e espaço amostral",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=52",
      "target": "Experiência aleatória e espaço amostral"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "acontecimentos-e-resultados-favoraveis-20",
    "title": "Acontecimentos e resultados favoráveis",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=52",
      "target": "Acontecimentos e resultados favoráveis"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "tabelas-de-probabilidade-21",
    "title": "Tabelas de probabilidade",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=53",
      "target": "Tabelas de probabilidade"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "frequencia-relativa-e-simulacao-22",
    "title": "Frequência relativa e simulação",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=53",
      "target": "Frequência relativa e simulação"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "mat8-acontecimentos-e-resultados-favoraveis-20-termo": {
    "pt": "Acontecimento elementar",
    "ru": "элементарное событие",
    "explanation_pt": "Acontecimento que contém exatamente um resultado possível.",
    "explanation_ru": "Событие, которому соответствует ровно один исход."
  },
  "mat8-tabelas-de-probabilidade-21-termo": {
    "pt": "Tabela de probabilidade",
    "ru": "таблица вероятностей",
    "explanation_pt": "Tabela que associa cada resultado elementar à sua probabilidade.",
    "explanation_ru": "Таблица, которая сопоставляет каждому элементарному исходу его вероятность."
  },
  "mat8-frequencia-relativa-e-simulacao-22-termo": {
    "pt": "Probabilidade frequencista",
    "ru": "частотная оценка вероятности",
    "explanation_pt": "Estimativa da probabilidade obtida pela frequência relativa em experiências repetidas nas mesmas condições.",
    "explanation_ru": "Оценка вероятности по относительной частоте при повторениях в одинаковых условиях."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT8.04.01": {
    "title": "Experiência aleatória e espaço amostral",
    "url": "#aula/8/matematica/experiencia-aleatoria-e-espaco-amostral-19",
    "terms": [
      "mat12-probabilidade-espaco-amostral-01-termo"
    ]
  },
  "MAT8.04.02": {
    "title": "Acontecimentos e resultados favoráveis",
    "url": "#aula/8/matematica/acontecimentos-e-resultados-favoraveis-20",
    "terms": [
      "mat8-acontecimentos-e-resultados-favoraveis-20-termo"
    ]
  },
  "MAT8.04.03": {
    "title": "Tabelas de probabilidade",
    "url": "#aula/8/matematica/tabelas-de-probabilidade-21",
    "terms": [
      "mat8-tabelas-de-probabilidade-21-termo"
    ]
  },
  "MAT8.04.04": {
    "title": "Frequência relativa e simulação",
    "url": "#aula/8/matematica/frequencia-relativa-e-simulacao-22",
    "terms": [
      "mat8-frequencia-relativa-e-simulacao-22-termo"
    ]
  }
});

MATH_LESSONS.push(...[
  {
    "year": "8",
    "subject": "matematica",
    "slug": "teorema-de-pitagoras-23",
    "title": "Teorema de Pitágoras: demonstração e aplicações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=55",
      "target": "Teorema de Pitágoras: demonstração e aplicações"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "area-de-poligonos-regulares-24",
    "title": "Área de polígonos regulares",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=56",
      "target": "Área de polígonos regulares"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "vetores-e-translacoes-25",
    "title": "Vetores, translações e composição",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=56",
      "target": "Vetores, translações e composição"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "frisos-simetrias-e-reflexao-deslizante-26",
    "title": "Frisos e reflexão deslizante",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=57",
      "target": "Frisos e reflexão deslizante"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "planificacoes-cilindro-e-cone-27",
    "title": "Planificações e áreas do cilindro e do cone",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=57",
      "target": "Planificações e áreas do cilindro e do cone"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "areas-e-volumes-de-solidos-28",
    "title": "Áreas e volumes de pirâmides, cones e sólidos compostos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=58",
      "target": "Áreas e volumes de pirâmides, cones e sólidos compostos"
    }
  },
  {
    "year": "8",
    "subject": "matematica",
    "slug": "esfera-area-e-volume-29",
    "title": "Esfera: área, volume e composição",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/8_matematica.pdf#page=58",
      "target": "Esfera: área, volume e composição"
    }
  }
]);
Object.assign(HGP_WORDS, {
  "mat8-teorema-de-pitagoras-23-termo": {
    "pt": "Hipotenusa",
    "ru": "гипотенуза",
    "explanation_pt": "Lado oposto ao ângulo reto num triângulo retângulo.",
    "explanation_ru": "Сторона прямоугольного треугольника напротив прямого угла."
  },
  "mat8-area-de-poligonos-regulares-24-termo": {
    "pt": "Apótema",
    "ru": "апофема",
    "explanation_pt": "Distância perpendicular do centro de um polígono regular a um dos seus lados.",
    "explanation_ru": "Перпендикулярное расстояние от центра правильного многоугольника до его стороны."
  },
  "mat8-vetores-e-translacoes-25-termo": {
    "pt": "Vetor",
    "ru": "вектор",
    "explanation_pt": "Deslocamento caracterizado por direção, sentido e comprimento.",
    "explanation_ru": "Перемещение, заданное направлением и длиной."
  },
  "mat8-frisos-simetrias-e-reflexao-deslizante-26-termo": {
    "pt": "Reflexão deslizante",
    "ru": "скользящее отражение",
    "explanation_pt": "Composição de uma reflexão numa reta com uma translação paralela a essa reta.",
    "explanation_ru": "Сочетание отражения относительно прямой и переноса вдоль неё."
  },
  "mat8-planificacoes-cilindro-e-cone-27-termo": {
    "pt": "Geratriz do cone",
    "ru": "образующая конуса",
    "explanation_pt": "Segmento que liga o vértice a um ponto da circunferência da base, pela superfície lateral.",
    "explanation_ru": "Отрезок от вершины до точки окружности основания, лежащий на боковой поверхности."
  },
  "mat8-areas-e-volumes-de-solidos-28-termo": {
    "pt": "Volume da pirâmide",
    "ru": "объём пирамиды",
    "explanation_pt": "Um terço do produto da área da base pela altura perpendicular.",
    "explanation_ru": "Одна треть произведения площади основания на высоту, перпендикулярную основанию."
  },
  "mat8-esfera-area-e-volume-29-termo": {
    "pt": "Esfera",
    "ru": "сфера и шар",
    "explanation_pt": "Sólido limitado pelos pontos à mesma distância do seu centro; essa distância é o raio.",
    "explanation_ru": "Шар ограничен сферой, все точки которой находятся на одном расстоянии от центра. Это расстояние — радиус."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT8.05.01": {
    "title": "Teorema de Pitágoras: demonstração e aplicações",
    "url": "#aula/8/matematica/teorema-de-pitagoras-23",
    "terms": [
      "mat8-teorema-de-pitagoras-23-termo"
    ]
  },
  "MAT8.05.02": {
    "title": "Área de polígonos regulares",
    "url": "#aula/8/matematica/area-de-poligonos-regulares-24",
    "terms": [
      "mat8-area-de-poligonos-regulares-24-termo"
    ]
  },
  "MAT8.05.03": {
    "title": "Vetores, translações e composição",
    "url": "#aula/8/matematica/vetores-e-translacoes-25",
    "terms": [
      "mat8-vetores-e-translacoes-25-termo"
    ]
  },
  "MAT8.05.04": {
    "title": "Frisos e reflexão deslizante",
    "url": "#aula/8/matematica/frisos-simetrias-e-reflexao-deslizante-26",
    "terms": [
      "mat8-frisos-simetrias-e-reflexao-deslizante-26-termo"
    ]
  },
  "MAT8.05.05": {
    "title": "Planificações e áreas do cilindro e do cone",
    "url": "#aula/8/matematica/planificacoes-cilindro-e-cone-27",
    "terms": [
      "mat8-planificacoes-cilindro-e-cone-27-termo"
    ]
  },
  "MAT8.05.06": {
    "title": "Áreas e volumes de pirâmides, cones e sólidos compostos",
    "url": "#aula/8/matematica/areas-e-volumes-de-solidos-28",
    "terms": [
      "mat8-areas-e-volumes-de-solidos-28-termo"
    ]
  },
  "MAT8.05.07": {
    "title": "Esfera: área, volume e composição",
    "url": "#aula/8/matematica/esfera-area-e-volume-29",
    "terms": [
      "mat8-esfera-area-e-volume-29-termo"
    ]
  }
});

MATH_LESSONS.push({
  "year": "8",
  "subject": "matematica",
  "slug": "revisao-final-matematica-30",
  "title": "Revisão final de Matemática"
});

MATH_LESSONS.push(...[
  {
    "year": "7",
    "subject": "matematica",
    "slug": "expressoes-com-inteiros-05",
    "title": "Expressões e estratégias com inteiros",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=36",
      "target": "Expressões e estratégias com inteiros"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "racionais-na-reta-numerica-06",
    "title": "Números racionais na reta numérica",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=38",
      "target": "Números racionais na reta numérica"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "adicionar-e-subtrair-racionais-07",
    "title": "Adição e subtração de racionais",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=39",
      "target": "Adição e subtração de racionais"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "percentagens-e-variacoes-08",
    "title": "Percentagens, aumentos e descontos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=40",
      "target": "Percentagens, aumentos e descontos"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "notacao-cientifica-09",
    "title": "Notação científica e ordem de grandeza",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=41",
      "target": "Notação científica e ordem de grandeza"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "sequencias-e-termo-geral-10",
    "title": "Sequências e expressão do termo geral",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=42",
      "target": "Sequências e expressão do termo geral"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "equacoes-e-solucoes-11",
    "title": "Equações, incógnitas e soluções",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=43",
      "target": "Equações, incógnitas e soluções"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "equacoes-equivalentes-e-problemas-12",
    "title": "Equações equivalentes e problemas do 1.º grau",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=44",
      "target": "Equações equivalentes e problemas do 1.º grau"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "funcoes-e-representacoes-13",
    "title": "Funções: objetos, imagens e representações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=45",
      "target": "Funções: objetos, imagens e representações"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "funcoes-de-proporcionalidade-direta-14",
    "title": "Funções de proporcionalidade direta",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=46",
      "target": "Funções de proporcionalidade direta"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "populacao-amostra-e-variaveis-15",
    "title": "População, amostra e variáveis",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=50",
      "target": "População, amostra e variáveis"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "classes-frequencias-e-valores-atipicos-16",
    "title": "Dados contínuos, classes e frequências",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=52",
      "target": "Dados contínuos, classes e frequências"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "graficos-de-linhas-e-barras-sobrepostas-17",
    "title": "Gráficos de linhas e barras sobrepostas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=54",
      "target": "Gráficos de linhas e barras sobrepostas"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "mediana-media-moda-e-amplitude-18",
    "title": "Mediana, média, moda e amplitude",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=55",
      "target": "Mediana, média, moda e amplitude"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "estudo-estatistico-e-comunicacao-19",
    "title": "Do estudo estatístico à comunicação",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=57",
      "target": "Do estudo estatístico à comunicação"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "probabilidade-de-acontecimentos-compostos-20",
    "title": "Probabilidade de acontecimentos compostos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=58",
      "target": "Probabilidade de acontecimentos compostos"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "angulos-internos-e-externos-de-poligonos-21",
    "title": "Ângulos internos e externos de polígonos",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=59",
      "target": "Ângulos internos e externos de polígonos"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "diagonais-e-quadrilateros-22",
    "title": "Diagonais e classificação de quadriláteros",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=61",
      "target": "Diagonais e classificação de quadriláteros"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "areas-de-trapezios-losangos-e-papagaios-23",
    "title": "Áreas de trapézios, losangos e papagaios",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=61",
      "target": "Áreas de trapézios, losangos e papagaios"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "semelhanca-ampliacoes-e-escalas-24",
    "title": "Semelhança, ampliações e escalas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=62",
      "target": "Semelhança, ampliações e escalas"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "triangulos-semelhantes-perimetros-e-areas-25",
    "title": "Triângulos semelhantes: critérios, perímetros e áreas",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=63",
      "target": "Triângulos semelhantes: critérios, perímetros e áreas"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "poliedros-regulares-e-planificacoes-26",
    "title": "Poliedros regulares e planificações",
    "curriculum": {
      "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=64",
      "target": "Poliedros regulares e planificações"
    }
  },
  {
    "year": "7",
    "subject": "matematica",
    "slug": "revisao-final-matematica-27",
    "title": "Revisão final de Matemática"
  }
]);
Object.assign(HGP_WORDS, {
  "mat7-racionais-na-reta-numerica-termo": {
    "pt": "Número racional",
    "ru": "рациональное число",
    "explanation_pt": "Quociente de dois inteiros com denominador diferente de zero.",
    "explanation_ru": "Частное двух целых чисел с ненулевым знаменателем."
  },
  "mat7-percentagens-e-variacoes-termo": {
    "pt": "Fator multiplicativo",
    "ru": "множитель изменения",
    "explanation_pt": "Número pelo qual multiplicamos o valor inicial para obter o final.",
    "explanation_ru": "Число, на которое умножают начальное значение, чтобы получить конечное."
  },
  "mat7-equacoes-e-solucoes-termo": {
    "pt": "Incógnita",
    "ru": "неизвестное",
    "explanation_pt": "Letra que representa um valor a determinar numa equação.",
    "explanation_ru": "Буква, обозначающая значение, которое нужно найти в уравнении."
  },
  "mat7-equacoes-equivalentes-e-problemas-termo": {
    "pt": "Solução de uma equação",
    "ru": "решение уравнения",
    "explanation_pt": "Valor que transforma a equação numa igualdade verdadeira.",
    "explanation_ru": "Значение, при подстановке которого уравнение становится верным равенством."
  },
  "mat7-funcoes-e-representacoes-termo": {
    "pt": "Função",
    "ru": "функция",
    "explanation_pt": "Correspondência que associa a cada elemento do domínio exatamente uma imagem.",
    "explanation_ru": "Соответствие, при котором каждому элементу области определения соответствует ровно одно значение."
  },
  "mat7-populacao-amostra-e-variaveis-termo": {
    "pt": "Amostra",
    "ru": "выборка",
    "explanation_pt": "Parte da população selecionada para um estudo.",
    "explanation_ru": "Часть изучаемой совокупности, которую отобрали для исследования."
  },
  "mat7-classes-frequencias-e-valores-atipicos-termo": {
    "pt": "Valor atípico",
    "ru": "нетипичное значение",
    "explanation_pt": "Observação muito afastada das restantes que merece ser analisada.",
    "explanation_ru": "Наблюдение, резко отличающееся от остальных и требующее проверки."
  },
  "mat7-graficos-de-linhas-e-barras-sobrepostas-termo": {
    "pt": "Gráfico de barras sobrepostas",
    "ru": "диаграмма с наложенными столбцами",
    "explanation_pt": "Representação de dois conjuntos de dados com barras na mesma posição e escala.",
    "explanation_ru": "Изображение двух наборов данных столбцами на общей шкале и в одной позиции для каждой категории."
  },
  "mat7-mediana-media-moda-e-amplitude-termo": {
    "pt": "Mediana",
    "ru": "медиана",
    "explanation_pt": "Valor central dos dados ordenados ou média dos dois valores centrais.",
    "explanation_ru": "Среднее по положению значение упорядоченного ряда или среднее двух центральных значений."
  },
  "mat7-estudo-estatistico-e-comunicacao-termo": {
    "pt": "Conclusão fundamentada",
    "ru": "обоснованный вывод",
    "explanation_pt": "Afirmação apoiada pelos dados e limitada ao âmbito do estudo.",
    "explanation_ru": "Утверждение, опирающееся на данные и ограниченное рамками исследования."
  },
  "mat7-probabilidade-de-acontecimentos-compostos-termo": {
    "pt": "Acontecimento composto",
    "ru": "составное событие",
    "explanation_pt": "Acontecimento que reúne mais do que um resultado elementar.",
    "explanation_ru": "Событие, которому соответствует несколько элементарных исходов."
  },
  "mat7-angulos-internos-e-externos-de-poligonos-termo": {
    "pt": "Ângulo externo de um polígono",
    "ru": "внешний угол многоугольника",
    "explanation_pt": "Ângulo que se obtém prolongando um lado junto de um vértice.",
    "explanation_ru": "Угол между стороной многоугольника и продолжением соседней стороны."
  },
  "mat7-diagonais-e-quadrilateros-termo": {
    "pt": "Diagonal",
    "ru": "диагональ",
    "explanation_pt": "Segmento que une dois vértices não consecutivos de um polígono.",
    "explanation_ru": "Отрезок, соединяющий две несоседние вершины многоугольника."
  },
  "mat7-areas-de-trapezios-losangos-e-papagaios-termo": {
    "pt": "Altura do trapézio",
    "ru": "высота трапеции",
    "explanation_pt": "Distância perpendicular entre as duas bases paralelas.",
    "explanation_ru": "Расстояние по перпендикуляру между параллельными основаниями."
  },
  "mat7-semelhanca-ampliacoes-e-escalas-termo": {
    "pt": "Razão de semelhança",
    "ru": "коэффициент подобия",
    "explanation_pt": "Quociente entre um comprimento na imagem e o correspondente no original.",
    "explanation_ru": "Отношение длины на изображении к соответствующей длине исходной фигуры."
  },
  "mat7-triangulos-semelhantes-perimetros-e-areas-termo": {
    "pt": "Critério AA",
    "ru": "признак подобия по двум углам",
    "explanation_pt": "Dois triângulos são semelhantes se tiverem dois pares de ângulos correspondentes iguais.",
    "explanation_ru": "Два треугольника подобны, если два угла одного равны двум соответствующим углам другого."
  },
  "mat7-poliedros-regulares-e-planificacoes-termo": {
    "pt": "Poliedro regular",
    "ru": "правильный многогранник",
    "explanation_pt": "Poliedro convexo com faces regulares congruentes e a mesma configuração de faces em todos os vértices.",
    "explanation_ru": "Выпуклый многогранник с одинаковыми правильными гранями и одним и тем же расположением граней в каждой вершине."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT7.02.01": {
    "title": "Expressões e estratégias com inteiros",
    "url": "#aula/7/matematica/expressoes-com-inteiros-05",
    "terms": [
      "expressao-numerica"
    ]
  },
  "MAT7.02.02": {
    "title": "Números racionais na reta numérica",
    "url": "#aula/7/matematica/racionais-na-reta-numerica-06",
    "terms": [
      "mat7-racionais-na-reta-numerica-termo"
    ]
  },
  "MAT7.02.03": {
    "title": "Adição e subtração de racionais",
    "url": "#aula/7/matematica/adicionar-e-subtrair-racionais-07",
    "terms": [
      "denominador-comum"
    ]
  },
  "MAT7.02.04": {
    "title": "Percentagens, aumentos e descontos",
    "url": "#aula/7/matematica/percentagens-e-variacoes-08",
    "terms": [
      "mat7-percentagens-e-variacoes-termo"
    ]
  },
  "MAT7.02.05": {
    "title": "Notação científica e ordem de grandeza",
    "url": "#aula/7/matematica/notacao-cientifica-09",
    "terms": [
      "mat8-notacao-cientifica-01-termo"
    ]
  },
  "MAT7.02.06": {
    "title": "Sequências e expressão do termo geral",
    "url": "#aula/7/matematica/sequencias-e-termo-geral-10",
    "terms": [
      "termo-geral"
    ]
  },
  "MAT7.02.07": {
    "title": "Equações, incógnitas e soluções",
    "url": "#aula/7/matematica/equacoes-e-solucoes-11",
    "terms": [
      "mat7-equacoes-e-solucoes-termo"
    ]
  },
  "MAT7.02.08": {
    "title": "Equações equivalentes e problemas do 1.º grau",
    "url": "#aula/7/matematica/equacoes-equivalentes-e-problemas-12",
    "terms": [
      "mat7-equacoes-equivalentes-e-problemas-termo"
    ]
  },
  "MAT7.02.09": {
    "title": "Funções: objetos, imagens e representações",
    "url": "#aula/7/matematica/funcoes-e-representacoes-13",
    "terms": [
      "mat7-funcoes-e-representacoes-termo"
    ]
  },
  "MAT7.02.10": {
    "title": "Funções de proporcionalidade direta",
    "url": "#aula/7/matematica/funcoes-de-proporcionalidade-direta-14",
    "terms": [
      "constante-proporcionalidade"
    ]
  },
  "MAT7.02.11": {
    "title": "População, amostra e variáveis",
    "url": "#aula/7/matematica/populacao-amostra-e-variaveis-15",
    "terms": [
      "mat7-populacao-amostra-e-variaveis-termo"
    ]
  },
  "MAT7.02.12": {
    "title": "Dados contínuos, classes e frequências",
    "url": "#aula/7/matematica/classes-frequencias-e-valores-atipicos-16",
    "terms": [
      "mat7-classes-frequencias-e-valores-atipicos-termo"
    ]
  },
  "MAT7.02.13": {
    "title": "Gráficos de linhas e barras sobrepostas",
    "url": "#aula/7/matematica/graficos-de-linhas-e-barras-sobrepostas-17",
    "terms": [
      "mat7-graficos-de-linhas-e-barras-sobrepostas-termo"
    ]
  },
  "MAT7.02.14": {
    "title": "Mediana, média, moda e amplitude",
    "url": "#aula/7/matematica/mediana-media-moda-e-amplitude-18",
    "terms": [
      "mat7-mediana-media-moda-e-amplitude-termo"
    ]
  },
  "MAT7.02.15": {
    "title": "Do estudo estatístico à comunicação",
    "url": "#aula/7/matematica/estudo-estatistico-e-comunicacao-19",
    "terms": [
      "mat7-estudo-estatistico-e-comunicacao-termo"
    ]
  },
  "MAT7.02.16": {
    "title": "Probabilidade de acontecimentos compostos",
    "url": "#aula/7/matematica/probabilidade-de-acontecimentos-compostos-20",
    "terms": [
      "mat7-probabilidade-de-acontecimentos-compostos-termo"
    ]
  },
  "MAT7.02.17": {
    "title": "Ângulos internos e externos de polígonos",
    "url": "#aula/7/matematica/angulos-internos-e-externos-de-poligonos-21",
    "terms": [
      "mat7-angulos-internos-e-externos-de-poligonos-termo"
    ]
  },
  "MAT7.02.18": {
    "title": "Diagonais e classificação de quadriláteros",
    "url": "#aula/7/matematica/diagonais-e-quadrilateros-22",
    "terms": [
      "mat7-diagonais-e-quadrilateros-termo"
    ]
  },
  "MAT7.02.19": {
    "title": "Áreas de trapézios, losangos e papagaios",
    "url": "#aula/7/matematica/areas-de-trapezios-losangos-e-papagaios-23",
    "terms": [
      "mat7-areas-de-trapezios-losangos-e-papagaios-termo"
    ]
  },
  "MAT7.02.20": {
    "title": "Semelhança, ampliações e escalas",
    "url": "#aula/7/matematica/semelhanca-ampliacoes-e-escalas-24",
    "terms": [
      "mat7-semelhanca-ampliacoes-e-escalas-termo"
    ]
  },
  "MAT7.02.21": {
    "title": "Triângulos semelhantes: critérios, perímetros e áreas",
    "url": "#aula/7/matematica/triangulos-semelhantes-perimetros-e-areas-25",
    "terms": [
      "mat7-triangulos-semelhantes-perimetros-e-areas-termo"
    ]
  },
  "MAT7.02.22": {
    "title": "Poliedros regulares e planificações",
    "url": "#aula/7/matematica/poliedros-regulares-e-planificacoes-26",
    "terms": [
      "mat7-poliedros-regulares-e-planificacoes-termo"
    ]
  }
});

MATH_LESSONS.splice(MATH_LESSONS.findIndex(entry => entry.year === "7" && entry.slug === "revisao-final-matematica-27"), 0, {
  "year": "7",
  "subject": "matematica",
  "slug": "angulos-verticais-e-alternos-internos-28",
  "title": "Ângulos verticalmente opostos e alternos internos",
  "curriculum": {
    "url": "https://www.dge.mec.pt/sites/default/files/7_matematica.pdf#page=60",
    "target": "Justificar a igualdade de ângulos verticalmente opostos e reconhecer ângulos alternos internos iguais em paralelas cortadas por uma secante."
  }
});
Object.assign(HGP_WORDS, {
  "mat7-angulos-verticalmente-opostos": {
    "pt": "ângulos verticalmente opostos",
    "ru": "вертикальные углы",
    "explanation_pt": "Ângulos situados um em frente do outro quando duas retas se cruzam. Têm a mesma amplitude.",
    "explanation_ru": "Углы, расположенные напротив друг друга при пересечении двух прямых. Они равны."
  },
  "mat7-angulos-alternos-internos": {
    "pt": "ângulos alternos internos",
    "ru": "накрест лежащие углы",
    "explanation_pt": "Ângulos situados entre duas retas, em lados opostos da secante. São iguais quando as duas retas são paralelas.",
    "explanation_ru": "Углы между двумя прямыми по разные стороны от секущей. При параллельных прямых они равны."
  },
  "mat7-formula-de-euler": {
    "pt": "fórmula de Euler",
    "ru": "формула Эйлера",
    "explanation_pt": "Relação V − E + F = 2 entre os números de vértices, arestas e faces de um poliedro convexo.",
    "explanation_ru": "Равенство V − E + F = 2, связывающее число вершин, рёбер и граней выпуклого многогранника."
  }
});
Object.assign(HGP_WORD_LESSONS, {
  "MAT7.02.23": {
    "title": "Ângulos verticalmente opostos e alternos internos",
    "url": "#aula/7/matematica/angulos-verticais-e-alternos-internos-28",
    "terms": [
      "mat7-angulos-verticalmente-opostos",
      "mat7-angulos-alternos-internos"
    ]
  },
  "MAT7.02.22": {
    "title": "Poliedros regulares e planificações",
    "url": "#aula/7/matematica/poliedros-regulares-e-planificacoes-26",
    "terms": [
      "mat7-poliedros-regulares-e-planificacoes-termo",
      "mat7-formula-de-euler"
    ]
  }
});
