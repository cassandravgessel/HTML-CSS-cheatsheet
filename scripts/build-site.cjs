const fs = require("node:fs");
const path = require("node:path");
const { marked } = require("marked");

const root = path.resolve(__dirname, "..");
const htmlWeeks = [2, 3, 4, 5, 6, 7];
const jsWeeks = [1, 2, 3, 4, 5, 6, 7, 8];
const phpWeeks = [1, 2, 3, 4, 5, 6, 7, 8];
const searchIndex = [];
const weekColors = ["mint", "lavender", "sky", "butter", "peach", "sage", "lilac", "aqua"];
const weekColor = (week) => weekColors[(week - 1) % weekColors.length];

const jsMeta = [
  ["Eerste stappen met JavaScript", "Variabelen, datatypes en je eerste uitvoer.", ["variabelen", "datatypes", "DOM"]],
  ["Functies en onclick", "Maak een pagina interactief met functies en klik-events.", ["functies", "onclick", "style"]],
  ["If/else en state", "Laat code keuzes maken en waarden onthouden.", ["if/else", "vergelijken", "state"]],
  ["Toets en addEventListener", "Herhaal de basis en koppel events aan elementen.", ["herhaling", "events", "addEventListener"]],
  ["Arrays en willekeurige keuzes", "Werk met lijsten en laat JavaScript een keuze maken.", ["arrays", "Math.random", "value"]],
  ["Timers", "Voer code na een bepaalde tijd of steeds opnieuw uit.", ["setInterval", "clearInterval", "timer"]],
  ["Quiz en Tamagotchi", "Combineer lijsten, logica en meerdere waarden.", ["loops", "quiz", "state"]],
  ["Tamagotchi eindchallenge", "Combineer de JavaScript-onderdelen in één toepassing.", ["combineren", "debuggen", "demo"]],
];

const phpMeta = {
  3: ["PHP Basics", "Projectstructuur & Includes", "Database & READ", "Forms (GET & POST)", "Backend Validatie", "INSERT & Redirect (PRG)", "Sessions & Feedback", "Overzicht & Uitleggen"],
  4: ["Editpagina & item ophalen", "UPDATE queries", "DELETE", "CRUD overzicht", "Registreren", "Login", "Loginstatus & beveiligde pagina's", "Dynamisch menu"],
};

marked.setOptions({ gfm: true, breaks: false });
const escapeHtml = (value = "") => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const decodeHtml = (value = "") => value.replaceAll("&nbsp;", " ").replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&#39;", "'").replaceAll("&quot;", '"');
const plainText = (value = "") => decodeHtml(value.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
const slugify = (value) => plainText(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const ensureDir = (dir) => fs.mkdirSync(path.join(root, dir), { recursive: true });

function addHeadingLinks(html) {
  return html.replace(/<h2(?: id="[^"]*")?>(.*?)<\/h2>/gs, (_, content) => {
    const id = slugify(content);
    return `<h2 id="${id}">${content}<a class="heading-link" href="#${id}" aria-label="Link naar ${escapeHtml(plainText(content))}">#</a></h2>`;
  });
}

function extractClassInner(html, className) {
  const open = new RegExp(`<div[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>`, "i").exec(html);
  if (!open) throw new Error(`Element .${className} niet gevonden`);
  const token = /<div\b[^>]*>|<\/div>/gi;
  token.lastIndex = open.index + open[0].length;
  let depth = 1;
  let match;
  while ((match = token.exec(html))) {
    depth += match[0].startsWith("</") ? -1 : 1;
    if (depth === 0) return html.slice(open.index + open[0].length, match.index);
  }
  throw new Error(`Element .${className} is niet gesloten`);
}

function extractArticleInner(html, className) {
  const open = new RegExp(`<article[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>`, "i").exec(html);
  if (!open) throw new Error(`Element article.${className} niet gevonden`);
  const close = html.indexOf("</article>", open.index + open[0].length);
  if (close < 0) throw new Error(`Element article.${className} is niet gesloten`);
  return html.slice(open.index + open[0].length, close);
}

function normalizeLegacyContent(html, language) {
  let output = html
    .replace(/<header class="page-header">([\s\S]*?)<\/header>/i, "")
    .replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, "")
    .replace(/<section[^>]*id="video-coming-soon"[\s\S]*?<\/section>/gi, "")
    .replace(/\sstyle="[^"]*"/gi, "")
    .replace(/\sclass="(?:page-title|section)"/gi, "");

  output = output.replace(/<div class="code-block"[^>]*>([\s\S]*?)<\/div>/gi, (_, code) => {
    const raw = decodeHtml(code.replace(/<br\s*\/?>/gi, "\n").replace(/<span[^>]*>/gi, "").replace(/<\/span>/gi, "").replace(/<[^>]+>/g, ""));
    return `<pre><code class="language-${language}">${escapeHtml(raw.trim())}</code></pre>`;
  });
  output = output
    .replace(/<div class="(?:tip|highlight|explanation)">/gi, '<div class="callout">')
    .replace(/<div class="error">/gi, '<div class="callout callout--warning">')
    .replace(/<span class="(?:keyword|string|number|comment|function|property)">/gi, "")
    .replace(/<\/span>/gi, "");
  return addHeadingLinks(output.trim());
}

