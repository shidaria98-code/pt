const SUBJECTS = [
  ["portugues", "Português"],
  ["matematica", "Matemática"],
  ["matematica-a", "Matemática A"],
  ["estudo-do-meio", "Estudo do Meio"],
  ["ciencias", "Ciências Naturais"],
  ["hgp", "História e Geografia de Portugal"],
  ["historia", "História", 7],
  ["geografia", "Geografia", 7],
  ["fisico-quimica", "Físico-Química", 7],
  ["ingles", "Inglês"],
  ["espanhol", "Espanhol", 7],
  ["frances", "Francês", 7],
  ["alemao", "Alemão", 7],
  ["visual", "Educação Visual"],
  ["tecnologica", "Educação Tecnológica"],
  ["musical", "Educação Musical"],
  ["fisica", "Educação Física"],
  ["cidadania", "Cidadania e Desenvolvimento"],
  ["tic", "TIC"],
  ["emr", "Educação Moral e Religiosa Católica (opcional)"]
];
const LESSONS = [...(typeof PRIMARY_LESSONS === "undefined" ? [] : PRIMARY_LESSONS), ...MATH_LESSONS, ...HGP5_CATALOG, ...HGP5_GROUPS, ...HGP6_LESSONS, ...SCIENCE_LESSONS, ...PORTUGUESE_LESSONS, ...YEAR7_SUBJECT_LESSONS];
const YEARS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
const MODE_LABELS = { pt: "Português", ru: "Português + russo" };
const sessionStorageFallback = new Map();
const $ = selector => document.querySelector(selector);
const safe = value => String(value ?? "").replace(/[&<>"']/g, char =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
);

function load(key, fallback) {
  if (sessionStorageFallback.has(key)) return sessionStorageFallback.get(key);
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    sessionStorageFallback.delete(key);
  } catch {
    sessionStorageFallback.set(key, value);
  }
}

let mode = load("pt-mode", null);
if (mode !== "pt" && mode !== "ru") mode = null;
let renderId = 0;
let dictionaryView = new AbortController();
let studyView = new AbortController();

const page = $("#page");
const dialog = $("#mode-dialog");
const modeButton = $("#change-mode");
const yearLabel = value => `${value}.º ano`;
const catalogLink = value => `#disciplinas/${value}`;
const lessonLink = entry => `#aula/${entry.year}/${entry.subject}/${entry.slug}`;
const heading = title => `<h1 id="page-heading" tabindex="-1">${safe(title)}</h1>`;
const russian = (value, tag = "p") => value
  ? `<${tag} lang="ru" data-russian>${safe(value)}</${tag}>`
  : "";

function setMode(value) {
  mode = value;
  save("pt-mode", mode);
  applyMode();
}

function applyMode() {
  page.dataset.mode = mode || "pt";
  page.dispatchEvent(new Event("dictionarymodechange"));
  modeButton.textContent = mode ? `Apoio linguístico · ${MODE_LABELS[mode]}` : "Apoio linguístico";
  document.querySelectorAll("button[data-mode]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  });
}

function openMode() {
  $("#close-mode").hidden = false;
  dialog.showModal();
  (dialog.querySelector('[aria-pressed="true"]') || dialog.querySelector("[data-mode]")).focus();
}

modeButton.addEventListener("click", openMode);
$("#close-mode").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  const choice = event.target.closest("[data-mode]");
  if (!choice) return;
  setMode(choice.dataset.mode);
  dialog.close();

});

$(".skip").addEventListener("click", event => {
  event.preventDefault();
  $("#page-heading")?.focus();
});

const hgpLink = "#hgp/5/02";

