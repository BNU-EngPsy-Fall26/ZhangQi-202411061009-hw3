// 作业三 · 工具层：课件检索、联网检索、SDT / Fitts 计算器
// 课程代理没有原生 function calling，这里由前端执行工具，再把结果回填给模型。

const STOP = new Set(['什么', '为什么', '怎么', '如何', '请', '帮我', '解释', '一下', '这个', '那个', '哪些', '以及', '可以', '有没有', '一个', '问题', '介绍', '说说', '讲讲', '区别', '关系', '吗', '呢', '的', '是', '和', '与', '在', '有', '我', '你']);

function norm(s) {
  return String(s || '').normalize('NFKC').toLowerCase().replace(/[′’‘]/g, "'");
}

function termsOf(query) {
  const q = norm(query);
  const set = new Set();
  // 英文、数字、希腊字母
  (q.match(/[a-z0-9βγδ′'’]+/g) || []).forEach((t) => {
    if (t.length >= 1 && !STOP.has(t)) set.add(t);
  });
  // 中文：按标点切段，再取 2–5 字 n-gram
  const segs = q.split(/[^\u4e00-\u9fff]+/).filter(Boolean);
  for (const seg of segs) {
    if (seg.length < 2) continue;
    const maxN = Math.min(5, seg.length);
    for (let n = 2; n <= maxN; n++) {
      for (let i = 0; i + n <= seg.length; i++) {
        const t = seg.slice(i, i + n);
        if (!STOP.has(t)) set.add(t);
      }
    }
  }
  return [...set].sort((a, b) => b.length - a.length).slice(0, 40);
}

let corpusCache = null;
function hasUnknownAscii(query) {
  const ts = (norm(query).match(/[a-z][a-z0-9\-′']{3,}/g) || []);
  if (!ts.length) return false;
  if (!corpusCache) corpusCache = (window.COURSEWARE && window.COURSEWARE.pages || []).map((p) => norm(p.x)).join(' ');
  return ts.some((t) => !corpusCache.includes(t));
}

function countIn(text, term, cap = 8) {
  let n = 0, pos = 0;
  while (n < cap) {
    pos = text.indexOf(term, pos);
    if (pos === -1) break;
    n++;
    pos += term.length;
  }
  return n;
}

function makeSnippet(text, terms, max = 280) {
  let best = -1;
  for (const t of terms) {
    const i = text.indexOf(t);
    if (i >= 0 && (best < 0 || i < best)) best = i;
  }
  if (best < 0) return text.slice(0, max).replace(/\n/g, ' ') + (text.length > max ? '…' : '');
  const start = Math.max(0, best - 90);
  const end = Math.min(text.length, start + max);
  return (start > 0 ? '…' : '') + text.slice(start, end).replace(/\n/g, ' ') + (end < text.length ? '…' : '');
}

function searchCourseware(query, opts = {}) {
  const all = (window.COURSEWARE && window.COURSEWARE.pages) || [];
  const week = Number(opts.week || 0);
  const limit = Number(opts.limit || 5);
  const terms = termsOf(query);
  if (!terms.length) return { results: [], fallback: false, terms: [] };
  const asksDefinition = /什么|区别|关系|为什么|怎么|如何|定义|含义|原理|一页看懂/.test(query);

  function scorePages(list) {
    return list.map((p) => {
      const title = norm(p.t);
      const text = norm(p.x);
      let score = 0;
      let covered = 0;
      for (const t of terms) {
        const w = Math.min(t.length, 4);
        const inTitle = countIn(title, t, 3);
        const inText = countIn(text, t);
        const atStart = title.indexOf(t) === 0 ? 6 : 0;
        if (inTitle || inText) {
          score += w * (inTitle * 4 + atStart + inText);
          covered++;
        }
      }
      score += covered * 4;
      if (asksDefinition && /定义|是什么|模型|基础|直觉|一页看懂|一图看懂|关系|区别|计算|小结/.test(p.t)) score += 10;
      // 作业/评分标准页在非作业问题中降权
      if (/作业|评分标准|提交方式/.test(p.t) && !/作业|评分|提交/.test(query)) score *= 0.25;
      return { ...p, score };
    }).filter((p) => p.score > 0).sort((a, b) => b.score - a.score);
  }

  let pool = week ? all.filter((p) => p.w === week) : all;
  let results = scorePages(pool);
  let fallback = false;
  if (!results.length && week) {
    results = scorePages(all);
    fallback = results.length > 0;
  }
  results = results.slice(0, limit).map((r) => ({
    week: r.w,
    page: r.p,
    title: r.t,
    label: 'W' + r.w + ' p' + r.p,
    snippet: makeSnippet(norm(r.x), terms),
    score: r.score,
  }));
  return { results, fallback, terms };
}

function formatCourseware(res) {
  if (!res.results.length) return '课件检索：没有找到直接相关的页。';
  const lines = res.results.map((r, i) => `${i + 1}. ${r.label}《${r.title}》\n   ${r.snippet}`);
  return '课件检索结果（可用于回答与【出处】）：\n' + lines.join('\n') + (res.fallback ? '\n注意：本周没有直接命中，以下结果来自其他周，引用时请说明跨周。' : '');
}

// ── 联网检索：只用无密钥、支持 CORS 的公开接口 ────────────────────────────
function cleanQuery(q) {
  return String(q || '')
    .replace(/[？?！!。，,、；;：:]/g, ' ')
    .replace(/是谁提出的|是谁|是什么|为什么|怎么|如何|请|帮我|解释|一下|有哪些|有什么区别|有什么区别|区别|关系|吗|呢|的六个维度|六个维度/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchJSON(url, ms = 9000) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctl.signal, headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function searchWiki(query) {
  const q = encodeURIComponent(query);
  const url = `https://zh.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrlimit=3&prop=extracts&exintro=1&explaintext=1&format=json&origin=*&utf8=1`;
  const data = await fetchJSON(url);
  const pages = (data.query && data.query.pages) || {};
  return Object.values(pages).slice(0, 3).map((p) => ({
    kind: '百科',
    title: p.title,
    snippet: String(p.extract || '').slice(0, 420).replace(/\n/g, ' '),
    url: 'https://zh.wikipedia.org/wiki/' + encodeURIComponent(p.title),
  })).filter((x) => x.snippet);
}

async function searchOpenAlex(query) {
  const q = encodeURIComponent(query);
  const url = `https://api.openalex.org/works?search=${q}&per-page=3&select=title,publication_year,doi,primary_location,authorships`;
  const data = await fetchJSON(url);
  return (data.results || []).slice(0, 3).map((w) => ({
    kind: '学术',
    title: w.title || '(无标题)',
    snippet: [
      w.publication_year ? String(w.publication_year) : '',
      (w.authorships || []).slice(0, 3).map((a) => a.author && a.author.display_name).filter(Boolean).join(', '),
      w.primary_location && w.primary_location.source ? w.primary_location.source.display_name : '',
    ].filter(Boolean).join(' · '),
    url: w.doi || (w.primary_location && w.primary_location.landing_page_url) || '',
  })).filter((x) => x.title);
}

async function searchDDG(query) {
  const q = encodeURIComponent(query);
  const url = `https://api.duckduckgo.com/?q=${q}&format=json&no_html=1&skip_disambig=1`;
  const data = await fetchJSON(url);
  const out = [];
  if (data.AbstractText) out.push({ kind: '网页', title: data.Heading || query, snippet: String(data.AbstractText).slice(0, 420), url: data.AbstractURL || '' });
  const topics = (data.RelatedTopics || []).flatMap((t) => (t.Topics ? t.Topics : [t])).slice(0, 3);
  for (const t of topics) {
    if (t.Text && t.FirstURL) out.push({ kind: '网页', title: t.Text.slice(0, 60), snippet: t.Text.slice(0, 300), url: t.FirstURL });
  }
  return out.filter((x) => x.snippet);
}

function webRelevance(item, terms) {
  const text = norm((item.title || '') + ' ' + (item.snippet || ''));
  let score = 0;
  for (const t of terms) {
    if (!t || !text.includes(t)) continue;
    score += Math.min(t.length, 4);
  }
  return score;
}

async function searchWeb(query) {
  const q = cleanQuery(query) || query;
  const academic = /研究|论文|文献|综述|元分析|效应|实验|理论|模型|effect|study|theory|model|paper/i.test(query);
  const tasks = [searchWiki(q).catch(() => []), academic ? searchOpenAlex(q).catch(() => []) : Promise.resolve([])];
  const [wiki, papers] = await Promise.all(tasks);
  let results = [...wiki, ...papers];
  if (!results.length) {
    try { results = await searchDDG(q); } catch (e) { results = []; }
  }
  // 只保留与本问题有词面重叠的结果，避免把无关百科/论文塞进回答和出处
  const terms = termsOf(q);
  const seen = new Set();
  results = results
    .map((r) => ({ ...r, relevance: webRelevance(r, terms) }))
    .filter((r) => r.relevance > 0)
    .filter((r) => {
      const k = (r.title || '') + '|' + (r.url || '');
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 3);
  return results;
}

function formatWeb(results) {
  if (!results.length) return '联网检索：没有找到可用的公开资料。不要编造链接或文献。';
  const lines = results.map((r, i) => `${i + 1}. [${r.kind}] ${r.title}\n   ${r.snippet}${r.url ? '\n   链接：' + r.url : ''}`);
  return '公开网络资料（未经课程材料核对，引用时必须标注并附链接）：\n' + lines.join('\n');
}

// ── 计算器 ────────────────────────────────────────────────────────────────
function probit(p) {
  // Acklam 逆正态近似
  if (p <= 0) p = 1e-6;
  if (p >= 1) p = 1 - 1e-6;
  const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
  const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
  const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
  const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
  const plow = 0.02425, phigh = 1 - plow;
  let q, r;
  if (p < plow) {
    q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p <= phigh) {
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
}

function normalCDF(z) {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}
function erf(x) {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x >= 0 ? y : -y;
}

function extractSDT(text) {
  const s = String(text || '');
  const get = (re) => { const m = s.match(re); return m ? Number(m[1]) : null; };
  const hits = get(/击中\s*(?:次数|数)?\s*[:：=]?\s*(\d+)/);
  const misses = get(/漏报\s*(?:次数|数)?\s*[:：=]?\s*(\d+)/);
  const fa = get(/虚报\s*(?:次数|数)?\s*[:：=]?\s*(\d+)/);
  const cr = get(/正确拒斥\s*(?:次数|数)?\s*[:：=]?\s*(\d+)/);
  if ([hits, misses, fa, cr].every((x) => x !== null)) {
    return { hits, misses, false_alarms: fa, correct_rejections: cr };
  }
  return null;
}

function sdtCalculator(a = {}) {  const H0 = Number(a.hits || 0), M = Number(a.misses || 0), F0 = Number(a.false_alarms || 0), CR = Number(a.correct_rejections || 0);
  const nS = H0 + M, nN = F0 + CR;
  if (nS <= 0 || nN <= 0) return '需要同时提供信号试次（击中+漏报）和噪音试次（虚报+正确拒斥）。';
  const extreme = H0 === 0 || M === 0 || F0 === 0 || CR === 0;
  const H = extreme ? (H0 + 0.5) / (nS + 1) : H0 / nS;
  const F = extreme ? (F0 + 0.5) / (nN + 1) : F0 / nN;
  const zH = probit(H), zF = probit(F);
  const d = zH - zF;
  const c = -0.5 * (zH + zF);
  const beta = Math.exp((zF * zF - zH * zH) / 2);
  const auc = normalCDF(d / Math.SQRT2);
  const bias = c > 0.2 ? '偏保守（少报「有」）' : c < -0.2 ? '偏宽松（多报「有」）' : '接近中性';
  return [
    `原始数据：击中 ${H0} / 信号试次 ${nS}，虚报 ${F0} / 噪音试次 ${nN}${extreme ? '（含 0 格，已做 0.5 校正）' : ''}`,
    `击中率 H = ${H0}/${nS} = ${(H * 100).toFixed(1)}%，虚报率 F = ${F0}/${nN} = ${(F * 100).toFixed(1)}%`,
    `z(H) = ${zH.toFixed(2)}，z(F) = ${zF.toFixed(2)}`,
    `d′ = z(H) − z(F) = ${zH.toFixed(2)} − (${zF.toFixed(2)}) = ${d.toFixed(2)}（敏感性：越大越能区分信号与噪音）`,
    `c = −0.5 × [z(H) + z(F)] = −0.5 × [${zH.toFixed(2)} + (${zF.toFixed(2)})] = ${c.toFixed(2)}（${bias}）`,
    `β = ${beta.toFixed(2)}（越大越保守）`,
    `AUC ≈ ${auc.toFixed(3)}（不依赖标准的整体区分能力）`,
  ].join('\n');
}

function fittsCalculator(a = {}) {
  const A = Number(a.distance), W = Number(a.width);
  if (!(A > 0) || !(W > 0)) return '需要提供 distance（距离 A）和 width（目标宽度 W），且都大于 0。';
  const aa = a.a === undefined ? 0.2 : Number(a.a);
  const bb = a.b === undefined ? 0.1 : Number(a.b);
  const ID = Math.log2(A / W + 1);
  const MT = aa + bb * ID;
  return `ID = log2(A/W + 1) = ${ID.toFixed(2)} bits\nMT = ${aa} + ${bb} × ${ID.toFixed(2)} = ${MT.toFixed(3)} s\n（a、b 为示例参数；实际取值取决于设备与任务，可用用户提供的参数替换。）`;
}

function getWeekOutline(week) {
  const w = Number(week);
  const meta = (window.COURSEWARE && window.COURSEWARE.weeks || []).find((x) => x.id === w);
  const pages = (window.COURSEWARE && window.COURSEWARE.pages || []).filter((p) => p.w === w).slice(0, 16);
  if (!meta) return '没有找到这一周。可用周次：W1–W10。';
  return `W${w} ${meta.name}\n${meta.subtitle}\n` + (pages.length ? pages.map((p) => `p${p.p} ${p.t}`).join('\n') : '（本周课件尚未导入，等待 W10 文件。）');
}

async function runTool(name, args = {}) {
  try {
    if (name === 'search_courseware') {
      const r = searchCourseware(args.query || '', { week: args.week });
      return { ok: true, text: formatCourseware(r) };
    }
    if (name === 'search_web') {
      const r = await searchWeb(args.query || '');
      return { ok: true, text: formatWeb(r), results: r };
    }
    if (name === 'sdt_calculator') return { ok: true, text: sdtCalculator(args) };
    if (name === 'fitts_calculator') return { ok: true, text: fittsCalculator(args) };
    if (name === 'get_week_outline') return { ok: true, text: getWeekOutline(args.week) };
    return { ok: false, text: '未知工具：' + name };
  } catch (e) {
    return { ok: false, text: '工具执行失败：' + (e.message || e) };
  }
}

window.TOOLS = { searchCourseware, searchWeb, sdtCalculator, fittsCalculator, getWeekOutline, runTool, formatCourseware, formatWeb, termsOf, hasUnknownAscii, extractSDT };
