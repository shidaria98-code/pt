const SUBJECTS = [
  ["portugues", "Português"],
  ["matematica", "Matemática"],
  ["matematica-a", "Matemática A"],
  ["ciencias", "Ciências Naturais"],
  ["hgp", "História e Geografia de Portugal"],
  ["historia", "História", 7],
  ["geografia", "Geografia", 7],
  ["fisico-quimica", "Físico-Química", 7],
  ["ingles", "Inglês"],
  ["visual", "Educação Visual"],
  ["tecnologica", "Educação Tecnológica"],
  ["musical", "Educação Musical"],
  ["fisica", "Educação Física"],
  ["cidadania", "Cidadania e Desenvolvimento"],
  ["tic", "TIC"],
  ["emr", "Educação Moral e Religiosa (opcional)"]
];
const LESSONS = [...MATH_LESSONS, ...HGP5_CATALOG, ...HGP5_GROUPS, ...HGP6_LESSONS, ...SCIENCE_LESSONS, ...PORTUGUESE_LESSONS, ...YEAR7_SUBJECT_LESSONS];
const YEARS = ["5", "6", "7", "8", "9", "10", "11", "12"];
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
  const n = Number(entry.slug.match(/-(\d+)$/)?.[1]);
  const bands = {
    matematica: {
      5: [[8, "Frações"], [13, "Decimais"], [19, "Divisibilidade e potências"], [25, "Álgebra"], [31, "Dados e probabilidades"], [38, "Geometria e medida"]],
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
  return `${heading(selectedYear ? `Disciplinas · ${yearLabel(selectedYear)}` : "Disciplinas")}
    <div class="filter-row">
      <label>Ano <select id="catalog-year">${pickerOptions(YEARS.map(value => [value, yearLabel(value)]), selectedYear, "Todos os anos")}</select></label>
      <label>Disciplina <select id="catalog-subject">${pickerOptions(subjects, selectedSubject, "Todas as disciplinas")}</select></label>
    </div>
    <div class="catalog-results">${[...groups.values()].map(group => {
      const { year: groupYear, subject } = group[0];
      const topics = new Map();
      for (const entry of group) {
        const topic = lessonTopic(entry) || entry.title;
        if (!topics.has(topic)) topics.set(topic, []);
        topics.get(topic).push(entry);
      }
      return `<article class="subject">
        <h2><a href="#disciplinas/${groupYear}/${subject}">${safe(subjectLabel(subject))} · ${yearLabel(groupYear)}</a></h2>
        <p class="muted">${group.length} ${group.length === 1 ? "material disponível" : "materiais disponíveis"}</p>
        ${[...topics].map(([topic, lessons]) => `<details class="lesson-menu"${selectedSubject && topics.size === 1 ? " open" : ""}>
          <summary>${safe(topic)} (${lessons.length})</summary>
          ${HGP6_TIMELINES[topic] ? `<p><strong>Cronologia</strong></p><ol>${HGP6_TIMELINES[topic].map(event => `<li>${safe(event)}</li>`).join("")}</ol>` : ""}
          <ul>${lessons.map(entry => `<li><a href="${safe(entryUrl(entry))}">${safe(entry.title)}</a>
            ${entry.url ? '<small> · Leitura</small>' : entry.material ? '<small> · Ficha de estudo</small>' : ""}</li>`).join("")}</ul>
        </details>`).join("")}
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
    ${previous ? `<p class="muted" id="previous-result">Último resultado: ${safe(previous.correct)}/${safe(previous.total)}</p>` : ""}
    <form id="quiz">
      ${lesson.questions.map((question, index) =>
        `<fieldset class="question">
          <legend><strong>${index + 1}. ${safe(question.prompt)}</strong> ${lesson.revision ? "" : russian(question.prompt_ru, "span")}</legend>
          ${lesson.revision && russian(question.prompt_ru, "span") ? `<details data-russian><summary>Apoio em russo</summary>
            <p>${safe(question.prompt_ru)}</p>
            ${question.options_ru ? `<ol>${question.options_ru.map(option => `<li>${safe(option)}</li>`).join("")}</ol>` : ""}</details>` : ""}
          ${question.options.map((option, choice) =>
            `<label><input type="radio" name="q${index}" value="${choice}">
              <span>${safe(option)} ${lesson.revision ? "" : russian(question.options_ru?.[choice], "span")}</span></label>`
          ).join("")}
          <div id="feedback-${index}" class="feedback"></div>
        </fieldset>`
      ).join("")}
      <button class="primary" type="submit">Verificar respostas</button>
      <p id="result" role="status"></p>
    </form>`;


  if (fractionVisual) connectFractionModel(area, lesson.visual === "fraction-line");
  if (lesson.practice) connectLessonPractice(lesson.practice, area);

  $("#quiz").addEventListener("submit", event => {
    event.preventDefault();
    const answers = new FormData(event.currentTarget);
    let correct = 0;
    lesson.questions.forEach((question, index) => {
      const answer = answers.get(`q${index}`);
      const ok = answer !== null && Number(answer) === question.answer;
      if (ok) correct++;
      $(`#feedback-${index}`).innerHTML =
        `<p>${ok ? "Correto." : answer === null ? "Sem resposta." : "Resposta incorreta."} ${safe(question.explanation)}</p>${russian(question.explanation_ru)}${question.review ?
          `<p><a href="#aula/${lesson.year}/${lesson.subject}/${safe(question.review.slug)}">Rever: ${safe(question.review.title)}</a></p>` : ""}`;
    });
    $("#previous-result")?.remove();
    $("#result").textContent = `Resultado: ${correct}/${lesson.questions.length}`;
    const progress = load("pt-progress", {});
    progress[lesson.id] = { correct, total: lesson.questions.length, updatedAt: new Date().toISOString() };
    save("pt-progress", progress);
  });
}