function sanitizeSymbols(value) {
  return value
    .replaceAll("\u{1F4A1} ", "")
    .replaceAll("\u{1F525} ", "")
    .replaceAll("\u{2705}", "Goed:")
    .replaceAll("\u{274C}", "Fout:")
    .replaceAll("\u{1F4A1}", "")
    .replaceAll("\u{1F525}", "")
    .replaceAll("\u{1F62D}", "")
    .replaceAll("\u{2315}", "")
    .replaceAll("©", "(c)")
    .replaceAll("\u{2192}", "-&gt;")
    .replaceAll("\u{2190}", "&lt;-")
    .replaceAll("\u{2193}", "v")
    .replaceAll("\u{2191}", "^")
    .replaceAll("> Veelgemaakte fouten", ">Veelgemaakte fouten")
    .replaceAll("Link naar  Veelgemaakte fouten", "Link naar Veelgemaakte fouten");
}

function normalizeCodeBlocks(html) {
  return html.replace(/(<pre[^>]*><code[^>]*>)([\s\S]*?)(<\/code><\/pre>)/gi, (_, open, code, close) => {
    let lines = code.replace(/\r/g, "").split("\n");
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines.at(-1).trim()) lines.pop();

    const continuationIndents = lines.slice(1)
      .filter((line) => line.trim())
      .map((line) => line.match(/^\s*/)[0].length)
      .filter((indent) => indent > 0);
    const baseIndent = continuationIndents.length ? Math.min(...continuationIndents) : 0;

    lines = lines.map((line, index) => {
      if (!line.trim()) return "";
      if (index === 0) return line.trimStart();
      const indent = line.match(/^\s*/)[0].length;
      return line.slice(Math.min(indent, baseIndent));
    });

    const compact = [];
    for (const line of lines) {
      const previous = compact.at(-1) || "";
      if (line && (/\/\/\s*(?:=)?\s*$/.test(previous.trimEnd()) || (previous.includes("//") && line.trim().startsWith("(")))) {
        compact[compact.length - 1] = `${previous.trimEnd()} ${line.trim()}`;
      } else if (!(line === "" && compact.at(-1) === "")) {
        compact.push(line);
      }
    }

    const readable = compact.filter((line, index) => {
      if (line !== "") return true;
      const nextLine = compact.slice(index + 1).find((candidate) => candidate !== "") || "";
      return nextLine.trimStart().startsWith("//") && index > 0;
    });
    return `${open}${readable.join("\n").trim()}${close}`;
  });
}

function buildLessonToc(html) {
  const headings = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<a class="heading-link"/g)]
    .map((match) => ({ id: match[1], title: plainText(match[2]) }));
  if (headings.length < 2) return "";
  return `<nav class="lesson-toc" aria-labelledby="lesson-toc-title"><p id="lesson-toc-title">Op deze pagina</p><ol>${headings.map((heading) => `<li><a href="#${heading.id}">${escapeHtml(heading.title)}</a></li>`).join("")}</ol></nav>`;
}

