import fs from 'node:fs';
import vm from 'node:vm';
import katex from 'katex';

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const file of ['data/extracted.js', 'data/curriculum.js', 'data/curriculum-part2.js', 'data/formulas.js']) {
  vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
}

const EXT = sandbox.window.GT2_EXTRACTED;
const CUR = sandbox.window.GT2_CURRICULUM;
const FORM = sandbox.window.GT2_FORMULAS;

const lessonIds = new Set(Object.keys(CUR.lessons));
let totalQ = 0, totalE = 0;
for (const ch of EXT.chapters) {
  totalQ += ch.questions.length;
  totalE += ch.exercises.length;
}

console.log('=== COUNTS ===');
console.log(`Curriculum chapters: ${CUR.chapters.length} (expected 6)`);
console.log(`Curriculum lessons:  ${lessonIds.size} (expected 25)`);
console.log(`Extracted questions: ${totalQ} (expected 122)`);
console.log(`Extracted exercises: ${totalE} (expected 164)`);
console.log(`Formula cards:       ${FORM.cards.length}`);

// Check links
const brokenLinks = [];
for (const l of Object.values(CUR.lessons)) {
  for (const p of l.prerequisites || []) {
    if (!lessonIds.has(p.id)) brokenLinks.push(`${l.id} pre -> ${p.id}`);
  }
  for (const n of l.leadsTo || []) {
    if (!lessonIds.has(n.id)) brokenLinks.push(`${l.id} leadsTo -> ${n.id}`);
  }
}
for (const c of FORM.cards) {
  if (!lessonIds.has(c.lesson)) brokenLinks.push(`formula "${c.title}" -> ${c.lesson}`);
}
for (const ch of EXT.chapters) {
  for (const q of ch.questions) if (!lessonIds.has(q.lessonId)) brokenLinks.push(`${q.id} -> ${q.lessonId}`);
  for (const e of ch.exercises) if (!lessonIds.has(e.lessonId)) brokenLinks.push(`${e.id} -> ${e.lessonId}`);
}
console.log(`Broken links: ${brokenLinks.length}`);
if (brokenLinks.length) console.log(brokenLinks);

// Strict KaTeX scan on all inline/display expressions
const katexErrors = [];
let formulaCount = 0;

function checkRawLatex(expr, displayMode, ctx) {
  formulaCount++;
  try {
    katex.renderToString(expr.trim(), { displayMode, throwOnError: true, strict: false });
  } catch (err) {
    katexErrors.push({ ctx, displayMode, expr, err: err.message });
  }
}

function scanText(str, ctx) {
  if (!str) return;
  let i = 0;
  while (i < str.length) {
    if (str[i] === '$' && str[i + 1] === '$') {
      const end = str.indexOf('$$', i + 2);
      if (end === -1) { katexErrors.push({ ctx, expr: str.slice(i, i + 40), err: 'Unclosed $$' }); return; }
      checkRawLatex(str.slice(i + 2, end), true, ctx);
      i = end + 2;
    } else if (str[i] === '$') {
      const end = str.indexOf('$', i + 1);
      if (end === -1) { katexErrors.push({ ctx, expr: str.slice(i, i + 40), err: 'Unclosed $' }); return; }
      checkRawLatex(str.slice(i + 1, end), false, ctx);
      i = end + 1;
    } else {
      i++;
    }
  }
}

// 1. Extracted
for (const ch of EXT.chapters) {
  ch.questions.forEach((q) => scanText(q.text, q.id));
  ch.exercises.forEach((e) => {
    scanText(e.title, `${e.id}.title`);
    e.parts.forEach((p) => scanText(p.content, `${e.id}.part`));
    if (e.benchmark) scanText(e.benchmark, `${e.id}.bm`);
  });
}

// 2. Curriculum
for (const ch of CUR.chapters) scanText(ch.description, `ch${ch.id}.desc`);
for (const l of Object.values(CUR.lessons)) {
  scanText(l.summary, `${l.id}.summary`);
  l.objectives.forEach((o, i) => scanText(o, `${l.id}.obj${i}`));
  (l.prerequisites || []).forEach((p) => scanText(p.reason, `${l.id}.pre.${p.id}`));
  (l.leadsTo || []).forEach((p) => scanText(p.reason, `${l.id}.next.${p.id}`));
  l.sections.forEach((s, i) => {
    scanText(s.title, `${l.id}.sec${i}.title`);
    if (s.body) scanText(s.body, `${l.id}.sec${i}.body`);
    if (s.latex) checkRawLatex(s.latex, true, `${l.id}.sec${i}.latex`);
    if (s.note) scanText(s.note, `${l.id}.sec${i}.note`);
    if (s.headers) s.headers.forEach((h) => scanText(h, `${l.id}.sec${i}.th`));
    if (s.rows) s.rows.forEach((r) => r.forEach((cell) => scanText(cell, `${l.id}.sec${i}.td`)));
  });
  (l.pitfalls || []).forEach((p, i) => scanText(p, `${l.id}.pitfall${i}`));
  if (l.workedExample) {
    scanText(l.workedExample.title, `${l.id}.ex.title`);
    scanText(l.workedExample.problem, `${l.id}.ex.prob`);
    l.workedExample.steps.forEach((st, i) => scanText(st, `${l.id}.ex.step${i}`));
  }
  Object.values(l.exerciseTags || {}).forEach((t) => scanText(t, `${l.id}.tag`));
}

// 3. Formulas
FORM.unification.forEach((u, i) => {
  scanText(u.domain, `uni${i}.domain`);
  scanText(u.boundary, `uni${i}.boundary`);
  scanText(u.formula, `uni${i}.formula`);
});
FORM.cards.forEach((c, i) => {
  scanText(c.title, `card${i}.title`);
  checkRawLatex(c.latex, true, `card${i}.latex`);
  scanText(c.desc, `card${i}.desc`);
});

console.log(`Total LaTeX formulas checked: ${formulaCount}`);
console.log(`KaTeX parse errors: ${katexErrors.length}`);
if (katexErrors.length) {
  for (const e of katexErrors) {
    console.log(`  [${e.ctx}] ${e.err}\n    expr: ${e.expr}`);
  }
  process.exit(1);
}
if (brokenLinks.length) process.exit(1);
console.log('ALL DATA & KATEX CHECKS PASSED!');
