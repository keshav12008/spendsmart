// Builds the 110 page project report (PDF + HTML).
//   node report-gen/build.cjs
// Requires: playwright (PLAYWRIGHT_PATH), poppler-utils (pdftotext, pdfinfo, pdfunite).
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "/tmp/pw/node_modules/playwright");

const meta = require("./meta.cjs");
const h = require("./lib/helpers.cjs");

const OUT = path.join(__dirname, "..", "public");
const DIR = path.join(OUT, "report");
fs.mkdirSync(DIR, { recursive: true });
const PDF = path.join(OUT, "Payroll_Management_System_Project_Report.pdf");

/* ----------------------------- body content ----------------------------- */
const bodyHtml = [
  require("./content/ch01_02.cjs")(),
  require("./content/ch03.cjs")(),
  require("./content/ch04.cjs")(),
  require("./content/ch05.cjs")(),
  require("./content/ch06.cjs")(),
  require("./content/ch07.cjs")(),
  require("./content/ch08.cjs")(),
  require("./content/extra.cjs").glossary(),
].join("\n");

/* ------------------------------- styling -------------------------------- */
const css = (lh, pm) => `
@page { size: A4; margin: 25mm 20mm 25mm 30mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Times New Roman", "Liberation Serif", serif; font-size: 12pt; line-height: ${lh}; color: #111; margin: 0; }
.mk { font-size: 1px; color: #fff; line-height: 0; }
h1, h2, h3 { font-family: "Liberation Sans", Arial, sans-serif; color: #1e1b4b; line-height: 1.25; }
h1 { font-size: 22pt; text-transform: uppercase; border-bottom: 2.5px solid #4338ca; padding-bottom: 6pt; margin: 0 0 16pt; break-before: page; break-after: avoid; }
h1.first { break-before: auto; }
h2 { font-size: 15pt; margin: 18pt 0 7pt; break-after: avoid; }
h3 { font-size: 12.5pt; margin: 14pt 0 5pt; color: #312e81; break-after: avoid; }
p { text-align: justify; margin: 0 0 ${pm}pt; orphans: 3; widows: 3; hyphens: auto; }
ul, ol { margin: 0 0 ${pm}pt; padding-left: 22pt; text-align: justify; }
li { margin-bottom: ${Math.max(2, pm / 2)}pt; }
code { font-family: "Liberation Mono", "DejaVu Sans Mono", monospace; font-size: 9.5pt; background: #eef2ff; padding: 0 2pt; border-radius: 2px; word-break: break-word; }
.note { border-left: 4px solid #4338ca; background: #eef2ff; padding: 6pt 10pt; margin: 8pt 0; }
.tblwrap { margin: 8pt 0 12pt; }
.tcap { font-family: "Liberation Sans", Arial, sans-serif; font-size: 10pt; font-weight: bold; text-align: center; margin-bottom: 4pt; break-after: avoid; line-height: 1.3; }
table { width: 100%; border-collapse: collapse; font-family: "Liberation Sans", Arial, sans-serif; font-size: 9.5pt; line-height: 1.3; table-layout: fixed; }
th { background: #e0e7ff; border: 1px solid #64748b; padding: 4pt 5pt; text-align: left; }
td { border: 1px solid #94a3b8; padding: 3.5pt 5pt; vertical-align: top; word-break: break-word; }
table.small { font-size: 8.5pt; }
table.small td, table.small th { padding: 2.5pt 4pt; }
thead { display: table-header-group; }
tr { break-inside: avoid; }
tbody tr:nth-child(even) td { background: #f8fafc; }
figure { margin: 10pt 0 14pt; text-align: center; break-inside: avoid; }
figure svg { max-width: 100%; height: auto; border: 1px solid #cbd5e1; }
figure img { width: 100%; border: 1px solid #94a3b8; display: block; }
figure.shot img { max-height: 100mm; width: auto; max-width: 100%; margin: 0 auto; }
figcaption { font-family: "Liberation Sans", Arial, sans-serif; font-size: 9.5pt; font-style: italic; margin-top: 4pt; line-height: 1.3; }
.annot { position: relative; display: inline-block; max-width: 100%; }
.annot img { max-height: 100mm; width: auto; max-width: 100%; }
.badge { position: absolute; transform: translate(-50%, -50%); width: 16px; height: 16px; border-radius: 50%; background: #e11d48; color: #fff; font: bold 10px/16px "Liberation Sans", Arial, sans-serif; text-align: center; box-shadow: 0 0 0 2px #fff; }
pre.code { font-family: "Liberation Mono", "DejaVu Sans Mono", monospace; font-size: 8.2pt; line-height: 1.3; background: #f6f8fa; border: 1px solid #d0d7de; border-top: 0; padding: 5pt 7pt; margin: 0 0 11pt; white-space: pre-wrap; word-break: break-word; text-align: left; orphans: 4; widows: 4; }
.filehead { font-family: "Liberation Sans", Arial, sans-serif; font-size: 9pt; background: #e0e7ff; border: 1px solid #94a3b8; padding: 3pt 7pt; margin-top: 6pt; break-after: avoid; line-height: 1.3; }
.fpage { break-after: page; min-height: 235mm; }
.fpage:last-child { break-after: auto; }
.cover { text-align: center; }
.cover .frame { border: 3px double #1e1b4b; padding: 22mm 10mm; min-height: 235mm; display: flex; flex-direction: column; justify-content: space-between; align-items: center; }
.cover .univ { font-size: 20pt; font-weight: bold; text-transform: uppercase; }
.cover .coll { font-size: 15pt; }
.cover .ctitle { font-size: 34pt; color: #4338ca; border: 0; margin: 0; break-before: auto; text-transform: uppercase; letter-spacing: 1px; }
.cover .who { width: 88%; font-size: 12.5pt; margin: 0 auto; }
.cover .who td { border: 0; background: none !important; padding: 4pt 6pt; font-family: inherit; font-size: 12.5pt; }
.fh { font-family: "Liberation Sans", Arial, sans-serif; font-size: 20pt; text-align: center; text-transform: uppercase; color: #1e1b4b; margin: 0 0 22pt; border-bottom: 2px solid #4338ca; padding-bottom: 6pt; break-before: auto; }
.fpage p { line-height: 1.8; }
.sign { display: flex; justify-content: space-between; margin-top: 60pt; text-align: center; font-size: 11.5pt; }
.sign div { width: 30%; border-top: 1px solid #111; padding-top: 4pt; }
.toc .row { display: flex; align-items: baseline; font-size: 11.5pt; line-height: 1.55; }
.toc .row .fill { flex: 1; border-bottom: 1px dotted #555; margin: 0 5px; transform: translateY(-3px); }
.toc .l1 { font-weight: bold; margin-top: 7pt; }
.toc .l2 { padding-left: 20pt; }
.toc .l3 { padding-left: 40pt; font-size: 11pt; }
.lof .row { display: flex; align-items: baseline; font-size: 10.5pt; line-height: 1.55; }
.lof .row .fill { flex: 1; border-bottom: 1px dotted #555; margin: 0 5px; transform: translateY(-3px); }
@media screen {
  body { background: #e5e7eb; padding: 24px 0; }
  .paper { max-width: 820px; margin: 0 auto 24px; background: #fff; padding: 30mm 22mm 25mm 30mm; box-shadow: 0 4px 24px rgba(0,0,0,.15); }
  .mk { display: none; }
}
`;

