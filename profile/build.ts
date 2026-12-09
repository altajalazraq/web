// Builds the TAGCO A4 company profile as HTML, from the same data as the website.
// Run:  npx tsx profile/build.ts            (digital A4)
//       npx tsx profile/build.ts --print    (A4 with 3 mm bleed for the printer)
// Then render to PDF with: node profile/render.cjs [--print]

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../lib/site";
import { projects, type Project } from "../lib/projects";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const print = process.argv.includes("--print");
const bleed = print ? 3 : 0; // mm

const img = (p: string) => "file://" + resolve(root, "public" + p);
const font = (w: number) =>
  "file://" + resolve(root, `node_modules/@fontsource/dm-sans/files/dm-sans-latin-${w}-normal.woff2`);
const monogram = readFileSync(resolve(here, "monogram.svg"), "utf8");
const wordmark = readFileSync(resolve(here, "wordmark.svg"), "utf8").replace('fill="#fff"', 'fill="currentColor"');

// ---------- pages ----------

let pageNo = 0;
type Page = { html: string; dark?: boolean; folio?: string };

function cover(): Page {
  return {
    dark: true,
    html: `
    <div class="bleed-img" style="background-image:url(${img("/banners/home.jpg")});background-position:62% 50%"></div>
    <div class="bleed-img cover-shade"></div>
    <div class="safe cover">
      <header class="cover-top">
        <div class="brand">${monogram}<span class="wm">${wordmark}</span></div>
        <span class="pill pill-light">Company profile ${new Date().getFullYear()}</span>
      </header>
      <div>
        <h1 class="display">Built with Expertise.<br><span class="steel">Defined by Quality.</span></h1>
        <p class="cover-sub">General contracting for government and private clients across Saudi Arabia.</p>
        <footer class="cover-foot">
          <div>
            <div class="legal">${site.name}</div>
            <div class="ar" lang="ar" dir="rtl">${site.nameAr}</div>
          </div>
          <div class="right">${site.url.replace("https://www.", "")}<br>CR ${site.cr}</div>
        </footer>
      </div>
    </div>`,
  };
}

function projectPage(p: Project, index: number): Page {
  const facts: [string, string][] = [
    ["Client", p.client],
    ["Location", p.location],
    ["Completed", p.completed],
    ["Our role", p.role],
    ["Area", p.area],
    ["Duration", p.duration],
  ];
  const extra = [2, 3].filter((n) => n <= p.images);
  return {
    folio: "Projects",
    html: `
    <div class="proj-hero" style="background-image:url(${img(`/projects/${p.slug}/1.jpg`)})"></div>
    <div class="safe proj">
      <div class="proj-head">
        <div class="tags"><span class="pill">${p.sector}</span><span class="pill">${p.status}</span><span class="pill">${p.year}</span></div>
        <span class="count">Project ${index + 1} of ${projects.length}</span>
      </div>
      <h2 class="h2">${p.title}</h2>
      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      <div class="proj-body">
        <div class="copy">${p.summary.map((s) => `<p>${s}</p>`).join("")}
          <div class="tags small">${p.tags.map((t) => `<span class="pill">${t}</span>`).join("")}</div>
        </div>
        <div class="thumbs">${extra.map((n) => `<div style="background-image:url(${img(`/projects/${p.slug}/${n}.jpg`)})"></div>`).join("")}</div>
      </div>
    </div>`,
  };
}

// Sample set for approval. The full 20-page sequence replaces this.
const pages: Page[] = [cover(), projectPage(projects[0], 0)];

// ---------- document ----------

