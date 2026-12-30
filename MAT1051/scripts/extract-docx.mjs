import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';
import { XMLParser } from 'fast-xml-parser';
import katex from 'katex';

const GT2_DIR = 'd:\\UETDOCS\\GT2';
const OUT_FILE = path.resolve('data/extracted.js');

const CHAPTER_FILES = [
  {
    chapter: 1,
    file: 'On_tap_Chuong_1_Vec_to_va_Hinh_hoc_khong_gian.docx',
    title: 'Véc tơ và Hình học không gian',
    lessons: ['1.1', '1.2', '1.3', '1.4'],
  },
  {
    chapter: 2,
    file: 'On_tap_Chuong_2_Ham_vec_to.docx',
    title: 'Hàm véc tơ',
    lessons: ['2.1', '2.2', '2.3', '2.4'],
  },
  {
    chapter: 3,
    file: 'On_tap_Chuong_3_Dao_ham_rieng.docx',
    title: 'Đạo hàm riêng',
    lessons: ['3.1', '3.2', '3.3', '3.4'],
  },
  {
    chapter: 4,
    file: 'On_tap_Chuong_4_Tich_phan_nhieu_lop.docx',
    title: 'Tích phân nhiều lớp',
    lessons: ['4.1', '4.2', '4.3', '4.4', '4.5', '4.6'],
  },
  {
    chapter: 5,
    file: 'On_tap_Chuong_5_Tich_phan_duong_va_tich_phan_mat.docx',
    title: 'Tích phân đường và Tích phân mặt',
    lessons: ['5.1', '5.2', '5.3', '5.4'],
  },
  {
    chapter: 6,
    file: 'On_tap_Chuong_6_Phuong_trinh_vi_phan_tuyen_tinh_cap_hai.docx',
    title: 'Phương trình vi phân tuyến tính cấp hai',
    lessons: ['6.1', '6.2', '6.3'],
  },
];

const parser = new XMLParser({
  preserveOrder: true,
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  trimValues: false,
  parseTagValue: false,
});

const UNICODE_MAP = {
  '\u2212': '-',
  '\u2032': "'",
  '\u2033': "''",
  '\u2034': "'''",
  '\u2218': '\\circ ',
  '\u2260': '\\neq ',
  '\u00B1': '\\pm ',
  '\u00D7': '\\times ',
  '\u2202': '\\partial ',
  '\u2207': '\\nabla ',
  '\u2208': '\\in ',
  '\u2225': '\\| ',
  '\u2264': '\\le ',
  '\u2265': '\\ge ',
  '\u22C5': '\\cdot ',
  '\u22EF': '\\cdots ',
  '\u2192': '\\to ',
  '\u2026': '\\ldots ',
  '\u221E': '\\infty ',
  '\u03B1': '\\alpha ',
  '\u03B2': '\\beta ',
  '\u0394': '\\Delta ',
  '\u03B4': '\\delta ',
  '\u03B7': '\\eta ',
  '\u03B8': '\\theta ',
  '\u03BA': '\\kappa ',
  '\u03BB': '\\lambda ',
  '\u03BC': '\\mu ',
  '\u03A0': '\\Pi ',
  '\u03C0': '\\pi ',
  '\u03C1': '\\rho ',
  '\u03C3': '\\sigma ',
  '\u03C4': '\\tau ',
  '\u03D5': '\\phi ',
  '\u03C6': '\\varphi ',
  '\u03A9': '\\Omega ',
  '\u03C9': '\\omega ',
  '\u200B': '',
  '\u2001': '\\quad ',
  '\u2004': '\\,',
  '\u2005': '\\,',
  '\u2009': '\\,',
  '\u00A0': ' ',
};

const KNOWN_FUNCS = new Set([
  'sin', 'cos', 'tan', 'cot', 'sec', 'csc',
  'ln', 'log', 'exp', 'lim', 'arcsin', 'arccos', 'arctan',
  'sinh', 'cosh', 'tanh', 'min', 'max', 'det',
]);

const OP_NAMES = new Set(['curl', 'div', 'grad', 'proj', 'comp']);

const unknownTags = new Set();
const unknownNonAscii = new Set();

function tagName(node) {
  for (const k of Object.keys(node)) {
    if (k !== ':@' && k !== '#text') return k;
  }
  return null;
}

