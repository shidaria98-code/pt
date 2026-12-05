const HGP_LESSONS = [
  {
    "id": "HGP5.02.05",
    "slug": "hgp5-02-05",
    "title": "Os Iberos, os Celtas e os Celtiberos"
  },
  {
    "id": "HGP5.02.06",
    "slug": "hgp5-02-06",
    "title": "Os Fenícios, os Gregos e os Cartagineses"
  },
  {
    "id": "HGP5.02.08",
    "slug": "hgp5-02-08",
    "title": "A conquista romana da Península Ibérica"
  },
  {
    "id": "HGP5.02.09",
    "slug": "hgp5-02-09",
    "title": "A resistência dos Lusitanos e Viriato"
  },
  {
    "id": "HGP5.02.12",
    "slug": "hgp5-02-12",
    "title": "Os povos germânicos na Península Ibérica"
  },
  {
    "id": "HGP5.02.13",
    "slug": "hgp5-02-13",
    "title": "O Islão e a conquista muçulmana"
  }
].map(entry => ({ ...entry, year: "5", subject: "hgp" }));

const HGP6_LESSONS = [{
  id: "HGP6.01.01",
  slug: "hgp6-01-01",
  title: "Portugal e o mundo no século XVIII",
  year: "6",
  subject: "hgp"
}];

function renderHgpAtlas(atlas) {
  if (!atlas?.length) return "";
  return `<section aria-label="Atlas visual">
    <h2>Atlas visual</h2>
    <div class="hgp-atlas">${atlas.map(item => `<figure>
      <a href="${safe(item.source)}"><img src="${safe(item.image)}" alt="${safe(item.title)}" loading="lazy"></a>
      <figcaption>
        <strong>${safe(item.title)}</strong>
        <p>${safe(item.caption)}</p>
        <small><a href="${safe(item.license)}">${safe(item.credit)}</a> · <a href="${safe(item.source)}">Fonte</a></small>
      </figcaption>
    </figure>`).join("")}</div>
  </section>`;
}

const HGP_TOPIC = "A Península Ibérica — Passagem e fixação de povos";

function renderHgpTopic() {
  const progress = load("pt-hgp-progress", {});
  return `<a href="${catalogLink("5")}">← Disciplinas · 5.º ano</a>
    ${heading(HGP_TOPIC)}
    <ul class="word-grid">${HGP5_GROUPS.filter(entry => entry.topic === HGP_TOPIC).map(entry => {
      const completed = Object.keys(progress[entry.id] ?? {}).length;
      return `<li class="word"><a href="${lessonLink(entry)}">${safe(entry.title)}</a>
        ${completed ? `<p class="muted">Atividades verificadas: ${completed}</p>` : ""}</li>`;
    }).join("")}</ul>`;
}

function formatTheory(block) {
  if (block.startsWith("- ")) {
    return `<ul>${block.split("\n").map(line => `<li>${safe(line.slice(2))}</li>`).join("")}</ul>`;
  }
  return `<p>${safe(block)}</p>`;
}

function normaliseHgpAnswer(value) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").trim()
    .replace(/\s+/g, " ").toLocaleLowerCase("pt-PT");
}

function evaluateHgpPart(part, input) {
  const answer = normaliseHgpAnswer(input);
  const correct = part.answers.some(value => normaliseHgpAnswer(value) === answer);
  const total = part.points ?? 1;
  const detail = Object.hasOwn(part.feedback ?? {}, answer) ? part.feedback[answer] : part.explanation;
  return { answer, correct, earned: correct ? total : 0, total, detail };
}

function renderHgpActivity(activity, draft) {
  return `<form class="hgp-activity" data-activity="${safe(activity.id)}">
    ${(activity.context ?? []).map(text => `<p>${safe(text)}</p>`).join("")}
    <fieldset class="question">
      <legend><strong>${safe(activity.prompt)}</strong></legend>
      ${studySupport(activity.prompt, activity.prompt_ru)}
      ${activity.parts.map(part => {
        const answer = draft[part.id] ?? "";
        const control = part.options
          ? `<select name="${safe(part.id)}">
              <option value="">Escolhe uma resposta</option>
              ${part.options.map(option => `<option value="${safe(option)}"${option === answer ? " selected" : ""}>${safe(option)}</option>`).join("")}
            </select>`
          : `<input type="text" name="${safe(part.id)}" value="${safe(answer)}" autocomplete="off">`;
        return `<div class="hgp-part">
          <label><span>${safe(part.prompt)}</span>${control}</label>
          ${studySupport(part.prompt, part.prompt_ru)}
          <p class="feedback" data-feedback hidden></p>
        </div>`;
      }).join("")}
      <button class="primary" type="submit">Verificar</button>
      <p data-result role="status"></p>
    </fieldset>
  </form>`;
}

