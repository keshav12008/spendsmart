// Helper functions used by every chapter of the report.
const fs = require("fs");
const path = require("path");

const state = { headings: [], figures: [], tables: [], hid: 0, fid: 0, tid: 0 };

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function heading(level, num, title) {
  const id = ++state.hid;
  state.headings.push({ id, level, num, title });
  const marker = `<span class="mk">[[H${id}]]</span>`;
  return `<h${level} id="h${id}">${marker}${num ? num + " " : ""}${title}</h${level}>`;
}
const H1 = (num, title) => heading(1, num, title);
const H2 = (num, title) => heading(2, num, title);
const H3 = (num, title) => heading(3, num, title);

const p = (t) => `<p>${t}</p>`;
const ps = (...list) => list.map(p).join("\n");
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const ol = (items) => `<ol>${items.map((i) => `<li>${i}</li>`).join("")}</ol>`;
const note = (t) => `<div class="note">${t}</div>`;

function table(caption, head, rows, opts = {}) {
  const id = ++state.tid;
  state.tables.push({ id, caption });
  const widths = opts.widths
    ? `<colgroup>${opts.widths.map((w) => `<col style="width:${w}">`).join("")}</colgroup>`
    : "";
  return `<div class="tblwrap"><div class="tcap"><span class="mk">[[T${id}]]</span>Table ${id}: ${caption}</div>
<table class="${opts.cls || ""}">${widths}<thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function figure(inner, caption, cls = "") {
  const id = ++state.fid;
  state.figures.push({ id, caption });
  return `<figure class="${cls}"><span class="mk">[[F${id}]]</span>${inner}<figcaption>Figure ${id}: ${caption}</figcaption></figure>`;
}
const shot = (file, caption, cls = "") =>
  figure(`<img src="screens/${file}.png" alt="${esc(caption)}">`, caption, "shot " + cls);

function code(src, lang = "") {
  return `<pre class="code ${lang}">${esc(src.replace(/\s+$/, ""))}</pre>`;
}
function codeFile(rel, title) {
  const full = path.join(__dirname, "..", "..", rel);
  const src = fs.readFileSync(full, "utf8");
  const lines = src.split("\n").length;
  return `<div class="filehead">File: <b>${esc(rel)}</b> &nbsp;(${lines} lines)${title ? " &mdash; " + title : ""}</div>${code(src)}`;
}
function snippet(rel, from, to) {
  const full = path.join(__dirname, "..", "..", rel);
  const lines = fs.readFileSync(full, "utf8").split("\n").slice(from - 1, to);
  return `<div class="filehead">${esc(rel)} &nbsp;(lines ${from}&ndash;${to})</div>${code(lines.join("\n"))}`;
}

// Snippet from the first line containing `start` to the next line containing `end` (inclusive).
function between(rel, start, end, title, plus = 0) {
  const full = path.join(__dirname, "..", "..", rel);
  const all = fs.readFileSync(full, "utf8").split("\n");
  const a = all.findIndex((l) => l.includes(start));
  if (a < 0) throw new Error("marker not found: " + start + " in " + rel);
  let b = all.findIndex((l, i) => i >= a && l.includes(end));
  if (b < 0) throw new Error("end marker not found: " + end + " in " + rel);
  b += plus;
  return `<div class="filehead">${esc(rel)} &nbsp;(lines ${a + 1}&ndash;${b + 1})${title ? " &mdash; " + title : ""}</div>${code(all.slice(a, b + 1).join("\n"))}`;
}

// Screenshot with numbered red callouts; marks = [[n, xPercent, yPercent], ...]
function annotated(file, caption, marks) {
  const badges = marks
    .map(([n, x, y]) => `<span class="badge" style="left:${x}%;top:${y}%">${n}</span>`)
    .join("");
  return figure(`<div class="annot"><img src="screens/${file}.png" alt="${esc(caption)}">${badges}</div>`, caption, "shot");
}

/* ------------------------------ SVG diagrams ------------------------------ */
const lines = (t) => String(t).split("\n");
function tspans(t, x, y, lh = 15) {
  const l = lines(t);
  const y0 = y - ((l.length - 1) * lh) / 2 + 4;
  return l.map((s, i) => `<text x="${x}" y="${y0 + i * lh}" text-anchor="middle">${esc(s)}</text>`).join("");
}
const svgWrap = (w, h, inner) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Liberation Sans, Arial, sans-serif" font-size="12">
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#1e293b"/></marker></defs>
<rect width="${w}" height="${h}" fill="#fff"/>${inner}</svg>`;
const box = (x, y, w, h, t, fill = "#eef2ff", stroke = "#4338ca") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>${tspans(t, x + w / 2, y + h / 2)}`;
const ext = (x, y, w, h, t) => box(x, y, w, h, t, "#fef9c3", "#a16207");
const proc = (cx, cy, r, t) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>${tspans(t, cx, cy, 14)}`;
const store = (x, y, w, h, id, t) =>
  `<g><line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#9f1239" stroke-width="1.8"/><line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y + h}" stroke="#9f1239" stroke-width="1.8"/><line x1="${x + 38}" y1="${y}" x2="${x + 38}" y2="${y + h}" stroke="#9f1239" stroke-width="1"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffe4e6" opacity=".55"/><text x="${x + 19}" y="${y + h / 2 + 4}" text-anchor="middle" font-weight="bold">${id}</text>${tspans(t, x + 38 + (w - 38) / 2, y + h / 2)}</g>`;
function arrow(pts, label, lx, ly, both = false) {
  const d = pts.map((q, i) => (i ? "L" : "M") + q[0] + "," + q[1]).join(" ");
  const lab = label
    ? lines(label).map((s, i) => `<text x="${lx}" y="${ly + i * 13}" text-anchor="middle" font-size="10.5" fill="#334155" font-style="italic" paint-order="stroke" stroke="#fff" stroke-width="3">${esc(s)}</text>`).join("")
    : "";
  return `<path d="${d}" fill="none" stroke="#1e293b" stroke-width="1.3" marker-end="url(#ar)" ${both ? 'marker-start="url(#ar)"' : ""}/>${lab}`;
}
const label = (x, y, t, size = 12, weight = "normal", anchor = "middle") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}">${esc(t)}</text>`;

module.exports = {
  state, esc, H1, H2, H3, p, ps, ul, ol, note, table, figure, shot, code, codeFile, snippet, between, annotated,
  svgWrap, box, ext, proc, store, arrow, label, tspans,
};
