// Renders profile/out/profile[-print].html to PDF (and page previews with --png).
const { chromium } = require("playwright");
const path = require("node:path");

(async () => {
  const printMode = process.argv.includes("--print");
  const name = `profile${printMode ? "-print" : ""}`;
  const html = path.resolve(__dirname, `out/${name}.html`);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const pdf = path.resolve(__dirname, `out/TAGCO-Company-Profile${printMode ? "-print" : ""}.pdf`);
  await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
  console.log("Wrote", pdf);

  if (process.argv.includes("--png")) {
    const shots = await page.$$("section.page");
    await page.setViewportSize({ width: 900, height: 1200 });
    for (let i = 0; i < shots.length; i++) {
      const out = path.resolve(__dirname, `out/page-${String(i + 1).padStart(2, "0")}.png`);
      await shots[i].screenshot({ path: out });
    }
    console.log("Wrote", shots.length, "previews");
  }
  await browser.close();
})();
