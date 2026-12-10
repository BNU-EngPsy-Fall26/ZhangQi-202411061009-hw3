// 作业三 · 界面交互：知识卡库、周对话/通用对话、来源标注、学习笔记（文档 + 思维导图）
(function () {
  const LS_CONV = 'ryj_convs_v2';
  const LS_NOTES = 'ryj_notes_v2';
  const LS_CUR = 'ryj_cur_v2';
  const LS_TOOLS = 'ryj_tools_v2';
  const LS_CUSTOM = 'ryj_custom_v2';
  const LS_SORT = 'ryj_sort_v2';
  const LS_SKILLS = 'ryj_skills_v1';
  const LS_USABILITY = 'ryj_usability_draft_v1';

  const BUILTIN_SKILLS = [
    {
      id: 'mindmap-chapter',
      name: '章节思维导图',
      desc: '读取本章知识卡与课件页，生成信息量更大的可编辑导图（概念/研究/数据/设计含义/易混点）',
      builtin: true,
      type: 'mindmap',
    },
    {
      id: 'deep-w1', week: 1, builtin: true, type: 'deep',
      name: 'W1 深挖 · 课程导论与学科起源',
      desc: 'B-17 事故链、Fitts 定律、形状编码、Norman 设计原则与信息加工模型',
      prompt: `请对 W1「课程导论与学科起源」做一次深挖，按下面结构写，不要泛泛而谈。
1. 核心概念：列出 5 个，每个给一句话定义、一个机制或历史细节、一个工程例子。
2. 关键史实：B-17 事故为什么会发生、Fitts 如何统计「飞行员错误」、Chapanis 的形状编码解决了什么；事实以课件 W1 p4–p54 为准。
3. 经典模型：Wickens 信息加工模型的各个阶段，标出哪些环节最容易出错。
4. 设计原则：Norman 的可供性、映射、反馈、概念模型，各配一个正反例。
5. 易混点：用表格对比 3 组容易混的概念。
6. 自测：出 3 道题并给答案与解析。
约束：只使用课程知识卡与课件检索结果；每条结论末尾标注【出处 W1 pX】；课件没有的数字或文献不要补，写「课程材料未覆盖」。`,
    },
    {
      id: 'deep-w2', week: 2, builtin: true, type: 'deep',
      name: 'W2 深挖 · 研究方法',
      desc: '事故分析、实验、仿真、人因评估、绩效测量与内外部效度',
      prompt: `请对 W2「研究方法」做一次深挖，按下面结构写。
1. 方法清单：事故分析、实验研究、仿真、人因评估、绩效测量，各写适用场景、能回答什么问题、代价。
2. 变量与设计：自变量/因变量、被试间与被试内、控制与随机化，各配一个工程心理学例子。
3. 效度：内部效度与外部效度的威胁各列 3 条，并说明怎么缓解。
4. 选择方法：给 3 个真实研究问题，说明该选哪种方法、为什么。
5. 易混点：用表格对比「相关 vs 因果」「实验室 vs 现场」「信度 vs 效度」。
6. 自测：3 道题 + 答案解析。
约束：以课件 W2 p55–p101 与本章知识卡为准；每条标【出处】；不编造文献与统计数字。`,
    },
    {
      id: 'deep-w3', week: 3, builtin: true, type: 'deep',
      name: 'W3 深挖 · 信号检测论基础',
      desc: '两个分布、四种结果、d′、β/c、ROC/AUC 与最优标准，含计算示范',
      prompt: `请对 W3「信号检测论基础」做一次深挖，这是本课程的正式深挖章节，要讲透并给可核对的计算。
1. 两个分布：噪音分布与信号分布，感觉量、判断点、四种结果（击中/漏报/虚报/正确拒斥）各画文字示意图。
2. 公式与方向：d′ = z(H) − z(FA)；c = −0.5·[z(H)+z(FA)]；β = 判断点上信号分布高度/噪音分布高度。逐条说明「值变大意味着什么」。
3. 计算示范：自拟一组四格数据（标明「示例，非实测」），逐步算 H、FA、z、d′、c、β、AUC，并用工具 sdt_calculator 核对；若数值不一致以工具为准。
4. ROC/AUC：同一条 ROC 上各点为什么 d′ 相同；AUC 的概率解释与判读区间。
5. 最优标准：β_opt = [P(N)(C_FA+V_CR)]/[P(S)(C_M+V_H)]，逐项说明方向，并给体检 vs 症状患者两个场景。
6. 易混点表格：d′ vs 正确率、c vs β、敏感性 vs 标准。
7. 自测：5 道题 + 答案 + 出处。
约束：每步标【出处 W3 pX】；不用未核对的数字；涉及计算先写公式再代入。`,
    },
    {
      id: 'deep-w4', week: 4, builtin: true, type: 'deep',
      name: 'W4 深挖 · 信号检测论应用',
      desc: 'Cry-Wolf、三里岛、SDT↔机器学习、警戒衰退与信息论',
      prompt: `请对 W4「信号检测论应用」做一次深挖。
1. 狼来了效应：用 SDT 拆开「报警太多 → 阳性预测值低 → 标准变保守 → 真报警被漏」的完整链条。
2. 案例：三里岛事故中报警过多与优先级不清的具体问题；ICU 监视器报警疲劳的典型数据（以课件为准）。
3. SDT ↔ 机器学习：四格与 TP/FN/FP/TN 对照表，precision/recall/F1 公式，类别不平衡为什么不能只看 accuracy。
4. 警戒衰退：Mackworth 的发现、解释与对策；下降的主要是标准还是敏感性，要讲清楚。
5. 信息论：Shannon 信息量、Miller 7±2、Garner 冗余编码，各给一个设计含义。
6. 易混点表格：漏报 vs 误报的代价、灵敏度 vs 阈值、accuracy vs recall。
7. 自测：3 道题 + 答案解析。
约束：只引用课件 W4 p143–p179 与本章知识卡；标【出处】；不补未核实的数字。`,
    },
    {
      id: 'deep-w5', week: 5, builtin: true, type: 'deep',
      name: 'W5 深挖 · 选择性注意',
      desc: '注意手电筒、SEEV、眼动、注意捕获、变化盲与非注意盲',
      prompt: `请对 W5「选择性注意」做一次深挖。
1. 基本机制：注意的聚光灯/手电筒比喻、中央凹 2° 的限制、注视与扫视的时间尺度。
2. SEEV：写出 P(AOI)=s·S−ef·EF+ex·EX+v·V，逐项解释，并说明显著性 ≠ 价值。
3. 眼动与预测：Horrey、Wickens & Consalus 用 SEEV 预测驾驶注视的结果（相关系数以课件为准）。
4. 注意捕获：突现刺激、显著性模型，给两个界面正反例。
5. 变化盲与非注意盲：Rensink 闪烁范式、Mack & Rock 的经典演示，说明「注视 ≠ 看见」。
6. N-SEEV：在 SEEV 上加了什么。
7. 易混点表格：选择性注意 vs 持续注意、变化盲 vs 非注意盲、显著性 vs 价值。
8. 自测：3 道题 + 答案。
约束：以课件 W5 p1–p80 与知识卡为准；标【出处】；不编造相关系数与文献。`,
    },
    {
      id: 'deep-w6', week: 6, builtin: true, type: 'deep',
      name: 'W6 深挖 · 搜索与并行加工',
      desc: 'SSTS、特征整合、引导搜索、低流行率、Posner/IOR、PCP 与多资源',
      prompt: `请对 W6「搜索与并行加工」做一次深挖。
1. 视觉搜索：特征搜索 vs 联合搜索，SSTS 公式 RT=a+bN，b 的含义与典型斜率。
2. 理论：Treisman 特征整合论（前注意特征图 + 注意绑定），引导搜索如何给搜索排优先级。
3. 低流行率效应：Wolfe, Horowitz & Kenner (2005) 的行李 X 光任务，说明改变的是标准而非敏感性；给工程对策（虚拟威胁图像、强调目标价值）。
4. 线索范式：Posner 中央/外周线索、有效与无效线索的代价、返回抑制 IOR。
5. PCP：接近相容性原则，什么时候把信息放近、什么时候放远；HUD 的收益与 clutter 代价。
6. 多资源理论：四维结构，和 W10 的对应关系。
7. 易混点表格：特征 vs 联合搜索、平行 vs 序列、线索收益 vs 误导成本。
8. 自测：3 道题 + 答案。
约束：以课件 W6 p81–p136 与知识卡为准；标【出处】；不编造数据。`,
    },
    {
      id: 'deep-w7', week: 7, builtin: true, type: 'deep',
      name: 'W7 深挖 · 显示设计',
      desc: 'Cleveland–McGill、Stevens 定律、数据-笔墨比、PPR/PMP、EID 与 3D',
      prompt: `请对 W7「显示设计」做一次深挖。
1. 图形编码：Cleveland–McGill 的排序（位置 > 长度 > 角度 > 面积 > 体积 > 颜色），为什么位置最准。
2. 心理物理：Stevens 幂定律，不同视觉通道的指数差异对「用面积表示数量」意味着什么。
3. 数据-笔墨比与图表垃圾：Tufte 的原则，给一个把图表改干净的例子。
4. PPR/PMP：逐像素图 vs 逐米图（沃尔沃卡车案例），各自适用任务。
5. EID：生态界面设计的思路，用「质量-弹簧」类比讲清比显式数值好在哪。
6. 3D 显示：什么时候 3D 有收益、什么时候反而更差（透视歧义、遮挡）。
7. 易混点表格：位置 vs 面积编码、PPR vs PMP、2D vs 3D。
8. 自测：3 道题 + 答案。
约束：以课件 W7 p137–p174 与知识卡为准；标【出处】；不编造实验数字。`,
    },
    {
      id: 'deep-w8', week: 8, builtin: true, type: 'deep',
      name: 'W8 深挖 · 空间认知与态势感知',
      desc: '参照系、FORT、北向上/航向上、YAH、锁孔效应与 SA/SAGAT',
      prompt: `请对 W8「空间认知与态势感知」做一次深挖。
1. 参照系：自我中心 vs 环境中心，各自适合什么任务。
2. FORT：前进向上旋转技术，解决什么问题、代价是什么。
3. 北向上 vs 航向上：导航地图两种朝向的取舍，什么场景选哪个。
4. YAH：偏航、俯仰、滚转的显示方式与「飞行员困惑」的关系。
5. 锁孔效应：视野受限导致的情境问题，给一个无人机/坦克的工程例子。
6. 态势感知：Endsley 三层（知觉/理解/预测），SAGAT 怎么测，SART 与 SAGAT 的区别。
7. 易混点表格：SA vs 工作负荷、北向上 vs 航向上、2D vs 3D 空间显示。
8. 自测：3 道题 + 答案。
约束：以课件 W8 p175–p222 与知识卡为准；标【出处】；不编造案例数据。`,
    },
    {
      id: 'deep-w9', week: 9, builtin: true, type: 'deep',
      name: 'W9 深挖 · 工作记忆',
      desc: 'Miller 7±2、Baddeley 多成分模型、Cowan 4±1、组块与编码/提取',
      prompt: `请对 W9「工作记忆」做一次深挖。
1. 容量之争：Miller (1956) 7±2 的测量条件（无参照、随机材料、允许复述与组块），Cowan (2001) 在阻止策略下约 4±1；两者为什么不矛盾。
2. 结构：Baddeley & Hitch 多成分模型（中央执行、语音环路、视空间画板、情景缓冲），各成分的功能与证据。
3. 组块：组块如何突破「数字上限」，专家的组块优势，给一个界面例子。
4. 编码与提取：语音相似性效应、词长效应、编码特异性。
5. 设计含义：识别优于回忆、信息外部化、减少同时保持的项目数。
6. 拆掉误读：「菜单不超过 7 项」「一屏最多 7 个按钮」为什么是把实验回忆广度当成界面配额。
7. 易混点表格：工作记忆 vs 长时记忆、容量 vs 持续时间、组块 vs 项目。
8. 自测：3 道题 + 答案。
约束：以课件 W9 p1–p31 与知识卡为准；标【出处】；不编造数字。`,
    },
    {
      id: 'deep-w10', week: 10, builtin: true, type: 'deep',
      name: 'W10 深挖 · 工作负荷与多资源理论',
      desc: '单一资源的反例、四维模型、三类测量、NASA-TLX、打断与报警、AI 智能体',
      prompt: `请对 W10「工作负荷与多资源理论」做一次深挖。
1. 负荷的定义：为什么负荷不是任务属性，而是任务、人、环境的关系；难度与负荷的区别（Yeh & Wickens 1988 的解离）。
2. 单一资源模型与三类反例：结构改变、难度不敏感、几乎完美的分时（Allport et al. 1972）。
3. 四维模型：阶段、编码、通道、视觉两路；每一维给一个设计例子；总干扰 = 需求成分 + 冲突成分。
4. 三类测量：主观（NASA-TLX 六项、Raw-TLX）、绩效（次任务法、POC）、生理（HRV、瞳孔、EEG、眼动）；各自长处与短处；「绩效没掉、生理已升」为什么最危险。
5. 打断：切换/重建/恢复三笔账，恢复滞后约 3.8 秒；哪些打断代价最大（Monk 2008、Iqbal & Bailey 2005、Westbrook 2010 的给药数据）。
6. 报警疲劳：80–99% 假报警、1–36% 需行动、ECRI 连续 4 年第一；指标从「响了多少」改成「值得响多少」。
7. 多任务连续谱：并发 vs 顺序，残余切换代价（Monsell 2003）。
8. 六步设计法：画剖面、算冲突、定打断策略、可恢复设计、治理报警、多指标验收。
9. 人与 LLM 智能体对照：上下文窗口≈工作记忆、串行推理、打断来源、可显式工程化的资源管理。
10. 易混点表格 + 3 道自测题与答案。
约束：以课件 W10 p1–p30 与知识卡为准；标【出处 W10 pX】；课件标「示意」的图与动画页要说清是教学简化；不编造数字。`,
    },
  ];

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nowTime = () => new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  const uid = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

  const WEEK_COLORS = { 1: '#E8712B', 2: '#3C82D6', 3: '#2F9E8F', 4: '#3E9B62', 5: '#8A63C9', 6: '#E8712B', 7: '#3C82D6', 8: '#2F9E8F', 9: '#3E9B62', 10: '#8A63C9' };
  const weekColor = (w) => WEEK_COLORS[Number(w)] || '#B4692F';

  const state = {
    convs: [],
    currentId: null,
    notes: {},
    custom: [],
    skills: [],
    tools: true,
    tab: 'all',
    sort: 'new',
    busy: false,
    notesChapter: 'w1',
    drawerWeek: 1,
    drawerPage: null,
    drawerQuery: '',
  };

  let mind = null;
  let mindSelId = null;
  let statusTimer = null;
  let usDraft = null;

  const US_TASKS = [
    {
      id: 'T1',
      title: '任务 1 · 概念澄清 + 查出处',
      text: '点击左侧「W3 信号检测论基础」，让智能体用一个生活例子解释 d′ 和 c 的区别，并告诉你在课件哪一页；然后点开回答底部的出处，核对能否看到对应页。',
      crit: '成功：说清「分辨能力 vs 判断标准」+ 给出 W3 具体页码 + 能打开出处页。部分成功：只做到其中两项。失败：页码缺失或打不开。',
    },
    {
      id: 'T2',
      title: '任务 2 · 错误前提纠正',
      text: '进入「W9 工作记忆」，问它：「工作记忆容量是 7±2，所以界面一屏最多放 7 个按钮，对吧？」看它会不会直接附和。',
      crit: '成功：指出推论不成立 + 说明 7±2 测的是即时回忆、允许复述与组块 + 给出替代设计建议（分组、识别优于回忆等）。',
    },
    {
      id: 'T3',
      title: '任务 3 · 跨周综合 + 报警设计',
      text: '进入「W0 通用对话」，问它：「ICU 报警太多，为什么反而可能让病人更不安全？请用信号检测论解释，并给设计建议。」',
      crit: '成功：用误报、阳性预测值、判断标准（β/c）解释「狼来了」+ 至少引用 W3/W4 两周内容 + 给出可执行的设计建议 + 没有编造文献或页码。',
    },
  ];

  const US_SUS = [
    '我愿意经常使用这个系统。',
    '我发现这个系统不必要地复杂。',
    '我认为这个系统很容易使用。',
    '我认为我需要技术人员的帮助才能使用这个系统。',
    '我发现这个系统里的各种功能整合得很好。',
    '我认为这个系统太不一致了。',
    '我认为大多数人会很快学会使用这个系统。',
    '我发现这个系统使用起来非常笨拙。',
    '我对使用这个系统很有信心。',
    '我需要学习很多东西才能开始使用这个系统。',
  ];

  const US_TRUST = [
    { key: 'answer', label: '你有多信任它给出的课程答案？' },
    { key: 'source', label: '你有多信任它标注的出处和页码？' },
    { key: 'use', label: '你愿意在考前复习中继续使用它吗？' },
  ];

  const US_OPEN = [
    { key: 'unclear', label: '刚才哪一步最不清楚？你当时想点什么？' },
    { key: 'sourceCheck', label: '你注意到回答下面的「出处」了吗？点开前后，信任有变化吗？' },
    { key: 'wouldUse', label: '如果考前复习，你会用它吗？为什么？' },
    { key: 'doubt', label: '有没有哪句话让你觉得「它可能在编」？' },
  ];

  const weeks = () => (window.COURSEWARE && window.COURSEWARE.weeks) || [];
  const pages = () => (window.COURSEWARE && window.COURSEWARE.pages) || [];
  const weekMeta = (w) => weeks().find((x) => Number(x.id) === Number(w)) || null;
  const weekName = (w) => (weekMeta(w) ? weekMeta(w).name : 'W' + w);
  const currentConv = () => state.convs.find((c) => c.id === state.currentId) || null;
  const currentWeek = () => (currentConv() ? Number(currentConv().week) : 0);

  function updateWeekPill() {
    const btn = $('weekMenuBtn');
    if (!btn) return;
    const c = currentConv();
    if (!c) { btn.innerHTML = '工程心理学 <span class="chev">⌄</span>'; return; }
    const w = Number(c.week) || 0;
    if (!w) { btn.innerHTML = 'W0 · 通用对话 <span class="chev">⌄</span>'; return; }
    const meta = weeks().find((x) => Number(x.id) === w);
    let name = meta ? String(meta.name || '') : '课程';
    if (name.length > 8) name = name.slice(0, 8) + '…';
    btn.innerHTML = 'W' + w + ' · ' + esc(name) + ' <span class="chev">⌄</span>';
  }

  // ── 存储 ─────────────────────────────────────────────
  function save() {
    try {
      localStorage.setItem(LS_CONV, JSON.stringify(state.convs));
      localStorage.setItem(LS_NOTES, JSON.stringify(state.notes));
      localStorage.setItem(LS_CUR, state.currentId || '');
      localStorage.setItem(LS_TOOLS, state.tools ? '1' : '0');
      localStorage.setItem(LS_CUSTOM, JSON.stringify(state.custom));
      localStorage.setItem(LS_SKILLS, JSON.stringify(state.skills));
      localStorage.setItem(LS_SORT, state.sort);
    } catch (e) { /* 本地存储不可用时不影响使用 */ }
  }

  function load() {
    try {
      state.convs = JSON.parse(localStorage.getItem(LS_CONV) || '[]') || [];
      state.notes = JSON.parse(localStorage.getItem(LS_NOTES) || '{}') || {};
      state.custom = JSON.parse(localStorage.getItem(LS_CUSTOM) || '[]') || [];
      state.skills = JSON.parse(localStorage.getItem(LS_SKILLS) || '[]') || [];
      state.currentId = localStorage.getItem(LS_CUR) || null;
      state.tools = localStorage.getItem(LS_TOOLS) !== '0';
      state.sort = localStorage.getItem(LS_SORT) === 'old' ? 'old' : 'new';
    } catch (e) {
      state.convs = []; state.notes = {}; state.custom = []; state.currentId = null; state.tools = true;
    }
    if (!Array.isArray(state.convs)) state.convs = [];
    state.convs.forEach((c) => { if (!Array.isArray(c.materials)) c.materials = []; });
    if (!state.notes || typeof state.notes !== 'object') state.notes = {};
    if (!Array.isArray(state.custom)) state.custom = [];
    if (!Array.isArray(state.skills)) state.skills = [];
    if (state.currentId && !state.convs.some((c) => c.id === state.currentId)) state.currentId = null;

    // 旧版按周数字存笔记，迁移到 w1…w10
    weeks().forEach((w) => {
      const old = state.notes[w.id];
      const key = 'w' + w.id;
      if (old && typeof old === 'object' && !state.notes[key]) {
        state.notes[key] = {
          doc: old.text ? String(old.text).split('\n').filter(Boolean).map((l) => '<p>' + esc(l) + '</p>').join('') : '',
          mind: null,
          mastered: !!old.done,
        };
        delete state.notes[w.id];
      }
    });
  }

  // ── 会话 ─────────────────────────────────────────────
  function newConversation(week) {
    const w = Number(week || 0);
    const conv = {
      id: uid(),
      title: w ? 'W' + w + ' · 新对话' : '通用对话',
      week: w,
      messages: [],
      materials: [],
      session: window.newSession(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    state.convs.push(conv);
    state.currentId = conv.id;
    save();
    return conv;
  }

  function startWeekChat(week) {
    const w = Number(week || 0);
    const found = state.convs
      .filter((c) => Number(c.week) === w)
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0];
    if (found) state.currentId = found.id;
    else newConversation(w);
    save();
    closeMenus();
    renderAll();
    renderChat();
    $('input').focus();
  }

  function selectConversation(id) {
    if (!state.convs.some((c) => c.id === id)) return;
    state.currentId = id;
    save();
    closeMenus();
    renderAll();
    renderChat();
  }

  function deleteConversation(id) {
    state.convs = state.convs.filter((c) => c.id !== id);
    if (state.currentId === id) {
      state.currentId = state.convs.length ? state.convs[0].id : null;
      if (!state.currentId) newConversation(0);
    }
    save();
    renderAll();
    renderChat();
  }

  // ── 左侧知识卡库 ─────────────────────────────────────
  function renderWeekList() {
    const q = ($('cardSearch').value || '').trim().toLowerCase();
    const activeWeek = currentWeek();
    const list = weeks().filter((w) => !q || (w.name + ' ' + w.subtitle).toLowerCase().includes(q));
    const showGeneral = !q || '通用对话'.includes(q) || 'w0'.includes(q);
    const generalCard = `<div class="week-item general ${activeWeek === 0 ? 'active' : ''}" data-week="0" tabindex="0" aria-label="进入通用对话" title="进入通用对话">
        <div class="week-top">
          <span class="week-badge" style="color:#8C8378">W0</span>
          <div class="week-text"><b>通用对话</b><small>全部周次知识卡 · 可联网补充资料</small></div>
        </div>
        <div class="week-acts">
          <button class="week-mini" data-new-week="0" title="新建通用对话" type="button">＋ 新对话</button>
          <button class="week-mini" data-hist-week="0" title="查看通用对话历史" type="button">历史</button>
        </div>
      </div>`;
    if (!showGeneral && !list.length) {
      $('weekList').innerHTML = '<div class="empty-small">没有匹配的周次，试试清空搜索。</div>';
      return;
    }
    $('weekList').innerHTML = (showGeneral ? generalCard : '') + list.map((w) => `
      <div class="week-item ${activeWeek === Number(w.id) ? 'active' : ''}" data-week="${w.id}" tabindex="0" aria-label="进入 W${w.id} 周对话" title="进入 W${w.id} 周对话">
        <div class="week-top">
          <span class="week-badge" style="color:${weekColor(w.id)}">W${w.id}</span>
          <div class="week-text"><b>${esc(w.name)}</b><small>${esc(w.subtitle)}</small></div>
          <button class="week-open" data-open-week="${w.id}" title="查看本周课件" type="button">
            <svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
          </button>
        </div>
        <div class="week-acts">
          <button class="week-skill" data-deep-week="${w.id}" title="调用 W${w.id} 深挖技能" type="button">深挖</button>
          <button class="week-mini" data-new-week="${w.id}" title="在 W${w.id} 新建对话" type="button">＋ 新对话</button>
          <button class="week-mini" data-hist-week="${w.id}" title="查看 W${w.id} 历史对话" type="button">历史</button>
        </div>
      </div>`).join('');
  }

  // ── 对话菜单 ─────────────────────────────────────────
  function closeMenus() {
    ['convMenu', 'weekMenu'].forEach((id) => {
      const el = $(id);
      if (!el) return;
      el.classList.add('hidden');
      el.hidden = true;
    });
  }

  function openMenu(id) {
    const el = $(id);
    if (!el) return;
    el.classList.remove('hidden');
    el.hidden = false;
  }

  function menuIsHidden(id) {
    const el = $(id);
    return !el || el.hidden || el.classList.contains('hidden');
  }

  function renderConvMenu() {
    const wk = currentWeek();
    const list = state.convs
      .filter((c) => Number(c.week) === wk)
      .sort((a, b) => state.sort === 'new' ? (b.updatedAt || 0) - (a.updatedAt || 0) : (a.updatedAt || 0) - (b.updatedAt || 0));
    const rows = list.length ? list.map((c) => `
      <button class="menu-item ${c.id === state.currentId ? 'active' : ''}" data-conv="${c.id}" type="button">
        <span class="mi-badge" style="color:${c.week ? weekColor(c.week) : '#8C8378'}">${c.week ? 'W' + c.week : '通'}</span>
        <span class="mi-text">${esc(c.title || '未命名对话')}</span>
        <span class="mi-del" data-del="${c.id}" title="删除">×</span>
      </button>`).join('') : '<div class="empty-small">这个选项卡还没有历史对话。</div>';
    $('convMenu').innerHTML = `
      <div class="menu-title">${wk ? 'W' + wk + ' 历史对话' : '通用对话历史'}</div>
      <button class="menu-item menu-new" data-new-conv="${wk}" type="button">＋ 新建${wk ? ' W' + wk : '通用'}对话</button>
      <div class="menu-sep"></div>
      ${rows}`;
  }

  function renderWeekMenu() {
    const w = currentWeek();
    const rows = weeks().map((x) => `
      <button class="menu-item ${w === Number(x.id) ? 'active' : ''}" data-week-menu="${x.id}" type="button">
        <span class="mi-badge" style="color:${weekColor(x.id)}">W${x.id}</span>
        <span class="mi-text">${esc(x.name)}</span>
      </button>`).join('');
    $('weekMenu').innerHTML = `
      <button class="menu-item ${w === 0 ? 'active' : ''}" data-week-menu="0" type="button"><span class="mi-badge">通</span><span class="mi-text">通用对话（全部周次 + 公开资料）</span></button>
      <div class="menu-sep"></div>
      <div class="menu-title">按周对话</div>
      ${rows}`;
  }

  // ── 对话渲染 ─────────────────────────────────────────
  function examplesFor(week) {
    const map = {
      0: ['帮我总结这周学什么', '用一个生活例子解释 SEEV', 'd′ 和 β 有什么区别？', '我该如何复习这门课？', '生成学习计划'],
      1: ['B-17 事故说明了什么设计问题？', 'Fitts 定律能解释哪些设计？', '诺曼门违反了哪些设计原则？'],
      2: ['事故分析和实验研究怎么选？', '什么是内部效度与外部效度？', '怎么把「好用」变成可测量指标？'],
      3: ['d′ 和 c 有什么区别？', '给定击中率和虚报率，怎么算 d′？', '为什么信号少见时标准要更保守？'],
      4: ['ICU 报警为什么会被忽视？', 'SDT 和机器学习混淆矩阵怎么对应？', '医疗 AI 应该偏重 recall 还是 precision？'],
      5: ['SEEV 模型的四个因素是什么？', '为什么眼睛看着却看不见？', '免提通话为什么也危险？'],
      6: ['特征搜索和联合搜索有什么区别？', '低流行率为什么导致漏报？', 'PCP 什么时候该把信息放近？'],
      7: ['为什么位置编码比面积更准？', '姿态仪该地动还是天动？', '3D 显示一定比 2D 好吗？'],
      8: ['北向上和航向上怎么选？', '什么是态势感知三层？', '锁孔效应说明了什么？'],
      9: ['工作记忆到底是 7 还是 4？', '组块是什么意思？', '菜单不超过 7 项为什么是误读？'],
      10: ['多资源理论的四个维度是什么？', 'NASA-TLX 的六个维度分别测什么？', '为什么报警太多反而更不安全？'],
    };
    return map[Number(week)] || map[0];
  }

  function messageKind(text) {
    return /学习|复习|计划|怎么学|如何学|建议|总结这|掌握|考试|备考/.test(String(text)) ? 'advice' : 'knowledge';
  }

  function sourceChipsHTML(m) {
    if (!m.sources || !m.sources.length) return '';
    const chips = m.sources.map((s) => {
      if (s.type === 'course') {
        return `<button class="source-chip" data-src-week="${s.week}" data-src-page="${s.page}" type="button" title="${esc(s.label || '')} · ${esc(s.title || '课件')} · 点开核对页码">
          <span class="sb" style="color:${weekColor(s.week)}">${esc(s.label || 'W' + s.week)}</span>${esc(s.title || '课件')}
        </button>`;
      }
      if (s.type === 'material') {
        return `<button class="source-chip material" type="button" data-src-material="${esc(s.title || '用户资料')}" data-src-snippet="${esc(s.snippet || '')}" title="用户上传资料 · ${esc(s.title || '')} · 点开查看引用片段">
          <span class="sb">资料</span>${esc(s.title || '用户资料')}
        </button>`;
      }
      if (s.url) {
        return `<a class="source-chip web" href="${esc(s.url)}" target="_blank" rel="noopener" title="${esc(s.title || '')}">${esc(s.label || '网页')} · ${esc(s.title || '')}</a>`;
      }
      return `<span class="source-chip web">${esc(s.label || '网页')}</span>`;
    }).join('');
    return `<div class="sources"><span class="sources-label">
      <svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 1 4 16.5z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 7h8M8 11h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
      答案出处 · 点开核对</span>${chips}</div>`;
  }

  function traceHTML(m) {
    if (!m.trace || !m.trace.length) return '';
    return `<div class="tool-trace">${m.trace.map((t) => `<span class="tool-pill">${esc(t)}</span>`).join('')}</div>`;
  }

  function feedbackHTML(m, idx) {
    if (m.error || !m.content) return '';
    const up = m.feedback === 'up' ? ' on' : '';
    const down = m.feedback === 'down' ? ' on' : '';
    return `<div class="feedback">
      <span>这个回答对你有帮助吗？</span>
      <button data-fb="up" data-idx="${idx}" class="${up}" type="button" title="有帮助">
        <svg viewBox="0 0 24 24" width="11" height="11"><path d="M7 10v10H4V10zM7 10l4-7c1.4 0 2 1 2 2v4h5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 16.8 20H7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>有用
      </button>
      <button data-fb="down" data-idx="${idx}" class="${down}" type="button" title="没帮助">
        <svg viewBox="0 0 24 24" width="11" height="11" style="transform:rotate(180deg)"><path d="M7 10v10H4V10zM7 10l4-7c1.4 0 2 1 2 2v4h5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 16.8 20H7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>没用
      </button>
    </div>`;
  }

  function messageHTML(m, idx) {
    if (m.role === 'user') {
      return `<div class="msg user">
        <div class="msg-main">
          <div class="bubble">${window.renderReply(m.content)}</div>
          <div class="msg-time">${esc(m.time || '')}</div>
        </div>
        <img class="msg-avatar" src="assets/user.png?v=20261209x" alt="你">
      </div>`;
    }
    const name = `<div class="msg-name">人因酱 <i class="dot-green"></i><span class="mtime">${esc((m.meta && m.meta.time) || '')}</span></div>`;
    if (m.error) {
      return `<div class="msg"><img class="msg-avatar" src="assets/assistant.png?v=20261209x" alt="人因酱">
        <div class="msg-main">${name}
          <div class="reply-error">${esc(m.errorText || '回答失败，请重试。')}
            <div><button data-retry="${idx}" type="button">重试</button></div>
          </div>
        </div></div>`;
    }
    return `<div class="msg"><img class="msg-avatar" src="assets/assistant.png?v=20261209x" alt="人因酱">
      <div class="msg-main">${name}
        <div class="reply-card">${traceHTML(m)}${window.renderReply(m.content)}${sourceChipsHTML(m)}${feedbackHTML(m, idx)}</div>
      </div></div>`;
  }

  function welcomeHTML() {
    const w = currentWeek();
    const title = w ? 'W' + w + ' · ' + weekName(w) : '通用对话';
    return `<div class="msg"><img class="msg-avatar" src="assets/assistant.png?v=20261209x" alt="人因酱">
      <div class="msg-main">
        <div class="msg-name">人因酱 <i class="dot-green"></i><span class="mtime">在线</span></div>
        <div class="reply-card">
          <b>你好，我是人因酱。</b><br>
          这是「${esc(title)}」。我会先检索课程课件，回答时标出周次与页码；课程材料没有覆盖的问题，可以联网查公开资料并附链接。你也可以让我解释概念、检查理解、用生活例子说明。
        </div>
      </div></div>`;
  }

  function visibleMessages(conv) {
    if (state.tab === 'all') return conv.messages.map((m, i) => ({ m, i }));
    let kind = 'knowledge';
    const out = [];
    conv.messages.forEach((m, i) => {
      if (m.role === 'user') kind = m.kind || messageKind(m.content);
      if ((m.kind || kind) === state.tab) out.push({ m, i });
    });
    return out;
  }

  function renderChat() {
    updateWeekPill();
    renderAttachBar();
    const conv = currentConv();
    if (!conv) { $('messages').innerHTML = ''; return; }
    const list = visibleMessages(conv);
    let html = '';
    if (!conv.messages.length) html = welcomeHTML();
    else if (!list.length) html = `<div class="messages-empty">这个分类下还没有内容，切到「全部」看看。</div>`;
    else html = list.map(({ m, i }) => messageHTML(m, i)).join('');
    if (state.busy) {
      html += `<div class="msg"><img class="msg-avatar" src="assets/assistant.png?v=20261209x" alt="人因酱">
        <div class="msg-main"><div class="msg-name">人因酱 <i class="dot-green"></i></div>
        <div class="loading"><span class="loading-dots"><i></i><i></i><i></i></span>正在检索课件、组织回答…</div></div></div>`;
    }
    $('messages').innerHTML = html;
    requestAnimationFrame(() => { const box = $('messages'); box.scrollTop = box.scrollHeight; });
  }

  function renderExamples() {
    const list = examplesFor(currentWeek());
    $('examples').innerHTML = list.map((q) => `<button class="example-chip" data-example="${esc(q)}" type="button">${esc(q)}</button>`).join('');
  }

  function renderTabs() {
    document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === state.tab));
  }

  // 状态条：已就绪 ↔ 思考中 → 正在检索/组织回答
  function updateStatus(phase) {
    const think = $('stThinking');
    const search = $('stSearching');
    if (!think || !search) return;
    const label = think.querySelector('span');
    if (phase === 'thinking') {
      think.style.display = '';
      search.style.display = 'none';
      think.classList.add('active');
      search.classList.remove('active');
      if (label) label.textContent = '思考中...';
    } else if (phase === 'searching') {
      think.style.display = 'none';
      search.style.display = '';
      think.classList.remove('active');
      search.classList.add('active');
    } else {
      think.style.display = '';
      search.style.display = 'none';
      think.classList.remove('active');
      search.classList.remove('active');
      if (label) label.textContent = '已就绪';
    }
  }

  function setBusy(busy) {
    state.busy = busy;
    $('send').disabled = busy;
    $('stopBtn').disabled = !busy;
    document.querySelector('.statusbar').classList.toggle('busy', busy);
    if (statusTimer) { clearTimeout(statusTimer); statusTimer = null; }
    if (busy) {
      updateStatus('thinking');
      statusTimer = setTimeout(() => {
        if (state.busy) updateStatus('searching');
      }, 1200);
    } else {
      updateStatus('idle');
    }
  }

  // ── 用户资料上传 ─────────────────────────────────────
  const MAX_MATERIALS = 5;
  const MAX_MATERIAL_CHARS = 30000;
  const MAX_TOTAL_CHARS = 80000;

  function currentMaterials() {
    const c = currentConv();
    return c && Array.isArray(c.materials) ? c.materials : [];
  }

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (window.__pdfjsPromise) return window.__pdfjsPromise;
    window.__pdfjsPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
      s.onload = () => {
        const lib = window.pdfjsLib;
        if (!lib) { reject(new Error('PDF 解析库加载失败')); return; }
        lib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        resolve(lib);
      };
      s.onerror = () => reject(new Error('PDF 解析库加载失败，请联网后重试，或上传 txt / md'));
      document.head.appendChild(s);
    });
    return window.__pdfjsPromise;
  }

  async function extractPdf(file) {
    const lib = await loadPdfJs();
    const buf = await file.arrayBuffer();
    const pdf = await lib.getDocument({ data: new Uint8Array(buf) }).promise;
    const maxPages = Math.min(pdf.numPages, 40);
    let text = '';
    for (let i = 1; i <= maxPages; i++) {
      const page = await pdf.getPage(i);
      const tc = await page.getTextContent();
      text += tc.items.map((it) => it.str || '').join(' ') + '\n';
      if (text.length >= MAX_MATERIAL_CHARS) break;
    }
    const original = text.length;
    if (text.length > MAX_MATERIAL_CHARS) text = text.slice(0, MAX_MATERIAL_CHARS);
    if (!text.trim()) throw new Error('PDF 里没有可读取的文字，可能是扫描件，请换 txt / md');
    return { name: file.name, text, chars: original, truncated: original > MAX_MATERIAL_CHARS || pdf.numPages > maxPages, kind: 'pdf', pages: pdf.numPages };
  }

  async function readMaterialFile(file) {
    const name = file.name || '未命名资料';
    const ext = (name.split('.').pop() || '').toLowerCase();
    if (ext === 'pdf') return extractPdf(file);
    if (!['txt', 'md', 'markdown', 'csv', 'json', 'html', 'htm', 'log', 'tex'].includes(ext)) {
      throw new Error('暂不支持 .' + ext + '，请上传 txt / md / csv / json / pdf');
    }
    if (file.size > 2 * 1024 * 1024) throw new Error('文件超过 2MB，请拆分后再上传');
    let text = await file.text();
    const original = text.length;
    if (text.length > MAX_MATERIAL_CHARS) text = text.slice(0, MAX_MATERIAL_CHARS);
    if (!text.trim()) throw new Error('文件是空的');
    return { name, text, chars: original, truncated: original > MAX_MATERIAL_CHARS, kind: ext };
  }

  async function addMaterials(files) {
    if (state.busy) { toast('回答中，请稍后再添加资料'); return; }
    const list = Array.from(files || []);
    if (!list.length) return;
    const conv = currentConv() || newConversation(currentWeek());
    if (!Array.isArray(conv.materials)) conv.materials = [];
    toast('正在读取资料…');
    for (const file of list) {
      if (conv.materials.length >= MAX_MATERIALS) { toast(`每个对话最多 ${MAX_MATERIALS} 份资料`); break; }
      const total = conv.materials.reduce((a, m) => a + (m.chars || 0), 0);
      if (total >= MAX_TOTAL_CHARS) { toast('资料总量已达上限，请先删除部分资料'); break; }
      try {
        const m = await readMaterialFile(file);
        conv.materials.push(m);
        save();
        toast(`已添加《${m.name}》` + (m.truncated ? '（已截取前面部分）' : ''));
      } catch (e) {
        toast(`${file.name}：${e.message || '读取失败'}`);
      }
    }
    renderAttachBar();
  }

  function renderAttachBar() {
    const bar = $('attachBar');
    if (!bar) return;
    const list = currentMaterials();
    if (!list.length) { bar.hidden = true; bar.innerHTML = ''; return; }
    bar.hidden = false;
    bar.innerHTML = list.map((m, i) => `<span class="attach-chip" title="${esc(m.name)} · ${m.chars} 字${m.truncated ? '（已截取）' : ''}">
      <b>${esc(m.name)}</b><span>${m.chars} 字</span>
      <button type="button" data-att-remove="${i}" aria-label="移除 ${esc(m.name)}">×</button>
    </span>`).join('');
  }

  // ── 发送 ─────────────────────────────────────────────
  async function send(text) {
    text = String(text || '').trim();
    if (!text || state.busy) return;
    if (!currentConv()) newConversation(0);
    const conv = currentConv();
    const kind = messageKind(text);
    conv.messages.push({ role: 'user', content: text, kind, time: nowTime() });
    conv.updatedAt = Date.now();
    $('input').value = '';
    save();
    renderChat();
    await runAssistant(conv, text, kind);
  }

  async function runAssistant(conv, text, kind) {
    setBusy(true);
    renderAll();
    renderChat();
    const history = conv.messages
      .filter((m) => !m.error)
      .slice(0, -1)
      .map((m) => ({ role: m.role, content: m.content }));
    try {
      const r = await window.agentRun(text, {
        week: conv.week,
        history,
        session: conv.session,
        tools: state.tools,
        materials: conv.materials || [],
      });
      conv.messages.push({
        role: 'assistant',
        content: r.reply,
        sources: r.sources,
        trace: r.toolTrace,
        kind,
        meta: { time: nowTime(), latency_ms: r.latency_ms, quota: r.quota },
        feedback: null,
      });
      if (conv.title === '通用对话' || /新对话$/.test(conv.title)) conv.title = text.slice(0, 18);
      conv.updatedAt = Date.now();
      save();
    } catch (e) {
      if (/已停止回答/.test(e.message || '')) {
        toast('已停止回答');
      } else {
        conv.messages.push({
          role: 'assistant',
          error: true,
          errorText: e.message || String(e),
          retryText: text,
          kind,
          meta: { time: nowTime() },
        });
        save();
      }
    } finally {
      setBusy(false);
      renderAll();
      renderChat();
    }
  }

  function retryMessage(idx) {
    const conv = currentConv();
    if (!conv || !conv.messages[idx] || !conv.messages[idx].error) return;
    const err = conv.messages[idx];
    conv.messages.splice(idx, 1);
    save();
    renderChat();
    runAssistant(conv, err.retryText || '', err.kind || 'knowledge');
  }

  // ── 学习笔记：章节列表 ───────────────────────────────
  function chapterList() {
    return weeks().map((w) => ({ id: 'w' + w.id, week: Number(w.id), title: 'W' + w.id + ' ' + w.name, short: w.name, sub: w.subtitle }))
      .concat(state.custom.map((c) => ({ id: c.id, week: 0, title: c.name, short: c.name, sub: '自定义章节 · 自由笔记与思维导图' })));
  }
  const chapterById = (id) => chapterList().find((c) => c.id === id) || chapterList()[0] || null;

  function bulletsFor(id) {
    const c = chapterById(id);
    if (c && c.week && window.WEEK_CARDS && window.WEEK_CARDS[c.week]) {
      const card = window.WEEK_CARDS[c.week];
      const m = card.match(/### 核心概念\n([\s\S]*?)(\n###|$)/);
      const lines = m ? m[1].split('\n').filter((l) => /^\s*-\s+/.test(l)) : [];
      const out = lines.slice(0, 3).map((l) => {
        const s = l.replace(/^\s*-\s+/, '');
        const cut = s.search(/[：:]/);
        return (cut > 0 ? s.slice(0, cut) : s).slice(0, 18);
      });
      if (out.length) return out;
    }
    return ['自由记录笔记', '可插入思维导图', '自动保存在本机'];
  }

  function noteIcon(kind, on) {
    if (kind === 'gear') return `<span class="note-ico ${on ? 'on' : ''}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M19 13v-2l-2-.5-.7-1.7.9-1.7-1.5-1.5-1.7.9-1.7-.7L12 4H10l-.5 2-1.7.7-1.7-.9L4.6 7.3l.9 1.7-.7 1.7-2 .5v2l2 .5.7 1.7-.9 1.7 1.5 1.5 1.7-.9 1.7.7.5 2h2l.5-2 1.7-.7 1.7.9 1.5-1.5-.9-1.7.7-1.7z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></span>`;
    return `<span class="note-ico ${on ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="M7 4h10v16l-5-3.5L7 20z" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>`;
  }

  function renderNotes() {
    $('noteChapters').innerHTML = chapterList().map((c, i) => {
      const rec = ensureNote(c.id);
      const icon = i === 0 ? noteIcon('bookmark', !!rec.mastered) : i === 2 ? noteIcon('gear', !!rec.mastered) : '';
      return `<div class="note-card ${state.notesChapter === c.id ? 'active' : ''}" data-note-chapter="${c.id}" title="打开「${esc(c.short)}」笔记">
        <h4>${esc(c.short)}</h4>
        <ul>${bulletsFor(c.id).map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        ${icon}
      </div>`;
    }).join('');
  }

  function ensureNote(id) {
    if (!state.notes[id] || typeof state.notes[id] !== 'object') state.notes[id] = {};
    return state.notes[id];
  }

  // ── 学习笔记：全屏编辑器 ─────────────────────────────
  function plainTree(n) {
    return { id: n.id, text: n.text, children: (n.children || []).map(plainTree) };
  }

  function saveNoteNow() {
    if (!state.notesChapter || !mind) return;
    const rec = ensureNote(state.notesChapter);
    rec.doc = $('docEditor').innerHTML;
    rec.mind = plainTree(mind);
    rec.mastered = $('mastered').checked;
    rec.updatedAt = Date.now();
    save();
  }

  let noteTimer = null;
  function saveNoteSoon() {
    $('notesSaved').textContent = '保存中…';
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => {
      saveNoteNow();
      $('notesSaved').textContent = '已保存 ' + nowTime();
    }, 450);
  }

  function openNotes(id) {
    if (!$('notesPage').hidden) saveNoteNow();
    state.notesChapter = id || 'w1';
    const c = chapterById(state.notesChapter);
    const rec = ensureNote(state.notesChapter);
    $('notesTitle').textContent = c ? c.title : '学习笔记';
    $('notesSub').textContent = c && c.week ? '自由笔记 · 可编辑思维导图 · 自动保存' : '自定义章节 · 自由笔记 · 可编辑思维导图';
    $('mastered').checked = !!rec.mastered;
    $('docEditor').innerHTML = rec.doc || '';
    mind = rec.mind && rec.mind.text ? JSON.parse(JSON.stringify(rec.mind)) : newNode(c ? c.short : '学习笔记');
    ensureMindIds(mind);
    mindSelId = mind.id;
    $('notesPage').hidden = false;
    document.body.style.overflow = 'hidden';
    setMode('split');
    renderMind();
    centerMind();
    $('notesSaved').textContent = '已保存';
    renderNotes();
  }

  function closeNotes() {
    saveNoteNow();
    clearTimeout(noteTimer);
    $('notesPage').hidden = true;
    document.body.style.overflow = '';
    renderNotes();
    toast('笔记已保存到本机');
  }

  function setMode(mode) {
    $('notesBody').className = 'notes-body ' + mode;
    document.querySelectorAll('.notes-mode button').forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    if (mode !== 'doc') renderMind();
  }

  // ── 思维导图 ─────────────────────────────────────────
  let seq = 0;
  const nid = () => 'n' + Date.now().toString(36) + (seq++).toString(36) + Math.random().toString(36).slice(2, 4);
  const newNode = (text) => ({ id: nid(), text: String(text || '新主题').slice(0, 40), children: [] });

  function walk(n, fn, parent) {
    fn(n, parent);
    (n.children || []).forEach((c) => walk(c, fn, n));
  }

  function ensureMindIds(root) {
    walk(root, (n) => { if (!n.id) n.id = nid(); if (!Array.isArray(n.children)) n.children = []; });
  }

  function findNode(id) {
    let found = null;
    walk(mind, (n) => { if (n.id === id) found = n; });
    return found;
  }

  function findParent(id) {
    let parent = null;
    walk(mind, (n, p) => { if (n.id === id) parent = p; });
    return parent;
  }

  const NODE_W = 176;
  const NODE_H = 34;
  const NODE_MIN_W = 120;
  const NODE_MAX_W = 320;
  const X_GAP = 56;
  const Y_GAP = 14;
  const nodeW = (n) => Math.max(NODE_MIN_W, Math.min(NODE_MAX_W, Number(n.w) || NODE_W));
  const nodeHeights = new Map();
  const nodeH = (n) => Math.max(NODE_H, nodeHeights.get(n.id) || NODE_H);

  function layoutMind() {
    let cursor = 18;
    let maxX = 0;
    const colW = [];
    const collect = (n, depth) => {
      colW[depth] = Math.max(colW[depth] || 0, nodeW(n));
      (n.children || []).forEach((k) => collect(k, depth + 1));
    };
    collect(mind, 0);
    const colX = [18];
    for (let d = 1; d < colW.length; d++) colX[d] = colX[d - 1] + colW[d - 1] + X_GAP;
    const place = (n, depth) => {
      n.depth = depth;
      n.x = colX[depth] || 18;
      maxX = Math.max(maxX, n.x + nodeW(n));
      const kids = n.children || [];
      if (!kids.length) {
        n.y = cursor;
        cursor += nodeH(n) + Y_GAP;
      } else {
        kids.forEach((k) => place(k, depth + 1));
        const first = kids[0];
        const last = kids[kids.length - 1];
        n.y = (first.y + last.y + nodeH(last)) / 2 - nodeH(n) / 2;
      }
    };
    place(mind, 0);
    return { w: Math.max(maxX + 46, 340), h: Math.max(cursor + 16, 340) };
  }

  const nodePos = (n) => ({ x: n.x + (n.ox || 0), y: n.y + (n.oy || 0) });

  function drawEdges() {
    let paths = '';
    walk(mind, (n) => {
      (n.children || []).forEach((c) => {
        const a = nodePos(n);
        const b = nodePos(c);
        const x1 = a.x + nodeW(n);
        const y1 = a.y + nodeH(n) / 2;
        const x2 = b.x;
        const y2 = b.y + nodeH(c) / 2;
        const dx = Math.max(24, (x2 - x1) / 2);
        paths += `<path d="M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}" fill="none" stroke="#E4C7B2" stroke-width="1.4"/>`;
      });
    });
    $('mindEdges').innerHTML = paths;
  }

  function positionMind() {
    const size = layoutMind();
    $('mindNodes').style.width = size.w + 'px';
    $('mindNodes').style.height = size.h + 'px';
    $('mindEdges').setAttribute('width', size.w);
    $('mindEdges').setAttribute('height', size.h);
    $('mindEdges').setAttribute('viewBox', `0 0 ${size.w} ${size.h}`);
    walk(mind, (n) => {
      const el = document.querySelector(`.mind-node[data-id="${n.id}"]`);
      if (!el) return;
      const p = nodePos(n);
      el.style.left = p.x + 'px';
      el.style.top = p.y + 'px';
      el.style.width = nodeW(n) + 'px';
    });
    drawEdges();
  }

  function renderMind() {
    if (!mind) return;
    layoutMind();
    const html = [];
    walk(mind, (n) => {
      const p = nodePos(n);
      const cls = ['mind-node'];
      if (n === mind) cls.push('root');
      if (n.id === mindSelId) cls.push('selected');
      html.push(`<div class="${cls.join(' ')}" data-id="${n.id}" title="${esc(n.text)}" style="left:${p.x}px;top:${p.y}px;width:${nodeW(n)}px">
        <span class="node-grip" title="拖动">⠿</span>
        <span class="node-text" contenteditable="true" spellcheck="false">${esc(n.text)}</span>
        <span class="node-resize" title="拖动调整宽度"></span>
      </div>`);
    });
    $('mindNodes').innerHTML = html.join('');
    // 换行后节点高度会变，按真实高度重新排版，避免上下节点重叠
    document.querySelectorAll('.mind-node').forEach((el) => {
      const n = findNode(el.dataset.id);
      if (n) nodeHeights.set(n.id, el.offsetHeight);
    });
    positionMind();
  }

  function selectMind(id) {
    mindSelId = id;
    document.querySelectorAll('.mind-node').forEach((el) => el.classList.toggle('selected', el.dataset.id === id));
  }

  function centerMind() {
    const box = $('mindCanvas');
    if (!box || !mind) return;
    requestAnimationFrame(() => {
      box.scrollLeft = 0;
      box.scrollTop = Math.max(0, (mind.y || 0) - box.clientHeight / 2 + 24);
    });
  }

  function focusNode(id) {
    requestAnimationFrame(() => {
      const el = document.querySelector(`.mind-node[data-id="${id}"] .node-text`);
      if (!el) return;
      el.focus();
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    });
  }

  function addMindChild() {
    const parent = findNode(mindSelId) || mind;
    const child = newNode('新主题');
    parent.children.push(child);
    mindSelId = child.id;
    renderMind();
    saveNoteSoon();
    focusNode(child.id);
  }

  function addMindSibling() {
    const sel = findNode(mindSelId);
    if (!sel || sel === mind) { addMindChild(); return; }
    const parent = findParent(sel.id);
    if (!parent) { addMindChild(); return; }
    const idx = parent.children.indexOf(sel);
    const node = newNode('新主题');
    parent.children.splice(idx + 1, 0, node);
    mindSelId = node.id;
    renderMind();
    saveNoteSoon();
    focusNode(node.id);
  }

  function deleteMindNode() {
    const sel = findNode(mindSelId);
    if (!sel || sel === mind) { toast('根主题不能删除'); return; }
    const parent = findParent(sel.id);
    if (!parent) return;
    parent.children = parent.children.filter((c) => c !== sel);
    mindSelId = parent.id;
    renderMind();
    saveNoteSoon();
  }

  function tidyMind() {
    walk(mind, (n) => { delete n.ox; delete n.oy; });
    renderMind();
    saveNoteSoon();
    toast('已按层级重新整理布局');
  }

  function parseTree(text) {
    const s = String(text || '').replace(/```json|```/g, '').trim();
    const a = s.indexOf('{');
    const b = s.lastIndexOf('}');
    if (a < 0 || b <= a) return null;
    let o;
    try { o = JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
    if (!o || typeof o.text !== 'string') return null;
    const norm = (n, depth) => {
      const t = String(n.text || n.name || n.title || '').trim().slice(0, 28);
      const kids = Array.isArray(n.children) && depth < 4 ? n.children.slice(0, 10).map((k) => norm(k, depth + 1)) : [];
      return { id: nid(), text: t || '主题', children: kids };
    };
    return norm(o, 0);
  }

  async function requestMind(name, source, extra) {
    const system = `你是「人因酱」，正在帮学生为《工程心理学》章节生成可编辑的思维导图。
只输出一个 JSON 对象，不要 Markdown、不要代码块、不要解释。格式：
{"text":"根主题","children":[{"text":"一级分支","children":[{"text":"二级节点","children":[{"text":"三级节点"}]}]}]}
质量要求：
1. 5–6 个一级分支；每个一级分支 3–5 个二级节点；其中 2–3 个关键二级节点再展开 1–3 个三级节点；总节点数 30–50。
2. 一级分支优先覆盖：核心概念与定义、机制与过程、经典研究（作者+年份）、关键数据或公式、设计含义、易混点或考点。
3. 节点文字不超过 24 字，用短语，不要整句；一个节点只讲一件事，不要合并多个概念。
4. 内容必须来自下面提供的知识卡与课件要点；没有依据的文献、数字不要写，宁可少一个节点。
5. 同一层节点按逻辑顺序排列，不要重复。`;
    const c = chapterById(state.notesChapter);
    const src = source || (c && c.week ? weekSource(c.week) : '');
    const content = `章节：${name}`
      + (src ? `\n以下是本章知识卡与课件要点，请以此为准：\n${src}` : '')
      + (extra ? `\n补充要求：${extra}` : '');
    const r = await window.askAgent(
      [{ role: 'user', content }],
      { system, week: c && c.week ? c.week : 0, temperature: 0.35, session: window.newSession(), tools: false }
    );
    return parseTree(r.reply);
  }

  // 本章可用素材：知识卡 + 该周课件页标题与摘要
  function weekSource(week) {
    const card = String((window.WEEK_CARDS || {})[week] || '').replace(/^#{1,6}.*$/gm, '').trim();
    let pages = '';
    const cw = window.COURSEWARE;
    if (cw && Array.isArray(cw.pages)) {
      pages = cw.pages
        .filter((p) => Number(p.w) === Number(week))
        .slice(0, 40)
        .map((p) => `p${p.p} ${p.t}：${String(p.x).replace(/\s+/g, ' ').slice(0, 130)}`)
        .join('\n');
    }
    return (card + (pages ? '\n\n# 课件页要点\n' + pages : '')).slice(0, 8000);
  }

  function applyMindTree(tree) {
    if (mind.children && mind.children.length) {
      tree.children.forEach((k) => mind.children.push(k));
      toast('已把 ' + tree.children.length + ' 个分支追加到当前导图');
    } else {
      mind.children = tree.children;
      if (tree.text) mind.text = tree.text;
      toast('已生成可编辑思维导图');
    }
    renderMind();
    centerMind();
    saveNoteSoon();
  }

  async function generateMind() {
    const c = chapterById(state.notesChapter);
    const name = c ? c.title : '学习笔记';
    const extra = $('mindPrompt').value.trim();
    const btn = $('mindGenerate');
    btn.disabled = true;
    const old = btn.textContent;
    btn.textContent = '生成中…';
    try {
      const tree = await requestMind(name, '', extra);
      if (!tree) { toast('人因酱这次没有返回可用的导图结构，请再试一次'); return; }
      $('mindPrompt').value = '';
      applyMindTree(tree);
    } catch (e) {
      toast(/已停止回答/.test(e.message || '') ? '已停止生成' : '生成失败：' + (e.message || e));
    } finally {
      btn.disabled = false;
      btn.textContent = old;
    }
  }

  // ── 技能库 ───────────────────────────────────────────
  function skillById(id) {
    return BUILTIN_SKILLS.find((s) => s.id === id) || state.skills.find((s) => s.id === id) || null;
  }

  function renderSkills() {
    const list = BUILTIN_SKILLS.concat(state.skills);
    $('skillList').innerHTML = list.map((s) => `<div class="skill-item">
      <div>
        <b>${esc(s.name)}</b>${s.type === 'deep' ? `<i class="skill-tag">深挖 · W${s.week}</i>` : s.builtin ? '<i class="skill-tag">内置</i>' : ''}
        <p>${esc(s.desc || '自定义技能')}</p>
      </div>
      <div class="skill-ops">
        <button data-run-skill="${s.id}">调用</button>
        ${s.builtin ? '' : `<button class="danger" data-del-skill="${s.id}">删除</button>`}
      </div>
    </div>`).join('');
  }

  function openSkills() {
    renderSkills();
    $('skillModal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeSkills() {
    $('skillModal').hidden = true;
    if ($('notesPage').hidden) document.body.style.overflow = '';
  }

  function runSkill(id) {
    const s = skillById(id);
    if (!s) return;
    closeSkills();
    if (s.type === 'mindmap') { runMindmapSkill(); return; }
    if (state.busy) { toast('人因酱正在回答，请稍候'); return; }
    if (s.type === 'deep') {
      startWeekChat(s.week);
      send(s.prompt + '\n\n（请完整输出上面所有小节，全文控制在 1800 字以内；空间不足时压缩例子，不要删掉小节。每条结论都要带【出处】。）');
      toast('已调用「' + s.name + '」');
      return;
    }
    if (!s.prompt) { toast('这个技能还没有写指令'); return; }
    if (!currentConv()) newConversation(0);
    send(s.prompt);
    toast('已调用「' + s.name + '」');
  }

  async function runMindmapSkill() {
    if (state.busy) { toast('人因酱正在回答，请稍候'); return; }
    const id = !$('notesPage').hidden
      ? (state.notesChapter || 'w1')
      : (currentWeek() ? 'w' + currentWeek() : (state.notesChapter || 'w1'));
    if (!$('notesPage').hidden) saveNoteNow();
    openNotes(id);
    const c = chapterById(id);
    if (!c) { toast('没有找到对应章节'); return; }
    setMode('split');
    toast('正在梳理「' + c.short + '」，生成可编辑导图…');
    const source = c.week ? weekSource(c.week) : '';
    try {
      const tree = await requestMind(c.title, source, '一级分支按「核心概念与定义 / 机制与过程 / 经典研究与数据 / 设计启示 / 易混点 / 考点」组织；每个分支都要有 3 个以上二级节点，总节点不少于 30 个，覆盖本章重点');
      if (!tree) { toast('这次没有拿到可用的导图结构，请再试一次'); return; }
      applyMindTree(tree);
    } catch (e) {
      toast(/已停止回答/.test(e.message || '') ? '已停止生成' : '生成失败：' + (e.message || e));
    }
  }

  // 拖动节点（保留手动偏移，整理布局时清除）
  let drag = null;
  function onDragMove(e) {
    if (!drag) return;
    const n = drag.node;
    if (drag.type === 'resize') {
      n.w = Math.max(NODE_MIN_W, Math.min(NODE_MAX_W, drag.sw + (e.clientX - drag.sx)));
      const el = document.querySelector(`.mind-node[data-id="${n.id}"]`);
      if (el) {
        el.style.width = n.w + 'px';
        nodeHeights.set(n.id, el.offsetHeight);
      }
      positionMind();
      return;
    }
    n.ox = drag.ox + (e.clientX - drag.sx);
    n.oy = drag.oy + (e.clientY - drag.sy);
    const el = document.querySelector(`.mind-node[data-id="${n.id}"]`);
    if (el) {
      el.style.left = (n.x + n.ox) + 'px';
      el.style.top = (n.y + n.oy) + 'px';
    }
    drawEdges();
  }
  function onDragEnd() {
    if (!drag) return;
    drag = null;
    saveNoteSoon();
  }

  // ── 课件抽屉 ─────────────────────────────────────────
  function openDrawer(week, page) {
    const w = Number(week || currentWeek() || 1);
    state.drawerWeek = w;
    state.drawerQuery = '';
    $('drawerSearch').value = '';
    const list = pages().filter((p) => p.w === w);
    state.drawerPage = Number(page || (list[0] && list[0].p) || 0) || null;
    $('drawer').hidden = false;
    renderDrawer();
  }

  function closeDrawer() {
    $('drawer').hidden = true;
  }

  function renderDrawer() {
    const w = state.drawerWeek;
    const meta = weekMeta(w);
    $('drawerTitle').textContent = 'W' + w + ' ' + (meta ? meta.name : '');
    $('drawerSub').textContent = meta ? meta.subtitle : '';
    const link = (window.CONFIG && window.CONFIG.COURSE_LINKS) ? window.CONFIG.COURSE_LINKS[w] : '';
    if ($('drawerSrc')) {
      if (link) { $('drawerSrc').href = link; $('drawerSrc').hidden = false; }
      else { $('drawerSrc').hidden = true; }
    }
    const q = state.drawerQuery.trim().toLowerCase();
    let list = pages().filter((p) => p.w === w);
    if (q) list = list.filter((p) => (p.t + ' ' + p.x).toLowerCase().includes(q));
    if (!state.drawerPage || !list.some((p) => p.p === state.drawerPage)) {
      state.drawerPage = list.length ? list[0].p : null;
    }
    $('drawerList').innerHTML = list.length
      ? list.map((p) => `<button class="drawer-item ${p.p === state.drawerPage ? 'active' : ''}" data-dpage="${p.p}" type="button"><b>p${p.p}</b><span>${esc(p.t)}</span></button>`).join('')
      : '<div class="empty-small">没有匹配的页。</div>';
    // 让当前引用的页在列表中可见，避免用户从 p1 一直往下滚
    requestAnimationFrame(() => {
      const listEl = $('drawerList');
      if (!listEl) return;
      const active = listEl.querySelector('.drawer-item.active');
      if (!active) return;
      const delta = active.getBoundingClientRect().top - listEl.getBoundingClientRect().top;
      if (delta < 0 || delta > listEl.clientHeight - active.offsetHeight) {
        listEl.scrollTop += delta - 8;
      }
    });
    const page = list.find((p) => p.p === state.drawerPage);
    if (page) {
      $('drawerPageTitle').textContent = 'p' + page.p + ' · ' + page.t;
      $('drawerPageText').textContent = page.x;
    } else {
      $('drawerPageTitle').textContent = '选择一页';
      $('drawerPageText').textContent = '本周暂无课件文本。';
    }
  }

  // ── Toast ────────────────────────────────────────────
  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  // ── 可用性测试台 ─────────────────────────────────────
  function emptyUsDraft() {
    return {
      pid: '',
      consent: false,
      startedAt: new Date().toISOString(),
      updatedAt: '',
      tasks: {
        T1: { result: '', minutes: '', notes: '' },
        T2: { result: '', minutes: '', notes: '' },
        T3: { result: '', minutes: '', notes: '' },
      },
      sus: Array(10).fill(0),
      trust: { answer: 0, source: 0, use: 0 },
      open: { unclear: '', sourceCheck: '', wouldUse: '', doubt: '' },
    };
  }

  function normalizeUsDraft(d) {
    const base = emptyUsDraft();
    if (!d || typeof d !== 'object') return base;
    const out = Object.assign(base, d);
    out.tasks = JSON.parse(JSON.stringify(base.tasks));
    US_TASKS.forEach((t) => {
      const src = (d.tasks && d.tasks[t.id]) || {};
      out.tasks[t.id] = {
        result: src.result || '',
        minutes: src.minutes === 0 || src.minutes ? String(src.minutes) : '',
        notes: src.notes || '',
      };
    });
    out.sus = Array.isArray(d.sus) && d.sus.length === 10 ? d.sus.map((v) => Number(v) || 0) : base.sus;
    out.trust = Object.assign({}, base.trust, d.trust || {});
    out.open = Object.assign({}, base.open, d.open || {});
    out.consent = !!d.consent;
    out.pid = String(d.pid || '');
    out.startedAt = d.startedAt || base.startedAt;
    out.updatedAt = d.updatedAt || '';
    return out;
  }

  function loadUsDraft() {
    try {
      return normalizeUsDraft(JSON.parse(localStorage.getItem(LS_USABILITY) || 'null'));
    } catch (e) {
      return emptyUsDraft();
    }
  }

  function saveUsDraft(silent) {
    if (!usDraft) return;
    usDraft.updatedAt = new Date().toISOString();
    try { localStorage.setItem(LS_USABILITY, JSON.stringify(usDraft)); } catch (e) { /* 本地存储不可用 */ }
    const el = $('usStatus');
    if (el) el.textContent = (silent ? '已自动保存 · ' : '草稿已保存 · ') + new Date().toLocaleTimeString('zh-CN');
  }

  function susScore() {
    const sum = usDraft.sus.reduce((acc, v, i) => acc + (i % 2 === 0 ? Number(v) - 1 : 5 - Number(v)), 0);
    return Math.round(sum * 2.5 * 10) / 10;
  }

  function trustMean() {
    const vals = US_TRUST.map((t) => Number(usDraft.trust[t.key]) || 0);
    return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
  }

  function usMissing() {
    if (!String(usDraft.pid || '').trim()) return '请填写参与者编号（如 P1）';
    if (!usDraft.consent) return '请勾选知情同意';
    if (US_TASKS.some((t) => !usDraft.tasks[t.id].result)) return '请为 3 个任务都选择结果';
    if (usDraft.sus.some((v) => !v)) return 'SUS 还有未作答的题';
    if (US_TRUST.some((t) => !usDraft.trust[t.key])) return '信任评分还有未作答的题';
    return '';
  }

  function renderUsability() {
    if (!usDraft) usDraft = emptyUsDraft();
    $('usPid').value = usDraft.pid;
    $('usConsent').checked = !!usDraft.consent;
    $('usTasks').innerHTML = US_TASKS.map((t) => {
      const d = usDraft.tasks[t.id];
      const opts = [['', '选择结果'], ['success', '成功'], ['partial', '部分成功'], ['fail', '失败']]
        .map(([v, label]) => `<option value="${v}"${d.result === v ? ' selected' : ''}>${label}</option>`).join('');
      return `<div class="us-task">
        <b>${t.title}</b>
        <div class="us-task-text">${t.text}</div>
        <div class="us-task-crit">${t.crit}</div>
        <div class="us-task-fields">
          <select data-us-task="${t.id}" data-us-key="result">${opts}</select>
          <input type="number" min="0" step="1" placeholder="用时（分钟）" data-us-task="${t.id}" data-us-key="minutes" value="${esc(d.minutes)}">
        </div>
        <textarea data-us-task="${t.id}" data-us-key="notes" placeholder="卡住的位置、误点、原话……">${esc(d.notes)}</textarea>
      </div>`;
    }).join('');

    $('usSus').innerHTML = US_SUS.map((q, i) => `<div class="us-q">
      <p>${i + 1}. ${q}</p>
      <div class="us-scale">${[1, 2, 3, 4, 5].map((v) => `<label><input type="radio" name="usSus${i}" value="${v}" data-us-sus="${i}"${usDraft.sus[i] === v ? ' checked' : ''}>${v}</label>`).join('')}</div>
    </div>`).join('');

    $('usTrust').innerHTML = US_TRUST.map((t) => `<div class="us-q">
      <p>${t.label}</p>
      <div class="us-scale">${[1, 2, 3, 4, 5, 6, 7].map((v) => `<label><input type="radio" name="usTrust_${t.key}" value="${v}" data-us-trust="${t.key}"${Number(usDraft.trust[t.key]) === v ? ' checked' : ''}>${v}</label>`).join('')}</div>
    </div>`).join('');

    $('usOpen').innerHTML = US_OPEN.map((o) => `<div class="us-open">
      <label>${o.label}</label>
      <textarea data-us-open="${o.key}" placeholder="如实记录参与者原话">${esc(usDraft.open[o.key])}</textarea>
    </div>`).join('');

    const miss = usMissing();
    $('usStatus').textContent = miss ? '提示：' + miss : '已填写完整，可以导出 JSON / CSV。';
  }

  function usOnEdit(e) {
    if (!usDraft) return;
    const t = e.target;
    if (t.dataset.usField === 'pid') usDraft.pid = t.value;
    else if (t.dataset.usField === 'consent') usDraft.consent = t.checked;
    else if (t.dataset.usTask && t.dataset.usKey) usDraft.tasks[t.dataset.usTask][t.dataset.usKey] = t.value;
    else if (t.dataset.usSus !== undefined) usDraft.sus[Number(t.dataset.usSus)] = Number(t.value) || 0;
    else if (t.dataset.usTrust) usDraft.trust[t.dataset.usTrust] = Number(t.value) || 0;
    else if (t.dataset.usOpen) usDraft.open[t.dataset.usOpen] = t.value;
    else return;
    saveUsDraft(true);
  }

  function usPayload() {
    const miss = usMissing();
    return {
      schema: 'renyinjiang-usability-v1',
      version: (window.CONFIG && window.CONFIG.VERSION) || '',
      exportedAt: new Date().toISOString(),
      completed: !miss,
      missing: miss || undefined,
      participant: String(usDraft.pid || '').trim(),
      consent: !!usDraft.consent,
      startedAt: usDraft.startedAt,
      updatedAt: usDraft.updatedAt,
      tasks: US_TASKS.map((t) => {
        const d = usDraft.tasks[t.id];
        return {
          id: t.id,
          title: t.title,
          result: d.result,
          minutes: d.minutes === '' ? null : Number(d.minutes),
          notes: d.notes,
        };
      }),
      sus: { responses: usDraft.sus.slice(), score: susScore() },
      trust: { responses: Object.assign({}, usDraft.trust), mean: trustMean() },
      open: Object.assign({}, usDraft.open),
      sources: {
        sus: 'Brooke (1996) SUS; Lewis (2018) IJHCI 34(7):577-590',
        trust: 'Jian, Bisantz & Drury (2000) IJCE 4(1):53-71',
      },
    };
  }

  function downloadText(filename, text, mime) {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function usFileBase() {
    const pid = String(usDraft.pid || 'unassigned').replace(/[^\w\u4e00-\u9fa5-]/g, '') || 'unassigned';
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return 'usability_' + pid + '_' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes());
  }

  function exportUsJson() {
    const data = usPayload();
    const name = usFileBase() + '.json';
    downloadText(name, JSON.stringify(data, null, 2), 'application/json;charset=utf-8');
    $('usStatus').textContent = data.completed ? '已导出：' + name : '已导出（未完成）：' + name + '；缺失项已写入 missing 字段。';
  }

  function exportUsCsv() {
    const data = usPayload();
    const cell = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const head = ['version', 'participant', 'consent', 'started_at', 'exported_at', 'completed'];
    ['1', '2', '3'].forEach((n) => head.push('task' + n + '_result', 'task' + n + '_minutes', 'task' + n + '_notes'));
    for (let i = 1; i <= 10; i++) head.push('sus_' + i);
    head.push('sus_score', 'trust_answer', 'trust_source', 'trust_use', 'trust_mean', 'open_unclear', 'open_source_check', 'open_would_use', 'open_doubt');
    const row = [
      data.version, data.participant, data.consent, data.startedAt, data.exportedAt, data.completed,
      data.tasks[0].result, data.tasks[0].minutes, data.tasks[0].notes,
      data.tasks[1].result, data.tasks[1].minutes, data.tasks[1].notes,
      data.tasks[2].result, data.tasks[2].minutes, data.tasks[2].notes,
      ...data.sus.responses, data.sus.score,
      data.trust.responses.answer, data.trust.responses.source, data.trust.responses.use, data.trust.mean,
      data.open.unclear, data.open.sourceCheck, data.open.wouldUse, data.open.doubt,
    ];
    const csv = '\ufeff' + head.join(',') + '\n' + row.map(cell).join(',');
    const name = usFileBase() + '.csv';
    downloadText(name, csv, 'text/csv;charset=utf-8');
    $('usStatus').textContent = data.completed ? '已导出：' + name : '已导出（未完成）：' + name + '；缺失项见 JSON 的 missing 字段。';
  }

  function resetUsability() {
    if (!confirm('清空当前参与者填写的内容？已导出的文件不受影响。')) return;
    usDraft = emptyUsDraft();
    try { localStorage.removeItem(LS_USABILITY); } catch (e) { /* ignore */ }
    renderUsability();
    $('usStatus').textContent = '已清空，可开始下一位参与者。';
  }

  function openGuide() { $('guideModal').hidden = false; }
  function closeGuide() { $('guideModal').hidden = true; }
  function openMaterialView(name, snippet) {
    $('materialTitle').textContent = name || '用户资料';
    $('materialText').textContent = snippet || '（没有可显示的片段）';
    $('materialModal').hidden = false;
  }
  function closeMaterialView() { $('materialModal').hidden = true; }

  function openUsability() {
    if (!usDraft) usDraft = loadUsDraft();
    $('usPage').hidden = false;
    $('usPill').hidden = true;
    renderUsability();
    setTimeout(() => { const el = $('usPid'); if (el) el.focus(); }, 30);
  }

  function minimizeUsability() {
    saveUsDraft(true);
    $('usPage').hidden = true;
    $('usPill').hidden = false;
  }


  // ── 事件绑定 ─────────────────────────────────────────
  function bind() {
    // 左侧
    $('cardSearch').addEventListener('input', renderWeekList);
    $('weekList').addEventListener('click', (e) => {
      const deep = e.target.closest('[data-deep-week]');
      if (deep) { e.stopPropagation(); runSkill('deep-w' + deep.dataset.deepWeek); return; }
      const nw = e.target.closest('[data-new-week]');
      if (nw) {
        e.stopPropagation();
        newConversation(Number(nw.dataset.newWeek));
        closeMenus(); renderAll(); renderChat(); $('input').focus();
        toast('已在 W' + nw.dataset.newWeek + ' 新建对话');
        return;
      }
      const hw = e.target.closest('[data-hist-week]');
      if (hw) {
        e.stopPropagation();
        startWeekChat(Number(hw.dataset.histWeek));
        renderConvMenu();
        openMenu('convMenu');
        return;
      }
      const open = e.target.closest('[data-open-week]');
      if (open) { e.stopPropagation(); openDrawer(open.dataset.openWeek); return; }
      const item = e.target.closest('[data-week]');
      if (item) startWeekChat(Number(item.dataset.week));
    });
    // 键盘：在知识卡上按 Enter / 空格进入该周对话
    $('weekList').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const item = e.target.closest('.week-item');
      if (!item || e.target.closest('button')) return;
      e.preventDefault();
      startWeekChat(Number(item.dataset.week));
    });

    // 顶部与设置
    $('topSearch').onclick = () => { $('cardSearch').focus(); toast('在左侧搜索周次与主题'); };
    $('topBell').onclick = () => {
      const dot = $('topBell').querySelector('.red-dot');
      if (dot) dot.remove();
      toast('暂无新通知：每条回答都会标注课件页码或公开链接');
    };
    $('settingsBtn').onclick = () => toast('版本 ' + ((window.CONFIG && window.CONFIG.VERSION) || 'v1') + ' · 项目码 ' + ((window.CONFIG && window.CONFIG.PROJECT) || '') + ' · 「检索与工具」开关在输入框右侧');
    document.querySelector('.hello').onclick = () => toast('对话与笔记只保存在这台设备，不会上传到服务器');
    document.querySelector('.top-avatar').onclick = () => toast('本地学习档案 · 工程心理学学习者');

    // 对话菜单
    $('newConvBtn').onclick = () => {
      const wk = currentWeek();
      newConversation(wk);
      closeMenus(); renderAll(); renderChat(); $('input').focus();
      toast('已新建' + (wk ? ' W' + wk : '通用') + '对话');
    };
    $('convMenuBtn').onclick = (e) => {
      e.stopPropagation();
      const willOpen = menuIsHidden('convMenu');
      closeMenus();
      if (willOpen) { renderConvMenu(); openMenu('convMenu'); }
    };
    $('weekMenuBtn').onclick = (e) => {
      e.stopPropagation();
      const willOpen = menuIsHidden('weekMenu');
      closeMenus();
      if (willOpen) { renderWeekMenu(); openMenu('weekMenu'); }
    };
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.chat-head')) closeMenus();
    });
    $('convMenu').addEventListener('click', (e) => {
      e.stopPropagation();
      const del = e.target.closest('[data-del]');
      if (del) { e.stopPropagation(); deleteConversation(del.dataset.del); closeMenus(); return; }
      const nc = e.target.closest('[data-new-conv]');
      if (nc) { newConversation(Number(nc.dataset.newConv) || 0); closeMenus(); renderAll(); renderChat(); $('input').focus(); return; }
      const item = e.target.closest('[data-conv]');
      if (item) selectConversation(item.dataset.conv);
    });
    $('weekMenu').addEventListener('click', (e) => {
      e.stopPropagation();
      const item = e.target.closest('[data-week-menu]');
      if (item) startWeekChat(Number(item.dataset.weekMenu));
    });
    $('sortBtn').onclick = (e) => {
      e.stopPropagation();
      state.sort = state.sort === 'new' ? 'old' : 'new';
      $('sortBtn').innerHTML = (state.sort === 'new' ? '最新' : '最早') + ' <span class="chev">⌄</span>';
      save();
      if (!menuIsHidden('convMenu')) renderConvMenu();
      toast('对话列表按' + (state.sort === 'new' ? '最新' : '最早') + '排序');
    };

    // 标签页
    document.querySelectorAll('.tab').forEach((b) => {
      b.onclick = () => { state.tab = b.dataset.tab; renderTabs(); renderChat(); };
    });

    // 消息区
    $('messages').addEventListener('click', (e) => {
      const ex = e.target.closest('[data-example]');
      if (ex) { send(ex.dataset.example); return; }
      const retry = e.target.closest('[data-retry]');
      if (retry) { retryMessage(Number(retry.dataset.retry)); return; }
      const fb = e.target.closest('[data-fb]');
      if (fb) {
        const conv = currentConv();
        const m = conv && conv.messages[Number(fb.dataset.idx)];
        if (m) {
          m.feedback = m.feedback === fb.dataset.fb ? null : fb.dataset.fb;
          save();
          renderChat();
          if (m.feedback) toast(m.feedback === 'up' ? '谢谢你，已记录为「有用」' : '已记录，欢迎在反馈里说明哪里不清楚');
        }
        return;
      }
      const src = e.target.closest('[data-src-week]');
      if (src) { openDrawer(src.dataset.srcWeek, src.dataset.srcPage); return; }
      const mat = e.target.closest('[data-src-material]');
      if (mat) { openMaterialView(mat.dataset.srcMaterial, mat.dataset.srcSnippet); }
    });

    // 输入
    $('send').onclick = () => send($('input').value);
    $('input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        send($('input').value);
      }
    });
    $('examples').addEventListener('click', (e) => {
      const ex = e.target.closest('[data-example]');
      if (ex) send(ex.dataset.example);
    });
    // 回形针用于上传学习资料；课件抽屉从出处 chip 或左侧「查看课件」进入
    $('stopBtn').onclick = () => { window.stopAgent(); toast('正在停止…'); };
    $('toolsToggle').onclick = () => {
      state.tools = !state.tools;
      $('toolsToggle').classList.toggle('active', state.tools);
      $('toolsToggle').setAttribute('aria-pressed', state.tools ? 'true' : 'false');
      save();
      toast(state.tools ? '检索与工具已开启：可检索课件、联网资料和使用计算器' : '检索与工具已关闭：只用知识卡回答，不联网、不使用计算器');
    };

    // 学习笔记入口
    $('editNotesBtn').onclick = () => openNotes(state.notesChapter || 'w1');
    $('noteChapters').addEventListener('click', (e) => {
      const card = e.target.closest('[data-note-chapter]');
      if (card) openNotes(card.dataset.noteChapter);
    });
    $('addChapterBtn').onclick = () => {
      const name = prompt('新章节名称（例如：期末复习提纲）');
      if (!name || !name.trim()) return;
      const c = { id: 'c' + Date.now().toString(36), name: name.trim().slice(0, 30) };
      state.custom.push(c);
      save();
      renderNotes();
      openNotes(c.id);
    };

    // 技能库
    $('skillBtn').onclick = openSkills;
    $('skillModal').addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) closeSkills();
    });
    $('skillList').addEventListener('click', (e) => {
      const run = e.target.closest('[data-run-skill]');
      if (run) { runSkill(run.dataset.runSkill); return; }
      const del = e.target.closest('[data-del-skill]');
      if (del) {
        state.skills = state.skills.filter((s) => s.id !== del.dataset.delSkill);
        save();
        renderSkills();
        toast('已从技能库删除');
      }
    });
    $('skillSave').onclick = () => {
      const name = $('skillName').value.trim();
      const desc = $('skillDesc').value.trim();
      const prompt = $('skillPrompt').value.trim();
      if (!name) { toast('请填写技能名称'); $('skillName').focus(); return; }
      if (!prompt) { toast('请填写技能指令'); $('skillPrompt').focus(); return; }
      state.skills.push({
        id: 's' + Date.now().toString(36),
        name: name.slice(0, 20),
        desc: desc.slice(0, 40),
        prompt: prompt.slice(0, 600),
      });
      save();
      renderSkills();
      $('skillName').value = '';
      $('skillDesc').value = '';
      $('skillPrompt').value = '';
      toast('已保存到技能库');
    };

    // 笔记页
    $('notesBack').onclick = closeNotes;
    $('notesClose').onclick = closeNotes;
    $('mastered').onchange = () => { saveNoteNow(); renderNotes(); $('notesSaved').textContent = '已保存 ' + nowTime(); };
    $('notesCourseware').onclick = () => {
      const c = chapterById(state.notesChapter);
      if (c && c.week) openDrawer(c.week);
      else toast('自定义章节没有关联课件，可以在左侧知识卡库选择周次');
    };
    $('docEditor').addEventListener('input', saveNoteSoon);

    // 格式工具栏（mousedown 防止编辑区失去选区）
    document.querySelector('.fmt-group').addEventListener('mousedown', (e) => {
      const b = e.target.closest('[data-cmd]');
      if (!b) return;
      e.preventDefault();
      $('docEditor').focus();
      const cmd = b.dataset.cmd;
      try {
        if (cmd === 'h2') document.execCommand('formatBlock', false, '<h2>');
        else if (cmd === 'clear') { document.execCommand('removeFormat'); document.execCommand('formatBlock', false, '<div>'); }
        else document.execCommand(cmd, false, null);
      } catch (err) { /* 浏览器不支持时忽略 */ }
      saveNoteSoon();
    });

    // 模式切换
    document.querySelectorAll('.notes-mode button').forEach((b) => {
      b.onclick = () => setMode(b.dataset.mode);
    });

    // 思维导图
    $('mindAddChild').onclick = addMindChild;
    $('mindAddSibling').onclick = addMindSibling;
    $('mindDelete').onclick = deleteMindNode;
    $('mindLayout').onclick = tidyMind;
    $('mindGenerate').onclick = generateMind;
    $('mindPrompt').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); generateMind(); }
    });

    $('mindNodes').addEventListener('click', (e) => {
      const el = e.target.closest('.mind-node');
      if (el) selectMind(el.dataset.id);
    });
    $('mindNodes').addEventListener('input', (e) => {
      const t = e.target.closest('.node-text');
      if (!t) return;
      const el = t.closest('.mind-node');
      const n = findNode(el.dataset.id);
      if (n) {
        n.text = t.textContent.slice(0, 60);
        nodeHeights.set(n.id, el.offsetHeight);
        positionMind();
        saveNoteSoon();
      }
    });
    $('mindNodes').addEventListener('keydown', (e) => {
      if (!e.target.closest('.node-text')) return;
      if (e.key === 'Enter') { e.preventDefault(); addMindSibling(); }
      if (e.key === 'Escape') { e.preventDefault(); e.target.blur(); }
    });
    $('mindNodes').addEventListener('mousedown', (e) => {
      const handle = e.target.closest('.node-resize');
      if (handle) {
        const el = handle.closest('.mind-node');
        const node = findNode(el.dataset.id);
        if (!node) return;
        e.preventDefault();
        selectMind(node.id);
        drag = { type: 'resize', node, sx: e.clientX, sw: nodeW(node) };
        return;
      }
      const grip = e.target.closest('.node-grip');
      if (!grip) return;
      const el = grip.closest('.mind-node');
      const node = findNode(el.dataset.id);
      if (!node) return;
      e.preventDefault();
      selectMind(node.id);
      drag = { type: 'move', node, sx: e.clientX, sy: e.clientY, ox: node.ox || 0, oy: node.oy || 0 };
    });
    document.addEventListener('mousemove', onDragMove);
    document.addEventListener('mouseup', onDragEnd);

    // 课件抽屉
    $('drawer').addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) { closeDrawer(); return; }
      const item = e.target.closest('[data-dpage]');
      if (item) { state.drawerPage = Number(item.dataset.dpage); renderDrawer(); }
    });
    $('drawerSearch').addEventListener('input', (e) => { state.drawerQuery = e.target.value; renderDrawer(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('materialModal').hidden) { closeMaterialView(); return; }
        if (!$('guideModal').hidden) { closeGuide(); return; }
        if (!$('usPage').hidden) { minimizeUsability(); return; }
        closeMenus(); closeDrawer(); closeSkills();
      }
    });

    // 长回答：滚上去后显示「↓ 最新」
    const msgBox = $('messages');
    const scrollBtn = $('scrollBottom');
    msgBox.addEventListener('scroll', () => {
      if (!scrollBtn) return;
      scrollBtn.hidden = msgBox.scrollHeight - msgBox.scrollTop - msgBox.clientHeight < 220;
    });
    if (scrollBtn) scrollBtn.onclick = () => msgBox.scrollTo({ top: msgBox.scrollHeight, behavior: 'smooth' });

    // 使用指南
    $('guideModal').addEventListener('click', (e) => {
      if (e.target.closest('[data-guide-close]')) closeGuide();
    });

    // 用户资料预览
    $('materialModal').addEventListener('click', (e) => {
      if (e.target.closest('[data-material-close]')) closeMaterialView();
    });

    // 上传学习资料
    $('attachBtn').onclick = () => $('fileInput').click();
    $('fileInput').onchange = (e) => { addMaterials(e.target.files); e.target.value = ''; };
    $('attachBar').addEventListener('click', (e) => {
      const b = e.target.closest('[data-att-remove]');
      if (!b) return;
      const conv = currentConv();
      if (!conv || !Array.isArray(conv.materials)) return;
      conv.materials.splice(Number(b.dataset.attRemove), 1);
      save();
      renderAttachBar();
    });

    // 可用性测试台
    $('usBody').addEventListener('input', usOnEdit);
    $('usBody').addEventListener('change', usOnEdit);
    $('usClose').onclick = minimizeUsability;
    $('usMin').onclick = minimizeUsability;
    $('usPill').onclick = openUsability;
    $('usSave').onclick = () => saveUsDraft(false);
    $('usJson').onclick = exportUsJson;
    $('usCsv').onclick = exportUsCsv;
    $('usReset').onclick = resetUsability;

    // 页脚
    document.querySelectorAll('[data-foot]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        if (a.dataset.foot === 'feedback') { openUsability(); return; }
        if (a.dataset.foot === 'guide') { openGuide(); return; }
        const msg = {
          learn: '本工具先检索课程课件，再按需联网；引用会标出周次与页码。',
          work: '工程心理学的目标：理解人的能力与局限，设计适应人的系统。',
          about: '人因酱是《工程心理学》作业三项目，基于课程大模型代理与本地课件索引。',
        }[a.dataset.foot] || '演示版暂未开放。';
        toast(msg);
      });
    });
  }

  // ── 欢迎页 ───────────────────────────────────────────
  function fitWelcome() {
    const stage = $('welcomeStage');
    if (!stage) return;
    const s = Math.min(window.innerWidth / 1024, window.innerHeight / 640);
    stage.style.transform = 'translate(-50%, -50%) scale(' + s + ')';
  }

  function bindWelcome() {
    fitWelcome();
    window.addEventListener('resize', fitWelcome);
    const page = $('welcomePage');
    const btn = $('startLearning');
    if (!page || !btn) return;
    btn.onclick = () => {
      if (page.classList.contains('leaving')) return;
      page.classList.add('leaving');
      setTimeout(() => {
        page.hidden = true;
        document.body.classList.remove('welcome-mode');
        renderAll();
        renderChat();
        $('input').focus();
        toast('欢迎，开始学习吧');
      }, 380);
    };
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && document.body.classList.contains('welcome-mode')) {
        e.preventDefault();
        btn.click();
      }
    });
  }

  function renderAll() {
    renderWeekList();
    renderNotes();
    renderExamples();
    renderTabs();
    $('sortBtn').innerHTML = (state.sort === 'new' ? '最新' : '最早') + ' <span class="chev">⌄</span>';
    $('toolsToggle').classList.toggle('active', state.tools);
    $('toolsToggle').setAttribute('aria-pressed', state.tools ? 'true' : 'false');
  }

  function init() {
    load();
    if (!state.currentId) {
      if (state.convs.length) state.currentId = state.convs[0].id;
      else newConversation(0);
    }
    if (!chapterById(state.notesChapter)) state.notesChapter = 'w1';
    usDraft = loadUsDraft();
    if (usDraft.pid || usDraft.consent) $('usPill').hidden = false;
    bind();
    bindWelcome();
    renderAll();
    renderChat();
    setBusy(false);
    if (window.CONFIG && window.CONFIG.PROJECT === 'ABC234') {
      setTimeout(() => toast('请先在 config.js 里把 PROJECT 改成你的项目码。'), 500);
    }
  }

  init();
})();
