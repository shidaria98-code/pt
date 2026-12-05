const VOCABULARY_REVIEW_KEY = "pt-word-review";

function spellingAnswer(value) {
  return value.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("pt-PT");
}

function queueVocabularyErrors(parts, answers, dictionary) {
  const review = load(VOCABULARY_REVIEW_KEY, {});
  const words = new Map();
  for (const part of parts) {
    const word = dictionary[part.term];
    const input = answers[part.id] ?? "";
    const outcome = evaluateHgpPart(part, input);
    if (!word || !outcome.answer) continue;

    const matchesWord = normaliseHgpAnswer(input) === normaliseHgpAnswer(word.pt);
    const exactWord = spellingAnswer(input) === spellingAnswer(word.pt);
    const accentError = !part.options && matchesWord && !exactWord;
    if (outcome.correct && !accentError) continue;
    const answeredWithOtherTerm = Object.entries(dictionary).some(([id, other]) =>
      id !== part.term && normaliseHgpAnswer(other.pt) === outcome.answer);
    const spelling = !part.options && !answeredWithOtherTerm;

    const pending = review[part.term] ?? {};
    const choices = Object.entries(dictionary)
      .filter(([id, other]) => id !== part.term && other.explanation_pt !== word.explanation_pt)
      .sort(([a, first], [b, second]) => {
        const relevance = (id, candidate) => Number(part.options?.includes(candidate.pt)) * 2
          + Number(id.split(".")[0] === part.term.split(".")[0]);
        return relevance(b, second) - relevance(a, first);
      })
      .slice(0, 2)
      .map(([, other]) => other.explanation_pt);
    review[part.term] = spelling ? { ...pending, spelling: true } : { ...pending, meaning: choices };
    words.set(part.term, { id: part.term, ...word });
  }
  if (!words.size) return;
  saveWords([...words.values()], false);
  save(VOCABULARY_REVIEW_KEY, review);
}

function shuffleVocabulary(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function renderVocabularyTrainer(scope) {
  const all = hgpDictionaryWords();
  let lessonId;
  try { lessonId = decodeURIComponent(scope); } catch { lessonId = ""; }
  const selectedIds = new Set(scope === "selecao" ? load("pt-training-selection", []) : favoriteIds());
  const source = scope === "todas" ? all : !scope || scope === "selecao"
    ? all.filter(word => selectedIds.has(word.id)) : hgpDictionaryWords(lessonId);
  const words = source.filter(word => word.pt && word.explanation_pt);
  const entry = dictionaryLessonIndex().find(item => item.key === lessonId);
  let queue = [];
  let format = "definition";
  let reverse = false;
  let round = [];

  page.innerHTML = `<a href="${entry ? safe(entryUrl(entry)) : "#dicionario"}">← ${entry ? "Voltar à aula" : "Dicionário"}</a>
    ${heading("Treinar vocabulário")}
    ${entry ? `<p>${safe(entry.title)}</p>` : ""}
    <div id="training-formats" class="filter-row">
      <button type="button" data-format="definition">Termo e definição</button>
      <button type="button" data-format="translation" data-russian>Termo e tradução</button>
    </div>
    <section id="vocabulary-card" class="panel"></section>`;
  const card = $("#vocabulary-card");

  function start(nextFormat = format) {
    format = nextFormat;
    reverse = false;
    const pending = load(VOCABULARY_REVIEW_KEY, {});
    queue = shuffleVocabulary(words.filter(word => format === "definition" || word.ru))
      .sort((a, b) => Number(Boolean(pending[b.id])) - Number(Boolean(pending[a.id])));
    nextRound();
  }

  function nextRound() {
    const remaining = [];
    round = [];
    for (const word of queue) {
      const value = format === "translation" ? word.ru : word.explanation_pt;
      if (round.length < 3 && !round.some(item => item.pt === word.pt
        || (format === "translation" ? item.ru : item.explanation_pt) === value)) round.push(word);
      else remaining.push(word);
    }
    queue = remaining;
    showRound();
  }

  function showRound() {
    for (const button of page.querySelectorAll("[data-format]")) {
      button.setAttribute("aria-pressed", String(button.dataset.format === format));
    }
    if (!round.length) {
      card.innerHTML = "<p>Não há palavras nesta seleção para treinar.</p>";
      return;
    }
    const language = format === "translation" ? "ru" : "pt-PT";
    const meaning = word => format === "translation" ? word.ru : word.explanation_pt;
    const options = shuffleVocabulary(round.map((word, index) => ({
      index, label: reverse ? word.pt : meaning(word)
    })));
    card.innerHTML = `<h2 tabindex="-1">Liga cada elemento ao seu par</h2>
      <form id="vocabulary-pairs">
        ${round.map((word, index) => `<label class="practice-pair">
          <span lang="${reverse ? language : "pt-PT"}">${safe(reverse ? meaning(word) : word.pt)}</span>
          <select name="pair-${index}" required>
            <option value="">Escolhe o par</option>
            ${options.map(option => `<option value="${option.index}" lang="${reverse ? "pt-PT" : language}">${safe(option.label)}</option>`).join("")}
          </select>
        </label>`).join("")}
        <button type="submit" class="primary">Verificar pares</button>
      </form>
      <p id="pair-score" role="status"></p><ul id="pair-review"></ul><div id="pair-actions" class="filter-row"></div>`;
    const form = $("#vocabulary-pairs");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const values = new FormData(form);
      const incorrect = round.filter((_, index) => values.get(`pair-${index}`) !== String(index));
      const pending = load(VOCABULARY_REVIEW_KEY, {});
      for (const word of round) {
        if (incorrect.includes(word)) pending[word.id] = { ...pending[word.id], pairs: true };
        else if (pending[word.id]) {
          delete pending[word.id].pairs;
          if (!Object.keys(pending[word.id]).length) delete pending[word.id];
        }
      }
      save(VOCABULARY_REVIEW_KEY, pending);
      $("#pair-score").textContent = `Acertaste em ${round.length - incorrect.length} de ${round.length}.`;
      $("#pair-review").innerHTML = incorrect.map(word =>
        `<li>${safe(word.pt)} — <span lang="${language}">${safe(meaning(word))}</span></li>`).join("");
      for (const field of form.elements) field.disabled = true;
      const addAction = (label, action) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = label;
        button.addEventListener("click", () => {
          action();
          card.querySelector("h2")?.focus();
        });
        $("#pair-actions").append(button);
      };
      if (incorrect.length) addAction("Repetir os pares com erros", () => { round = incorrect; showRound(); });
      if (format === "translation") addAction("Inverter o sentido", () => { reverse = !reverse; showRound(); });
      if (queue.length) addAction("Próxima ronda", nextRound);
      else addAction("Recomeçar", () => start());
      $("#pair-actions button").focus();
    });
  }

  for (const button of page.querySelectorAll("[data-format]")) {
    button.addEventListener("click", () => start(button.dataset.format));
  }
  page.addEventListener("dictionarymodechange", () => {
    if (mode !== "ru" && format === "translation") start("definition");
  }, { signal: dictionaryView.signal });
  start();
}
