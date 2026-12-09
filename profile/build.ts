// Builds the TAGCO A4 company profile (20 pages) as HTML, from the same data as the website.
//   npm run profile         digital A4  -> profile/out/TAGCO-Company-Profile.pdf
//   npm run profile:print   A4 + 3 mm bleed for the printer -> profile/out/TAGCO-Company-Profile-print.pdf
// Content comes from lib/site.ts, lib/company.ts, lib/services.ts and lib/projects.ts.
// Keep the page count a multiple of 4 so it prints as a saddle-stitched booklet.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";
import { site, whatsappLink, emailAddress } from "../lib/site";
import { projects, projectsForService, type Project } from "../lib/projects";
import { services, sectors, type Service } from "../lib/services";
import { vision, mission, values, steps, whyItems, hse } from "../lib/company";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const print = process.argv.includes("--print");
const bleed = print ? 3 : 0; // mm

const img = (p: string) => "file://" + resolve(root, "public" + p);
const font = (w: number) =>
  "file://" + resolve(root, `node_modules/@fontsource/dm-sans/files/dm-sans-latin-${w}-normal.woff2`);
const plexAr = "file://" + resolve(root, "node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-400-normal.woff2");
const monogram = readFileSync(resolve(here, "monogram.svg"), "utf8");
const monoNavy = monogram.replace(/#FFFFFF/g, "#08335D");
const wordmark = readFileSync(resolve(here, "wordmark.svg"), "utf8").replace('fill="#fff"', 'fill="currentColor"');
const pad = (n: number) => String(n).padStart(2, "0");
const year = new Date().getFullYear();

// ---------- page plan (numbers feed the contents page) ----------

const P = {
  welcome: 2,
  about: 3,
  values: 4,
  services: 5,
  serviceDetail: 6,
  process: 8,
  why: 9,
  sectors: 10,
  projects: 11,
  firstProject: 12,
  clients: 18,
  contact: 19,
};

type Page = { html: string; dark?: boolean; folio?: string; cls?: string };

const band = (src: string, h: number, pos = "center", shade = "") =>
  `<div class="band" style="height:calc(${h}mm + var(--b));background-image:${shade ? shade + "," : ""}url(${img(src)});background-position:${pos}"></div>`;

const tag = (t: string, light = false) => `<span class="pill${light ? " pill-light" : ""}">${t}</span>`;


// ---------- pages ----------

function cover(): Page {
  return {
    dark: true,
    html: `
    <div class="bleed-img" style="background-image:url(${img("/banners/home.jpg")});background-position:62% 50%"></div>
    <div class="bleed-img cover-shade"></div>
    <div class="safe cover">
      <header class="cover-top">
        <div class="brand">${monogram}<span class="wm">${wordmark}</span></div>
        ${tag(`Company profile ${year}`, true)}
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

function welcome(): Page {
  const contents: [string, number][] = [
    ["About TAGCO", P.about],
    ["Vision, mission and values", P.values],
    ["Services", P.services],
    ["How we work", P.process],
    ["Why TAGCO", P.why],
    ["Sectors", P.sectors],
    ["Projects", P.projects],
    ["Clients and registration", P.clients],
    ["Contact", P.contact],
  ];
  return {
    folio: "Welcome",
    html: `
    <div class="safe content">
      <div class="brand navy">${monoNavy}<span class="wm">${wordmark}</span></div>
      <div class="welcome-grid">
        <div>
          ${tag("Welcome")}
          <h2 class="h1 mt6">A contractor you can hand the whole job to, from the first excavation to the final inspection.</h2>
          <p class="lead mt6">${site.description}</p>
          <p class="mt3">TAGCO delivers building, civil, MEP and fit-out works with in-house engineers and site teams. Every project runs on a clear programme, a documented safety plan and regular reporting to the client.</p>
        </div>
        <img class="welcome-ill" src="${img("/tagco-build.webp")}" alt="">
      </div>
      <div class="contents">
        <p class="label">Contents</p>
        <ol>${contents.map(([t, n]) => `<li><span>${t}</span><span class="n">${pad(n)}</span></li>`).join("")}</ol>
      </div>
    </div>`,
  };
}

function about(): Page {
  return {
    folio: "About",
    html: `
    ${band("/banners/about.jpg", 92, "center 40%")}
    <div class="below" style="top:calc(var(--b) + 92mm + 11mm)">
      ${tag("About us")}
      <h2 class="h1 mt5">A contractor built on doing what we said</h2>
      <p class="lead mt5">${site.name} (${site.shortName}) delivers building, fit-out and infrastructure projects for government, commercial and residential clients across the Kingdom.</p>
      <div class="about-grid">
        <div class="photo" style="background-image:url(${img("/team.jpg")})"></div>
        <div>
          <p class="label">Our story</p>
          <h3 class="h3 mt3">One accountable team from the first excavation to the final inspection</h3>
          <p class="mt4">TAGCO covers the full build, from civil and structural works to MEP, finishing and handover, with in-house engineers and site teams based in Riyadh.</p>
          <p class="mt3">We work with clients who need a project handed over on time, to specification and safely, and we back every claim with a named project or a number.</p>
          <dl class="mini mt6">
            <div><dt>Headquarters</dt><dd>Tuwaiq District, Riyadh</dd></div>
            <div><dt>Clients</dt><dd>Government and private</dd></div>
            <div><dt>Commercial registration</dt><dd>${site.cr}</dd></div>
          </dl>
        </div>
      </div>
    </div>`,
  };
}

function valuesPage(): Page {
  return {
    folio: "Vision, mission and values",
    html: `
    <div class="surface-top"></div>
    <div class="safe content">
      ${tag("Vision and mission")}
      <p class="label mt6">Our vision</p>
      <h2 class="statement mt2">${vision}</h2>
      <div class="vm">
        <p class="label">Our mission</p>
        <p>${mission}</p>
      </div>
      <div class="values-head">
        ${tag("Values")}
        <h2 class="h2 mt5">How we work on every site</h2>
      </div>
      <ul class="values">
        ${values.map((v) => `<li><p class="vt">${v.title}</p><p class="vx">${v.text}</p></li>`).join("")}
        <li class="ill"><img src="${img("/tagco-build.webp")}" alt=""></li>
      </ul>
    </div>`,
  };
}

function servicesOverview(): Page {
  return {
    dark: true,
    folio: "Services",
    html: `
    ${band("/banners/services.jpg", 120, "center", "linear-gradient(180deg,rgba(4,33,61,.25) 0%,rgba(4,33,61,.45) 55%,#04213d 100%)")}
    <div class="safe content">
      ${tag("Services", true)}
      <div style="height:62mm"></div>
      <h2 class="h1">What we build</h2>
      <p class="lead light mt4">Six services, delivered by one team. Each is described in detail over the next two pages.</p>
      <ol class="svc-list">
        ${services
          .map(
            (s, i) => `<li><span class="num">${pad(i + 1)}</span><span class="st">${s.title}</span><span class="ss">${s.summary}</span><span class="pg">${pad(P.serviceDetail + Math.floor(i / 3))}</span></li>`,
          )
          .join("")}
      </ol>
    </div>`,
  };
}

function serviceDetail(list: Service[], offset: number): Page {
  return {
    folio: "Services",
    html: `
    <div class="safe content svc-detail">
      ${list
        .map((s, j) => {
          const related = projectsForService(s.slug);
          return `<article>
          <div class="photo" style="background-image:url(${img(s.image ?? "/banners/general.jpg")})"></div>
          <div>
            <span class="num-sm">${pad(offset + j + 1)}</span>
            <h3 class="h3 mt2">${s.title}</h3>
            <p class="mt2 muted">${s.summary}</p>
            <ul class="scope">${s.scope.map((x) => `<li>${x}</li>`).join("")}</ul>
            ${related.length ? `<p class="related"><span>Projects</span> ${related.map((p) => p.title).join(", ")}</p>` : ""}
          </div>
        </article>`;
        })
        .join("")}
    </div>`,
  };
}

function processPage(): Page {
  return {
    folio: "How we work",
    cls: "surface process-page",
    html: `
    <div class="safe content">
      ${tag("How we work")}
      <h2 class="h1 mt5">How a project runs</h2>
      <p class="lead mt5">From the first site visit to support after handover, every project follows the same four steps.</p>
      <ol class="steps">
        ${steps.map((s, i) => `<li><span class="dot">${i + 1}</span><div><p class="vt">${s.title}</p><p class="vx">${s.text}</p></div></li>`).join("")}
      </ol>
      <div class="hse">
        <div>${tag("Safety and quality", true)}<h3 class="h3 mt4">Safe sites and documented quality</h3></div>
        <p>${hse}</p>
      </div>
    </div>`,
  };
}

function why(): Page {
  return {
    folio: "Why TAGCO",
    cls: "why-page",
    html: `
    <div class="why-photo" style="background-image:url(${img("/why-tagco.jpg")})"></div>
    <div class="why">
      ${tag("Why TAGCO")}
      <h2 class="h1 mt5">Planned carefully, built properly, handed over on time</h2>
      <p class="lead mt5">Clients hand TAGCO the whole job because the basics are done properly on every site.</p>
      <ul class="why-list">
        ${whyItems.map((w, i) => `<li class="${i === 0 ? "on" : ""}"><p class="vt">${w.title}</p><p class="vx">${w.text}</p></li>`).join("")}
      </ul>
    </div>`,
  };
}

function sectorsPage(): Page {
  const stats: [string, string][] = [
    ["20+", "Projects across Saudi Arabia"],
    ["30,000+ m²", "Area delivered"],
    ["Riyadh", "Headquarters in Tuwaiq District"],
    ["Gov. and private", "Clients we build for"],
  ];
  return {
    dark: true,
    folio: "Sectors",
    html: `
    <div class="bleed-img" style="background-image:linear-gradient(180deg,rgba(4,33,61,.6) 0%,rgba(4,33,61,.82) 45%,#04213d 80%),url(${img("/banners/projects.jpg")});background-position:center top;background-size:auto 60%,auto 60%;background-repeat:no-repeat"></div>
    <div class="safe content">
      ${tag("Sectors", true)}
      <div style="height:70mm"></div>
      <h2 class="h1">Who we build for</h2>
      <ul class="sector-pills">${sectors.map((s) => `<li>${s}</li>`).join("")}</ul>
      <dl class="stats">${stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    </div>`,
  };
}

function projectsOverview(): Page {
  return {
    folio: "Projects",
    html: `
    ${band("/banners/projects.jpg", 88, "center 45%")}
    <div class="below" style="top:calc(var(--b) + 88mm + 11mm)">
      ${tag("Projects")}
      <h2 class="h1 mt5">Selected projects</h2>
      <p class="lead mt5">Civil, structural, fit-out and renovation works for Saudi Aramco facilities, King Khalid International Airport and private clients in Riyadh and Dhahran.</p>
      <table class="ptable">
        <thead><tr><th>Project</th><th>Client</th><th>Year</th><th>Area</th><th class="r">Page</th></tr></thead>
        <tbody>${projects
          .map(
            (p, i) => `<tr><td><b>${p.title}</b><span>${p.location} · ${p.sector}</span></td><td>${p.client}</td><td>${p.year}</td><td>${p.area}</td><td class="r n">${pad(P.firstProject + i)}</td></tr>`,
          )
          .join("")}</tbody>
      </table>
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
      <h2 class="h2 mt5">${p.title}</h2>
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

function clients(): Page {
  const contractors = [...new Set(projects.map((p) => p.client))];
  return {
    folio: "Clients and registration",
    cls: "folio-light",
    html: `
    <div class="safe content">
      ${tag("Clients")}
      <h2 class="h1 mt5">Who we have worked with</h2>
      <p class="lead mt5">TAGCO has delivered works for these main contractors, at Saudi Aramco facilities, King Khalid International Airport and private developments.</p>
      <div class="client-grid">
        <div>
          <p class="label">Main contractors</p>
          <ul class="client-list">${contractors
            .map((c) => {
              const n = projects.filter((p) => p.client === c).length;
              return `<li><span>${c}</span><span class="muted">${n} project${n > 1 ? "s" : ""}</span></li>`;
            })
            .join("")}</ul>
        </div>
        <div>
          <p class="label">Project sites</p>
          <ul class="client-list">${projects.map((p) => `<li><span>${p.title}</span><span class="muted">${p.year}</span></li>`).join("")}</ul>
        </div>
      </div>
    </div>
    <div class="reg">
      <div class="reg-in">
        <div>
          ${tag("Registration", true)}
          <h3 class="h2 mt5">Registered in the<br>Kingdom of Saudi Arabia</h3>
          <dl class="reg-facts">
            <div><dt>Legal name</dt><dd>${site.name}</dd></div>
            <div><dt>Arabic name</dt><dd class="ar" lang="ar" dir="rtl">${site.nameAr}</dd></div>
            <div><dt>Commercial registration</dt><dd>${site.cr}</dd></div>
          </dl>
        </div>
        <figure class="qr-card">
          <img src="${img("/cr-qr.png")}" alt="">
          <figcaption>Scan to view the official record on the Saudi Business Center</figcaption>
        </figure>
      </div>
    </div>`,
  };
}

function contact(qr: { web: string; wa: string; map: string }): Page {
  return {
    folio: "Contact",
    html: `
    ${band("/banners/contact.jpg", 88, "center 50%")}
    <div class="below" style="top:calc(var(--b) + 88mm + 11mm)">
      ${tag("Contact")}
      <h2 class="h1 mt5">Have a project in mind?</h2>
      <p class="lead mt5">Send us your drawings or a short brief. We'll review the scope and come back with next steps.</p>
      <dl class="contact-grid">
        <div><dt>Email</dt><dd>${emailAddress()}</dd></div>
        <div><dt>Phone and WhatsApp</dt><dd>${site.phone}</dd></div>
        <div><dt>Mobile</dt><dd>${site.phoneAlt}</dd></div>
        <div><dt>Working hours</dt><dd>${site.hours}</dd></div>
        <div class="wide"><dt>Office</dt><dd>${site.address.line1}<br>${site.address.line2}<br>${site.address.country}</dd></div>
      </dl>
      <div class="qrs">
        <figure>${qr.web}<figcaption><b>Website</b>${site.url.replace("https://www.", "")}</figcaption></figure>
        <figure>${qr.wa}<figcaption><b>WhatsApp</b>Start a chat</figcaption></figure>
        <figure>${qr.map}<figcaption><b>Directions</b>Office on Google Maps</figcaption></figure>
      </div>
    </div>`,
  };
}

function backCover(): Page {
  return {
    dark: true,
    html: `
    <div class="back-wm">${wordmark}</div>
    <div class="safe back">
      <div class="brand">${monogram}<span class="wm">${wordmark}</span></div>
      <div>
        <p class="back-line">Built with Expertise.<br><span class="steel">Defined by Quality.</span></p>
        <div class="back-grid">
          <div><dt>Email</dt><dd>${emailAddress()}</dd></div>
          <div><dt>Phone and WhatsApp</dt><dd>${site.phone}</dd></div>
          <div><dt>Website</dt><dd>${site.url.replace("https://www.", "")}</dd></div>
        </div>
        <footer class="back-foot">
          <span>© ${year} ${site.name} · CR ${site.cr}</span>
          <span class="ar" lang="ar" dir="rtl">${site.nameAr}</span>
        </footer>
      </div>
    </div>`,
  };
}

// ---------- styles ----------

const css = `
@font-face{font-family:DM;src:url(${font(400)});font-weight:400}
@font-face{font-family:DM;src:url(${font(500)});font-weight:500}
@font-face{font-family:DM;src:url(${font(600)});font-weight:600}
@font-face{font-family:PlexAr;src:url(${plexAr});font-weight:400}
:root{--navy:#08335D;--deep:#04213d;--steel:#ACB7C8;--slate:#99A7BD;--ink:#13202f;--muted:#5b6676;--line:#e3e7ed;--surface:#f4f6f9;--b:${bleed}mm;--m:16mm}
@page{size:${210 + bleed * 2}mm ${297 + bleed * 2}mm;margin:0}
*{margin:0;padding:0;box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:DM,sans-serif;color:var(--ink);font-size:9.5pt;line-height:1.55;letter-spacing:-.005em}
ul,ol{list-style:none}
b{font-weight:500}
.page{position:relative;width:calc(210mm + var(--b)*2);height:calc(297mm + var(--b)*2);overflow:hidden;page-break-after:always;background:#fff;color:var(--ink)}
.page.dark{background:var(--deep);color:#fff}
.page.surface{background:var(--surface)}
.safe{position:absolute;inset:calc(var(--b) + var(--m))}
.safe.content{bottom:calc(var(--b) + 22mm)}
.below{position:absolute;left:calc(var(--b) + var(--m));right:calc(var(--b) + var(--m));bottom:calc(var(--b) + 22mm)}
.bleed-img{position:absolute;inset:0;background-size:cover}
.band{position:absolute;left:0;right:0;top:0;background-size:cover}
.steel{color:var(--steel)} .muted{color:var(--muted)}
.mt2{margin-top:2mm}.mt3{margin-top:3mm}.mt4{margin-top:4mm}.mt5{margin-top:5mm}.mt6{margin-top:6mm}
.pill{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:1.2mm 3.4mm;font-size:7.5pt;font-weight:500;color:var(--navy);line-height:1.2;background:#fff}
.pill-light{border-color:rgba(255,255,255,.35);color:#fff;background:transparent}
.tags{display:flex;flex-wrap:wrap;gap:1.6mm}
.ar{font-family:PlexAr,sans-serif}
.label{font-size:7.5pt;color:var(--muted)}
.dark .label{color:rgba(255,255,255,.6)}
.h1{font-weight:500;font-size:26pt;line-height:1.08;letter-spacing:-.03em;color:var(--navy);max-width:160mm}
.dark .h1{color:#fff}
.h2{font-weight:500;font-size:20pt;line-height:1.1;letter-spacing:-.025em;color:var(--navy);max-width:160mm}
.h3{font-weight:500;font-size:13pt;line-height:1.2;letter-spacing:-.015em;color:var(--navy)}
.lead{font-size:11pt;line-height:1.5;color:#2b3747;max-width:150mm}
.lead.light{color:rgba(255,255,255,.75)}
.brand{display:flex;align-items:center;gap:3.2mm;color:#fff}
.brand svg{height:11mm;width:auto}.brand .wm svg{height:7.4mm}
.brand.navy{color:var(--navy)}
.brand.navy svg{height:8mm}.brand.navy .wm svg{height:5.4mm}

/* folio */
.folio{position:absolute;left:calc(var(--b) + var(--m));right:calc(var(--b) + var(--m));bottom:calc(var(--b) + 9mm);display:flex;justify-content:space-between;align-items:center;font-size:7.5pt;color:var(--muted)}
.folio .wm svg{height:3.6mm;width:auto;color:var(--navy)}
.folio .n{font-weight:500;color:var(--navy);min-width:8mm;text-align:right}
.dark .folio,.folio-light .folio{color:rgba(255,255,255,.6)} .dark .folio .wm svg,.dark .folio .n,.folio-light .folio .wm svg,.folio-light .folio .n{color:#fff}

/* cover */
.cover-shade{background:linear-gradient(180deg,rgba(4,33,61,.55) 0%,rgba(4,33,61,.15) 30%,rgba(4,33,61,.55) 55%,#04213d 88%)}
.cover{display:flex;flex-direction:column;justify-content:space-between}
.cover-top{display:flex;justify-content:space-between;align-items:center}
.display{font-weight:500;font-size:44pt;line-height:1.02;letter-spacing:-.035em}
.cover-sub{margin-top:6mm;font-size:12pt;color:rgba(255,255,255,.78);max-width:120mm}
.cover-foot{margin-top:18mm;padding-top:5mm;border-top:1px solid rgba(255,255,255,.22);display:flex;justify-content:space-between;align-items:flex-end;font-size:8.5pt;color:rgba(255,255,255,.75)}
.cover-foot .legal{color:#fff;font-weight:500;font-size:9.5pt}.cover-foot .ar{margin-top:1mm}
.right{text-align:right}

/* welcome */
.welcome-grid{margin-top:16mm;display:grid;grid-template-columns:1fr 58mm;gap:8mm;align-items:start}
.welcome-grid .h1{font-size:22pt}
.welcome-grid p{color:#2b3747}
.welcome-ill{width:58mm;margin-top:10mm}
.contents{position:absolute;left:0;right:0;bottom:0}
.contents ol{margin-top:3mm;border-top:1px solid var(--navy)}
.contents li{display:flex;justify-content:space-between;padding:2.6mm 0;border-bottom:1px solid var(--line);font-size:10.5pt;color:var(--ink)}
.contents .n{color:var(--navy);font-weight:500}

/* about */
.about-grid{margin-top:9mm;padding-top:8mm;border-top:1px solid var(--line);display:grid;grid-template-columns:74mm 1fr;gap:9mm}
.about-grid .photo{height:84mm;border-radius:3mm;background-size:cover;background-position:center 30%}
.about-grid p{color:#2b3747}
.mini{border-top:1px solid var(--line)}
.mini div{display:flex;justify-content:space-between;padding:2mm 0;border-bottom:1px solid var(--line)}
.mini dt{color:var(--muted)} .mini dd{font-weight:500}

/* values */
.surface-top{position:absolute;left:0;right:0;top:0;height:calc(var(--b) + 118mm);background:var(--surface)}
.statement{font-weight:500;font-size:25pt;line-height:1.12;letter-spacing:-.03em;color:var(--navy);max-width:165mm}
.vm{margin-top:9mm;padding-top:5mm;border-top:1px solid #d3d9e2;display:grid;grid-template-columns:40mm 1fr;gap:6mm}
.vm p:last-child{font-size:12pt;line-height:1.5;color:var(--ink)}
.values-head{position:absolute;top:calc(118mm - var(--m) + 12mm)}
.values{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line);border-left:1px solid var(--line)}
.values li{padding:6mm;border-right:1px solid var(--line);border-bottom:1px solid var(--line);min-height:56mm}
.values li.ill{display:grid;place-items:center;padding:2mm}
.values li.ill img{width:44mm}
.vt{font-size:11pt;font-weight:500;color:var(--navy)}
.vx{margin-top:2mm;color:var(--muted)}

/* services overview */
.svc-list{margin-top:9mm;border-top:1px solid rgba(172,183,200,.4)}
.svc-list li{display:grid;grid-template-columns:12mm 58mm 1fr 10mm;gap:3mm;align-items:baseline;padding:4.2mm 0;border-bottom:1px solid rgba(172,183,200,.25)}
.svc-list .num{color:var(--steel);font-size:8pt}
.svc-list .st{font-size:11.5pt;font-weight:500}
.svc-list .ss{color:rgba(255,255,255,.7)}
.svc-list .pg{text-align:right;color:var(--steel);font-size:8pt}

/* service detail */
.svc-detail{display:flex;flex-direction:column;justify-content:space-between}
.svc-detail article{display:grid;grid-template-columns:66mm 1fr;gap:8mm;padding-bottom:7mm;border-bottom:1px solid var(--line)}
.svc-detail article:last-child{border-bottom:0;padding-bottom:0}
.svc-detail .photo{height:68mm;border-radius:3mm;background-size:cover;background-position:center}
.num-sm{font-size:8pt;color:var(--slate)}
.scope{margin-top:4mm;border-top:1px solid var(--line)}
.scope li{padding:1.5mm 0 1.5mm 4mm;border-bottom:1px solid var(--line);position:relative}
.scope li:before{content:"";position:absolute;left:0;top:3.4mm;width:1.4mm;height:1.4mm;border-radius:50%;background:var(--steel)}
.related{margin-top:3.5mm;font-size:8pt;color:var(--muted)}
.related span{color:var(--navy);font-weight:500;margin-right:1.5mm}

/* process */
.steps{margin-top:12mm;display:grid;gap:4mm}
.steps li{display:grid;grid-template-columns:11mm 1fr;gap:5mm;align-items:start;background:#fff;border-radius:3mm;padding:8mm 7mm}
.steps .vx{font-size:10pt}
.dot{display:grid;place-items:center;width:10mm;height:10mm;border-radius:50%;background:var(--navy);color:#fff;font-weight:500}
.process-page .content{display:flex;flex-direction:column}
.process-page .content > .pill{align-self:flex-start}
.hse{position:relative;overflow:hidden;flex:1;margin-top:4mm;background:var(--deep);color:#fff;border-radius:3mm;padding:10mm;display:grid;grid-template-columns:62mm 1fr;gap:8mm;align-content:start}
.hse > *{position:relative}
.hse .h3{color:#fff;font-size:15pt}
.hse p{color:rgba(255,255,255,.75);font-size:10pt;line-height:1.6}

/* why */
.why-page .folio{left:calc(var(--b) + 84mm + 12mm)}
.why-photo{position:absolute;left:0;top:0;bottom:0;width:calc(var(--b) + 84mm);background-size:cover;background-position:50% 72%}
.why{position:absolute;left:calc(var(--b) + 84mm + 12mm);right:calc(var(--b) + var(--m));top:calc(var(--b) + var(--m));bottom:calc(var(--b) + 22mm);display:flex;flex-direction:column}
.why .h1{font-size:22pt}
.why > .pill{align-self:flex-start}
.why-list{margin-top:auto;display:grid;gap:3mm}
.why-list li{border:1px solid var(--line);border-radius:3mm;padding:6mm 5.5mm}
.why-list .vx{font-size:9.5pt}
.why-list li.on{background:var(--navy);border-color:var(--navy)}
.why-list li.on .vt{color:#fff}.why-list li.on .vx{color:rgba(255,255,255,.8)}

/* sectors */
.sector-pills{margin-top:9mm;display:flex;flex-wrap:wrap;gap:2.5mm}
.sector-pills li{border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:2.6mm 5mm;font-size:11pt}
.stats{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:1fr 1fr;border-top:1px solid rgba(255,255,255,.18);border-left:1px solid rgba(255,255,255,.18)}
.stats div{padding:6mm;border-right:1px solid rgba(255,255,255,.18);border-bottom:1px solid rgba(255,255,255,.18)}
.stats dt{font-size:22pt;font-weight:500;letter-spacing:-.03em;line-height:1.1}
.stats dd{margin-top:1.5mm;color:rgba(255,255,255,.65)}

/* projects table */
.ptable{margin-top:9mm;width:100%;border-collapse:collapse}
.ptable th{text-align:left;font-weight:400;font-size:7.5pt;color:var(--muted);padding:0 2mm 2mm 0;border-bottom:1px solid var(--navy)}
.ptable td{padding:3.2mm 2mm 3.2mm 0;border-bottom:1px solid var(--line);vertical-align:top}
.ptable td b{display:block;color:var(--navy)}
.ptable td span{font-size:7.5pt;color:var(--muted)}
.ptable .r{text-align:right;padding-right:0}.ptable .n{color:var(--navy);font-weight:500}

/* project */
.proj-hero{position:absolute;left:0;right:0;top:0;height:calc(128mm + var(--b));background-size:cover;background-position:center}
.proj{top:calc(var(--b) + 128mm + 9mm);bottom:calc(var(--b) + 20mm)}
.proj-head{display:flex;justify-content:space-between;align-items:center}
.count{font-size:7.5pt;color:var(--muted)}
.facts{margin-top:7mm;display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line);border-left:1px solid var(--line)}
.facts div{padding:2.6mm 3.4mm;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}
.facts dt{font-size:7pt;color:var(--muted)}.facts dd{font-weight:500;color:var(--ink);margin-top:.4mm}
.proj-body{margin-top:7mm;display:grid;grid-template-columns:1fr 52mm;gap:8mm}
.copy p+p{margin-top:3mm}.copy p{color:#2b3747}
.tags.small{margin-top:5mm}
.thumbs{display:grid;grid-template-rows:1fr 1fr;gap:3mm}
.thumbs div{border-radius:2.4mm;background-size:cover;background-position:center;min-height:30mm}

/* clients */
.client-grid{margin-top:10mm;display:grid;grid-template-columns:1fr 1fr;gap:8mm}
.client-list{margin-top:3mm;border-top:1px solid var(--navy)}
.client-list li{display:flex;justify-content:space-between;gap:4mm;padding:2.6mm 0;border-bottom:1px solid var(--line)}
.client-list li span:first-child{font-weight:500;color:var(--navy)}
.reg{position:absolute;left:0;right:0;bottom:0;height:calc(var(--b) + 108mm);background:var(--deep);color:#fff}
.reg-in{position:absolute;left:calc(var(--b) + var(--m));right:calc(var(--b) + var(--m));top:14mm;bottom:calc(var(--b) + 22mm);display:grid;grid-template-columns:1fr 52mm;gap:10mm;align-items:start}
.reg .h2{color:#fff}
.reg-facts{margin-top:7mm;border-top:1px solid rgba(255,255,255,.18)}
.reg-facts div{display:flex;justify-content:space-between;gap:4mm;padding:2.4mm 0;border-bottom:1px solid rgba(255,255,255,.18)}
.reg-facts dt{color:rgba(255,255,255,.6)}
.qr-card{background:#fff;border-radius:3mm;padding:4mm;color:var(--ink)}
.qr-card img{width:100%;display:block}
.qr-card figcaption{margin-top:2.5mm;font-size:7.5pt;color:var(--muted);line-height:1.4}

/* contact */
.contact-grid{margin-top:9mm;display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);border-left:1px solid var(--line)}
.contact-grid div{padding:3.4mm 4mm;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}
.contact-grid .wide{grid-column:span 2}
.contact-grid dt{font-size:7.5pt;color:var(--muted)}.contact-grid dd{margin-top:.6mm;font-weight:500;font-size:10.5pt;color:var(--navy)}
.qrs{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}
.qrs figure{display:flex;gap:4mm;align-items:center;border:1px solid var(--line);border-radius:3mm;padding:3.5mm}
.qrs svg{width:20mm;height:20mm;flex:none}
.qrs figcaption{font-size:7.5pt;color:var(--muted);line-height:1.4}
.qrs figcaption b{display:block;color:var(--navy);font-size:9pt}

/* back cover */
.back{display:flex;flex-direction:column;justify-content:space-between}
.back-wm{position:absolute;left:calc(var(--b) + 10mm);right:calc(var(--b) + 10mm);top:calc(var(--b) + 78mm);color:rgba(255,255,255,.07)}
.back-wm svg{width:100%;height:auto}
.back-line{font-size:26pt;font-weight:500;line-height:1.08;letter-spacing:-.03em}
.back-grid{margin-top:12mm;display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid rgba(255,255,255,.2)}
.back-grid div{padding:4mm 0}
.back-grid dt{font-size:7.5pt;color:rgba(255,255,255,.6)}.back-grid dd{margin-top:.8mm;font-weight:500}
.back-foot{margin-top:8mm;padding-top:4mm;border-top:1px solid rgba(255,255,255,.2);display:flex;justify-content:space-between;font-size:7.5pt;color:rgba(255,255,255,.6)}
`;

// ---------- assemble ----------

async function main() {
  const qrSvg = (text: string) =>
    QRCode.toString(text, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#08335D", light: "#00000000" } });
  const qr = {
    web: await qrSvg(site.url),
    wa: await qrSvg(whatsappLink()),
    map: await qrSvg(site.mapsUrl),
  };

  const pages: Page[] = [
    cover(),
    welcome(),
    about(),
    valuesPage(),
    servicesOverview(),
    serviceDetail(services.slice(0, 3), 0),
    serviceDetail(services.slice(3, 6), 3),
    processPage(),
    why(),
    sectorsPage(),
    projectsOverview(),
    ...projects.map(projectPage),
    clients(),
    contact(qr),
    backCover(),
  ];

  if (pages.length % 4 !== 0) console.warn(`Warning: ${pages.length} pages is not a multiple of 4 (booklet printing).`);
  if (pages[P.clients - 1] !== undefined && pages.length !== 20) console.warn("Page plan changed: check the numbers in P.");

  const body = pages
    .map((p, i) => {
      const n = i + 1;
      const folio = p.folio
        ? `<div class="folio"><span class="wm">${wordmark}</span><span>${p.folio}</span><span class="n">${pad(n)}</span></div>`
        : "";
      return `<section class="page${p.dark ? " dark" : ""}${p.cls ? " " + p.cls : ""}">${p.html}${folio}</section>`;
    })
    .join("\n");

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${site.shortName} Company Profile</title><style>${css}</style></head><body>${body}</body></html>`;

  mkdirSync(resolve(here, "out"), { recursive: true });
  const out = resolve(here, `out/profile${print ? "-print" : ""}.html`);
  writeFileSync(out, html);
  console.log("Wrote", out, `(${pages.length} pages)`);
}

main();
