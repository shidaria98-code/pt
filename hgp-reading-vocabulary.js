
const reading = document.querySelector("#reading-vocabulary");
const readingLesson = reading && HGP_WORD_LESSONS[reading.dataset.lesson];
if (readingLesson?.terms.length) {
  const name = "pt-mode";
  let bilingual = false;
  try { bilingual = JSON.parse(localStorage.getItem(name)) === "ru"; } catch {}
  try {
    const visited = JSON.parse(localStorage.getItem("pt-lesson-words")) ?? {};
    visited[reading.dataset.lesson] = readingLesson.terms
      .map(id => ({ ...HGP_WORDS[id], id })).filter(word => word.pt);
    localStorage.setItem("pt-lesson-words", JSON.stringify(visited));
  } catch {}
  const root = reading.dataset.root;
  const make = (tag, content) => {
    const node = document.createElement(tag);
    node.textContent = content;
    return node;
  };
  const button = make("button", "Apoio em russo");
  button.type = "button";
  const list = make("ul", "");
  list.className = "word-grid";
  const toggleFields = [];
  for (const term of readingLesson.terms) {
    const word = HGP_WORDS[term];
    const item = make("li", "");
    item.className = "word";
    const link = make("a", word.pt);
    link.href = root + "#dicionario/palavra/" + encodeURIComponent(term);
    const support = make("p", word.ru + " · " + word.explanation_ru);
    support.lang = "ru";
    toggleFields.push(support);
    item.append(link, make("p", word.explanation_pt), support);
    list.append(item);
  }
  const training = make("a", "Treinar as palavras da aula");
  training.href = root + "#dicionario/treinar/" + reading.dataset.lesson;
  const heading = make("h2", "Vocabulário da aula");
  reading.append(heading, button, list, training);
  const tables = reading.parentElement.querySelectorAll("table");
  for (const table of tables) {
    if ([...table.rows].some(row => row.cells.length === 4 && row.cells[0].querySelector("code"))) {
      table.hidden = true;
      const caption = table.previousElementSibling;
      if (caption?.matches("h2, h3") && caption.textContent.trim() === "Conceitos-chave") caption.hidden = true;
    }
  }
  const update = () => {
    button.setAttribute("aria-pressed", String(bilingual));
    toggleFields.forEach(field => { field.hidden = !bilingual; });
  };
  button.addEventListener("click", () => {
    bilingual = !bilingual;
    try { localStorage.setItem(name, JSON.stringify(bilingual ? "ru" : "pt")); } catch {}
    update();
  });
  update();
}