const HGP6_READING = [
  {
    "id": "HGP6.01.02",
    "title": "O Brasil e a economia portuguesa",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal no século XVIII",
    "url": "hgp6/hgp6.01.02/"
  },
  {
    "id": "HGP6.01.03",
    "title": "As migrações e o tráfico de pessoas escravizadas",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal no século XVIII",
    "url": "hgp6/hgp6.01.03/"
  },
  {
    "id": "HGP6.01.04",
    "title": "A alimentação e o crescimento da população",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal no século XVIII",
    "url": "hgp6/hgp6.01.04/"
  },
  {
    "id": "HGP6.01.05",
    "title": "A sociedade de ordens",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal no século XVIII",
    "url": "hgp6/hgp6.01.05/"
  },
  {
    "id": "HGP6.01.06",
    "title": "D. João V e a monarquia absoluta",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal no século XVIII",
    "url": "hgp6/hgp6.01.06/"
  },
  {
    "id": "HGP6.01.07",
    "title": "A corte, a arte barroca e as construções monumentais",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal no século XVIII",
    "url": "hgp6/hgp6.01.07/"
  },
  {
    "id": "HGP6.01.08",
    "title": "O legado africano em Portugal e no Brasil",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal no século XVIII",
    "url": "hgp6/hgp6.01.08/"
  },
  {
    "id": "HGP6.01.09",
    "title": "O terramoto de 1755 e a reconstrução de Lisboa",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal no século XVIII",
    "url": "hgp6/hgp6.01.09/"
  },
  {
    "id": "HGP6.02.01",
    "title": "Portugal e a Europa no início do século XIX",
    "year": "6",
    "subject": "hgp",
    "topic": "O triunfo do liberalismo",
    "url": "hgp6/hgp6.02.01/"
  },
  {
    "id": "HGP6.02.02",
    "title": "As invasões francesas",
    "year": "6",
    "subject": "hgp",
    "topic": "O triunfo do liberalismo",
    "url": "hgp6/hgp6.02.02/"
  },
  {
    "id": "HGP6.02.03",
    "title": "A transferência da corte portuguesa para o Brasil",
    "year": "6",
    "subject": "hgp",
    "topic": "O triunfo do liberalismo",
    "url": "hgp6/hgp6.02.03/"
  },
  {
    "id": "HGP6.02.04",
    "title": "A Revolução Liberal de 1820",
    "year": "6",
    "subject": "hgp",
    "topic": "O triunfo do liberalismo",
    "url": "hgp6/hgp6.02.04/"
  },
  {
    "id": "HGP6.02.05",
    "title": "A Constituição de 1822",
    "year": "6",
    "subject": "hgp",
    "topic": "O triunfo do liberalismo",
    "url": "hgp6/hgp6.02.05/"
  },
  {
    "id": "HGP6.02.06",
    "title": "A independência do Brasil",
    "year": "6",
    "subject": "hgp",
    "topic": "O triunfo do liberalismo",
    "url": "hgp6/hgp6.02.06/"
  },
  {
    "id": "HGP6.02.07",
    "title": "O conflito entre liberais e absolutistas",
    "year": "6",
    "subject": "hgp",
    "topic": "O triunfo do liberalismo",
    "url": "hgp6/hgp6.02.07/"
  },
  {
    "id": "HGP6.02.08",
    "title": "A Guerra Civil e o triunfo do liberalismo",
    "year": "6",
    "subject": "hgp",
    "topic": "O triunfo do liberalismo",
    "url": "hgp6/hgp6.02.08/"
  },
  {
    "id": "HGP6.03.01",
    "title": "Portugal na segunda metade do século XIX",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal na segunda metade do século XIX",
    "url": "hgp6/hgp6.03.01/"
  },
  {
    "id": "HGP6.03.02",
    "title": "A modernização da agricultura",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal na segunda metade do século XIX",
    "url": "hgp6/hgp6.03.02/"
  },
  {
    "id": "HGP6.03.03",
    "title": "A industrialização e a máquina a vapor",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal na segunda metade do século XIX",
    "url": "hgp6/hgp6.03.03/"
  },
  {
    "id": "HGP6.03.05",
    "title": "O crescimento da população",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal na segunda metade do século XIX",
    "url": "hgp6/hgp6.03.05/"
  },
  {
    "id": "HGP6.03.06",
    "title": "O êxodo rural e a emigração",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal na segunda metade do século XIX",
    "url": "hgp6/hgp6.03.06/"
  },
  {
    "id": "HGP6.03.07",
    "title": "A burguesia, a nobreza e o operariado",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal na segunda metade do século XIX",
    "url": "hgp6/hgp6.03.07/"
  },
  {
    "id": "HGP6.03.09",
    "title": "A abolição da escravatura",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal na segunda metade do século XIX",
    "url": "hgp6/hgp6.03.09/"
  },
  {
    "id": "HGP6.03.10",
    "title": "A abolição da pena de morte",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal na segunda metade do século XIX",
    "url": "hgp6/hgp6.03.10/"
  },
  {
    "id": "HGP6.04.01",
    "title": "Portugal no final do século XIX",
    "year": "6",
    "subject": "hgp",
    "topic": "A Revolução Republicana",
    "url": "hgp6/hgp6.04.01/"
  },
  {
    "id": "HGP6.04.02",
    "title": "O Ultimato Britânico de 1890",
    "year": "6",
    "subject": "hgp",
    "topic": "A Revolução Republicana",
    "url": "hgp6/hgp6.04.02/"
  },
  {
    "id": "HGP6.04.03",
    "title": "O crescimento do republicanismo",
    "year": "6",
    "subject": "hgp",
    "topic": "A Revolução Republicana",
    "url": "hgp6/hgp6.04.03/"
  },
  {
    "id": "HGP6.04.04",
    "title": "A crise da monarquia e o regicídio de 1908",
    "year": "6",
    "subject": "hgp",
    "topic": "A Revolução Republicana",
    "url": "hgp6/hgp6.04.04/"
  },
  {
    "id": "HGP6.04.05",
    "title": "A Revolução de 5 de Outubro de 1910",
    "year": "6",
    "subject": "hgp",
    "topic": "A Revolução Republicana",
    "url": "hgp6/hgp6.04.05/"
  },
  {
    "id": "HGP6.04.06",
    "title": "Os símbolos da República",
    "year": "6",
    "subject": "hgp",
    "topic": "A Revolução Republicana",
    "url": "hgp6/hgp6.04.06/"
  },
  {
    "id": "HGP6.04.07",
    "title": "A Constituição de 1911 e as reformas republicanas",
    "year": "6",
    "subject": "hgp",
    "topic": "A Revolução Republicana",
    "url": "hgp6/hgp6.04.07/"
  },
  {
    "id": "HGP6.04.08",
    "title": "Portugal na Primeira Guerra Mundial",
    "year": "6",
    "subject": "hgp",
    "topic": "A Revolução Republicana",
    "url": "hgp6/hgp6.04.08/"
  },
  {
    "id": "HGP6.04.09",
    "title": "As dificuldades da Primeira República",
    "year": "6",
    "subject": "hgp",
    "topic": "A Revolução Republicana",
    "url": "hgp6/hgp6.04.09/"
  },
  {
    "id": "HGP6.05.01",
    "title": "Da Ditadura Militar ao Estado Novo",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.01/"
  },
  {
    "id": "HGP6.05.02",
    "title": "António de Oliveira Salazar e a Constituição de 1933",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.02/"
  },
  {
    "id": "HGP6.05.03",
    "title": "A organização política do Estado Novo",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.03/"
  },
  {
    "id": "HGP6.05.04",
    "title": "A censura e a propaganda",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.04/"
  },
  {
    "id": "HGP6.05.05",
    "title": "A polícia política e a repressão",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.05/"
  },
  {
    "id": "HGP6.05.06",
    "title": "A educação e a vida quotidiana durante o Estado Novo",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.06/"
  },
  {
    "id": "HGP6.05.07",
    "title": "O trabalho, os sindicatos e a economia",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.07/"
  },
  {
    "id": "HGP6.05.08",
    "title": "A oposição ao Estado Novo",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.08/"
  },
  {
    "id": "HGP6.05.10",
    "title": "A Guerra Colonial",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.10/"
  },
  {
    "id": "HGP6.05.11",
    "title": "Marcelismo e crise do regime",
    "year": "6",
    "subject": "hgp",
    "topic": "Os anos de ditadura",
    "url": "hgp6/hgp6.05.11/"
  },
  {
    "id": "HGP6.06.01",
    "title": "As causas da Revolução de 25 de Abril",
    "year": "6",
    "subject": "hgp",
    "topic": "O 25 de Abril e a construção da democracia",
    "url": "hgp6/hgp6.06.01/"
  },
  {
    "id": "HGP6.06.02",
    "title": "A Revolução dos Cravos",
    "year": "6",
    "subject": "hgp",
    "topic": "O 25 de Abril e a construção da democracia",
    "url": "hgp6/hgp6.06.02/"
  },
  {
    "id": "HGP6.06.03",
    "title": "O fim da ditadura e a conquista das liberdades",
    "year": "6",
    "subject": "hgp",
    "topic": "O 25 de Abril e a construção da democracia",
    "url": "hgp6/hgp6.06.03/"
  },
  {
    "id": "HGP6.06.05",
    "title": "As eleições de 1975 e a Assembleia Constituinte",
    "year": "6",
    "subject": "hgp",
    "topic": "O 25 de Abril e a construção da democracia",
    "url": "hgp6/hgp6.06.05/"
  },
  {
    "id": "HGP6.06.06",
    "title": "A Constituição de 1976 e a revisão de 1982",
    "year": "6",
    "subject": "hgp",
    "topic": "O 25 de Abril e a construção da democracia",
    "url": "hgp6/hgp6.06.06/"
  },
  {
    "id": "HGP6.06.07",
    "title": "Os órgãos de soberania",
    "year": "6",
    "subject": "hgp",
    "topic": "O 25 de Abril e a construção da democracia",
    "url": "hgp6/hgp6.06.07/"
  },
  {
    "id": "HGP6.06.09",
    "title": "Os direitos e os deveres dos cidadãos",
    "year": "6",
    "subject": "hgp",
    "topic": "O 25 de Abril e a construção da democracia",
    "url": "hgp6/hgp6.06.09/"
  },
  {
    "id": "HGP6.06.10",
    "title": "Portugal e a integração europeia",
    "year": "6",
    "subject": "hgp",
    "topic": "O 25 de Abril e a construção da democracia",
    "url": "hgp6/hgp6.06.10/"
  },
  {
    "id": "HGP6.07.01",
    "title": "A população portuguesa",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal hoje",
    "url": "hgp6/hgp6.07.01/"
  },
  {
    "id": "HGP6.07.02",
    "title": "Os lugares onde vivemos",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal hoje",
    "url": "hgp6/hgp6.07.02/"
  },
  {
    "id": "HGP6.07.03",
    "title": "As atividades económicas",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal hoje",
    "url": "hgp6/hgp6.07.03/"
  },
  {
    "id": "HGP6.07.04",
    "title": "Como ocupamos os tempos livres",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal hoje",
    "url": "hgp6/hgp6.07.04/"
  },
  {
    "id": "HGP6.07.05",
    "title": "O Mundo mais perto de nós",
    "year": "6",
    "subject": "hgp",
    "topic": "Portugal hoje",
    "url": "hgp6/hgp6.07.05/"
  }
];
const HGP6_TIMELINES = {
  "A Revolução Republicana": ["1890 · Ultimato Britânico", "1908 · Regicídio", "1910 · Implantação da República", "1911 · Constituição republicana"],
  "Os anos de ditadura": ["1926 · Golpe militar", "1933 · Constituição do Estado Novo", "1961 · Início da Guerra Colonial", "1968 · Marcelo Caetano sucede a Salazar"],
  "O 25 de Abril e a construção da democracia": ["1974 · Revolução de 25 de Abril", "1975 · Eleições para a Assembleia Constituinte", "1976 · Constituição", "1986 · Adesão às Comunidades Europeias"]
};
const CATALOG = [...LESSONS.filter(entry => entry.year !== "5" || entry.subject !== "hgp"), ...HGP5_GROUPS, ...HGP6_READING];
const subjectLabel = id => SUBJECTS.find(([key]) => key === id)?.[1] ?? id;
const entryUrl = entry => entry.url ? "./" + entry.url : lessonLink(entry);