function updateHgpStorage(key, lessonId, activityId, value) {
  const all = load(key, {});
  const lesson = all[lessonId] ?? {};
  lesson[activityId] = value;
  all[lessonId] = lesson;
  save(key, all);
}

function connectHgpActivity(form, lessonId, activity, previous, dictionary) {
  const result = form.querySelector("[data-result]");
  const messages = [...form.querySelectorAll("[data-feedback]")];

  function currentAnswers() {
    const values = new FormData(form);
    return Object.fromEntries(activity.parts.map(part => [part.id, values.get(part.id) ?? ""]));
  }

  const attempted = new Set();
  function showResult(answers, guide = false) {
    let earned = 0;
    let total = 0;
    activity.parts.forEach((part, index) => {
      const evaluation = evaluateHgpPart(part, answers[part.id] ?? "");
      earned += evaluation.earned;
      total += evaluation.total;
      const message = messages[index];
      const status = evaluation.correct ? "Correto." : evaluation.answer ? "Resposta incorreta." : "Sem resposta.";
      const expected = evaluation.correct ? "" : ` Resposta: ${part.answers[0]}.`;
      if (guide && evaluation.answer && !evaluation.correct && !attempted.has(part.id)) {
        attempted.add(part.id);
        message.textContent = retryCue(part.prompt, { slug: "" }) + " Tenta outra vez.";
        message.hidden = false;
        return;
      }
      message.textContent = `${status}${expected} ${evaluation.detail}`;
      if (part.explanation_ru) message.insertAdjacentHTML("beforeend", russian(part.explanation_ru, "span"));
      if (part.review) message.insertAdjacentHTML("beforeend", ` <a href="${safe(part.review.url)}">Rever: ${safe(part.review.title)}</a>`);
      message.hidden = false;
    });
    result.textContent = `Resultado: ${earned}/${total} ${total === 1 ? "ponto" : "pontos"}.`;
    return { earned, total };
  }

  if (previous) {
    const sameAnswers = JSON.stringify(currentAnswers()) === JSON.stringify(previous.answers);
    if (sameAnswers) {
      showResult(previous.answers);
    } else {
      result.textContent = `Último resultado: ${previous.earned}/${previous.total}.`;
    }
  }

  form.addEventListener("input", () => {
    updateHgpStorage("pt-hgp-drafts", lessonId, activity.id, currentAnswers());
    messages.forEach(message => { message.hidden = true; });
    result.textContent = previous ? `Último resultado: ${previous.earned}/${previous.total}.` : "";
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const answers = currentAnswers();
    previous = { answers, ...showResult(answers, true) };
    queueVocabularyErrors(activity.parts, answers, dictionary);
    updateHgpStorage("pt-hgp-drafts", lessonId, activity.id, answers);
    updateHgpStorage("pt-hgp-progress", lessonId, activity.id, previous);
    form.dispatchEvent(new CustomEvent("studygraded", { bubbles: true, detail: { correct: previous.earned, total: previous.total } }));
  });
}