function nav(course, current, prefix) {
  const weeks = { "html-css": htmlWeeks, javascript: jsWeeks, tailwind: tailwindWeeks.map((_, i) => i + 1) };
  const items = (weeks[course] || []).map((week) => [`week-${week}.html`, `Week ${week}`, week]);
  const links = [["index.html", "Overzicht", null], ...items]
    .map(([href, label, id]) => `<li><a href="${href}"${current === id ? ' aria-current="page"' : ""}>${label}</a></li>`).join("");
  return `<ul>${links}<li class="nav-courses"><a href="${prefix}index.html">Alle cursussen</a></li></ul>`;
}

function template({ title, courseName, course, content, current = null, depth = 1, bodyClass = "" }) {
  const prefix = "../".repeat(depth);
  const styleVersion = course === "tailwind" ? "20261214-2" : "20261030-4";
  const localPrefix = "../".repeat(Math.max(0, depth - 1));
  const phpPeriod = String(current).startsWith("4-") ? 4 : 3;
  const phpWeekLinks = phpWeeks.map((week) => `<li><a href="${localPrefix}periode-${phpPeriod}/week-${String(week).padStart(2, "0")}.html"${current === `${phpPeriod}-${week}` ? ' aria-current="page"' : ""}>Week ${week}</a></li>`).join("");
  const navHtml = course === "portal"
    ? `<ul><li><a href="html-css/index.html">HTML &amp; CSS</a></li><li><a href="javascript/index.html">JavaScript</a></li><li><a href="php/index.html">PHP</a></li><li><a href="tailwind/index.html">Tailwind</a></li></ul>`
    : course === "php"
    ? `<ul><li><a href="${localPrefix}index.html"${current === null ? ' aria-current="page"' : ""}>Overzicht</a></li>${current === null ? `<li><a href="#periode-3">Periode 3</a></li><li><a href="#periode-4">Periode 4</a></li>` : phpWeekLinks}<li class="nav-courses"><a href="${prefix}index.html">Alle cursussen</a></li></ul>`
    : nav(course, current, prefix);
  const document = `<!doctype html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${escapeHtml(title)} uit de ${escapeHtml(courseName)} cheatsheet."><meta name="theme-color" content="#e8f2eb">
<title>${escapeHtml(title)} | ${escapeHtml(courseName)} Cheatsheet</title>
<link rel="stylesheet" href="${prefix}assets/css/styles.css?v=${styleVersion}">
<script src="${prefix}assets/js/search-index.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/prism.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-markup.min.js" defer></script><script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-css.min.js" defer></script><script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-javascript.min.js" defer></script><script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-sql.min.js" defer></script><script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-markup-templating.min.js" defer></script><script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-php.min.js" defer></script>
<script src="${prefix}assets/js/main.js" defer></script></head>
<body class="${bodyClass}" data-root="${prefix}"><a class="skip-link" href="#main-content">Ga direct naar de inhoud</a>
<header class="site-header"><div class="brand-row container"><a class="brand" href="${prefix}index.html">casscodes<span aria-hidden="true">*</span></a><p class="course-label">Cursus <strong>${courseName}</strong></p><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="week-navigation">Menu</button></div><div class="site-search container" role="search"><label class="visually-hidden" for="site-search-input">Zoek in alle cheatsheets</label><div class="search-box"><span class="search-icon" aria-hidden="true"></span><input id="site-search-input" type="search" placeholder="Zoek een term..." autocomplete="off" aria-controls="search-results" aria-expanded="false"><span class="search-shortcut" aria-hidden="true">/</span><ul class="search-results" id="search-results" role="listbox" hidden></ul></div></div><nav class="week-nav" id="week-navigation" aria-label="Cheatsheet navigatie"><div class="container">${navHtml}</div></nav></header>
${content}<footer class="site-footer"><div class="site-footer__inner container"><div><a class="footer-brand" href="${prefix}index.html">casscodes*</a><p>Code helder uitgelegd.</p></div><nav><a href="${prefix}index.html">Alle cursussen</a> <span aria-hidden="true">·</span> <a href="https://casscodes.com">casscodes.com</a></nav></div></footer></body></html>`;
  return sanitizeSymbols(document);
}