function getChildren(node, name) {
  const n = name || tagName(node);
  return Array.isArray(node[n]) ? node[n] : [];
}

function getChild(node, name) {
  return getChildren(node).find((c) => tagName(c) === name) || null;
}

function getChildrenByName(node, name) {
  return getChildren(node).filter((c) => tagName(c) === name);
}

function getAttr(node, attr) {
  return node?.[':@']?.[`@_${attr}`];
}

function getTextRaw(node) {
  let out = '';
  for (const c of getChildren(node)) {
    if (c['#text'] !== undefined) out += c['#text'];
    else out += getTextRaw(c);
  }
  return out;
}

function mapMathText(str) {
  let out = '';
  for (const ch of str) {
    if (Object.prototype.hasOwnProperty.call(UNICODE_MAP, ch)) {
      out += UNICODE_MAP[ch];
    } else if (ch.charCodeAt(0) > 127) {
      unknownNonAscii.add(`${ch} (U+${ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')})`);
      out += ch;
    } else {
      if (ch === '{') out += '\\{';
      else if (ch === '}') out += '\\}';
      else if (ch === '\\') out += '\\setminus ';
      else if (ch === '%') out += '\\%';
      else if (ch === '&') out += '\\&';
      else if (ch === '#') out += '\\#';
      else out += ch;
    }
  }
  return out;
}

function mapDelim(ch, side) {
  if (ch === '' || ch === undefined || ch === null) return '.';
  if (ch === '{') return '\\{';
  if (ch === '}') return '\\}';
  if (ch === '‖' || ch === '\u2016' || ch === '\u2225') return '\\|';
  if (ch === '⟨' || ch === '〈' || ch === '\u27E8' || ch === '\u2329') return '\\langle';
  if (ch === '⟩' || ch === '〉' || ch === '\u27E9' || ch === '\u232A') return '\\rangle';
  if (ch === '⌊' || ch === '\u230A') return '\\lfloor';
  if (ch === '⌋' || ch === '\u230B') return '\\rfloor';
  if (ch === '⌈' || ch === '\u2308') return '\\lceil';
  if (ch === '⌉' || ch === '\u2309') return '\\rceil';
  if (ch === '(' || ch === ')' || ch === '[' || ch === ']' || ch === '|') return ch;
  return ch;
}

