const LESSON_FIGURES = {
  finds: `<path d="M58 68 108 41 142 86 94 120Z" fill="#7e8993"/>
    <path d="M62 69 110 82 142 86M110 82 94 120" fill="none" stroke="#364552"/>
    <path d="M261 69q-24-18-28 4-5 15 18 20l83 18q13 18 25 6 16-14-7-27l-91-21Z" fill="#e0cc9d" stroke="#745c3b"/>
    <path d="M285 76l-10 24m24-21-10 24m24-21-10 24" stroke="#745c3b" stroke-width="3"/>
    <text x="100" y="151">Lasca de pedra</text><text x="296" y="151">Osso com marcas de corte</text>`,
  map: `<text x="210" y="24">Escola e fonte</text><text x="372" y="48">↑ N</text>
    <path d="M53 128Q155 40 208 128T365 88" fill="none" stroke="#887a70" stroke-width="5"/>
    <rect x="117" y="82" width="16" height="16" fill="#1f624b"/><circle cx="305" cy="90" r="8" fill="#1a6bb2"/>
    <path d="M125 144v10m0-5h90m0-5v10" stroke="#18354a" stroke-width="2"/><text x="170" y="170">500 m</text>
    <rect x="248" y="146" width="10" height="10" fill="#1f624b"/><text x="286" y="155">Escola</text>
    <circle cx="325" cy="151" r="5" fill="#1a6bb2"/><text x="354" y="155">Fonte</text>`,
  universe: `<rect x="20" y="15" width="380" height="155" rx="12" fill="#e1edf8"/>
    <rect x="57" y="48" width="306" height="109" rx="10" fill="#c7def0"/>
    <rect x="104" y="80" width="212" height="65" rx="8" fill="#acd6c6"/>
    <rect x="153" y="111" width="114" height="27" rx="6" fill="#f7dfa9"/>
    <text x="210" y="37">Universo</text><text x="210" y="69">Via Láctea</text>
    <text x="210" y="102">Sistema Solar</text><text x="210" y="130">Terra</text>`,
  iberia: `<path d="M103 34 138 29 187 38 228 37 263 47 309 53 315 68 293 88 275 123 242 146 205 152 177 144 145 133 116 136 105 106 98 77Z" fill="#ede4ce" stroke="#567283" stroke-width="2"/>
    <circle cx="130" cy="58" r="6" fill="#1f624b"/><text x="92" y="63">Celtas</text>
    <circle cx="233" cy="83" r="6" fill="#805919"/><text x="185" y="75">Celtiberos</text>
    <circle cx="282" cy="88" r="6" fill="#1a6bb2"/><circle cx="228" cy="133" r="6" fill="#1a6bb2"/>
    <text x="324" y="95">Iberos</text><text x="210" y="175">Localizações aproximadas</text>`
};

function renderLessonFigure(figure) {
  const diagram = figure && LESSON_FIGURES[figure.kind];
  if (!diagram) return "";
  return `<figure class="lesson-figure"><svg viewBox="0 0 420 186" role="img" aria-label="${safe(figure.alt)}">
    <g text-anchor="middle" font-size="13" font-family="system-ui, sans-serif" fill="#18354a">${diagram}</g>
    </svg>${russian(figure.alt_ru, "figcaption")}</figure>`;
}