function lessonTopic(entry) {
  if (entry.topic) return entry.topic;
  if (entry.year === "7" && entry.subject === "historia") return "Das sociedades recoletoras às primeiras sociedades produtoras";
  if (entry.subject === "hgp") return entry.year === "5" ? HGP_TOPIC : "Portugal no século XVIII";
  if (entry.year === "5" && entry.subject === "matematica" && entry.slug === "fracoes-decimais-percentagens-08") return "Frações";
  const n = Number(entry.slug.match(/-(\d+)$/)?.[1]);
  const bands = {
    matematica: {
      5: [[7, "Frações"], [13, "Decimais"], [19, "Divisibilidade e potências"], [25, "Álgebra"], [31, "Dados e probabilidades"], [38, "Geometria e medida"]],
      6: [[6, "Divisibilidade e potências"], [13, "Frações e cálculo"], [16, "Álgebra e proporcionalidade"], [25, "Dados e probabilidades"], [34, "Geometria e medida"], [35, "Revisão"]],
      7: [[9, "Números"], [14, "Álgebra"], [20, "Dados e probabilidades"], [26, "Geometria e medida"], [27, "Revisão"], [28, "Geometria e medida"]],
      8: [[7, "Números"], [13, "Álgebra"], [22, "Dados e probabilidades"], [29, "Geometria e medida"], [30, "Revisão"]]
    },
    ciencias: {
      5: [[3, "Terra, solo e rochas"], [9, "Água e ar"], [15, "Animais"], [18, "Plantas"], [21, "Biodiversidade"], [25, "Células e classificação"]],
      6: [[6, "Alimentação e digestão"], [11, "Respiração"], [15, "Circulação"], [18, "Excreção"], [21, "Nutrição das plantas"], [24, "Reprodução humana"], [27, "Reprodução das plantas"], [33, "Microrganismos e defesas"], [38, "Saúde"], [39, "Nutrição das plantas"]],
      7: [[5, "Rochas e história da Terra"], [8, "Tectónica"], [15, "Dinâmica interna e história da Terra"]]
    }
  };
  const topic = bands[entry.subject]?.[entry.year]?.find(([last]) => (Number.isNaN(n) ? 1 : n) <= last)?.[1];
  if (topic) return topic;
  return "";
}

function pickerOptions(values, selected, empty) {
  return `<option value="">${safe(empty)}</option>${values.map(([id, label]) =>
    `<option value="${safe(id)}"${id === selected ? " selected" : ""}>${safe(label)}</option>`
  ).join("")}`;
}


function subjectTopics(entries) {
  const topics = new Map();
  for (const entry of entries) {
    const topic = lessonTopic(entry) || entry.title;
    if (!topics.has(topic)) topics.set(topic, []);
    topics.get(topic).push(entry);
  }
  return topics;
}

const topicUrl = entry => `#tema/${entry.year}/${entry.subject}/${entry.slug}`;


function topicBrief(entry, title) {
  if (entry.year !== "5" || entry.subject !== "matematica") return "";
  if (title === "Frações") return `<p>Uma fração é um número. Vais representá-la, compará-la e usá-la para resolver problemas de partilha e de medida.</p>
    ${russian("Дробь — это число. Ты научишься показывать дроби на рисунке и на прямой, сравнивать их и использовать в задачах.")}
    <p>Imagina duas fitas do mesmo comprimento. Numa marcas 1/2 e na outra 2/4. As marcas ficam no mesmo ponto: dividiste a unidade de maneiras diferentes, mas mediste o mesmo comprimento. Esta ideia ajuda a comparar, somar e subtrair frações.</p>
    ${russian("Возьми две ленты одинаковой длины. Отметь на одной 1/2, а на другой 2/4. Отметки совпадут. На этом свойстве основаны сравнение, сложение и вычитание дробей.")}`;
  if (title === "Decimais") return `<p>Vais comparar, arredondar, multiplicar e dividir números decimais. Imagina que tens de cortar uma fita de 1,2 m em três partes iguais. Cada parte mede 0,4 m, porque 3 × 0,4 m = 1,2 m.</p>
    ${russian("Ты научишься сравнивать, округлять, умножать и делить десятичные числа. Если разделить ленту длиной 1,2 м на три равные части, каждая будет длиной 0,4 м.")}
    ${lessonComparison({ caption: "O valor de cada algarismo", headers: ["Número", "Unidades", "Décimas", "Centésimas"], rows: [["1,2", "1", "2", "0"], ["1,20", "1", "2", "0"], ["1,02", "1", "0", "2"]] })}
    <p>1,2 e 1,20 ocupam o mesmo ponto na reta. Já 1,02 é menor: tem duas centésimas depois da unidade, enquanto 1,2 tem duas décimas.</p>
    ${russian("1,2 и 1,20 — одна точка на прямой. Число 1,02 меньше: после единицы у него две сотых, а у 1,2 — две десятых.")}`;
  return "";
}