/* ------------------------------ front matter ---------------------------- */
function frontHtml(pageOf) {
  const m = meta;
  const pg = (id) => (pageOf[id] === undefined ? "00" : pageOf[id]);
  const tocEntries = h.state.headings.filter(
    (e) => ((e.level === 1 && !/^\d/.test(e.num)) || /^\d+(\.\d+)*\.?$/.test(e.num)) && !(e.level > 1 && e.num.startsWith("7."))
  );
  const toc = tocEntries
    .map((e, i) => {
      const next = tocEntries[i + 1];
      const a = pg(e.id);
      let range = String(a);
      if (typeof a === "number") {
        let end;
        if (e.level === 1) {
          const nh = tocEntries.slice(i + 1).find((x) => x.level === 1);
          end = nh && typeof pg(nh.id) === "number" ? pg(nh.id) - 1 : pageOf.last;
        } else if (next && typeof pg(next.id) === "number") {
          end = next.level === 1 ? pg(next.id) - 1 : pg(next.id);
        } else end = pageOf.last;
        if (end > a) range = `${a}-${end}`;
      }
      return `<div class="row l${e.level}"><span>${e.num ? e.num + " " : ""}${e.title}</span><span class="fill"></span><span>${range}</span></div>`;
    })
    .join("");
  const lof = h.state.figures
    .map((f) => `<div class="row"><span>Figure ${f.id}: ${f.caption}</span><span class="fill"></span><span>${pg("F" + f.id)}</span></div>`)
    .join("");
  const lot = h.state.tables
    .map((t) => `<div class="row"><span>Table ${t.id}: ${t.caption}</span><span class="fill"></span><span>${pg("T" + t.id)}</span></div>`)
    .join("");

  return `
<section class="fpage cover paper"><div class="frame">
  <div><div class="univ">${m.university}</div><div class="coll">${m.college}</div></div>
  <div><div style="font-size:15pt;margin-bottom:12pt">A Project Report on</div><h1 class="ctitle">${m.title}</h1>
    <div style="margin-top:14pt;font-size:12pt;line-height:1.5">Submitted in partial fulfilment of the requirements<br>for the award of the degree of<br><b>${m.course}</b></div></div>
  <table class="who"><tr><td style="text-align:left"><b>Submitted by</b><br>${m.student}<br>${m.enrollment}</td><td style="text-align:right"><b>Under the guidance of</b><br>${m.guide}</td></tr></table>
  <div style="font-size:13pt"><b>Academic Year ${m.year}</b></div>
</div></section>

<section class="fpage paper"><h2 class="fh">Certificate</h2>
<p>This is to certify that the project entitled <b>&ldquo;${m.title}&rdquo;</b> is a bona fide work carried out by <b>${m.student}</b> (${m.enrollment}) in partial fulfilment of the requirements for the award of the degree of <b>${m.course}</b> of <b>${m.university}</b>, during the academic year ${m.year}.</p>
<p>The work embodied in this report has been carried out under my supervision. The project report, including the source code and screenshots of the system, is complete and satisfactory, and the student has fulfilled the requirements of the project work.</p>
<div class="sign"><div>Project Guide<br>${m.guide}</div><div>Head of Department<br>${m.hod}</div><div>External Examiner</div></div>
<p style="margin-top:50pt">Place: ____________________<br>Date: ____________________</p></section>

<section class="fpage paper"><h2 class="fh">Declaration</h2>
<p>I, <b>${m.student}</b>, hereby declare that the project work entitled <b>&ldquo;${m.title}&rdquo;</b>, submitted to <b>${m.university}</b> in partial fulfilment of the requirements for the award of the degree of <b>${m.course}</b>, is a record of original work done by me under the guidance of <b>${m.guide}</b>.</p>
<p>I further declare that this project report or any part of it has not been submitted earlier to any other university or institute for the award of any degree or diploma. All sources of information used in the preparation of this report have been duly acknowledged.</p>
<div class="sign" style="justify-content:flex-end"><div>${m.student}<br>${m.enrollment}</div></div>
<p style="margin-top:50pt">Place: ____________________<br>Date: ____________________</p></section>

<section class="fpage paper"><h2 class="fh">Acknowledgement</h2>
<p>I take this opportunity to express my sincere gratitude to everyone who helped me in completing this project successfully.</p>
<p>First of all, I thank my project guide, <b>${m.guide}</b>, for the valuable guidance, constant encouragement and the patience with which the work was reviewed at every stage, from the problem definition to the final testing. I am also grateful to <b>${m.hod}</b>, Head of the Department, and all the faculty members of <b>${m.college}</b> for providing the facilities and the academic environment required for the project.</p>
<p>I thank the accountants, the HR executives and the employees who spared their time for interviews and for answering the questionnaire; their practical experience of the payroll process shaped the requirements of the system. I also thank the open source communities of Next.js, React, PostgreSQL, Drizzle ORM and Tailwind CSS, whose documentation and tools made the development possible.</p>
<p>Finally, I thank my parents and friends for their support and motivation throughout the project.</p>
<div class="sign" style="justify-content:flex-end"><div>${m.student}</div></div></section>

<section class="fpage paper"><h2 class="fh">Abstract</h2>
<p>Payroll is the process by which an organisation calculates and pays the salary of its employees. When it is done manually it consumes much time, is full of calculation mistakes, and leaves the confidential salary data without protection. The <b>Payroll Management System</b> is a web based application that automates this process.</p>
<p>The system allows an authorised administrator to log in securely, maintain departments and employees, record monthly attendance, generate the payroll of all active employees with a single click and view or print the payslip of every employee. Salary is calculated by fixed rules: house rent allowance (20% of basic), dearness allowance (10% of basic), provident fund (12% of basic), professional tax, income tax above a limit and a deduction for days of absence. A dashboard presents the number of employees, the payroll cost and the department-wise headcount.</p>
<p>The application is developed with <b>Next.js</b> and <b>React</b> in <b>TypeScript</b>, styled with <b>Tailwind CSS</b>, and uses a <b>PostgreSQL</b> database accessed through <b>Drizzle ORM</b>. Passwords are stored as salted scrypt hashes and the session is kept in a signed HTTP-only cookie. The report presents the problem definition, system study with feasibility and cost-benefit analysis, system analysis and testing, data flow diagrams, the data dictionary, the schedule and effort estimates, the complete source code with screenshots of every screen, and the limitations and future enhancements.</p>
<p><b>Keywords:</b> payroll, salary calculation, Next.js, PostgreSQL, Drizzle ORM, data flow diagram, web application.</p></section>

<section class="fpage paper toc"><h2 class="fh">Table Of Content</h2>
<div class="row l1" style="font-weight:bold"><span></span><span class="fill" style="border:0"></span><span>Page No.</span></div>${toc}</section>

<section class="fpage paper lof"><h2 class="fh">List of Figures</h2>${lof}</section>
<section class="fpage paper lof"><h2 class="fh">List of Tables</h2>${lot}</section>
`;
}

