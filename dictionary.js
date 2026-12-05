function dictionaryText(value) {
  return String(value ?? "").normalize("NFD").replace(/\p{M}/gu, "")
    .toLocaleLowerCase("pt-PT").trim();
}

function lessonKey(entry) {
  return entry.id || `${entry.year}.${entry.subject}.${entry.slug}`;
}

function dictionaryLessonIndex() {
  const byUrl = new Map(Object.values(HGP_WORD_LESSONS).map(lesson => [
    lesson.url?.replace(/^(?:https?:\/\/[^/]+)?\/pt\//, "").replace(/^\.\//, ""), lesson
  ]));
  return CATALOG.map(entry => {
    const key = lessonKey(entry);
    const indexed = HGP_WORD_LESSONS[key] ?? byUrl.get(entryUrl(entry).replace(/^\.\//, ""));
    return { ...entry, key, terms: entry.material?.terms ?? indexed?.terms ?? [] };
  });
}

function hgpDictionaryWords(lessonId) {
  const visited = load("pt-lesson-words", {});
  const terms = HGP_WORD_LESSONS[lessonId]?.terms
    ?? dictionaryLessonIndex().find(entry => entry.key === lessonId)?.terms ?? [];
  const all = new Map(Object.entries(HGP_WORDS).map(([id, word]) => [id, { ...word, id }]));
  for (const word of load("pt-words", [])) if (!all.has(word.id)) all.set(word.id, word);
  for (const words of Object.values(visited)) {
    for (const word of words) if (!all.has(word.id)) all.set(word.id, word);
  }
  return lessonId
    ? [...new Set([...terms, ...(visited[lessonId] ?? []).map(word => word.id)])].map(id => all.get(id)).filter(Boolean)
    : [...all.values()];
}

function rememberLessonWords(entry, words) {
  const visited = load("pt-lesson-words", {});
  visited[lessonKey(entry)] = words.filter(word => word.id && word.pt);
  save("pt-lesson-words", visited);
}

function favoriteIds() {
  return new Set(load("pt-favorite-words", load("pt-words", []).map(word => word.id)));
}

function wordHash(id) {
  return "#dicionario/palavra/" + encodeURIComponent(id);
}

function renderDictionary() {
  const index = dictionaryLessonIndex();
  const visited = load("pt-lesson-words", {});
  const myIds = new Set(Object.values(visited).flatMap(words => words.map(word => word.id)));
  const favorites = favoriteIds();
  const words = hgpDictionaryWords().sort((a, b) => a.pt.localeCompare(b.pt, "pt-PT"));
  const settings = load("pt-dictionary-filters", {});
  const options = {
    todos: "Todo o vocabulário",
    aulas: "Palavras das minhas aulas",
    favoritos: "Favoritos"
  };
  page.innerHTML = heading("Dicionário") + `
    <div class="panel">
      <div class="filter-row">
        <label>Lista <select id="dictionary-list">${Object.entries(options).map(([id, label]) =>
          `<option value="${id}"${id === settings.list ? " selected" : ""}>${label}</option>`).join("")}</select></label>
        <label>Pesquisar <input id="dictionary-search" type="search" value="${safe(settings.query)}"></label>
        <label>Ano <select id="dictionary-year">${pickerOptions(YEARS.map(value => [value, yearLabel(value)]), settings.year, "Todos")}</select></label>
        <label>Disciplina <select id="dictionary-subject"></select></label>
        <label>Tema ou aula <select id="dictionary-topic"></select></label>
      </div>
      <p><a class="action" id="dictionary-train" href="#dicionario/treinar/selecao">Treinar estas palavras</a></p>
      <p id="dictionary-count" role="status"></p>
      <ul class="word-grid" id="dictionary-results"></ul>
    </div>`;
  const field = name => $(`#dictionary-${name}`);
  field("subject").dataset.selected = settings.subject ?? "";
  field("topic").dataset.selected = settings.topic ?? "";
  function update() {
    const query = field("search").value;
    const year = field("year").value;
    const entries = index.filter(entry => !year || entry.year === year);
    const subject = field("subject").dataset.selected ?? field("subject").value;
    field("subject").innerHTML = pickerOptions(SUBJECTS.filter(([id]) => entries.some(entry => entry.subject === id)), subject, "Todas");
    delete field("subject").dataset.selected;
    const selectedSubject = field("subject").value;
    const relevant = entries.filter(entry => !selectedSubject || entry.subject === selectedSubject);
    const groupKey = entry => lessonTopic(entry) ? `tema:${entry.year}:${entry.subject}:${lessonTopic(entry)}` : entry.key;
    const topics = [...new Map(relevant.map(entry => [groupKey(entry), lessonTopic(entry) || entry.title]))];
    const topic = field("topic").dataset.selected ?? field("topic").value;
    field("topic").innerHTML = pickerOptions(topics, topic, "Todos");
    delete field("topic").dataset.selected;
    const selectedTopic = field("topic").value;
    const list = field("list").value;
    const terms = new Set(relevant.filter(entry => !selectedTopic || groupKey(entry) === selectedTopic)
      .flatMap(entry => [...entry.terms, ...(visited[entry.key] ?? []).map(word => word.id)]));
    const matches = words.filter(word => {
      const fields = [word.pt, word.explanation_pt, ...(word.aliases ?? [])];
      if (mode === "ru") fields.push(word.ru, word.explanation_ru);
      return (list !== "aulas" || myIds.has(word.id)) && (list !== "favoritos" || favorites.has(word.id))
        && (!(year || selectedSubject || selectedTopic) || terms.has(word.id))
        && fields.some(value => dictionaryText(value).includes(dictionaryText(query)));
    });
    save("pt-dictionary-filters", { query, year, subject: selectedSubject, topic: selectedTopic, list });
    save("pt-training-selection", matches.map(word => word.id));
    field("train").hidden = !matches.length;
    field("count").textContent = matches.length ? `${matches.length} palavras` : "Nenhuma palavra encontrada.";
    field("results").innerHTML = matches.map(word => `<li class="word">
      <a href="${wordHash(word.id)}"><strong>${safe(word.pt)}</strong></a>
      ${russian(word.ru)}<p>${safe(word.explanation_pt)}</p></li>`).join("");
  }
  for (const name of ["year", "subject", "topic", "list"]) field(name).addEventListener("change", update);
  field("search").addEventListener("input", update);
  page.addEventListener("dictionarymodechange", update, { signal: dictionaryView.signal });
  update();
}

function renderDictionaryWord(token) {
  let id;
  try { id = decodeURIComponent(token); } catch { id = ""; }
  const word = hgpDictionaryWords().find(item => item.id === id);
  if (!word) {
    page.innerHTML = heading("Palavra indisponível") + '<a href="#dicionario">Voltar ao dicionário</a>';
    return;
  }
  const visited = load("pt-lesson-words", {});
  const entries = dictionaryLessonIndex().filter(entry => entry.terms.includes(id)
    || visited[entry.key]?.some(item => item.id === id));
  const favorites = favoriteIds();
  page.innerHTML = `<a href="#dicionario">← Dicionário</a><article class="panel">
    ${heading(word.pt)}<p>${safe(word.explanation_pt)}</p>
    ${russian(word.ru)}${russian(word.explanation_ru)}
    ${word.aliases?.length ? `<p>Também: ${safe(word.aliases.join(", "))}</p>` : ""}
    <button class="primary" id="toggle-word" type="button"></button>
    ${entries.length ? `<h2>Encontra esta palavra nas aulas</h2><ul>${entries.map(lesson =>
      `<li><a href="${safe(entryUrl(lesson))}">${yearLabel(lesson.year)} · ${safe(lesson.title)}</a></li>`).join("")}</ul>` : ""}
    </article>`;
  const button = $("#toggle-word");
  const update = () => {
    button.textContent = favorites.has(id) ? "Retirar dos favoritos" : "Adicionar aos favoritos";
    button.setAttribute("aria-pressed", String(favorites.has(id)));
  };
  button.addEventListener("click", () => {
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    save("pt-favorite-words", [...favorites]);
    update();
  });
  update();
}