function renderHgpLesson(lesson, dictionary, area, entry) {
  const terms = lesson.terms.map(id => ({ id, ...dictionary[id] }));
  const draft = load("pt-hgp-drafts", {})[lesson.id] ?? {};
  const progress = load("pt-hgp-progress", {})[lesson.id] ?? {};
  const practice = lesson.activities.filter(activity => activity.id.split(".").at(-1).startsWith("E"));
  const checks = lesson.activities.filter(activity => activity.id.split(".").at(-1).startsWith("V"));
  const section = (title, activities) => activities.length
    ? `<section><h2>${title}</h2>${activities.map(activity =>
        renderHgpActivity(activity, draft[activity.id] ?? progress[activity.id]?.answers ?? {})
      ).join("")}</section>`
    : "";

  area.innerHTML = `<section aria-label="Teoria">${lesson.theory.map(item =>
    `<h2>${safe(item.title)}</h2>${item.blocks.map(formatTheory).join("")}`).join("")}${russian(lesson.supportRu)}${renderLessonFigure(lesson.figure)}
    ${lesson.comparison ? lessonComparison(lesson.comparison) : ""}</section>
    ${terms.length ? `<section>
      <h2>O meu vocabulário</h2>
      <dl>${terms.map(term => `<div class="term"><dt><a href="${wordHash(term.id)}"><strong>${safe(term.pt)}</strong></a> ${russian(term.ru, "span")}</dt>
        <dd><p>${safe(term.explanation_pt)}</p>${russian(term.explanation_ru)}</dd></div>`).join("")}</dl>
      ${lessonWordTools(lessonKey(entry))}
    </section>` : ""}
    ${lesson.related?.length ? `<details class="lesson-sources"><summary>Explorar em pormenor</summary>
      <ul>${lesson.related.map(item => `<li><a href="${lessonLink(item)}">${safe(item.title)}</a></li>`).join("")}</ul>
    </details>` : ""}
    ${renderHgpAtlas(lesson.atlas)}
    ${lesson.references?.length ? `<section><h2>Fontes para explorar</h2><ul>${lesson.references.map(reference =>
      `<li><a href="${safe(reference.url)}">${safe(reference.title)}</a></li>`).join("")}</ul></section>` : ""}
    ${section("Praticar", practice)}
    ${section("Verificar", checks)}`;
  const forms = area.querySelectorAll("[data-activity]");
  [...practice, ...checks].forEach((activity, index) =>
    connectHgpActivity(forms[index], lesson.id, activity, progress[activity.id], dictionary));
  if (entry.year === "5" && entry.subject === "hgp") {
    if (entry.slug === "aula-01-05") renderIberiaMap(area, lesson.id, dictionary);
    renderHgpTimeline(area, entry.slug);
  }
  if (!area.querySelector(".study-map")) renderStudyStart(entry, [...checks, ...practice].flatMap(activity => activity.parts).map(part => ({
    ...part,
    context: activity.context,
    prompt: [activity.prompt, part.prompt].filter(Boolean).join(" "),
    prompt_ru: [activity.prompt_ru, part.prompt_ru].filter(Boolean).join(" "),
    answer: part.options?.indexOf(part.answers[0])
  })).filter(part => !part.options || part.answer >= 0), area);
}

function renderIberiaMap(area, lessonId, dictionary) {
  const figure = document.createElement("figure");
  figure.className = "study-map";
  figure.innerHTML = `<fieldset><legend>Explora as camadas da Península Ibérica</legend>
    <label><input type="checkbox" data-map-layer="rios" checked> Rios</label>
    <label><input type="checkbox" data-map-layer="relevo"> Relevo</label></fieldset>
    <svg viewBox="0 0 420 290" role="img" aria-label="Esquema interativo da Península Ibérica">
      <rect width="420" height="290" rx="12" fill="#e4f4fb"/>
      <path d="M83 47L118 54 150 47 195 54 236 52 267 62 310 76 337 83 328 111 297 129 283 150 290 169 264 187 230 218 197 223 180 242 140 221 99 228 94 196 83 170 87 140 77 110 65 83Z" fill="#f8edce" stroke="#61747d" stroke-width="2"/>
      <path d="M93 98L131 104 131 126 122 147 132 165 119 191 128 222" fill="none" stroke="#626262" stroke-dasharray="4 4"/>
      <g fill="#18354a" font-size="13"><text x="18" y="146">Atlântico</text><text x="303" y="217">Mediterrâneo</text><text x="350" y="43">N ↑</text></g>
      <g data-map-graphic="relevo" fill="#825318" font-size="13">
        <path d="M250 65L275 61 308 77L332 81M162 109L202 99 236 89" stroke="#a96d22" stroke-width="7" stroke-linecap="round" fill="none"/>
        <text x="259" y="55">Pirenéus</text><text x="159" y="86">Sistema Central</text>
      </g>
      <g data-map-graphic="rios" fill="#075b94" font-size="13">
        <path d="M211 99L179 110 146 113 126 120 88 123M235 142L199 150 171 145 141 150 119 157 84 172" fill="none" stroke="#0879b6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="139" y="106">Douro</text><text x="146" y="169">Tejo</text>
      </g>
    </svg>
    <figcaption>Esquema sem escala, com posições e trajetos aproximados. A linha tracejada indica a fronteira terrestre portuguesa.</figcaption>
    <p data-map-description></p>`;
  const descriptions = {
    rios: "Segue o Douro e o Tejo de Espanha até ao Atlântico. Os dois atravessam a fronteira entre Espanha e Portugal.",
    relevo: "Os Pirenéus formam uma cadeia montanhosa a nordeste. O Sistema Central atravessa uma parte do interior peninsular."
  };
  const update = () => {
    const visible = [];
    for (const control of figure.querySelectorAll("[data-map-layer]")) {
      const layer = control.dataset.mapLayer;
      figure.querySelector(`[data-map-graphic="${layer}"]`).style.display = control.checked ? "" : "none";
      if (control.checked) visible.push(descriptions[layer]);
    }
    figure.querySelector("[data-map-description]").textContent = visible.join(" ");
  };
  figure.addEventListener("change", update);
  update();
  const theory = area.firstElementChild;
  const comparison = theory.querySelector(".lesson-comparison");
  theory.insertBefore(figure, comparison);
  const activity = {
    id: "hgp5-mapa-relevo-rios", prompt: "Usa as duas camadas", prompt_ru: "Используй оба слоя карты",
    parts: [
      {
        id: "observacao", prompt: "Segue o Douro e o Tejo. Que conclusão podes tirar?",
        prompt_ru: "Проследи путь Дору и Тежу. Какой вывод можно сделать?",
        options: ["Os dois rios desaguam no Mediterrâneo.", "Os dois rios atravessam a fronteira e desaguam no Atlântico.", "Os dois rios correm inteiramente em Portugal."],
        answers: ["Os dois rios atravessam a fronteira e desaguam no Atlântico."],
        explanation: "No mapa, os dois rios cruzam a linha tracejada e chegam ao oceano a oeste.",
        explanation_ru: "Обе реки пересекают пунктирную линию границы и впадают в океан на западе."
      },
      {
        id: "limites", prompt: "Que mapa adicional ajudaria a delimitar a bacia do Tejo?",
        prompt_ru: "Какая дополнительная карта поможет определить границы бассейна Тежу?",
        options: ["Um mapa político com capitais.", "Um mapa com os fusos horários.", "Um mapa com curvas de nível e afluentes."],
        answers: ["Um mapa com curvas de nível e afluentes."],
        explanation: "As altitudes e os afluentes ajudam a identificar as vertentes que escoam água para o Tejo. O esquema mostra apenas os cursos principais.",
        explanation_ru: "Высоты и притоки помогают понять, с каких склонов вода стекает в Тежу. На схеме показаны только основные русла."
      }
    ]
  };
  const saved = load("pt-hgp-progress", {})[lessonId]?.[activity.id];
  const draft = load("pt-hgp-drafts", {})[lessonId]?.[activity.id] ?? saved?.answers ?? {};
  figure.insertAdjacentHTML("afterend", renderHgpActivity(activity, draft));
  connectHgpActivity(figure.nextElementSibling, lessonId, activity, saved, dictionary);
}