const css = `
@font-face{font-family:DM;src:url(${font(400)});font-weight:400}
@font-face{font-family:DM;src:url(${font(500)});font-weight:500}
@font-face{font-family:DM;src:url(${font(600)});font-weight:600}
@font-face{font-family:PlexAr;src:url(${"file://" + resolve(root, "node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-400-normal.woff2")});font-weight:400}
:root{--navy:#08335D;--deep:#04213d;--steel:#ACB7C8;--slate:#99A7BD;--ink:#13202f;--muted:#5b6676;--line:#e3e7ed;--surface:#f4f6f9;--b:${bleed}mm;--m:16mm}
@page{size:${210 + bleed * 2}mm ${297 + bleed * 2}mm;margin:0}
*{margin:0;padding:0;box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:DM,sans-serif;color:var(--ink);font-size:9.5pt;line-height:1.55;letter-spacing:-.005em}
.page{position:relative;width:calc(210mm + var(--b)*2);height:calc(297mm + var(--b)*2);overflow:hidden;page-break-after:always;background:#fff}
.page.dark{background:var(--deep);color:#fff}
.safe{position:absolute;inset:calc(var(--b) + var(--m))}
.bleed-img{position:absolute;inset:0;background-size:cover}
.steel{color:var(--steel)}
.pill{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:1.2mm 3.4mm;font-size:7.5pt;font-weight:500;color:var(--navy);line-height:1.2}
.pill-light{border-color:rgba(255,255,255,.35);color:#fff}
.tags{display:flex;flex-wrap:wrap;gap:1.6mm}
.ar{font-family:PlexAr,sans-serif}

/* cover */
.cover-shade{background:linear-gradient(180deg,rgba(4,33,61,.55) 0%,rgba(4,33,61,.15) 30%,rgba(4,33,61,.55) 55%,#04213d 88%)}
.cover{display:flex;flex-direction:column;justify-content:space-between}
.cover-top{display:flex;justify-content:space-between;align-items:center}
.brand{display:flex;align-items:center;gap:3.2mm;color:#fff}
.brand svg{height:11mm;width:auto}.brand .wm svg{height:7.4mm}
.display{font-weight:500;font-size:44pt;line-height:1.02;letter-spacing:-.035em}
.cover-sub{margin-top:6mm;font-size:12pt;color:rgba(255,255,255,.78);max-width:120mm}
.cover-foot{margin-top:18mm;padding-top:5mm;border-top:1px solid rgba(255,255,255,.22);display:flex;justify-content:space-between;align-items:flex-end;font-size:8.5pt;color:rgba(255,255,255,.75)}
.cover-foot .legal{color:#fff;font-weight:500;font-size:9.5pt}.cover-foot .ar{margin-top:1mm}
.right{text-align:right}

/* folio */
.folio{position:absolute;left:calc(var(--b) + var(--m));right:calc(var(--b) + var(--m));bottom:calc(var(--b) + 9mm);display:flex;justify-content:space-between;align-items:center;font-size:7.5pt;color:var(--muted)}
.folio .wm svg{height:3.6mm;width:auto;color:var(--navy)}
.folio .n{font-weight:500;color:var(--navy)}

/* project */
.proj-hero{position:absolute;left:0;right:0;top:0;height:calc(128mm + var(--b));background-size:cover;background-position:center}
.proj{top:calc(var(--b) + 128mm + 9mm);bottom:calc(var(--b) + 20mm)}
.proj-head{display:flex;justify-content:space-between;align-items:center}
.count{font-size:7.5pt;color:var(--muted)}
.h2{margin-top:5mm;font-weight:500;font-size:22pt;line-height:1.1;letter-spacing:-.025em;color:var(--navy);max-width:150mm}
.facts{margin-top:7mm;display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line);border-left:1px solid var(--line)}
.facts div{padding:2.6mm 3.4mm;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}
.facts dt{font-size:7pt;color:var(--muted)}.facts dd{font-weight:500;color:var(--ink);margin-top:.4mm}
.proj-body{margin-top:7mm;display:grid;grid-template-columns:1fr 52mm;gap:8mm}
.copy p+p{margin-top:3mm}.copy p{color:#2b3747}
.tags.small{margin-top:5mm}
.thumbs{display:grid;grid-template-rows:1fr 1fr;gap:3mm}
.thumbs div{border-radius:2.4mm;background-size:cover;background-position:center;min-height:30mm}
`;

const body = pages
  .map((p) => {
    pageNo++;
    const folio = p.folio
      ? `<div class="folio"><span class="wm">${wordmark}</span><span>${p.folio}</span><span class="n">${String(pageNo).padStart(2, "0")}</span></div>`
      : "";
    return `<section class="page${p.dark ? " dark" : ""}">${p.html}${folio}</section>`;
  })
  .join("\n");

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${site.shortName} Company Profile</title><style>${css}</style></head><body>${body}</body></html>`;

mkdirSync(resolve(here, "out"), { recursive: true });
const out = resolve(here, `out/profile${print ? "-print" : ""}.html`);
writeFileSync(out, html);
console.log("Wrote", out, `(${pages.length} pages)`);