const MATH5_TARGETS = {
  "fracoes-introducao": "Representar partes iguais de uma unidade usando frações",
  "adicionar-fracoes-05": "Somar frações quando um denominador é múltiplo do outro",
  "subtrair-fracoes-06": "Subtrair frações quando um denominador é múltiplo do outro",
  "multiplicar-fracoes-e-naturais-07": "Calcular uma fração de uma quantidade",
  "fracoes-decimais-percentagens-08": "Relacionar frações, decimais e percentagens",
  "comparar-decimais-na-reta-09": "Comparar e ordenar decimais na reta numérica",
  "aproximar-e-arredondar-decimais-10": "Arredondar um número decimal",
  "multiplicar-decimais-11": "Multiplicar decimais e interpretar o produto",
  "dividir-decimais-por-naturais-12": "Dividir decimais por números naturais",
  "dividir-por-decimais-13": "Interpretar e calcular divisões por decimais"
};
const HGP5_TARGETS = {
  "aula-01-01": "Localizar a Península Ibérica e Portugal continental e insular em mapas a escalas diferentes",
  "aula-01-05": "Interpretar mapas de relevo, rios, clima e vegetação usando a legenda",
  "aula-02-01": "Usar vestígios para distinguir comunidades recoletoras de comunidades produtoras",
  "aula-02-05": "Localizar povos peninsulares e interpretar indícios de comércio no Mediterrâneo",
  "aula-02-08": "Distinguir a conquista romana das mudanças no quotidiano e identificar vestígios da romanização",
  "aula-02-13": "Relacionar a presença muçulmana com os seus legados e com a expansão dos reinos cristãos",
  "aula-03-01": "Ordenar acontecimentos da formação do reino e explicar como se definiu a fronteira terrestre"
};
function studyTarget(entry) {
  if (entry.curriculum?.target) return entry.curriculum.target;
  if (entry.year === "5" && entry.subject === "matematica") return MATH5_TARGETS[entry.slug];
  if (entry.year === "5" && entry.subject === "hgp") return HGP5_TARGETS[entry.slug];
}
function renderTopic(title, entries, currentRender) {
  const first = entries[0];
  const timeline = HGP6_TIMELINES[title];
  const route = topicUrl(first);
  const saved = load("pt-study-position", {});
  const savedIndex = entries.findIndex(item => saved[route] === item.slug);
  const goals = entries.map(studyTarget).filter(Boolean);
  const references = [...new Map(entries.filter(item => item.curriculum?.url).map(item => [item.curriculum.url, item.curriculum])).values()];
  page.innerHTML = `<a href="${catalogLink(first.year)}/${first.subject}">← ${safe(subjectLabel(first.subject))} · ${yearLabel(first.year)}</a>
    <article class="panel topic">
      ${heading(title)}
      ${savedIndex >= 0 ? `<p><button type="button" class="primary" data-resume>Continuar · ${safe(entries[savedIndex].title)}</button></p>` : ""}
      <nav class="topic-outline" aria-label="Nesta aula"><p class="topic-entry-label">Escolhe a tua dúvida ou segue a ordem da aula</p><p data-current-step aria-live="off"></p><ol>${entries.map((item, index) =>
        `<li><button type="button" data-topic-step="${index}">${safe(item.title)}</button></li>`
      ).join("")}</ol></nav>
      ${topicBrief(first, title)}
      ${goals.length ? `<section><h2>O que vais aprender</h2><ul>${goals.map(goal => `<li>${safe(goal)}</li>`).join("")}</ul></section>` : ""}
      ${timeline ? `<section><h2>Cronologia</h2><ol>${timeline.map(event => `<li>${safe(event)}</li>`).join("")}</ol></section>` : ""}
      ${entries.map((item, index) => `<section class="topic-step">
        <h2 tabindex="-1" data-step-title>${safe(item.title)}</h2>
        <div data-step-content>${item.url ? `<a href="${safe(entryUrl(item))}">Abrir a leitura</a>` : '<p role="status">A carregar…</p>'}</div>
      </section>`).join("")}
      ${references.length ? `<details class="lesson-sources"><summary>Aprendizagens Essenciais · DGE</summary><ul>${references.map((source, index) => `<li><a href="${safe(source.url)}">${safe(source.label || "Documento curricular " + (index + 1))}</a></li>`).join("")}</ul></details>` : ""}
    </article>`;
  const steps = [...page.querySelectorAll("[data-step-content]")];
  const outline = page.querySelector(".topic-outline");
  const buttons = [...outline.querySelectorAll("[data-topic-step]")];
  const current = outline.querySelector("[data-current-step]");
  let activeStep = -1;
  const mark = (index, persist = true) => {
    if (index === activeStep && (!persist || load("pt-study-position", {})[route] === entries[index].slug)) return;
    buttons[activeStep]?.removeAttribute("aria-current");
    buttons[index].setAttribute("aria-current", "step");
    current.textContent = `${index + 1}/${entries.length} · ${entries[index].title}`;
    activeStep = index;
    if (persist) {
      save("pt-study-position", { ...load("pt-study-position", {}), [route]: entries[index].slug });
      save("pt-last-topic", { route, title, year: first.year, subject: first.subject });
    }
  };
  const jump = index => {
    mark(index);
    steps[index].previousElementSibling.focus();
  };
  mark(savedIndex >= 0 ? savedIndex : 0, false);
  outline.addEventListener("click", event => {
    const button = event.target.closest("[data-topic-step]");
    if (button) jump(Number(button.dataset.topicStep));
  });
  page.querySelector("[data-resume]")?.addEventListener("click", () => jump(savedIndex));
  const observer = new IntersectionObserver(changes => {
    if (currentRender !== renderId) return;
    for (const change of changes) {
      if (change.isIntersecting && window.scrollY > 32) {
        const index = steps.findIndex(step => step.previousElementSibling === change.target);
        if (index >= 0) mark(index);
      }
    }
  }, { rootMargin: "-15% 0px -65% 0px" });
  studyView.signal.addEventListener("abort", () => observer.disconnect(), { once: true });
  steps.forEach(step => observer.observe(step.previousElementSibling));
  steps.forEach((step, index) => {
    step.addEventListener("focusin", () => mark(index));
    step.addEventListener("studygraded", event => {
      const summary = load("pt-study-summary", {});
      summary[route] = { title: studyTarget(entries[index]) || entries[index].title, ...event.detail };
      save("pt-study-summary", summary);
    });
  });
  save("pt-last-topic", { route, title, year: first.year, subject: first.subject });
  entries.forEach((item, index) => {
    if (!item.url) openLesson(item, currentRender, steps[index], true);
  });
}