function detailsCard({ number, title, description, topics, href, color }) {
  return `<details class="week-card card card--${color}"><summary><span class="week-card__number">${String(number).padStart(2, "0")}</span><span class="week-card__summary"><span class="eyebrow">Week ${number}</span><strong>${escapeHtml(title)}</strong><span class="week-card__topics">${topics.map(escapeHtml).join(" · ")}</span></span><span class="week-card__toggle" aria-hidden="true"></span></summary><div class="week-card__details"><p>${escapeHtml(description)}</p><ul class="tag-list">${topics.map((t) => `<li class="tag">${escapeHtml(t)}</li>`).join("")}</ul><a class="card-link" href="${href}">Bekijk week ${number} <span aria-hidden="true">-&gt;</span></a></div></details>`;
}

const courseMarks = { "html-css": ["html5", "css"], javascript: ["javascript"], php: ["php"], tailwind: ["tailwindcss"] };

function courseMark(course, prefix, large = false) {
  const marks = courseMarks[course];
  return '<span aria-hidden="true" style="display:inline-flex;align-items:center;gap:.3rem">' + marks.map((mark) => {
    const size = marks.length > 1 ? (large ? 43 : 27) : mark === "javascript" ? (large ? 54 : 32) : (large ? 76 : 49);
    return `<img src="${prefix}assets/logos/${mark}.svg" alt="" width="${size}" height="${size}">`;
  }).join("") + '</span>';
}

function courseHome({ course, courseName, eyebrow, intro, cards, startHref }) {
  const content = `<main id="main-content"><section class="home-hero"><div class="container home-hero__grid"><div class="home-hero__content"><p class="eyebrow">${eyebrow}</p><h1>${courseName}<br><span>Cheatsheet</span></h1><p class="hero-copy">${intro}</p><a class="button" href="${startHref}">Begin bij de eerste week <span aria-hidden="true">-&gt;</span></a></div><div class="hero-art" aria-hidden="true"><span class="code-sticker">${courseMark(course, "../", true)}</span></div></div></section><section class="week-overview section section--white"><div class="container"><div class="section-heading"><p class="eyebrow">Alle lesstof bij elkaar</p><h2>Kies je week</h2><p>Open een kaart om te zien welke onderwerpen je die week kunt opzoeken.</p></div><div class="card-grid">${cards}</div></div></section></main>`;
  fs.writeFileSync(path.join(root, course, "index.html"), template({ title: "Overzicht", courseName, course, content, bodyClass: "home-page", depth: 1 }));
}

function lessonContent({ courseName, course, week, title, html, hrefBack, current, depth = 1, label = `Week ${week}` }) {
  const localPrefix = depth === 1 ? "" : "../".repeat(depth - 1);
  html = sanitizeSymbols(html);
  const isCompactLesson = ["javascript", "tailwind"].includes(course);
  const toc = isCompactLesson ? buildLessonToc(html) : "";
  const content = `<main id="main-content"><div class="container"><nav class="breadcrumb"><a href="${localPrefix}${hrefBack}">Overzicht</a><span aria-hidden="true">/</span><span>${label}</span></nav></div><header class="lesson-hero"><div class="container"><p class="eyebrow">${label}</p><h1>${escapeHtml(title)}</h1></div></header><article class="lesson-content container">${toc}${html}</article></main>`;
  const bodyClass = ["week-page", isCompactLesson && "lesson-page--compact", course === "tailwind" && "lesson-page--tailwind"].filter(Boolean).join(" ");
  return template({ title: `${label} - ${title}`, courseName, course, content, current, depth, bodyClass });
}