function convertMathRun(node) {
  const rPr = getChild(node, 'm:rPr');
  const isNor = rPr && getChild(rPr, 'm:nor') !== null;
  const styNode = rPr ? getChild(rPr, 'm:sty') : null;
  const styVal = styNode ? getAttr(styNode, 'm:val') : null;
  const scrNode = rPr ? getChild(rPr, 'm:scr') : null;
  const scrVal = scrNode ? getAttr(scrNode, 'm:val') : null;

  const tNodes = getChildrenByName(node, 'm:t');
  const raw = tNodes.map((t) => getTextRaw(t)).join('');
  if (!raw) return '';

  // Check if plain Vietnamese prose or nor text
  if (isNor || /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(raw)) {
    const escaped = raw
      .replace(/\\/g, '\\textbackslash ')
      .replace(/%/g, '\\%')
      .replace(/&/g, '\\&')
      .replace(/#/g, '\\#')
      .replace(/_/g, '\\_')
      .replace(/\u200B/g, '')
      .replace(/\u00A0/g, ' ');
    return `\\text{${escaped}}`;
  }

  if (scrVal === 'double-struck') {
    return `\\mathbb{${mapMathText(raw)}}`;
  }
  if (scrVal === 'script') {
    return `\\mathcal{${mapMathText(raw)}}`;
  }

  if (styVal === 'b') {
    const mapped = mapMathText(raw).trim();
    if (/^[a-zA-Z0-9]+$/.test(mapped)) return `\\mathbf{${mapped}}`;
    return `\\mathbf{${mapped}}`;
  }

  if (styVal === 'p') {
    const trimmed = raw.trim();
    if (KNOWN_FUNCS.has(trimmed)) {
      return `\\${trimmed} `;
    }
    if (OP_NAMES.has(trimmed)) {
      return `\\operatorname{${trimmed}} `;
    }
    // Check leading/trailing space around operator name
    if (raw.length > 1 && /^[a-zA-Z]+$/.test(trimmed) && trimmed !== 'dx' && trimmed !== 'dy' && trimmed !== 'dz' && trimmed !== 'dt' && trimmed !== 'ds' && trimmed !== 'dA' && trimmed !== 'dV' && trimmed !== 'dS' && trimmed !== 'du' && trimmed !== 'dv' && trimmed !== 'dr') {
      if (['const', 'if', 'and', 'or', 'for', 'with', 'when'].includes(trimmed)) {
        return `\\text{${raw}}`;
      }
      return `\\mathrm{${trimmed}}`;
    }
    return mapMathText(raw);
  }

  return mapMathText(raw);
}

function convertMathChildren(children) {
  return children.map((c) => convertMathNode(c)).join('');
}

function convertMatrixRows(mNode) {
  const rows = getChildrenByName(mNode, 'm:mr');
  return rows.map((row) => {
    const cells = getChildrenByName(row, 'm:e');
    return cells.map((cell) => convertMathChildren(getChildren(cell)).trim()).join(' & ');
  }).join(' \\\\ ');
}

function convertMathNode(node) {
  const name = tagName(node);
  if (!name) return '';

  switch (name) {
    case 'm:oMath':
    case 'm:oMathPara':
    case 'm:e':
      return convertMathChildren(getChildren(node));
    case 'm:oMathParaPr':
    case 'm:rPr':
    case 'm:fPr':
    case 'm:dPr':
    case 'm:radPr':
    case 'm:naryPr':
    case 'm:accPr':
    case 'm:mPr':
    case 'm:sSubPr':
    case 'm:sSupPr':
    case 'm:sSubSupPr':
    case 'm:limLowPr':
    case 'm:limUppPr':
    case 'm:ctrlPr':
    case 'm:funcPr':
    case 'm:barPr':
    case 'm:eqArrPr':
      return '';
    case 'm:r':
      return convertMathRun(node);
    case 'm:f': {
      const num = getChild(node, 'm:num');
      const den = getChild(node, 'm:den');
      const fPr = getChild(node, 'm:fPr');
      const t = fPr ? getAttr(getChild(fPr, 'm:type'), 'm:val') : null;
      const numStr = num ? convertMathChildren(getChildren(num)).trim() : '';
      const denStr = den ? convertMathChildren(getChildren(den)).trim() : '';
      if (t === 'lin') return `${numStr}/${denStr}`;
      return `\\frac{${numStr}}{${denStr}}`;
    }
    case 'm:sSup': {
      const e = getChild(node, 'm:e');
      const sup = getChild(node, 'm:sup');
      const baseStr = e ? convertMathChildren(getChildren(e)).trim() : '';
      const supStr = sup ? convertMathChildren(getChildren(sup)).trim() : '';
      // Avoid double braces on simple single char, safe to brace when needed
      return `{${baseStr}}^{${supStr}}`;
    }
    case 'm:sSub': {
      const e = getChild(node, 'm:e');
      const sub = getChild(node, 'm:sub');
      const baseStr = e ? convertMathChildren(getChildren(e)).trim() : '';
      const subStr = sub ? convertMathChildren(getChildren(sub)).trim() : '';
      return `{${baseStr}}_{${subStr}}`;
    }
    case 'm:sSubSup': {
      const e = getChild(node, 'm:e');
      const sub = getChild(node, 'm:sub');
      const sup = getChild(node, 'm:sup');
      const baseStr = e ? convertMathChildren(getChildren(e)).trim() : '';
      const subStr = sub ? convertMathChildren(getChildren(sub)).trim() : '';
      const supStr = sup ? convertMathChildren(getChildren(sup)).trim() : '';
      return `{${baseStr}}_{${subStr}}^{${supStr}}`;
    }
    case 'm:rad': {
      const radPr = getChild(node, 'm:radPr');
      const degHide = radPr ? getAttr(getChild(radPr, 'm:degHide'), 'm:val') : null;
      const deg = getChild(node, 'm:deg');
      const e = getChild(node, 'm:e');
      const eStr = e ? convertMathChildren(getChildren(e)).trim() : '';
      const degStr = deg ? convertMathChildren(getChildren(deg)).trim() : '';
      if (degHide === 'on' || degHide === '1' || !degStr) {
        return `\\sqrt{${eStr}}`;
      }
      return `\\sqrt[${degStr}]{${eStr}}`;
    }
    case 'm:acc': {
      const accPr = getChild(node, 'm:accPr');
      const chrNode = accPr ? getChild(accPr, 'm:chr') : null;
      const chr = chrNode ? getAttr(chrNode, 'm:val') : '\u0302';
      const e = getChild(node, 'm:e');
      const eStr = e ? convertMathChildren(getChildren(e)).trim() : '';
      const plainLen = eStr.replace(/\\[a-zA-Z]+|[{}\s]/g, '').length;
      if (chr === '\u20D7' || chr === '→') {
        return plainLen > 1 ? `\\overrightarrow{${eStr}}` : `\\vec{${eStr}}`;
      }
      if (chr === '\u0304' || chr === '\u00AF' || chr === '¯' || chr === '̄') {
        return `\\bar{${eStr}}`;
      }
      if (chr === '\u0302' || chr === '^' || chr === 'ˆ') {
        return `\\hat{${eStr}}`;
      }
      if (chr === '\u0303' || chr === '~') {
        return `\\tilde{${eStr}}`;
      }
      if (chr === '\u0307' || chr === '˙') {
        return `\\dot{${eStr}}`;
      }
      if (chr === '\u0308') {
        return `\\ddot{${eStr}}`;
      }
      return `\\vec{${eStr}}`;
    }
    case 'm:bar': {
      const e = getChild(node, 'm:e');
      const eStr = e ? convertMathChildren(getChildren(e)).trim() : '';
      return `\\overline{${eStr}}`;
    }
    case 'm:nary': {
      const naryPr = getChild(node, 'm:naryPr');
      const chrNode = naryPr ? getChild(naryPr, 'm:chr') : null;
      const chr = chrNode ? getAttr(chrNode, 'm:val') : '∫';
      const subHide = naryPr ? getAttr(getChild(naryPr, 'm:subHide'), 'm:val') : null;
      const supHide = naryPr ? getAttr(getChild(naryPr, 'm:supHide'), 'm:val') : null;
      const sub = getChild(node, 'm:sub');
      const sup = getChild(node, 'm:sup');
      const e = getChild(node, 'm:e');
      const naryMap = {
        '∫': '\\int',
        '∬': '\\iint',
        '∭': '\\iiint',
        '∮': '\\oint',
        '∯': '\\oiint',
        '∑': '\\sum',
        '∏': '\\prod',
      };
      let cmd = naryMap[chr] || '\\int';
      const subStr = sub && subHide !== 'on' && subHide !== '1' ? convertMathChildren(getChildren(sub)).trim() : '';
      const supStr = sup && supHide !== 'on' && supHide !== '1' ? convertMathChildren(getChildren(sup)).trim() : '';
      const eStr = e ? convertMathChildren(getChildren(e)).trim() : '';
      if (subStr) cmd += `_{${subStr}}`;
      if (supStr) cmd += `^{${supStr}}`;
      return `${cmd} ${eStr}`;
    }
    case 'm:limLow': {
      const e = getChild(node, 'm:e');
      const lim = getChild(node, 'm:lim');
      const eStr = e ? convertMathChildren(getChildren(e)).trim() : '';
      const limStr = lim ? convertMathChildren(getChildren(lim)).trim() : '';
      if (eStr === '\\lim' || eStr === 'lim' || eStr === '\\lim ') {
        return `\\lim_{${limStr}} `;
      }
      return `\\mathop{${eStr}}\\limits_{${limStr}} `;
    }
    case 'm:limUpp': {
      const e = getChild(node, 'm:e');
      const lim = getChild(node, 'm:lim');
      const eStr = e ? convertMathChildren(getChildren(e)).trim() : '';
      const limStr = lim ? convertMathChildren(getChildren(lim)).trim() : '';
      return `\\overset{${limStr}}{${eStr}}`;
    }
    case 'm:d': {
      const dPr = getChild(node, 'm:dPr');
      const begNode = dPr ? getChild(dPr, 'm:begChr') : null;
      const endNode = dPr ? getChild(dPr, 'm:endChr') : null;
      const sepNode = dPr ? getChild(dPr, 'm:sepChr') : null;
      const begChr = begNode ? (getAttr(begNode, 'm:val') ?? '(') : '(';
      const endChr = endNode ? (getAttr(endNode, 'm:val') ?? ')') : ')';
      const sepChr = sepNode ? (getAttr(sepNode, 'm:val') ?? '|') : '|';
      const eNodes = getChildrenByName(node, 'm:e');

      // Special handling when delimiter wraps a single matrix node
      if (eNodes.length === 1) {
        const inner = getChildren(eNodes[0]).filter((c) => {
          const tn = tagName(c);
          return tn && tn !== 'm:ctrlPr';
        });
        if (inner.length === 1 && tagName(inner[0]) === 'm:m') {
          const rowsLatex = convertMatrixRows(inner[0]);
          if (begChr === '{' && (endChr === '' || endChr === undefined)) {
            return `\\begin{cases} ${rowsLatex} \\end{cases}`;
          }
          if (begChr === '|' && endChr === '|') {
            return `\\begin{vmatrix} ${rowsLatex} \\end{vmatrix}`;
          }
          if (begChr === '(' && endChr === ')') {
            return `\\begin{pmatrix} ${rowsLatex} \\end{pmatrix}`;
          }
          if (begChr === '[' && endChr === ']') {
            return `\\begin{bmatrix} ${rowsLatex} \\end{bmatrix}`;
          }
          return `\\left${mapDelim(begChr, 'l')} \\begin{aligned} ${rowsLatex} \\end{aligned} \\right${mapDelim(endChr, 'r')}`;
        }
      }

      const sepLatex = sepChr === '' ? '' : (sepChr === '|' ? ' \\mid ' : ` ${mapDelim(sepChr, 'm')} `);
      const content = eNodes.map((en) => convertMathChildren(getChildren(en)).trim()).join(sepLatex);
      // Clean simple parens vs \left/\right
      const needsLeftRight = /\\(frac|sum|int|iint|iiint|oint|begin|sqrt|vec|overrightarrow|lim)/.test(content) || content.length > 18 || begChr === '{' || begChr === '‖' || begChr === '\u2225' || begChr === '⟨' || endChr === '' || begChr === '';
      const lb = mapDelim(begChr, 'l');
      const rb = mapDelim(endChr, 'r');
      if (needsLeftRight) {
        return `\\left${lb} ${content} \\right${rb}`;
      }
      return `${lb}${content}${rb}`;
    }
    case 'm:m': {
      return `\\begin{aligned} ${convertMatrixRows(node)} \\end{aligned}`;
    }
    case 'm:func': {
      const fName = getChild(node, 'm:fName');
      const e = getChild(node, 'm:e');
      return `${fName ? convertMathChildren(getChildren(fName)).trim() : ''} ${e ? convertMathChildren(getChildren(e)).trim() : ''}`;
    }
    case 'm:eqArr': {
      const eNodes = getChildrenByName(node, 'm:e');
      const rows = eNodes.map((en) => convertMathChildren(getChildren(en)).trim()).join(' \\\\ ');
      return `\\begin{aligned} ${rows} \\end{aligned}`;
    }
    default:
      if (name.startsWith('m:')) {
        unknownTags.add(name);
        return convertMathChildren(getChildren(node));
      }
      return '';
  }
}

function cleanLatex(s) {
  let out = s
    .replace(/\s+/g, ' ')
    .replace(/\{\s*\}/g, '{}')
    .replace(/\\text\{\s*\}/g, '')
    .replace(/\\quad\s+/g, '\\quad ')
    .replace(/\\,\s+/g, '\\,')
    .trim();
  // Remove redundant outer braces in simple x^2 cases ONLY if safe — skip for safety, KaTeX renders {x}^{2} identically!
  return out;
}

function paragraphToText(pNode) {
  let parts = [];
  let hasDisplayMath = false;
  let onlyDisplayMath = true;
  let styleId = '';

  const pPr = getChild(pNode, 'w:pPr');
  if (pPr) {
    const pStyle = getChild(pPr, 'w:pStyle');
    if (pStyle) styleId = getAttr(pStyle, 'w:val') || '';
  }

  for (const child of getChildren(pNode)) {
    const name = tagName(child);
    if (name === 'w:r') {
      const tNodes = getChildrenByName(child, 'w:t');
      const tabNodes = getChildrenByName(child, 'w:tab');
      const brNodes = getChildrenByName(child, 'w:br');
      let txt = tNodes.map((t) => getTextRaw(t)).join('');
      if (tabNodes.length) txt += ' ';
      if (brNodes.length) txt += '\n';
      if (txt.trim()) onlyDisplayMath = false;
      parts.push(txt);
    } else if (name === 'm:oMath') {
      const latex = cleanLatex(convertMathNode(child));
      if (latex) {
        onlyDisplayMath = false;
        // Escape any literal $ just in case
        parts.push(`$${latex}$`);
      }
    } else if (name === 'm:oMathPara') {
      hasDisplayMath = true;
      const inner = getChild(child, 'm:oMath');
      const latex = cleanLatex(convertMathNode(inner || child));
      if (latex) {
        parts.push(`$$${latex}$$`);
      }
    } else if (name === 'w:hyperlink') {
      const txt = getTextRaw(child);
      if (txt.trim()) onlyDisplayMath = false;
      parts.push(txt);
    }
  }

  let text = parts.join('')
    .replace(/\u00A0/g, ' ')
    .replace(/\u200B/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/ \$/g, ' $')
    .replace(/\$ /g, '$ ')
    .trim();

  return { text, styleId, hasDisplayMath, onlyDisplayMath: onlyDisplayMath && hasDisplayMath };
}

function tableToRows(tblNode) {
  const rows = [];
  for (const tr of getChildrenByName(tblNode, 'w:tr')) {
    const cells = [];
    for (const tc of getChildrenByName(tr, 'w:tc')) {
      const ps = getChildrenByName(tc, 'w:p').map((p) => paragraphToText(p).text).filter(Boolean);
      cells.push(ps.join(' '));
    }
    if (cells.length) rows.push(cells);
  }
  return rows;
}

function normalizeSectionKey(text, chapterDef) {
  const t = text.trim();
  const c = chapterDef.chapter;

  // Detect synthesis section in Chapter 4
  if (/bài tập tổng hợp/i.test(t)) return 'synthesis';

  // Pattern: "Phần 1. ..." or "1. ..." or "6.1. ..."
  let m = t.match(/^Phần\s+(\d+)\./i);
  if (m) return `${c}.${m[1]}`;

  m = t.match(/^(\d+)\.(\d+)\./);
  if (m && Number(m[1]) === c) return `${c}.${m[2]}`;

  m = t.match(/^(\d+)\.\s+/);
  if (m && Number(m[1]) >= 1 && Number(m[1]) <= chapterDef.lessons.length) {
    return `${c}.${m[1]}`;
  }

  return null;
}

function parseExerciseRange(label) {
  const clean = label.trim().replace(/\s+/g, '').replace(/[—-]/g, '–');
  const m = clean.match(/^(\d+)–(\d+)$/);
  if (m) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    const nums = [];
    for (let i = a; i <= b; i++) nums.push(i);
    return nums;
  }
  const single = clean.match(/^(\d+)$/);
  if (single) return [Number(single[1])];
  return [];
}