async function openLesson(entry, currentRender) {
  const area = $("#lesson");
  try {
    if (entry.material) {
      rememberLessonWords(entry, entry.material.terms.map(id => ({ ...HGP_WORDS[id], id })));
      renderHgpLesson(entry.material, HGP_WORDS, area, entry);
      return;
    }
    const path = `./content/lessons/${entry.year}/${entry.subject}`;
    const getJson = async name => {
      const revisedMathLessons = ["proporcionalidade-direta-tabela-e-formula-16","dos-dados-ao-relatorio-24","rotacao-no-plano-33","simetria-das-rosaceas-34"];
      const revisedScienceLessons = ["placas-tectonicas-e-limites-07", "rochas-magmaticas-metamorficas-e-ciclo-10", "prevencao-e-risco-sismico-12"];
      const revisedMath7Lessons = ["poliedros-regulares-e-planificacoes-26", "revisao-final-matematica-27"];
      const revised = new Set(["fracoes-introducao", "fracoes-equivalentes-02", "comparar-e-ordenar-fracoes-03", "fracoes-na-reta-numerica-04", "sociedades-recoletoras", "neolitico-e-sociedades-produtoras", "inteiros-na-reta-numerica-01", "geodiversidade-e-minerais-01", "tema-e-ideia-principal-01", "ler-mapas-e-escalas", "terra-sistema-solar-e-via-lactea", "hgp5-02-05"]);
      const revision = revised.has(name) ? "?v=aulas-1" : entry.year === "7" && entry.subject === "matematica" && revisedMath7Lessons.includes(name)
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
    const structured = isHgp || ["ciencias", "portugues", "historia", "geografia", "fisico-quimica"].includes(entry.subject);
    const [lesson, dictionary] = await Promise.all([
      getJson(entry.slug),
      isHgp ? getJson("dictionary") : structured ? HGP_WORDS : null
    ]);
    if (currentRender !== renderId) return;
    const words = structured ? lesson.terms.map(id => ({ ...dictionary[id], id })) : lesson.vocabulary;
    rememberLessonWords(entry, words);
    if (structured) renderHgpLesson(lesson, dictionary, area, entry);
    else renderLesson(lesson, area, entry);
  } catch {
    if (currentRender !== renderId) return;
    area.innerHTML = '<p role="alert">Não foi possível carregar a aula.</p><button type="button">Tentar novamente</button>';
    area.querySelector("button").addEventListener("click", renderRoute);
  }
}

function renderRoute(focus = true) {
  const currentRender = ++renderId;
  dictionaryView.abort();
  dictionaryView = new AbortController();
  const hash = location.hash.slice(1) || "inicio";
  const [route, selectedYear, subject, slug, ...extra] = hash.split("/");
  const entry = route === "aula" && !extra.length && LESSONS.find(lesson =>
    lesson.year === selectedYear && lesson.subject === subject && lesson.slug === slug
  );
  let active = route;
  if (hash === "inicio") {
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