function buildPortal() {
  const cards = [
    ["HTML & CSS", "Bouw webpagina’s en geef ze vorm met CSS.", "html-css/index.html", "html-css", "mint", "Periode 1 · week 2 t/m 7"],
    ["JavaScript", "Maak webpagina’s interactief met logica, events en timers.", "javascript/index.html", "javascript", "lavender", "Periode 2 · week 1 t/m 8"],
    ["PHP", "Werk server-side met formulieren, databases, CRUD en login.", "php/index.html", "php", "sky", "Periode 3 en 4"],
    ["Tailwind", "Bouw interfaces met de utilities van Tailwind CSS v4.", "tailwind/index.html", "tailwind", "butter", "Jaar 2 · week 1 t/m 9"],
  ].map(([title, text, href, icon, color, meta]) => `<a class="course-card card card--${color}" href="${href}"><span class="course-card__icon">${courseMark(icon, "")}</span><p class="eyebrow">${meta}</p><h2>${title}</h2><p>${text}</p><span class="card-link">Open cheatsheet <span aria-hidden="true">-&gt;</span></span></a>`).join("");
  const content = `<main id="main-content"><section class="portal-hero"><div class="container"><p class="eyebrow">Software Development · Naslagwerk</p><h1>Kies je<br><span>cheatsheet</span></h1><p>Zoek uitleg en codevoorbeelden terug voor HTML &amp; CSS, JavaScript en PHP.</p></div></section><section class="section section--white"><div class="container portal-grid">${cards}</div></section></main>`;
  fs.writeFileSync(path.join(root, "index.html"), template({ title: "Cheatsheets", courseName: "Alle cheatsheets", course: "portal", content, depth: 0, bodyClass: "portal-page" }));
}

