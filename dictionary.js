
function dictionaryText(value) {
  return String(value ?? "").normalize("NFD").replace(/\p{M}/gu, "")
    .toLocaleLowerCase("pt-PT").trim();
}

function hgpDictionaryWords(lessonId) {
  const ids = lessonId ? HGP_WORD_LESSONS[lessonId]?.terms ?? [] : Object.keys(HGP_WORDS);
  return ids.map(id => ({ ...HGP_WORDS[id], id }));
}

function wordHash(id) {
  return "#dicionario/palavra/" + encodeURIComponent(id);
}

function renderDictionary() {
  page.innerHTML = heading("O meu dicionário") + `
    <div class="panel">
      <label>Pesquisar <input id="dictionary-search" type="search"></label>
      <label>Ano <select id="dictionary-year"><option value="">Todos</option><option value="5">5.º</option><option value="6">6.º</option><option value="7">7.º</option></select></label>
      <label><input id="dictionary-saved" type="checkbox"> Só palavras guardadas</label>
      <p><a href="#dicionario/treinar">Treinar palavras guardadas</a> · <a href="#dicionario/treinar/todas">Treinar todo o vocabulário</a></p>
      <p id="dictionary-count" role="status"></p>
      <ul class="word-grid" id="dictionary-results"></ul>
    </div>`;
  const saved = load("pt-words", []);
  const words = new Map(saved.map(word => [word.id, word]));
  for (const word of hgpDictionaryWords()) words.set(word.id, word);
  const savedIds = new Set(saved.map(word => word.id));
  const lessonYears = new Map(["5", "6", "7"].map(value => [value, new Set(Object.entries(HGP_WORD_LESSONS)
    .filter(([id]) => id.split(".")[0].endsWith(value)).flatMap(([, lesson]) => lesson.terms))]));
  const sorted = [...words.values()].sort((a, b) => a.pt.localeCompare(b.pt, "pt-PT"));
  function update() {
    const query = dictionaryText($("#dictionary-search").value);
    const filterYear = $("#dictionary-year").value;
    const onlySaved = $("#dictionary-saved").checked;
    const matches = sorted.filter(word => {
      const fields = [word.pt, word.explanation_pt, ...(word.aliases ?? [])];
      if (mode === "ru") fields.push(word.ru, word.explanation_ru);
      return (!onlySaved || savedIds.has(word.id))
        && (!filterYear || lessonYears.get(filterYear).has(word.id))
        && fields.some(field => dictionaryText(field).includes(query));
    });
    $("#dictionary-count").textContent = matches.length ? `${matches.length} palavras` : "Nenhuma palavra encontrada.";
    $("#dictionary-results").innerHTML = matches.map(word => `<li class="word">
      <a href="${wordHash(word.id)}"><strong>${safe(word.pt)}</strong></a>
      ${russian(word.ru)}<p>${safe(word.explanation_pt)}</p></li>`).join("");
  }
  $("#dictionary-search").addEventListener("input", update);
  $("#dictionary-year").addEventListener("change", update);
  $("#dictionary-saved").addEventListener("change", update);
  page.addEventListener("dictionarymodechange", update, { signal: dictionaryView.signal });
  update();
}

function renderDictionaryWord(token) {
  let id;
  try { id = decodeURIComponent(token); } catch { id = ""; }
  const word = (Object.hasOwn(HGP_WORDS, id) ? HGP_WORDS[id] : undefined)
    ?? load("pt-words", []).find(item => item.id === id);
  if (!word) {
    page.innerHTML = heading("Palavra indisponível") + '<a href="#dicionario">Voltar ao dicionário</a>';
    return;
  }
  const entries = Object.values(HGP_WORD_LESSONS).filter(lesson => lesson.terms.includes(id));
  page.innerHTML = `<a href="#dicionario">← Dicionário</a><article class="panel">
    ${heading(word.pt)}<p>${safe(word.explanation_pt)}</p>
    ${russian(word.ru)}${russian(word.explanation_ru)}
    ${word.aliases?.length ? `<p>Também: ${safe(word.aliases.join(", "))}</p>` : ""}
    <button class="primary" id="toggle-word" type="button"></button>
    <p id="word-status" role="status"></p>
    ${entries.length ? `<h2>Encontra esta palavra nas aulas</h2><ul>${entries.map(lesson =>
      `<li><a href="${safe(lesson.url)}">${safe(lesson.title)}</a></li>`).join("")}</ul>` : ""}
    </article>`;
  const button = $("#toggle-word");
  const isSaved = () => load("pt-words", []).some(item => item.id === id);
  const update = () => { button.textContent = isSaved() ? "Retirar das palavras guardadas" : "Guardar palavra"; };
  button.addEventListener("click", () => {
    if (isSaved()) {
      save("pt-words", load("pt-words", []).filter(item => item.id !== id));
      $("#word-status").textContent = "Palavra retirada.";
    } else {
      saveWords([{ ...word, id }], false);
      $("#word-status").textContent = "Palavra guardada.";
    }
    update();
  });
  update();
}