function cleanTextForDisplay(s) {
  // Fix accidental spaces before punctuation after inline math
  return s
    .replace(/\s+\./g, '.')
    .replace(/\s+,/g, ',')
    .replace(/\s+;/g, ';')
    .replace(/\s+:/g, ':')
    .replace(/\s+\?/g, '?')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .trim();
}

function parseChapterDoc(chapterDef, xmlText) {
  const parsed = parser.parse(xmlText);
  const doc = parsed.find((n) => tagName(n) === 'w:document');
  const body = doc ? getChild(doc, 'w:body') : null;
  if (!body) throw new Error(`Missing w:body in ${chapterDef.file}`);

  const blocks = [];
  for (const child of getChildren(body)) {
    const name = tagName(child);
    if (name === 'w:p') {
      const p = paragraphToText(child);
      if (p.text) blocks.push({ type: 'p', ...p });
    } else if (name === 'w:tbl') {
      blocks.push({ type: 'tbl', rows: tableToRows(child) });
    }
  }

  let mode = 'intro'; // intro | questions | exercises | benchmarks
  let currentLesson = null;
  const overviewRows = [];
  const benchmarkMap = {}; // exNum -> benchmarkText
  const benchmarkGroups = [];
  const questionsByLesson = {};
  const exercisesByLesson = {};
  const sectionTitles = {};
  let questionCounter = 0;

  for (const lid of chapterDef.lessons) {
    questionsByLesson[lid] = [];
    exercisesByLesson[lid] = [];
  }
  exercisesByLesson.synthesis = [];

  for (const b of blocks) {
    if (b.type === 'tbl') {
      if (mode === 'intro') {
        for (let i = 1; i < b.rows.length; i++) overviewRows.push(b.rows[i]);
      } else if (mode === 'benchmarks') {
        for (let i = 1; i < b.rows.length; i++) {
          const row = b.rows[i];
          if (row.length >= 2) {
            const label = row[0].trim();
            const ans = cleanTextForDisplay(row[1]);
            const nums = parseExerciseRange(label);
            benchmarkGroups.push({ label, nums, answer: ans });
            for (const n of nums) {
              benchmarkMap[n] = { label, answer: ans, grouped: nums.length > 1 };
            }
          }
        }
      }
      continue;
    }

    const txt = b.text.trim();

    if (/^I\.\s*Câu hỏi ôn tập/i.test(txt)) {
      mode = 'questions';
      currentLesson = null;
      continue;
    }
    if (/^II\.\s*Bài tập/i.test(txt)) {
      mode = 'exercises';
      currentLesson = null;
      continue;
    }
    if (/^III\.\s*Mốc tự kiểm tra/i.test(txt)) {
      mode = 'benchmarks';
      currentLesson = null;
      continue;
    }

    if (mode === 'questions') {
      const secKey = normalizeSectionKey(txt, chapterDef);
      if (secKey && !txt.startsWith('Bài ') && txt.length < 130) {
        currentLesson = secKey;
        sectionTitles[secKey] = txt;
        continue;
      }
      if (currentLesson) {
        questionCounter++;
        questionsByLesson[currentLesson].push({
          id: `C${chapterDef.chapter}-Q${questionCounter}`,
          number: questionCounter,
          lessonId: currentLesson,
          text: cleanTextForDisplay(txt),
        });
      }
      continue;
    }

    if (mode === 'exercises') {
      // Check if it's a section heading first
      const exMatch = txt.match(/^Bài\s+(\d+)\s*[—–-]\s*([^.]+?)\.\s*(.*)$/s);
      if (exMatch) {
        const num = Number(exMatch[1]);
        const title = cleanTextForDisplay(exMatch[2]);
        const bodyStart = cleanTextForDisplay(exMatch[3]);
        const targetLesson = currentLesson || chapterDef.lessons[0];
        exercisesByLesson[targetLesson].push({
          id: `C${chapterDef.chapter}-E${num}`,
          chapter: chapterDef.chapter,
          number: num,
          lessonId: targetLesson,
          title,
          parts: bodyStart ? [{ type: 'p', content: bodyStart }] : [],
        });
        continue;
      }

      const secKey = normalizeSectionKey(txt, chapterDef);
      if (secKey && txt.length < 130) {
        currentLesson = secKey;
        if (!sectionTitles[secKey]) sectionTitles[secKey] = txt;
        continue;
      }

      // Otherwise continuation paragraph/display equation of the current exercise
      if (currentLesson && exercisesByLesson[currentLesson].length > 0) {
        const ex = exercisesByLesson[currentLesson][exercisesByLesson[currentLesson].length - 1];
        if (b.onlyDisplayMath) {
          ex.parts.push({ type: 'math', content: txt });
        } else {
          ex.parts.push({ type: 'p', content: cleanTextForDisplay(txt) });
        }
      }
      continue;
    }
  }

  // Flatten exercises & attach benchmarks
  const allExercises = [];
  for (const key of [...chapterDef.lessons, 'synthesis']) {
    for (const ex of exercisesByLesson[key]) {
      const bm = benchmarkMap[ex.number] || null;
      ex.benchmark = bm ? bm.answer : null;
      ex.benchmarkLabel = bm ? bm.label : null;
      ex.benchmarkGrouped = bm ? bm.grouped : false;
      // Convert synthesis exercises in Chapter 4 to lessonId '4.6' with isSynthesis flag so every exercise belongs to a real lesson while staying tagged
      if (key === 'synthesis') {
        ex.lessonId = '4.6';
        ex.isSynthesis = true;
      } else {
        ex.isSynthesis = false;
      }
      allExercises.push(ex);
    }
  }
  allExercises.sort((a, b) => a.number - b.number);

  const allQuestions = [];
  for (const lid of chapterDef.lessons) {
    allQuestions.push(...questionsByLesson[lid]);
  }

  return {
    chapter: chapterDef.chapter,
    title: chapterDef.title,
    sourceFile: chapterDef.file,
    lessons: chapterDef.lessons,
    sectionTitles,
    questions: allQuestions,
    exercises: allExercises,
    benchmarkGroups,
  };
}