function buildHtmlCss() {
  ensureDir("html-css");
  const home = fs.readFileSync(path.join(root, "content/home.md"), "utf8");
  const cards = [...home.matchAll(/### Week (\d+) - ([^\n]+)\s+([\s\S]*?)(?=\n### Week|\n## Zo gebruik)/g)].map((m, i) => {
    const topics = (m[3].match(/\*\*Onderwerpen:\*\* ([^\n]+)/)?.[1] || "").split(", ").filter(Boolean).slice(0, 4);
    return detailsCard({ number: +m[1], title: m[2], description: m[3].split(/\n\n/)[0].trim(), topics, href: `week-${m[1]}.html`, color: weekColor(+m[1]) });
  }).join("");
  courseHome({ course: "html-css", courseName: "HTML &amp; CSS", eyebrow: "Programmeren P1 · Naslagwerk", intro: "Alles wat je per week nodig hebt om HTML en CSS terug te zoeken, met korte uitleg en duidelijke codevoorbeelden.", cards, startHref: "week-2.html" });
  for (const week of htmlWeeks) {
    const source = fs.readFileSync(path.join(root, `content/week-${week}.md`), "utf8");
    const title = source.split("\n")[0].replace(/^# Week \d+ - /, "").trim();
    const start = source.indexOf("## Introductie");
    const html = addHeadingLinks(marked.parse(source.slice(start)).replaceAll('href="../index.html"', 'href="index.html"'));
    fs.writeFileSync(path.join(root, `html-css/week-${week}.html`), lessonContent({ courseName: "HTML &amp; CSS", course: "html-css", week, title, html, hrefBack: "index.html", current: week }));
    addSearch("HTML & CSS", `Week ${week}`, title, `html-css/week-${week}.html`, html);
  }
}

function buildJavascript() {
  ensureDir("javascript");
  const cards = jsMeta.map(([title, description, topics], i) => detailsCard({ number: i + 1, title, description, topics, href: `week-${i + 1}.html`, color: weekColor(i + 1) })).join("");
  courseHome({ course: "javascript", courseName: "JavaScript", eyebrow: "Programmeren P2 · Naslagwerk", intro: "Van variabelen en functies tot events, arrays en timers. Gebruik deze pagina’s om JavaScript snel terug te zoeken.", cards, startHref: "week-1.html" });
  jsWeeks.forEach((week) => {
    const legacyPath = path.join(root, `old_content/JavaScript-Cheatsheet-main/pages/week${week}.html`);
    const currentPath = path.join(root, `javascript/week-${week}.html`);
    const sourceHtml = fs.existsSync(legacyPath)
      ? normalizeLegacyContent(extractClassInner(fs.readFileSync(legacyPath, "utf8"), "content"), "javascript")
      : extractArticleInner(fs.readFileSync(currentPath, "utf8"), "lesson-content");
    const html = normalizeCodeBlocks(sourceHtml.replace(/<nav class="lesson-toc"[\s\S]*?<\/nav>/, ""));
    const title = jsMeta[week - 1][0];
    fs.writeFileSync(path.join(root, `javascript/week-${week}.html`), lessonContent({ courseName: "JavaScript", course: "javascript", week, title, html, hrefBack: "index.html", current: week }));
    addSearch("JavaScript", `Week ${week}`, title, `javascript/week-${week}.html`, html);
  });
}

function buildPhp() {
  ensureDir("php/periode-3"); ensureDir("php/periode-4");
  const periodSections = [3, 4].map((period) => {
    const cards = phpMeta[period].map((title, index) => {
      const week = index + 1;
      const descriptions = period === 3
        ? ["PHP, server-side code, variabelen en output.", "Werk overzichtelijk met bestanden en includes.", "Maak verbinding met een database en lees gegevens.", "Verwerk gegevens uit GET- en POST-formulieren.", "Controleer invoer veilig op de server.", "Voeg gegevens toe en stuur daarna door.", "Bewaar meldingen en gegevens met sessions.", "Herhaal en combineer de onderdelen uit periode 3."]
        : ["Haal één item op en vul een bewerkformulier.", "Pas bestaande gegevens aan met UPDATE.", "Verwijder gegevens veilig uit de database.", "Breng Create, Read, Update en Delete samen.", "Maak accounts aan en sla wachtwoorden veilig op.", "Controleer inloggegevens en start een session.", "Toon loginstatus en bescherm pagina’s.", "Pas het menu aan op basis van de ingelogde gebruiker."];
      return detailsCard({ number: week, title, description: descriptions[index], topics: title.split(/\s+&\s+|\s+/).filter((word) => word.length > 3).slice(0, 3), href: `periode-${period}/week-${String(week).padStart(2, "0")}.html`, color: weekColor(week) });
    }).join("");
    return `<section class="section php-period${period === 3 ? " section--white" : ""}" id="periode-${period}"><div class="container"><div class="section-heading"><p class="eyebrow">Periode ${period}</p><h2>${period === 3 ? "PHP-basis, Create & Read" : "CRUD, login & sessions"}</h2><p>${period === 3 ? "Van de basis van PHP tot formulieren, databases en gegevens toevoegen." : "Van gegevens aanpassen en verwijderen tot accounts en beveiligde pagina’s."}</p></div><div class="card-grid">${cards}</div></div></section>`;
  }).join("");
  const content = `<main id="main-content"><section class="home-hero"><div class="container home-hero__grid"><div><p class="eyebrow">Eerstejaars Software Development</p><h1>PHP<br><span>Cheatsheet</span></h1><p class="hero-copy">Praktische uitleg over server-side code, databases, formulieren, CRUD en inloggen.</p><a class="button" href="#periode-3">Bekijk alle weken <span aria-hidden="true">v</span></a></div><div class="hero-art" aria-hidden="true"><span class="code-sticker">${courseMark("php", "../", true)}</span></div></div></section>${periodSections}</main>`;
  fs.writeFileSync(path.join(root, "php/index.html"), template({ title: "Overzicht", courseName: "PHP", course: "php", content, depth: 1, bodyClass: "home-page" }));
  [3, 4].forEach((period) => phpWeeks.forEach((week) => {
    const legacyPath = path.join(root, `old_content/PHP-cheatsheet-main/periode-${period}/week-${String(week).padStart(2, "0")}.html`);
    const title = phpMeta[period][week - 1];
    const target = `php/periode-${period}/week-${String(week).padStart(2, "0")}.html`;
    const html = fs.existsSync(legacyPath)
      ? normalizeLegacyContent(extractClassInner(fs.readFileSync(legacyPath, "utf8"), "content"), "php")
      : extractArticleInner(fs.readFileSync(path.join(root, target), "utf8"), "lesson-content");
    fs.writeFileSync(path.join(root, target), lessonContent({ courseName: "PHP", course: "php", week, title, html, hrefBack: "index.html", current: `${period}-${week}`, depth: 2, label: `Periode ${period} · Week ${week}` }));
    addSearch("PHP", `Periode ${period} · Week ${week}`, title, target, html);
  }));
}

function addSearch(course, week, title, url, html) {
  title = sanitizeSymbols(title);
  html = sanitizeSymbols(html);
  searchIndex.push({ title, week: `${course} · ${week}`, url, text: plainText(html) });
  [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<a class="heading-link"[\s\S]*?<\/h2>([\s\S]*?)(?=<h2|$)/g)].forEach((m) => searchIndex.push({ title: plainText(m[2]), week: `${course} · ${week}`, url: `${url}#${m[1]}`, text: plainText(m[3]) }));
}