function renderCatalog(selectedYear, selectedSubject) {
  const entries = CATALOG.filter(entry => (!selectedYear || entry.year === selectedYear)
    && (!selectedSubject || entry.subject === selectedSubject));
  const subjects = SUBJECTS.filter(([id]) => CATALOG.some(entry => entry.subject === id && (!selectedYear || entry.year === selectedYear)));
  const groups = new Map();
  for (const entry of entries) {
    const key = `${entry.year}/${entry.subject}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(entry);
  }
  const last = load("pt-last-topic", null);
  const summaries = load("pt-study-summary", {});
  const resume = last && (!selectedYear || last.year === selectedYear) && (!selectedSubject || last.subject === selectedSubject);
  return `${heading(selectedSubject ? `${subjectLabel(selectedSubject)}${selectedYear ? ` · ${yearLabel(selectedYear)}` : ""}` : selectedYear ? `Disciplinas · ${yearLabel(selectedYear)}` : "Disciplinas")}
    ${selectedYear ? `<p><a href="#anos">Escolher ano</a>${selectedSubject ? ` · <a href="${catalogLink(selectedYear)}">Todas as disciplinas do ${yearLabel(selectedYear)}</a>` : ""}</p>` : ""}
    ${resume ? `<p><a class="action" href="${safe(last.route)}">Continuar · ${safe(last.title)}</a></p>` : ""}
    ${selectedYear ? `<p>${groups.size} ${groups.size === 1 ? "disciplina com materiais" : "disciplinas com materiais"} nesta seleção. Escolhe uma aula para ler a explicação e praticar.</p>` : ""}
    <div class="filter-row">
      <label>Ano <select id="catalog-year">${pickerOptions(YEARS.map(value => [value, yearLabel(value)]), selectedYear, "Todos os anos")}</select></label>
      <label>Disciplina <select id="catalog-subject">${pickerOptions(subjects, selectedSubject, "Todas as disciplinas")}</select></label>
    </div>
    <div class="catalog-results">${[...groups.values()].map(group => {
      const { year: groupYear, subject } = group[0];
      const topics = subjectTopics(group);
      return `<article class="subject">
        <h2><a href="#disciplinas/${groupYear}/${subject}">${safe(subjectLabel(subject))} · ${yearLabel(groupYear)}</a></h2>
        <p class="muted">${topics.size} ${topics.size === 1 ? "aula disponível" : "aulas disponíveis"}</p>
        <ul class="topic-list">${[...topics].map(([topic, entries]) => {
          const first = entries[0];
          const url = entries.length === 1 ? entryUrl(first) : topicUrl(first);
          const result = summaries[url];
          return `<li><a href="${safe(url)}">${safe(topic)}</a>${result ? `<small class="study-summary">Última atividade: ${safe(result.title)} · ${result.correct}/${result.total}${result.correct < result.total ? " · Para rever" : ""}</small>` : ""}</li>`;
        }).join("")}</ul>
      </article>`;
    }).join("") || "<p>Não há materiais publicados para esta seleção.</p>"}</div>`;
}

function connectCatalog() {
  for (const id of ["catalog-year", "catalog-subject"]) {
    $(`#${id}`).addEventListener("change", () => {
      const selectedYear = $("#catalog-year").value;
      const chosen = $("#catalog-subject").value;
      const subject = CATALOG.some(entry => entry.subject === chosen && (!selectedYear || entry.year === selectedYear)) ? chosen : "";
      location.hash = "#disciplinas" + (subject ? `/${selectedYear || "todos"}/${subject}` : selectedYear ? `/${selectedYear}` : "");
    });
  }
}

function lessonWordTools(id) {
  return `<p><a class="action" href="#dicionario/treinar/${encodeURIComponent(id)}">Treinar palavras desta aula</a></p>`;
}

function saveWords(vocabulary, announce = true) {
  const existing = load("pt-words", []);
  const words = new Map(existing.map(word => [word.id, word]));
  vocabulary.forEach(word => words.set(word.id, { ...words.get(word.id), ...word }));
  save("pt-words", [...words.values()]);
  if (announce && $("#word-status")) $("#word-status").textContent = "Palavras guardadas.";
}

function renderLessonPractice(practice) {
  const fields = practice.fields.map((field, index) =>
    `<label for="practice-value-${index}">${safe(field.label)} ${russian(field.label_ru, "span")}</label>
     <input id="practice-value-${index}" name="value-${index}" type="text" inputmode="decimal" required
       style="display:block; max-width:12rem; margin-bottom:.75rem">`
  ).join("");
  return `<section aria-labelledby="lesson-practice-title">
    <h2 id="lesson-practice-title">${safe(practice.title)} ${russian(practice.title_ru, "span")}</h2>
    <ol>${practice.steps.map(step => `<li>${safe(step.pt)}${russian(step.ru)}</li>`).join("")}</ol>
    <form id="lesson-practice">
      ${fields}
      <button class="primary" type="submit">Verificar valores</button>
      <p role="status" id="lesson-practice-result"></p>
    </form>
    <details><summary>Consultar a resolução</summary>
      <p>${safe(practice.answer)}</p>${russian(practice.answer_ru)}
    </details>
  </section>`;
}

function connectLessonPractice(practice, area) {
  const form = area.querySelector("#lesson-practice");
  const result = area.querySelector("#lesson-practice-result");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const values = new FormData(form);
    const incorrect = practice.fields.filter((field, index) => {
      const raw = String(values.get(`value-${index}`) ?? "").trim().replace(/^−/, "-").replace(",", ".");
      return !/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw) ||
        Math.abs(Number(raw) - field.value) > 1e-9;
    });
    const labels = incorrect.map(field => field.label).join(", ");
    const labelsRu = incorrect.map(field => field.label_ru).join(", ");
    result.innerHTML = incorrect.length
      ? `Revê: ${safe(labels)}. ${russian(`Проверь: ${labelsRu}.`, "span")}`
      : `Todos os valores estão corretos. ${russian("Все значения верны.", "span")}`;
  });
}


function studyPromptHelp(prompt) {
  const cues = [
    [/\b(orden\w*|crescente|decrescente)\b/i, "Проверь направление: ordem crescente — от меньшего к большему, ordem decrescente — от большего к меньшему."],
    [/\b(compar\w*|maior|menor)\b/i, "Сравни по признаку из вопроса. Maior — больше, menor — меньше."],
    [/\b(relacion\w*|explic\w*|justific\w*)\b/i, "Свяжи факт с причиной или объяснением. Начать можно с «Isto aconteceu porque…»."],
    [/\b(localiz\w*|mapa|legenda)\b/i, "Найди место или знак на карте. Проверь по легенде, что означает цвет или символ."],
    [/\b(calcul\w*|quanto|quantos|quantas)\b/i, "Определи, что нужно найти. Проверь единицу измерения и выбери нужное действие."],
    [/\b(identific\w*|selecion\w*|indic\w*|assinal\w*)\b/i, "Выбери или назови именно то, о чём спрашивают. Проверь ответ по условию."]
  ];
  return cues.find(([pattern]) => pattern.test(prompt))?.[1] || "";
}

