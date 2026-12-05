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
const LESSONS = [...MATH_LESSONS, ...HGP_LESSONS, ...HGP6_LESSONS, ...SCIENCE_LESSONS, ...PORTUGUESE_LESSONS, ...YEAR7_SUBJECT_LESSONS];
const YEARS = ["5", "6", "7", "8", "9", "10", "11", "12"];
const MODE_LABELS = { pt: "Português", ru: "Português + russo" };
const $ = selector => document.querySelector(selector);
const safe = value => String(value ?? "").replace(/[&<>"']/g, char =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
);

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The current session still works when browser storage is unavailable.
  }
}

let year = String(load("pt-year", "5"));
if (!YEARS.includes(year)) year = "5";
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

function applyMode() {
  page.dataset.mode = mode || "pt";
  page.dispatchEvent(new Event("dictionarymodechange"));
  modeButton.textContent = mode ? `Apoio linguístico · ${MODE_LABELS[mode]}` : "Apoio linguístico";
  dialog.querySelectorAll("[data-mode]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  });
}

function openMode() {
  $("#close-mode").hidden = !mode;
  dialog.showModal();
  (dialog.querySelector('[aria-pressed="true"]') || dialog.querySelector("[data-mode]")).focus();
}

modeButton.addEventListener("click", openMode);
$("#close-mode").addEventListener("click", () => dialog.close());
dialog.addEventListener("cancel", event => {
  if (!mode) event.preventDefault();
});
dialog.addEventListener("click", event => {
  const choice = event.target.closest("[data-mode]");
  if (!choice) return;
  const firstChoice = !mode;
  mode = choice.dataset.mode;
  save("pt-mode", mode);
  applyMode();
  dialog.close();
  if (firstChoice && (!location.hash || location.hash === "#inicio")) {
    location.hash = "#anos";
  } else if (firstChoice) {
    $("#page-heading").focus();
  }
});

$(".skip").addEventListener("click", event => {
  event.preventDefault();
  $("#page-heading")?.focus();
});

const hgpLink = "#hgp/5/02";

function lessonMenu(subject, title, summary = title) {
  const entries = LESSONS.filter(lesson => lesson.year === "5" && lesson.subject === subject);
  return `<details class="lesson-menu">
    <summary><span>${safe(summary)}</span></summary>
    ${subject === "hgp" ? `<a class="topic-link" href="${hgpLink}">${safe(HGP_TOPIC)}</a>` : ""}
    <ul>${entries.map(entry => `<li><a href="${lessonLink(entry)}">${safe(entry.title)}</a></li>`).join("")}</ul>
  </details>`;
}

function renderCatalog() {
  return `<a href="#anos">← Escolher outro ano</a>
    ${heading(`Disciplinas · ${yearLabel(year)}`)}
    ${Number(year) >= 7 ? "" : '<p class="muted">O catálogo está a ser preparado.</p>'}
    <div class="grid">${SUBJECTS.filter(([id, , firstYear = 5]) => (Number(year) >= firstYear && Number(year) < 7 && id !== "matematica-a") || LESSONS.some(entry => entry.year === year && entry.subject === id)).map(([id, name]) => {
      const lessons = LESSONS.filter(entry => entry.year === year && entry.subject === id);
      return `<article class="subject">
        <h2>${safe(name)}</h2>
        ${year === "5" && id === "hgp"
          ? lessonMenu("hgp", HGP_TOPIC, "Escolher uma aula")
          : year === "6" && id === "hgp"
          ? '<a class="action" href="./hgp6/">Escolher tema e aula</a>'
          : lessons.length ? lessons.map(entry =>
          `<a class="action" href="${lessonLink(entry)}">${safe(entry.title)}</a>`
        ).join("") : '<p class="muted">Em preparação</p>'}
      </article>`;
    }).join("")}</div>`;
}

function saveWords(vocabulary, announce = true) {
  const existing = load("pt-words", []);
  const words = new Map(existing.map(word => [word.id, word]));
  vocabulary.forEach(word => words.set(word.id, { ...words.get(word.id), ...word }));
  save("pt-words", [...words.values()]);
  if (announce) $("#word-status").textContent = "Palavras guardadas.";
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

function renderLesson(lesson, area) {
  const previous = load("pt-progress", {})[lesson.id];
  area.innerHTML = `<p>${safe(lesson.intro)}</p>
    ${russian(lesson.intro_ru)}
    ${lesson.figure ? `<figure style="max-width: 600px; margin: 1rem 0">
      <img src="./${safe(lesson.figure.image)}" alt="${safe(lesson.figure.alt)}" width="600" height="382" style="width: 100%; height: auto; display: block">
      ${russian(lesson.figure.alt_ru, "figcaption")}
    </figure>` : ""}
    ${lesson.vocabulary.length ? `<h2>O meu vocabulário</h2>
    <dl>${lesson.vocabulary.map(word =>
      `<div class="term"><dt><a href="${wordHash(word.id)}"><strong>${safe(word.pt)}</strong></a> ${russian(word.ru, "span")}</dt>
        <dd>${word.explanation_pt ? `<p>${safe(word.explanation_pt)}</p>` : ""}${russian(word.explanation_ru)}</dd></div>`
    ).join("")}</dl>
    <button class="primary" id="add-words" type="button">Guardar palavras no dicionário</button>
    <p id="word-status" role="status"></p>` : ""}
    ${lesson.practice ? renderLessonPractice(lesson.practice) : ""}
    <h2>Praticar</h2>
    ${previous ? `<p class="muted" id="previous-result">Último resultado: ${safe(previous.correct)}/${safe(previous.total)}</p>` : ""}
    <form id="quiz">
      ${lesson.questions.map((question, index) =>
        `<fieldset class="question">
          <legend><strong>${index + 1}. ${safe(question.prompt)}</strong> ${lesson.revision ? "" : russian(question.prompt_ru, "span")}</legend>
          ${lesson.revision && russian(question.prompt_ru, "span") ? `<details><summary>Apoio em russo</summary>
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

  $("#add-words")?.addEventListener("click", () => saveWords(lesson.vocabulary));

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
    const path = `./content/lessons/${entry.year}/${entry.subject}`;
    const getJson = async name => {
      const revisedMathLessons = ["proporcionalidade-direta-tabela-e-formula-16","dos-dados-ao-relatorio-24","rotacao-no-plano-33","simetria-das-rosaceas-34"];
      const revisedScienceLessons = ["placas-tectonicas-e-limites-07", "rochas-magmaticas-metamorficas-e-ciclo-10", "prevencao-e-risco-sismico-12"];
      const revisedMath7Lessons = ["poliedros-regulares-e-planificacoes-26", "revisao-final-matematica-27"];
      const revision = entry.year === "7" && entry.subject === "matematica" && revisedMath7Lessons.includes(name)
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
    if (structured) renderHgpLesson(lesson, dictionary, area);
    else renderLesson(lesson, area);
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
      <a class="action" href="#anos">Escolher ano</a>
    </section>
    <section class="home-lessons" aria-label="Aulas disponíveis">
      ${lessonMenu("hgp", "História e Geografia · 5.º ano")}
      ${lessonMenu("matematica", "Matemática · 5.º ano")}
      <a class="action" href="#disciplinas/6">Ciências Naturais · 6.º ano</a>
      <a class="action" href="#disciplinas/7">Disciplinas · 7.º ano</a>
    </section>`;
  } else if (hash === "anos") {
    page.innerHTML = `${heading("Escolhe o teu ano")}
      <div class="grid">${YEARS.map(value =>
        `<a class="year-card" href="${catalogLink(value)}">${yearLabel(value)}</a>`
      ).join("")}</div>`;
  } else if (hash === "disciplinas" || YEARS.some(value => hash === `disciplinas/${value}`)) {
    if (selectedYear) {
      year = selectedYear;
      save("pt-year", year);
    }
    page.innerHTML = renderCatalog();
  } else if (`#${hash}` === hgpLink) {
    active = "disciplinas";
    year = "5";
    save("pt-year", year);
    page.innerHTML = renderHgpTopic();
  } else if (entry) {
    active = "disciplinas";
    year = entry.year;
    save("pt-year", year);
    const subjectName = SUBJECTS.find(([id]) => id === entry.subject)[1];
    page.innerHTML = `<a href="${entry.subject === "hgp" && year === "5" ? hgpLink : entry.subject === "hgp" ? "./hgp6/?v=aulas#tema-01" : catalogLink(year)}">
      ${entry.subject === "hgp" ? "← Voltar ao tema" : `← Disciplinas · ${yearLabel(year)}`}</a>
      <article class="panel">
        <p class="tag">${safe(subjectName)} · ${yearLabel(year)}${year === "5" && !entry.curriculum ? " · demonstração" : ""}</p>
        ${heading(entry.title)}
        ${entry.curriculum ? `<p class="muted">${safe(entry.curriculum.target)} · <a href="${safe(entry.curriculum.url)}">${safe(entry.curriculum.label ?? "Aprendizagens Essenciais, DGE")}</a></p>` : ""}
        <div id="lesson"><p role="status">A carregar…</p></div>
      </article>`;
    openLesson(entry, currentRender);
  } else if (hash === "dicionario") {
    renderDictionary();
  } else if (route === "dicionario" && selectedYear === "palavra" && subject && !slug) {
    renderDictionaryWord(subject);
  } else if (route === "dicionario" && selectedYear === "treinar" && !slug) {
    const scope = subject === "todas" || Object.hasOwn(HGP_WORD_LESSONS, subject) ? subject : "";
    renderVocabularyTrainer(new Set(), scope);
  } else if (hash === "sobre") {
    page.innerHTML = `<section class="panel">${heading("Sobre o projeto")}
      <p>Plataforma educativa independente em desenvolvimento. Os materiais são originais e sujeitos a revisão pedagógica. As Aprendizagens Essenciais são a referência curricular; a sequência dos temas será organizada com apoio de outras fontes educativas, sem reprodução dos seus conteúdos.</p>
      <p>Esta versão é uma demonstração funcional, não um curso completo.</p></section>`;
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
if (!mode) openMode();