const tailwindWeeks = [
  ["Beginnen met Tailwind CSS", "Play CDN, Vite en utilities opzoeken", ["CDN", "Vite", "Preflight"]],
  ["Knoppen met een duidelijke rol", "Kies kleur, vorm en ruimte per actie", ["kleur", "padding", "rand"]],
  ["Kaarten en visuele hiërarchie", "Groepeer tekst en beeld", ["typografie", "margin", "schaduw"]],
  ["Onderdelen uitlijnen met Flexbox", "Combineer groepen en een voortgangsbalk", ["flex", "gap", "voortgang"]],
  ["Flexibele afmetingen en afbeeldingen", "Laat items groeien en doorlopen", ["flex-wrap", "min-width", "object-cover"]],
  ["Navigatie voor mobiel en desktop", "Verander indeling en zichtbaarheid per schermbreedte", ["breakpoints", "hidden", "ankerlinks"]],
  ["Formulieren en interactieve toestanden", "Maak focus, hover en disabled herkenbaar", ["focus-visible", "disabled", "transitie"]],
  ["Licht en donker thema", "Volg de systeemvoorkeur met dark mode", ["dark:", "contrast", "thema"]],
  ["Ontwerpkeuzes combineren en testen", "Gebruik de belangrijkste bouwstenen samen", ["Flexbox", "responsive", "focus"]],
];

function styleTailwindSections(html) {
  const panels = {
    "zelf-controleren": ["practice", '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'],
    "handige-documentatie": ["resources", '<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1v15"/>'],
    "veelgemaakte-fouten": ["warning", '<path d="M12 3 2 21h20L12 3Zm0 6v5m0 3v1"/>'],
  };
  return html.split(/(?=<h2 id=")/).map((section) => {
    const id = section.match(/^<h2 id="([^"]+)">/)?.[1];
    if (!Object.hasOwn(panels, id)) return section;
    const [type, icon] = panels[id];
    const headingIcon = `<svg class="lesson-panel__icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`;
    let body = section.replace(/^<h2[^>]*>/, (heading) => heading + headingIcon);
    if (type === "practice") body = body.replace("<ul>", '<ol role="list">').replace("</ul>", "</ol>");
    return `<section class="lesson-panel lesson-panel--${type}" aria-labelledby="${id}">${body}</section>`;
  }).join("");
}

function buildTailwind() {
  const course = "tailwind";
  const courseName = "Tailwind";
  ensureDir(course);
  const cards = tailwindWeeks.map(([title, description, topics], i) => detailsCard({
    number: i + 1, title, description, topics, href: `week-${i + 1}.html`,
    color: i === 8 ? "final" : weekColor(i + 1),
  })).join("");
  courseHome({ course, courseName, eyebrow: "Software Development · Jaar 2",
    intro: "Van je eerste utility tot een interface die werkt op mobiel en desktop.",
    cards, startHref: "week-1.html",
  });

  tailwindWeeks.forEach(([title], index) => {
    const week = index + 1;
    const filename = `week-${week}.html`;
    const markdown = fs.readFileSync(path.join(root, "content", course, `week-${week}.md`), "utf8");
    const html = addHeadingLinks(marked.parse(markdown));
    fs.writeFileSync(path.join(root, course, filename), lessonContent({
      course, courseName, week, title, html: styleTailwindSections(html), current: week, hrefBack: "index.html",
    }));
    addSearch(courseName, `Week ${week}`, title, `${course}/${filename}`, html);
  });
}

buildPortal(); buildHtmlCss(); buildJavascript(); buildPhp(); buildTailwind();
fs.writeFileSync(path.join(root, "assets/js/search-index.js"), `window.SEARCH_INDEX = ${JSON.stringify(searchIndex)};\n`);
console.log("Gebouwd: portal, 4 cursusoverzichten en 39 lespagina's.");