function studySupport(prompt, translation, options = []) {
  const cue = studyPromptHelp(prompt);
  if (!cue && !translation && !options.some(Boolean)) return "";
  return `<details class="study-support" data-russian lang="ru">
    <summary>Подсказка к заданию</summary>
    ${translation ? `<p>${safe(translation)}</p>` : ""}
    ${cue ? `<p>${safe(cue)}</p>` : ""}
    ${options.some(Boolean) ? `<ol>${options.map(option => `<li>${safe(option) || "—"}</li>`).join("")}</ol>` : ""}
  </details>`;
}

function retryCue(prompt, entry) {
  if (entry.slug === "comparar-e-ordenar-fracoes-03") return "Procura primeiro denominadores ou numeradores iguais. Se não os houver, decide se podes usar 1/2 como referência.";
  if (entry.slug === "comparar-decimais-na-reta-09") return "Escreve os dois números com o mesmo número de casas decimais. Compara as unidades, depois as décimas, centésimas e milésimas.";
  if (/cronologia|ordena|primeiro|anterior|posterior/i.test(prompt)) return "Identifica o ponto de partida e ordena as datas ou os valores antes de escolher.";
  if (/mapa|legenda|rio|fronteira/i.test(prompt)) return "Localiza os elementos pedidos e confirma o significado do símbolo pela legenda.";
  if (/causa|consequ|explica|justifica/i.test(prompt)) return "Distingue o que aconteceu antes, o que mudou e qual das opções explica essa mudança.";
  if (/calcula|quant[oa]|resultado/i.test(prompt)) return "Escreve os dados com a mesma unidade e verifica o que tens de calcular.";
  return "Volta à frase ou ao exemplo que contém a pista. Compara as opções com todos os dados da pergunta.";
}

function renderStudyStart(entry, questions, area) {
  if (!questions.length) return;
  const closed = questions.filter(question => question.options?.length > 1);
  const selected = Number(entry.year) <= 6 ? closed[0] : closed.find(question => /porquê|explica|relacion|interpreta|justifica|qual.*estrat/i.test(question.prompt)) || closed[0];
  const first = selected || questions[0];
  const transfer = {
    "comparar-e-ordenar-fracoes-03": {
      prompt: "Sem calcular um denominador comum, qual é a maior: 3/8 ou 4/7?",
      prompt_ru: "Не приводи к общему знаменателю. Какая дробь больше: 3/8 или 4/7?",
      options: ["3/8", "4/7", "São iguais"], answer: 1,
      explanation: "3/8 é menor do que 1/2 e 4/7 é maior do que 1/2."
    },
    "comparar-decimais-na-reta-09": {
      prompt: "Qual fica mais à direita na reta: 0,307 ou 0,38?",
      prompt_ru: "Какое число правее на прямой: 0,307 или 0,38?",
      options: ["0,307", "0,38", "Ocupam o mesmo ponto"], answer: 1,
      explanation: "0,38 = 0,380. Ambos têm três décimas; 0,380 tem oito centésimas e 0,307 tem zero."
    }
  };
  const next = entry.year === "5" && transfer[entry.slug] || closed.find(question => question !== first);
  const label = Number(entry.year) <= 6 ? "Experimenta primeiro" : Number(entry.year) <= 9 ? "Desafio de entrada" : "Questão de diagnóstico";
  const panel = document.createElement("section");
  panel.className = "study-start";
  area.prepend(panel);
  const mainTarget = area.children[1];
  if (mainTarget) mainTarget.tabIndex = -1;
  let stage = 0;
  function show(question) {
    panel.innerHTML = `<h3>${label}</h3>${(question.context ?? []).map(text => `<p>${safe(text)}</p>`).join("")}<p>${safe(question.prompt)}</p>
      ${studySupport(question.prompt, question.prompt_ru, question.options_ru)}
      ${question.options?.length ? `<form>
        <label>Escolhe uma resposta <select required>
          <option value="">Seleciona</option>${question.options.map((option, index) => `<option value="${index}">${safe(option)}</option>`).join("")}
        </select></label>
        <button type="submit">Verificar</button>
        <p role="status"></p>
      </form>` : ""}
      ${mainTarget ? '<button type="button" data-study-read>Ir à explicação</button>' : ""}
      ${stage === 0 && next ? '<button type="button" data-study-next hidden>Experimentar outra pergunta</button>' : ""}`;
    panel.querySelector("[data-study-read]")?.addEventListener("click", () => mainTarget.focus());
    panel.querySelector("[data-study-next]")?.addEventListener("click", () => {
      stage++;
      show(next);
      panel.querySelector("select")?.focus();
    });
    let mistakes = 0;
    const form = panel.querySelector("form");
    form?.addEventListener("submit", event => {
      event.preventDefault();
      const chosen = Number(form.querySelector("select").value);
      const correct = chosen === question.answer;
      const output = form.querySelector("[role=status]");
      if (!correct && ++mistakes === 1) {
        output.textContent = retryCue(question.prompt, entry) + " Tenta outra vez.";
        return;
      }
      output.textContent = (correct ? "Correto. " : `Resposta: ${question.options[question.answer]}. `) + (question.explanation || "");
      const transfer = panel.querySelector("[data-study-next]");
      if (transfer) transfer.hidden = false;
    });
  }
  show(first);
}