function validateLatexString(str, context, errors) {
  // Match $$...$$ first, then $...$
  let i = 0;
  while (i < str.length) {
    if (str[i] === '$' && str[i + 1] === '$') {
      const end = str.indexOf('$$', i + 2);
      if (end === -1) {
        errors.push({ context, expr: str.slice(i, i + 40), err: 'Unclosed $$' });
        break;
      }
      const expr = str.slice(i + 2, end).trim();
      try {
        katex.renderToString(expr, { displayMode: true, throwOnError: true, strict: false });
      } catch (e) {
        errors.push({ context, expr, err: e.message });
      }
      i = end + 2;
    } else if (str[i] === '$') {
      const end = str.indexOf('$', i + 1);
      if (end === -1) {
        errors.push({ context, expr: str.slice(i, i + 40), err: 'Unclosed $' });
        break;
      }
      const expr = str.slice(i + 1, end).trim();
      try {
        katex.renderToString(expr, { displayMode: false, throwOnError: true, strict: false });
      } catch (e) {
        errors.push({ context, expr, err: e.message });
      }
      i = end + 1;
    } else {
      i++;
    }
  }
}

async function main() {
  const chapters = [];
  let totalQ = 0;
  let totalE = 0;

  for (const def of CHAPTER_FILES) {
    const fullPath = path.join(GT2_DIR, def.file);
    const buf = fs.readFileSync(fullPath);
    const zip = await JSZip.loadAsync(buf);
    const xmlText = await zip.file('word/document.xml').async('string');
    const ch = parseChapterDoc(def, xmlText);
    chapters.push(ch);
    totalQ += ch.questions.length;
    totalE += ch.exercises.length;
    console.log(`Chapter ${def.chapter}: ${ch.questions.length} questions, ${ch.exercises.length} exercises, ${ch.benchmarkGroups.length} benchmark rows`);
  }

  console.log(`\nTOTAL: ${chapters.length} chapters, ${totalQ} questions, ${totalE} exercises`);
  if (unknownTags.size) console.log('Unknown OMML tags:', [...unknownTags]);
  if (unknownNonAscii.size) console.log('Unknown non-ASCII math chars:', [...unknownNonAscii]);

  // Validate all LaTeX formulas
  const errors = [];
  for (const ch of chapters) {
    for (const q of ch.questions) {
      validateLatexString(q.text, q.id, errors);
    }
    for (const ex of ch.exercises) {
      validateLatexString(ex.title, `${ex.id}.title`, errors);
      for (const p of ex.parts) {
        validateLatexString(p.content, `${ex.id}.part`, errors);
      }
      if (ex.benchmark) {
        validateLatexString(ex.benchmark, `${ex.id}.benchmark`, errors);
      }
    }
  }

  if (errors.length) {
    console.log(`\nKaTeX validation errors: ${errors.length}`);
    for (const e of errors.slice(0, 25)) {
      console.log(`  [${e.context}] ${e.err}\n    expr: ${e.expr}`);
    }
  } else {
    console.log('\nKaTeX validation: 0 errors across all extracted formulas!');
  }

  const output = `// Auto-generated from d:\\UETDOCS\\GT2\\*.docx by scripts/extract-docx.mjs
window.GT2_EXTRACTED = ${JSON.stringify({ chapters, stats: { chapters: chapters.length, questions: totalQ, exercises: totalE } }, null, 2)};
`;
  fs.writeFileSync(OUT_FILE, output, 'utf8');
  console.log(`Wrote ${OUT_FILE} (${(fs.statSync(OUT_FILE).size / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
