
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


function addReadingStudyTools() {
  const article = document.querySelector("main article");
  const title = article?.querySelector("h1");
  if (!title) return;
  const sections = [...article.querySelectorAll("h2")].filter(heading => /^\d+[.)]\s/.test(heading.textContent.trim()));
  if (!sections.length) return;

  const intro = document.createElement("section");
  intro.className = "reading-start";
  const label = document.createElement("h2");
  label.textContent = "Experimenta antes de ler";
  const prompt = document.createElement("p");
  prompt.textContent = "Escolhe um subtítulo. Pensa numa resposta ou numa pergunta sobre ele. Lê só essa secção e procura uma frase que confirme ou altere a tua ideia.";
  const outline = document.createElement("nav");
  outline.setAttribute("aria-label", "Nesta leitura");
  const list = document.createElement("ul");
  for (const [index, heading] of sections.entries()) {
    if (!heading.id) heading.id = "leitura-seccao-" + (index + 1);
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#" + heading.id;
    link.textContent = heading.textContent.trim().replace(/^\d+[.)]\s*/, "");
    item.append(link);
    list.append(item);
  }
  outline.append(list);
  intro.append(label, prompt, outline);
  if (document.querySelector('[lang="ru"]')) {
    const support = document.createElement("details");
    support.lang = "ru";
    let useRussian = false;
    try { useRussian = JSON.parse(localStorage.getItem("pt-mode")) === "ru"; } catch {}
    support.hidden = !useRussian;
    const summary = document.createElement("summary");
    summary.textContent = "Подсказка к чтению";
    const explanation = document.createElement("p");
    explanation.textContent = "Выбери один подзаголовок и задай к нему вопрос. Прочитай только этот раздел. Найди предложение, которое отвечает на твой вопрос, и перескажи его своими словами.";
    support.append(summary, explanation);
    intro.append(support);
  }
  title.after(intro);
  const review = document.createElement("p");
  review.textContent = "Volta à tua primeira pergunta. Responde por palavras tuas e aponta a frase do texto que te ajudou. Para praticar de novo, escolhe outro subtítulo.";
  const nextHeading = [...article.querySelectorAll("h2")].find(heading =>
    !sections.includes(heading) && Boolean(sections.at(-1).compareDocumentPosition(heading) & Node.DOCUMENT_POSITION_FOLLOWING));
  if (nextHeading) nextHeading.before(review);
  else article.append(review);
}
addReadingStudyTools();