function renderLesson(lesson, area, entry) {
  const previous = load("pt-progress", {})[lesson.id];
  const fractionVisual = ["fractions", "fraction-line"].includes(lesson.visual);
  area.innerHTML = `<p>${safe(lesson.intro)}</p>
    ${russian(lesson.intro_ru)}
    ${fractionVisual ? fractionModel(lesson.visual === "fraction-line") : ""}
    ${lesson.figure ? `<figure style="max-width: 600px; margin: 1rem 0">
      <img src="./${safe(lesson.figure.image)}" alt="${safe(lesson.figure.alt)}" width="600" height="382" style="width: 100%; height: auto; display: block">
      ${russian(lesson.figure.alt_ru, "figcaption")}
    </figure>` : ""}
    ${lesson.vocabulary.length ? `<h2>O meu vocabulário</h2>
    <dl>${lesson.vocabulary.map(word =>
      `<div class="term"><dt><a href="${wordHash(word.id)}"><strong>${safe(word.pt)}</strong></a> ${russian(word.ru, "span")}</dt>
        <dd>${word.explanation_pt ? `<p>${safe(word.explanation_pt)}</p>` : ""}${russian(word.explanation_ru)}</dd></div>`
    ).join("")}</dl>
    ${lessonWordTools(lessonKey(entry))}` : ""}
    ${lesson.practice ? renderLessonPractice(lesson.practice) : ""}
    <h2>Praticar</h2>
    ${previous ? `<p class="muted" data-previous-result>Último resultado: ${safe(previous.correct)}/${safe(previous.total)}</p>` : ""}
    <form data-quiz>
      ${lesson.questions.map((question, index) =>
        `<fieldset class="question">
          <legend><strong>${index + 1}. ${safe(question.prompt)}</strong></legend>
          ${studySupport(question.prompt, question.prompt_ru, question.options_ru)}
          ${question.options.map((option, choice) =>
            `<label><input type="radio" name="q${index}" value="${choice}">
              <span>${safe(option)}</span></label>`
          ).join("")}
          <div data-quiz-feedback="${index}" class="feedback"></div>
        </fieldset>`
      ).join("")}
      <button class="primary" type="submit">Verificar respostas</button>
      <p data-quiz-result role="status"></p>
    </form>`;


  renderStudyStart(entry, lesson.questions, area);
  const attempted = new Set();
  if (fractionVisual) connectFractionModel(area, lesson.visual === "fraction-line");
  if (lesson.practice) connectLessonPractice(lesson.practice, area);

  area.querySelector("form[data-quiz]").addEventListener("submit", event => {
    event.preventDefault();
    const answers = new FormData(event.currentTarget);
    let correct = 0;
    lesson.questions.forEach((question, index) => {
      const answer = answers.get(`q${index}`);
      const ok = answer !== null && Number(answer) === question.answer;
      if (ok) correct++;
      const feedback = area.querySelector(`[data-quiz-feedback="${index}"]`);
      if (answer !== null && !ok && !attempted.has(index)) {
        attempted.add(index);
        feedback.textContent = retryCue(question.prompt, entry) + " Tenta outra vez.";
        return;
      }
      feedback.innerHTML =
        `<p>${ok ? "Correto." : answer === null ? "Sem resposta." : "Resposta incorreta."} ${safe(question.explanation)}</p>${russian(question.explanation_ru)}${question.review ?
          `<p><a href="#aula/${lesson.year}/${lesson.subject}/${safe(question.review.slug)}">Rever: ${safe(question.review.title)}</a></p>` : ""}`;
    });
    area.querySelector("[data-previous-result]")?.remove();
    const target = studyTarget(entry) || entry.title;
    const count = lesson.questions.length;
    const guidance = correct === count ? `Objetivo praticado: ${target}.` : `Para rever: ${target}. Lê as explicações junto das respostas e tenta de novo.`;
    area.querySelector("[data-quiz-result]").textContent = `Resultado: ${correct}/${count}. ${guidance}`;
    const progress = load("pt-progress", {});
    progress[lesson.id] = { correct, total: lesson.questions.length, updatedAt: new Date().toISOString() };
    save("pt-progress", progress);
    area.dispatchEvent(new CustomEvent("studygraded", { bubbles: true, detail: { correct, total: count } }));
  });
}


function prepareTopicStep(area, entry) {
  for (const heading of area.querySelectorAll("h2")) {
    const subheading = document.createElement("h3");
    for (const attribute of heading.attributes) subheading.setAttribute(attribute.name, attribute.value);
    subheading.append(...heading.childNodes);
    heading.replaceWith(subheading);
  }
  // Keep labels and controls unique when several existing lessons share a page.
  for (const element of area.querySelectorAll("[id]")) {
    const original = element.id;
    element.id = `${entry.slug}-${original}`;
    for (const label of area.querySelectorAll("[for], [aria-labelledby]")) {
      for (const attribute of ["for", "aria-labelledby"]) {
        if (label.getAttribute(attribute) === original) label.setAttribute(attribute, element.id);
      }
    }
  }
}

async function openLesson(entry, currentRender, area = $("#lesson"), inTopic = false) {
  try {
    if (entry.material) {
      rememberLessonWords(entry, entry.material.terms.map(id => ({ ...HGP_WORDS[id], id })));
      renderHgpLesson(entry.material, HGP_WORDS, area, entry);
      if (inTopic) prepareTopicStep(area, entry);
      return;
    }
    const path = `./content/lessons/${entry.year}/${entry.subject}`;
    const getJson = async name => {
      const revisedMathLessons = ["proporcionalidade-direta-tabela-e-formula-16","dos-dados-ao-relatorio-24","rotacao-no-plano-33","simetria-das-rosaceas-34"];
      const revisedScienceLessons = ["placas-tectonicas-e-limites-07", "rochas-magmaticas-metamorficas-e-ciclo-10", "prevencao-e-risco-sismico-12"];
      const revisedMath7Lessons = ["poliedros-regulares-e-planificacoes-26", "revisao-final-matematica-27"];
      const revised = new Set(["fracoes-introducao", "fracoes-equivalentes-02", "comparar-e-ordenar-fracoes-03", "fracoes-na-reta-numerica-04", "sociedades-recoletoras", "neolitico-e-sociedades-produtoras", "inteiros-na-reta-numerica-01", "geodiversidade-e-minerais-01", "tema-e-ideia-principal-01", "ler-mapas-e-escalas", "terra-sistema-solar-e-via-lactea", "hgp5-02-05"]);
      const statisticsUpdated = entry.year === "8" && entry.subject === "matematica" &&
        ["recolha-e-classes-de-dados-14", "mediana-e-quartis-15",
          "amplitude-e-amplitude-interquartil-16", "diagramas-de-extremos-e-quartis-17", "comparar-dados-e-comunicar-18"].includes(name);
      const probabilityUpdated = String(entry.year) === "8" && entry.subject === "matematica" &&
        ["experiencia-aleatoria-e-espaco-amostral-19",
          "acontecimentos-e-resultados-favoraveis-20",
          "tabelas-de-probabilidade-21",
          "frequencia-relativa-e-simulacao-22"].includes(name);
      const primaryMathUpdated = entry.subject === "matematica" && ["1", "2", "3", "4"].includes(entry.year);
      const primaryPortugueseUpdated = entry.subject === "portugues" && ["1", "2", "3", "4"].includes(entry.year);
      const revision = primaryMathUpdated && entry.year === "1" && name === "juntar-e-tirar"
        ? "?v=mat1-numeros-1"
        : entry.subject === "estudo-do-meio" ? "?v=primeiro-ciclo-em-1" : primaryPortugueseUpdated ? "?v=primeiro-ciclo-pt-1" : primaryMathUpdated ? "?v=primeiro-ciclo-mat-1" : probabilityUpdated ? "?v=mat8-prob-1" : statisticsUpdated ? "?v=mat8-dados-2" : ["sistemas-por-substituicao-12", "funcoes-afins-13"].includes(name) && entry.year === "8" && entry.subject === "matematica"
        ? "?v=mat8-algebra-1"
        : revised.has(name) ? "?v=aulas-1" : entry.year === "7" && entry.subject === "matematica" && revisedMath7Lessons.includes(name)
        ? "?v=mat7-completo-2"
        : entry.year === "7" && entry.subject === "ciencias" && revisedScienceLessons.includes(name)
        ? "?v=cn7-3"
        : entry.subject === "matematica" && revisedMathLessons.includes(name)
        ? "?v=pratica-1"
        : entry.subject === "ciencias" && ["constituintes-do-sangue-12", "solo-formacao-e-propriedades-02"].includes(name)
          ? "?v=2" : "";
      const response = await fetch(`${path}/${name}.json${revision}`);
      if (!response.ok) throw new Error("Ficheiro indisponível");
      return response.json();
    };
    const isHgp = entry.subject === "hgp";
    const structured = isHgp || ["ciencias", "portugues", "historia", "geografia", "fisico-quimica", "ingles", "visual", "tecnologica", "tic", "cidadania", "espanhol", "frances", "alemao", "fisica", "emr"].includes(entry.subject);
    const [lesson, dictionary] = await Promise.all([
      getJson(entry.slug),
      isHgp ? getJson("dictionary") : structured ? HGP_WORDS : null
    ]);
    if (currentRender !== renderId) return;
    const words = structured ? lesson.terms.map(id => ({ ...dictionary[id], id })) : lesson.vocabulary;
    rememberLessonWords(entry, words);
    if (structured) renderHgpLesson(lesson, dictionary, area, entry);
    else renderLesson(lesson, area, entry);
    if (inTopic) prepareTopicStep(area, entry);
  } catch {
    if (currentRender !== renderId) return;
    area.innerHTML = '<p role="alert">Não foi possível carregar a aula.</p><button type="button">Tentar novamente</button>';
    area.querySelector("button").addEventListener("click", () => openLesson(entry, currentRender, area, inTopic));
  }
}