const HGP5_TIMELINE_STOPS = {
  "aula-03-01": [
    ["1128", "São Mamede", "D. Afonso Henriques afirma o seu poder no Condado Portucalense."],
    ["1143", "Zamora", "O acordo assinala o reconhecimento da posição régia de D. Afonso Henriques por Afonso VII."],
    ["1179", "Manifestis Probatum", "O papa Alexandre III reconhece o reino português."],
    ["1249", "Conquista do Algarve", "Completa-se a expansão territorial portuguesa para sul no continente."],
    ["1297", "Tratado de Alcanizes", "Portugal e Castela fixam grande parte da fronteira terrestre."]
  ],
  "aula-05-01": [
    ["1383", "Morte de D. Fernando", "A sucessão abre uma disputa entre partidários de D. Beatriz e opositores à regência."],
    ["1385", "Cortes de Coimbra", "D. João é escolhido como rei; a disputa militar continua."],
    ["1385", "Aljubarrota", "A vitória consolida a posição de D. João I."],
    ["1386", "Tratado de Windsor", "Portugal reforça a aliança com a Inglaterra."]
  ],
  "aula-07-01": [
    ["1578", "Alcácer Quibir", "D. Sebastião morre sem descendentes."],
    ["1580", "Crise de sucessão", "Filipe II de Espanha afirma-se como rei de Portugal."],
    ["1640", "Restauração", "D. João IV é aclamado rei de Portugal."],
    ["1668", "Reconhecimento da independência", "Espanha reconhece a independência portuguesa."]
  ]
};

function renderHgpTimeline(area, slug) {
  const stops = HGP5_TIMELINE_STOPS[slug];
  if (!stops) return;
  const section = document.createElement("section");
  section.className = "study-timeline";
  section.innerHTML = `<h2>Explora a sequência dos acontecimentos</h2>
    <label>Etapa <input type="range" min="1" max="${stops.length}" value="1"></label>
    <output></output>
    <ol>${stops.map(([year, title]) => `<li>${year} · ${safe(title)}</li>`).join("")}</ol>`;
  area.firstElementChild.before(section);
  const slider = section.querySelector("input");
  const output = section.querySelector("output");
  const labels = [...section.querySelectorAll("li")];
  const update = () => {
    const index = Number(slider.value) - 1;
    const [year, title, explanation] = stops[index];
    labels.forEach((label, position) => {
      if (position === index) label.setAttribute("aria-current", "step");
      else label.removeAttribute("aria-current");
    });
    slider.setAttribute("aria-valuetext", `${year} · ${title}`);
    output.textContent = `${year} · ${title}. ${explanation}`;
  };
  slider.addEventListener("input", update);
  update();
}