const doc = (inner, lh, pm) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${meta.title} - Project Report</title><style>${css(lh, pm)}</style></head><body>${inner}</body></html>`;
const bodyDoc = (lh, pm) => doc(`<div class="paper">${bodyHtml.replace("<h1 id", '<h1 class="first" id')}</div>`, lh, pm);

/* ------------------------------ PDF helpers ----------------------------- */
const info = (f) => Number(execFileSync("pdfinfo", [f]).toString().match(/Pages:\s+(\d+)/)[1]);
const pagesText = (f) => execFileSync("pdftotext", ["-layout", f, "-"], { maxBuffer: 1 << 28 }).toString().split("\f");

(async () => {
  const browser = await chromium.launch({ args: ["--no-sandbox"] });
  const page = await browser.newPage();
  const footer = `<div style="width:100%;font-size:9px;font-family:Arial,sans-serif;color:#333;padding:0 20mm 0 30mm;display:flex;justify-content:space-between;border-top:1px solid #999;margin:0 0 6mm 0;padding-top:3px"><span>${meta.title} &mdash; Project Report</span><span>Page <span class="pageNumber"></span></span></div>`;
  const render = async (htmlName, htmlContent, pdfPath, withFooter) => {
    const file = path.join(DIR, htmlName);
    fs.writeFileSync(file, htmlContent);
    await page.goto("file://" + file, { waitUntil: "load" });
    await page.evaluate(() => Promise.all(Array.from(document.images).map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))))));
    await page.pdf({
      path: pdfPath, format: "A4", printBackground: true, preferCSSPageSize: true,
      displayHeaderFooter: withFooter, headerTemplate: "<span></span>", footerTemplate: withFooter ? footer : "<span></span>",
    });
    return info(pdfPath);
  };

  const tmp = (n) => path.join("/tmp", n);
  // pass 1: front matter with placeholders -> number of front pages
  const frontPages = await render("_front.html", doc(frontHtml({}), 1.5, 8), tmp("front.pdf"), false);
  const target = meta.pagesTarget - frontPages;
  console.log(`front matter pages: ${frontPages}; body target: ${target}`);

  // fit body: t in [0,1] maps to line-height 1.25..2.1 and paragraph spacing 5..14pt
  const params = (t) => [1.25 + t * 0.85, 5 + t * 9];
  const cache = {};
  const bodyPagesAt = async (t) => {
    const key = t.toFixed(4);
    if (!(key in cache)) {
      const [lh, pm] = params(t);
      cache[key] = await render("_body.html", bodyDoc(lh.toFixed(3), pm.toFixed(2)), tmp("body.pdf"), true);
      console.log(`  t=${key} lh=${lh.toFixed(3)} pm=${pm.toFixed(1)} -> ${cache[key]} pages`);
    }
    return cache[key];
  };
  let lo = 0, hi = 1;
  const nLo = await bodyPagesAt(0), nHi = await bodyPagesAt(1);
  if (nLo > target) console.warn(`WARNING: content is longer than target even at tightest spacing (${nLo} > ${target})`);
  if (nHi < target) console.warn(`WARNING: content is shorter than target even at widest spacing (${nHi} < ${target})`);
  for (let i = 0; i < 12 && lo < hi; i++) {
    const mid = (lo + hi) / 2;
    const n = await bodyPagesAt(mid);
    if (n >= target) hi = mid; else lo = mid;
    if (n === target) { hi = mid; break; }
  }
  const tBest = hi;
  const [lh, pm] = params(tBest);
  const bodyFinalPages = await bodyPagesAt(tBest);
  const fin = await render("_body.html", bodyDoc(lh.toFixed(3), pm.toFixed(2)), tmp("body.pdf"), true);
  console.log(`final body: lh=${lh.toFixed(3)} pm=${pm.toFixed(1)} pages=${fin} (target ${target})`);

  // page numbers of headings, figures and tables
  const txt = pagesText(tmp("body.pdf"));
  const pageOf = { last: fin };
  const find = (tag) => {
    const i = txt.findIndex((t) => t.includes(`[[${tag}]]`));
    return i < 0 ? undefined : i + 1;
  };
  h.state.headings.forEach((e) => (pageOf[e.id] = find("H" + e.id)));
  h.state.figures.forEach((f) => (pageOf["F" + f.id] = find("F" + f.id)));
  h.state.tables.forEach((t) => (pageOf["T" + t.id] = find("T" + t.id)));
  const missing = Object.entries(pageOf).filter(([, v]) => v === undefined);
  if (missing.length) console.warn("markers not found:", missing.map((m) => m[0]).join(","));

  // pass 2: front matter with real page numbers
  const frontFinal = await render("_front.html", doc(frontHtml(pageOf), 1.5, 8), tmp("front.pdf"), false);
  if (frontFinal !== frontPages) console.warn(`front matter page count changed ${frontPages} -> ${frontFinal}`);

  execFileSync("pdfunite", [tmp("front.pdf"), tmp("body.pdf"), PDF]);
  const total = info(PDF);
  console.log(`TOTAL PAGES: ${total}  -> ${PDF}`);

  // online HTML version
  fs.writeFileSync(path.join(DIR, "index.html"), doc(frontHtml(pageOf) + `<div class="paper">${bodyHtml.replace("<h1 id", '<h1 class="first" id')}</div>`, lh.toFixed(3), pm.toFixed(2)));
  for (const f of ["_front.html", "_body.html"]) fs.rmSync(path.join(DIR, f), { force: true });
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
