/**
 * Rebuild the static PDFs from the same local JSON used for the chapter pages.
 * Run from the frontend root with Playwright available on NODE_PATH and Chromium
 * installed, or set CHROME_PATH to a local Chrome executable. No network access.
 * Pass one or more slugs to rebuild just those documents.
 */
const { chromium } = require("playwright");
const fs = require("node:fs/promises");
const path = require("node:path");

function escapeText(s) {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function content(chapter, grade) {
  const t = escapeText;
  const hindi = chapter.language === "hi-IN";
  const h = (en, hi) => hindi ? hi : en;
  return `<!DOCTYPE html><html lang="${h("en-IN","hi")}"><meta charset="utf-8">
  <title>${t(chapter.title)} | Class ${grade} | Notes &amp; Papers</title>
  <style>
    @page { size:A4; margin:16mm 17mm 19mm; }
    body { font: 12pt/1.48 Arial, "Nirmala UI", sans-serif; color:#182329; margin:0; overflow-wrap:anywhere; }
    header { border-top:5px solid #efb710; padding-top:8pt; font-weight:bold; letter-spacing:.5pt; }
    h1 { font-size:22pt; line-height:1.25; margin:11pt 0 4pt; }
    h2 { font-size:14pt; color:#193f57; margin:13pt 0 5pt; }
    h1,h2,h3 { break-after:avoid; }
    h3 { font-size:12pt; margin:9pt 0 4pt; }
    p { margin:3pt 0 7pt; orphans:2; widows:2; white-space:pre-line; }
    aside { background:#fff6d8; padding:9pt; margin:10pt 0; }
    article { break-inside:avoid; }
    footer { font-size:9.5pt; margin-top:15pt; border-top:1px solid #a3b0ba; padding-top:6pt; color:#415763; }
    a { color:inherit; }
  </style><body>
  <header>NOTES &amp; PAPERS &nbsp; / &nbsp; Class ${grade} &nbsp; / &nbsp; ${t(chapter.subject.replaceAll("-"," ").toUpperCase())}</header>
  <h1>${t(chapter.title)}</h1><aside>${t(chapter.description)}</aside>
  ${chapter.sections.map(s=>`<h2>${t(s.heading)}</h2><p>${t(s.body)}</p>`).join("")}
  <h2>${h("Check your understanding","अभ्यास के प्रश्न")}</h2>
  ${chapter.practice.map((x,i)=>`<article><h3>${i+1}. ${t(x.q)}</h3><p>${t(x.a)}</p></article>`).join("")}
  <footer><a href="https://notesandpapers.in/notes/${chapter.slug}">Notes &amp; Papers</a>
    · ${h("AI-assisted revision notes","एआई की मदद से तैयार नोट्स")} · ${t(chapter.dateModified)}<br>
    ${h("Earlier edition reference","पुराने संस्करण का संदर्भ")} · <a href="${t(chapter.previousSourceUrl)}">Nextoper</a>
  </footer></body></html>`;
}

async function main() {
  const slugs = new Set(process.argv.slice(2));
  const queue = [];
  for (const grade of [9, 10, 11, 12]) {
    const chapters = JSON.parse(await fs.readFile(`src/content/school-notes/class-${grade}.json`, "utf8"));
    for (const chapter of chapters) {
      if (slugs.size && !slugs.has(chapter.slug)) continue;
      if (!/^[a-z0-9-]+$/.test(chapter.slug) || !chapter.practice?.length || !chapter.sections.every(s => s.body)) {
        throw Error(`Invalid lesson ${chapter.slug}`);
      }
      queue.push({ chapter, grade });
    }
  }
  if (!queue.length || (slugs.size && slugs.size !== queue.length)) throw Error("Unknown chapter slug");
  const folder = path.resolve("public/revision");
  await fs.mkdir(folder, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    const page = await browser.newPage();
    await page.route("**/*", route => route.abort());
    for (const { chapter, grade } of queue) {
      await page.setContent(content(chapter, grade));
      await page.pdf({
        path: path.join(folder, chapter.slug + ".pdf"), printBackground: true, preferCSSPageSize: true,
        displayHeaderFooter: true, headerTemplate: "<span></span>", tagged: true,
        footerTemplate: '<div style="font:10px Arial; color:#465763; width:100%; text-align:center">notesandpapers.in &nbsp; / &nbsp; <span class="pageNumber"></span> · <span class="totalPages"></span></div>',
      });
    }
    console.log(`Built ${queue.length} revision PDFs`);
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