function renderRoute(focus = true) {
  const currentRender = ++renderId;
  studyView.abort();
  studyView = new AbortController();
  dictionaryView.abort();
  dictionaryView = new AbortController();
  const hash = location.hash.slice(1) || "inicio";
  const [route, selectedYear, subject, slug, ...extra] = hash.split("/");
  const entry = route === "aula" && !extra.length && LESSONS.find(lesson =>
    lesson.year === selectedYear && lesson.subject === subject && lesson.slug === slug
  );
  const topic = route === "tema" && !extra.length && [...subjectTopics(
    CATALOG.filter(item => item.year === selectedYear && item.subject === subject)
  )].find(([, items]) => items[0].slug === slug && items.length > 1);
  let active = route;
  if (hash === "inicio") {
    const last = load("pt-last-topic", null);
    page.innerHTML = `<section class="hero">
      ${heading("Estuda, compreende, pratica.")}
      <p>Materiais de apoio escolar. Escolhe o teu ano e a forma como preferes aprender.</p>
      <fieldset class="home-mode">
        <legend>Como preferes aprender? <span lang="ru">Как тебе удобнее учиться?</span></legend>
        <div class="choice-grid">
          <button type="button" data-mode="pt">Em português</button>
          <button type="button" data-mode="ru">Em português com apoio em russo
            <small lang="ru">На португальском с пояснениями на русском</small>
          </button>
        </div>
      </fieldset>
      ${last ? `<p><a class="action" href="${safe(last.route)}">Continuar a estudar · ${safe(last.title)}</a></p>` : ""}
      <a class="action year-choice" href="#anos"><span>Escolher ano</span>${russian("Выбрать год", "span")}</a>
    </section>`;
    page.querySelectorAll("button[data-mode]").forEach(button =>
      button.addEventListener("click", () => setMode(button.dataset.mode)));
  } else if (hash === "anos") {
    page.innerHTML = `${heading("Escolhe o teu ano")}
      <div class="grid">${YEARS.map(value =>
        `<a class="year-card" href="${catalogLink(value)}">${yearLabel(value)}</a>`
      ).join("")}</div>`;
  } else if (route === "disciplinas" && !slug && !extra.length
    && (!selectedYear || selectedYear === "todos" || YEARS.includes(selectedYear))
    && (!subject || SUBJECTS.some(([id]) => id === subject))) {
    page.innerHTML = renderCatalog(selectedYear === "todos" ? "" : selectedYear, subject);
    connectCatalog();
  } else if (`#${hash}` === hgpLink) {
    active = "disciplinas";
    page.innerHTML = renderHgpTopic();
  } else if (topic) {
    active = "disciplinas";
    renderTopic(...topic, currentRender);
  } else if (entry) {
    active = "disciplinas";
    const year = entry.year;
    const subjectName = SUBJECTS.find(([id]) => id === entry.subject)[1];
    page.innerHTML = `<a href="${catalogLink(year)}/${entry.subject}">← ${safe(subjectName)} · ${yearLabel(year)}</a>
      <article class="panel">
        <p class="tag">${safe(subjectName)} · ${yearLabel(year)}</p>
        ${heading(entry.title)}
        <div id="lesson"><p role="status">A carregar…</p></div>
        ${entry.curriculum ? `<details class="lesson-sources"><summary>Referência curricular</summary>
          <a href="${safe(entry.curriculum.url)}">${safe(entry.curriculum.label ?? "Aprendizagens Essenciais · DGE")}</a>
        </details>` : ""}
      </article>`;
    openLesson(entry, currentRender);
  } else if (hash === "dicionario") {
    renderDictionary();
  } else if (route === "dicionario" && selectedYear === "palavra" && subject && !slug) {
    renderDictionaryWord(subject);
  } else if (route === "dicionario" && selectedYear === "treinar" && !slug) {
    renderVocabularyTrainer(subject || "");
  } else if (hash === "sobre") {
    page.innerHTML = `<section class="panel">${heading("Sobre o projeto")}
      <p>Plataforma educativa independente em desenvolvimento. Os materiais são originais e sujeitos a revisão pedagógica. As Aprendizagens Essenciais são a referência curricular; a sequência dos temas será organizada com apoio de outras fontes educativas, sem reprodução dos seus conteúdos.</p>
      <p>Os temas disponíveis estão no catálogo. São publicados novos materiais à medida que ficam prontos.</p></section>`;
  } else {
    active = "";
    page.innerHTML = `${heading("Página indisponível")}<a href="#anos">Escolher ano</a>`;
  }

  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === active) {
      link.setAttribute("aria-current", entry ? "location" : "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  applyMode();
  const title = $("#page-heading");
  document.title = `${title.textContent} · A Minha Escola`;
  if (focus && !dialog.open) {
    title.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", () => renderRoute());
renderRoute(false);
applyMode();

