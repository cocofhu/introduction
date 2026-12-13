/* cocofhu home · cloud desktop — tiny vanilla JS, no deps */
(function () {
  'use strict';
  var INK = '#3b2f4a';
  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) doc.classList.add('rm');

  /* ---------- ghost-cat SVG factory (6 variants) ---------- */
  // ghost-cat outline synced with Grasp brand mark (curved ears, soft scalloped hem)
  var HEM = ' C139.5 165.5 132.5 165.5 130 160 C127.5 155.5 120.5 155.5 118 160 C115.5 165.5 108.5 165.5 106 160 C103.5 155.5 96.5 155.5 94 160 C91.5 165.5 84.5 165.5 82 160 C79.5 155.5 72.5 155.5 70 160 C67.5 165.5 60.5 165.5 58 160Z';
  var BODY_POINTY = 'M58 160 C55 136 55 108 59 90 C60 80 62 69 64 61 Q66 55 70 59 L84 74 Q100 68 116 74 L130 59 Q134 55 136 61 C138 69 140 80 141 90 C145 108 145 136 142 160' + HEM;
  var BODY_ROUND = 'M58 160 C55 136 55 108 59 90 Q54 74 62 62 Q72 50 82 74 Q100 68 118 74 Q128 50 138 62 Q146 74 141 90 C145 108 145 136 142 160' + HEM;
  var BODY_WIDE = 'M58 160 C53 136 53 110 58 92 C60 78 62 64 64 57 Q65 52 69 55 L86 74 Q100 70 114 74 L131 55 Q135 52 136 57 C138 64 140 78 142 92 C147 110 147 136 142 160' + HEM;
  var S = 'class="k" ';
  var star = function (x, y, c, cls) {
    return '<path class="c-star ' + (cls || '') + '" transform="translate(' + x + ',' + y + ')" d="M0 -9 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1z" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>';
  };
  var blush = '<g class="c-blush"><circle cx="74" cy="126" r="6" fill="#ff9db5" opacity=".85"/><circle cx="126" cy="126" r="6" fill="#ff9db5" opacity=".85"/></g>';
  var mouthW = '<path ' + S + 'd="M92 124 Q96 130 100 124 Q104 130 108 124" fill="none"/>';
  var mouthO = '<ellipse ' + S + 'cx="100" cy="127" rx="5" ry="6.5" fill="#fff"/>';
  var eyesDot = '<g class="c-eyes"><g class="c-eye"><ellipse cx="84" cy="110" rx="6" ry="8" fill="' + INK + '"/></g><g class="c-eye"><ellipse cx="116" cy="110" rx="6" ry="8" fill="' + INK + '"/></g></g>';
  var eyesBig = '<g class="c-eyes"><g class="c-eye"><circle cx="84" cy="110" r="9" fill="' + INK + '"/><circle cx="87" cy="106" r="3" fill="#fff"/></g><g class="c-eye"><circle cx="116" cy="110" r="9" fill="' + INK + '"/><circle cx="119" cy="106" r="3" fill="#fff"/></g></g>';
  var TAIL = 'M139 150 C155 151 165 140 165 123 C165 115 162 109 158 106';
  var tail = '<g class="c-tail"><path d="' + TAIL + '" fill="none" stroke="#fffdf9" stroke-width="9" stroke-linecap="round"/><path class="k" d="' + TAIL + '" fill="none"/></g>';

  var V = {
    yume: { body: BODY_POINTY, fill: '#e9e3ff', face: eyesDot + mouthW, extra: '', fx: star(30, 50, '#ffd36e', 's1') + star(168, 42, '#9fe3ff', 's2') + star(172, 128, '#ff9db5', 's3') },
    yozora: { body: BODY_ROUND, fill: '#7c6bd6', face: '<g class="c-eyes"><path ' + S + 'd="M77 112 Q84 102 91 112 M109 112 Q116 102 123 112" fill="none"/></g>' + mouthW,
      extra: '<path class="k c-swing" d="M150 34 a16 16 0 1 0 12 26 a12 12 0 1 1 -12 -26z" fill="#ffe27a"/>', fx: star(35, 60, '#fff3a0', 's1') + star(170, 96, '#fff3a0', 's3') },
    sakura: { body: BODY_POINTY, fill: '#ffe3ec', face: eyesBig + mouthO,
      extra: '<g class="c-bow"><path class="k" d="M118 64 l-12 -10 0 20z M118 64 l12 -10 0 20z" fill="#ff5d7a"/><circle class="k" cx="118" cy="64" r="4" fill="#ff5d7a"/></g>',
      fx: '<ellipse class="c-petal p0" cx="40" cy="20" rx="6" ry="4" fill="#ff9db5" stroke="' + INK + '" stroke-width="2"/><ellipse class="c-petal p1" cx="150" cy="16" rx="6" ry="4" fill="#ff9db5" stroke="' + INK + '" stroke-width="2"/><ellipse class="c-petal p2" cx="176" cy="30" rx="6" ry="4" fill="#ff9db5" stroke="' + INK + '" stroke-width="2"/>' },
    nemu: { body: BODY_ROUND, fill: '#dff4ff', face: '<path ' + S + 'd="M77 110 Q84 116 91 110 M109 110 Q116 116 123 110" fill="none"/><ellipse cx="100" cy="128" rx="3" ry="4" fill="' + INK + '"/>',
      extra: '<path class="k" d="M62 80 Q90 30 132 70 Q100 58 62 80z" fill="#9fe3ff"/><circle class="k" cx="134" cy="72" r="7" fill="#fff"/>',
      fx: '<text class="c-zz z1" x="140" y="56" font-size="20" font-weight="700" fill="' + INK + '">Z</text><text class="c-zz z2" x="156" y="40" font-size="14" font-weight="700" fill="' + INK + '">z</text>', breathe: true },
    itazura: { body: BODY_WIDE, fill: '#fff1c9', face: eyesBig + mouthW + '<path d="M95 126 l2 6 2 -5z" fill="#fff" stroke="' + INK + '" stroke-width="2"/>',
      extra: '<g class="c-swing"><path class="k" d="M160 96 L160 112" fill="none"/><ellipse class="k" cx="160" cy="124" rx="14" ry="12" fill="#ff9a3c"/><path d="M154 122 l3 -3 3 3 M162 122 l3 -3 3 3 M154 128 q6 4 12 0" stroke="' + INK + '" stroke-width="2" fill="none"/></g>', fx: '' },
    soda: { body: BODY_POINTY, fill: '#b8f3e6', face: eyesDot + mouthO, extra: '',
      fx: '<circle class="c-bub b0" cx="70" cy="170" r="5" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/><circle class="c-bub b1" cx="100" cy="170" r="7" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/><circle class="c-bub b2" cx="130" cy="170" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' },
    // FX Kurumi cat (original take): pink bob + fringe, pink eyes, coin hair clip, phone with a candle chart
    kurumi: { body: BODY_POINTY, fill: '#ffe3ec',
      face: '<g class="c-eyes"><g class="c-eye"><ellipse cx="84" cy="112" rx="7" ry="8.5" fill="' + INK + '"/><ellipse cx="84" cy="114" rx="4" ry="4.5" fill="#ff9db5"/><circle cx="86.5" cy="108" r="2.4" fill="#fff"/></g><g class="c-eye"><ellipse cx="116" cy="112" rx="7" ry="8.5" fill="' + INK + '"/><ellipse cx="116" cy="114" rx="4" ry="4.5" fill="#ff9db5"/><circle cx="118.5" cy="108" r="2.4" fill="#fff"/></g></g>' + mouthW,
      extra: '<path class="k" fill="#ff9db5" d="M56 122 Q48 86 70 72 Q100 60 130 72 Q152 86 144 122 Q137 110 136 96 Q124 102 112 92 Q102 104 92 94 Q80 102 72 92 Q66 104 56 122Z"/>' +
        '<g class="c-swing"><circle class="k" stroke-width="3" cx="130" cy="84" r="9" fill="#ffd36e"/><text x="130" y="88.5" text-anchor="middle" font-size="12" font-weight="800" fill="' + INK + '">¥</text></g>' +
        '<g class="c-card"><rect class="k" stroke-width="3" x="22" y="102" width="26" height="40" rx="5" fill="#3b2f4a"/><rect x="26" y="107" width="18" height="28" rx="2" fill="#fffdf9"/><path d="M30 126V117M35 122V112M40 116V110" stroke-width="4" stroke-linecap="round" stroke="#5fd3bc"/><path d="M35 122V126" stroke-width="4" stroke-linecap="round" stroke="#ff9db5"/></g>' +
        '<circle class="k" cx="50" cy="132" r="8" fill="#ffe3ec"/>',
      fx: star(30, 46, '#ffd36e', 's1') + star(172, 38, '#9fe3ff', 's2') + star(174, 124, '#ff9db5', 's3') },
    // phantom thief cat (original): domino mask, tailcoat, red bow + glove, tiny top hat, calling card
    kaito: { body: BODY_POINTY, fill: '#fffaf4',
      face: '<path class="k c-mask" fill-rule="evenodd" fill="#2e2440" d="M58 100 Q66 92 84 96 Q100 101 116 96 Q134 92 142 100 L153 91 Q151 113 136 119 Q118 124 100 116 Q82 124 64 119 Q49 113 47 91 Z M74 109 a10 8.5 0 1 0 20 0 a10 8.5 0 1 0 -20 0 Z M106 109 a10 8.5 0 1 0 20 0 a10 8.5 0 1 0 -20 0 Z"/>' +
        '<g class="c-eyes"><g class="c-eye"><ellipse cx="84" cy="110" rx="4.5" ry="6" fill="' + INK + '"/><circle cx="86" cy="107" r="1.7" fill="#fff"/></g><g class="c-eye"><ellipse cx="116" cy="110" rx="4.5" ry="6" fill="' + INK + '"/><circle cx="118" cy="107" r="1.7" fill="#fff"/></g></g>' +
        '<path ' + S + 'd="M93 129 Q101 135 109 127" fill="none"/>',
      extra: '<path class="k" fill="#2e2440" d="M59 136 Q78 142 91 140 L100 155 L109 140 Q122 142 141 136 L142 160 C139.5 165.5 132.5 165.5 130 160 C127.5 155.5 120.5 155.5 118 160 C115.5 165.5 108.5 165.5 106 160 C103.5 155.5 96.5 155.5 94 160 C91.5 165.5 84.5 165.5 82 160 C79.5 155.5 72.5 155.5 70 160 C67.5 165.5 60.5 165.5 58 160Z"/>' +
        '<path class="k" stroke-width="3" fill="#ff6f91" d="M100 142 l-10 -6 0 12z M100 142 l10 -6 0 12z"/><circle cx="100" cy="142" r="2.6" fill="#ff6f91" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<g class="c-hat"><rect class="k" x="86" y="45" width="28" height="25" rx="3" fill="#2e2440"/><rect x="88" y="59" width="24" height="5" fill="#ff6f91"/><rect class="k" x="76" y="67" width="48" height="7" rx="3.5" fill="#2e2440"/></g>' +
        '<g class="c-card"><rect class="k" stroke-width="3" x="22" y="100" width="24" height="32" rx="2" fill="#fff"/><path d="M27 108 h14 M27 114 h10 M27 120 h12" stroke="#ff6f91" stroke-width="2.5" stroke-linecap="round"/></g>' +
        '<circle class="k" cx="50" cy="132" r="8" fill="#ff6f91"/>',
      fx: star(30, 46, '#ff6f91', 's1') + star(172, 38, '#ffffff', 's2') + star(174, 124, '#ff6f91', 's3') }

  };

  // 猫跑跑 (Han Li cultivator cat, original drawing): hair bun + wooden pin, dark ink daoist robe with crossed collar, gourd, rides a flying sword
  V.hanli = { body: BODY_ROUND, fill: '#fffaf4',
    face: '<path d="M76 98 L91 102 M124 98 L109 102" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' + eyesDot + '<path ' + S + 'd="M94 126 Q100 123 106 126" fill="none"/>',
    extra: '<path class="k" d="M58 128 Q100 120 142 128 L142 160 C139.5 165.5 132.5 165.5 130 160 C127.5 155.5 120.5 155.5 118 160 C115.5 165.5 108.5 165.5 106 160 C103.5 155.5 96.5 155.5 94 160 C91.5 165.5 84.5 165.5 82 160 C79.5 155.5 72.5 155.5 70 160 C67.5 165.5 60.5 165.5 58 160Z" fill="#2e3347"/>' +
      '<path class="k" stroke-width="3" d="M80 124 L100 150 L120 124" fill="#fffdf9"/><path d="M100 150 L100 160" stroke="' + INK + '" stroke-width="3"/>' +
      '<path class="k" stroke-width="3" d="M66 140 h68" fill="none" stroke="#6b7390" stroke-dasharray="0"/>' +
      '<circle class="k" cx="100" cy="58" r="13" fill="#3b2f4a"/><path class="k" stroke-width="3" d="M76 60 L126 50" stroke="#c9a56b" fill="none"/><circle cx="76" cy="60" r="3.5" fill="#c9a56b" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path class="k" d="M68 84 Q100 62 132 84 Q118 74 100 76 Q82 74 68 84Z" fill="#3b2f4a"/>' +
      '<g class="c-sword"><path class="k" stroke-width="3" d="M62 170 L150 170 L166 175 L150 180 L62 180Z" fill="#dfe6ff"/><path d="M70 175 H148" stroke="#aab4d9" stroke-width="2" stroke-linecap="round"/><path class="k" stroke-width="3" d="M58 164 v22" fill="none"/><path d="M40 175 H56" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M38 175 l-8 -5 M38 175 l-8 5" stroke="#e0466b" stroke-width="3" stroke-linecap="round"/></g>' +
      '<g class="c-swing"><circle class="k" stroke-width="3" cx="44" cy="134" r="11" fill="#ffd36e"/><circle class="k" stroke-width="3" cx="44" cy="116" r="7" fill="#ffd36e"/><path d="M38 124 h12" stroke="#e0466b" stroke-width="3" stroke-linecap="round"/><path class="k" stroke-width="3" d="M44 109 v-4" fill="none"/></g>',
    fx: '' + star(30, 50, '#8d95b3', 's1') + star(172, 128, '#ffd1df', 's3') };

  function catSVG(name, mini) {
    var v = V[name] || V.yume;
    var shadow = mini ? '' : '<ellipse class="c-shadow" cx="100" cy="186" rx="40" ry="7" fill="' + INK + '" opacity=".18"/>';
    var vb = mini ? '48 46 132 124' : '0 0 200 200';
    return '<svg class="cat cat--' + name + (v.breathe ? ' cat--breathe' : '') + '" viewBox="' + vb + '" aria-hidden="true" focusable="false">' +
      shadow + (mini ? '' : v.fx) +
      '<g class="c-float"><g class="c-squash">' + tail +
      '<path class="k" d="' + v.body + '" fill="' + v.fill + '"/>' + v.face + blush + v.extra +
      '</g></g></svg>';
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-cat]'), function (el) {
    el.innerHTML = catSVG(el.getAttribute('data-cat'), el.hasAttribute('data-mini'));
  });


  /* ---------- i18n ---------- */
  var EN = {
    title: 'cocofhu — backend engineer · AI agent platforms',
    desc: 'cocofhu: backend engineer with 5 years at Tencent, building AI agent platforms and cloud infrastructure for coding agents.',
    skip: 'Skip to content', homeAria: 'cocofhu home', menuAria: 'Windows', desktopAria: 'Desktop', dockAria: 'Dock',
    mAbout: 'About', mWork: 'Work', mNotes: 'Lately', mCv: 'Résumé', online: 'Say hello',
    seekAria: 'Open source activity', seekPill: 'Open source', seekRole: 'Coding Agent · Grasp', seekCta: "Let's chat →",
    seekCaps: [
      'Studying · Learning graphics so AI can make 3D models for me',
      'Debugging · It works locally. Now to convince the sandbox.',
      'Deciding · Fix this bug first or catch up on anime?',
      'Slacking off · Reading logs, thinking about Xenoblade Chronicles 3',
      'Watching · Any fun issues coming my way today?'
    ],
    iCv: 'resume.pdf', iWork: 'Work', iNotes: 'Notes', iTerm: 'Terminal', iCard: 'invite.txt', iMail: 'Email',
    kicker: "HELLO · I'M cocofhu",
    headline: 'Making complex systems<br><em>reliable &amp; pleasant</em>',
    intro: "Backend engineer, 5 years at Tencent. INTP. These days I build <b>AI agent platforms</b>: search and evaluation for SkillHub, and I lead open-source operations for Tencent's LoopForge. On the side I write <b>Grasp</b>, self-hosted cloud infrastructure for coding agents.",
    ctaCv: 'Open résumé →', ctaMail: '✉ Email me',
    termAria: 'Terminal input', termPh: 'try typing help',
    themeAria: 'Toggle dark / light',
    tWork: 'Work — 3 items',
    p1r: 'Core backend · Tencent', p1: 'An AI Skills community for users in China. I own search, evaluation and alerting: defined the five-dimension TRACE rubric and a two-layer E2B sandbox, with 5 agents evaluating each skill in parallel.',
    p1n1: 'faster evals', p1n2v: '130k+', p1n2: 'skills',
    p2r: 'Open-source lead · Tencent', p2: "Tencent's open-source AI Native dev platform. I lead its open-source operations, doing about 90% of the promotion and live talks, and I'm a top-3 code contributor.",
    p3r: 'Solo author · open source', p3: 'Self-hosted cloud infrastructure for coding agents: every agent gets a cloud workspace to code and test in, and you can take over any time from a cloud desktop or your local IDE. This desktop is drawn after it.',
    p3n2: 'releases / 4 months',
    tNotes: 'Notes — lately',
    n1t: 'Learning computer graphics', n1: 'Working through GAMES101 so AI can help me with 3D modeling. Step one: understand the menus.',
    n2t: 'Building this desktop', n2: 'Hosted for free on GitHub Pages, plus a Mac / Windows app to edit it directly.',
    n3t: 'AI hardware', n3: 'Software feels maxed out, so: a robot arm, and a desk robot that gives me game tips.',
    n4t: 'Anime &amp; games', n4: 'Beat the Xenoblade 2 remaster, waiting for 3. Watching Mushoku Tensei and Though I Am an Inept Villainess.',
    n5t: 'Writing, as a human', n5: 'I blogged back in school. Time to start again.',
    tCv: 'resume.pdf — Preview', cvHint: '2 pages · A4', cvOpen: 'Open in new tab ↗',
    tCard: 'invite.txt', cardKicker: '【FOR】 【YOU】',
    cardText: "To you, reading this:<br>cocofhu has locked onto your 【attention】.<br>Want to talk AI, code together, recommend an anime,<br>or just meet a 【kindred】 spirit?<br>Don’t run. Send me an <a href='mailto:cocofhu@outlook.com'>【email】</a> and take the lead.",
    cardSign: '— cocofhu', envTo: 'TO: you, reading this', sealHint: "Click to open the calling card", sealAria: 'Open the calling card', cardAgain: '↺ Open it again',
    st1: 'SkillHub evals<br>5 agents in parallel', st2: "Lead open-source ops<br>for Tencent's LoopForge", st3: 'Grasp, solo author<br>48 releases in 4 months', st4v: '7', st4: 'patents<br>agents · big data · DNS',
    petAria: 'Poke the desktop cat',
    greet: 'Hi there~ try dragging a window',
    greetM: 'Hi there~ poke me to transform',
    lines: ["I'm cocofhu's little ghost", 'Heist tonight~', 'Poke me again?', 'Working on Grasp~', 'Drag the sticky notes too', 'Type open card in the terminal'],
    tf: { yume: 'Back to me~ working on Grasp!', yozora: 'Transform! Night-sky Cat', sakura: 'Transform! Sakura Cat', soda: 'Transform! Soda Cat', nemu: 'Transform! Sleepy Cat', kaito: 'coco, Phantom Thief!', hanli: "Even if I burn my blood essence, I won't die here!", kurumi: 'All in! All in!' }
  };
  var ZH = {
    seekCaps: [
      '进修中 · 学点图形学，以后让 AI 替我捏 3D 模型',
      '调试中 · 本地明明是好的，正在和沙箱讲道理',
      '抉择中 · 先修完这个 Bug，还是先把新番追完',
      '摸鱼中 · 假装在看日志，其实在想异度之刃 3',
      '观测中 · 看看今天有没有好玩的 Issue 掉进来'
    ],
    greet: '你好呀~ 拖动窗口试试',
    greetM: '你好呀~ 戳我变身',
    lines: ['我是 cocofhu 的小幽灵', '今晚也要出动哦', '再戳一下？', '在做 Grasp 哦', '便利贴也能拖', '去终端里输入 open card'],
    tf: { yume: '变回来啦~ 在做 Grasp 哦', yozora: '变身！夜空猫', sakura: '变身！樱花猫', soda: '变身！汽水猫', nemu: '变身！困困猫', kaito: 'coco 卡酷一', hanli: '燃烧精血也要活下来，怎能命丧于此！', kurumi: '梭哈 梭哈' }
  };
  var i18nEls = document.querySelectorAll('[data-i18n]');
  var i18nAttrEls = document.querySelectorAll('[data-i18n-attr]');
  ZH.title = document.title;
  ZH.desc = (document.querySelector('meta[name="description"]') || {}).content || '';
  Array.prototype.forEach.call(i18nEls, function (el) { ZH[el.getAttribute('data-i18n')] = el.innerHTML; });
  Array.prototype.forEach.call(i18nAttrEls, function (el) {
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) { var kv = pair.split(':'); ZH[kv[1]] = el.getAttribute(kv[0]); });
  });
  var LS_KEY = 'cocofhu-lang';
  function pickLang() {
    var q = /[?&]lang=(en|zh)\b/i.exec(location.search);
    if (q) return q[1].toLowerCase();
    try { var s = localStorage.getItem(LS_KEY); if (s === 'en' || s === 'zh') return s; } catch (e) {}
    return /^zh/i.test((navigator.languages && navigator.languages[0]) || navigator.language || '') ? 'zh' : 'en';
  }
  var lang = pickLang();
  function T() { return lang === 'en' ? EN : ZH; }
  var langBtn = document.getElementById('langBtn');
  // lang switch: a slanted mask sweeps the new text in; no DOM or layout changes, elements with their own animation are skipped
  var wipeEls = [], wipeTimer = 0;
  function stopWipe() {
    clearTimeout(wipeTimer);
    wipeEls.forEach(function (el) { el.classList.remove('i18n-in'); el.style.animationDelay = ''; });
    wipeEls = [];
  }
  function wipeIn(els) {
    els.forEach(function (el) {
      if (!el.getClientRects().length || getComputedStyle(el).animationName !== 'none') return;
      wipeEls.push(el);
    });
    wipeEls.forEach(function (el) {
      el.style.animationDelay = Math.round(Math.random() * 120) + 'ms';
      el.classList.add('i18n-in');
    });
    if (wipeEls.length) wipeTimer = setTimeout(stopWipe, 800);
  }
  function setLang(l, fx) {
    lang = l;
    stopWipe();
    var D = T();
    doc.lang = l === 'en' ? 'en' : 'zh-CN';
    doc.setAttribute('data-lang', l);
    document.title = D.title;
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', D.desc);
    Array.prototype.forEach.call(i18nEls, function (el) { var v = D[el.getAttribute('data-i18n')]; if (v != null) el.innerHTML = v; });
    Array.prototype.forEach.call(i18nAttrEls, function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) { var kv = pair.split(':'); if (D[kv[1]] != null) el.setAttribute(kv[0], D[kv[1]]); });
    });
    Array.prototype.forEach.call(langBtn.querySelectorAll('[data-l]'), function (s) { s.classList.toggle('on', s.getAttribute('data-l') === l); });
    if (typeof syncFrame === 'function') syncFrame();
    ransom();
    if (seekCap && seekCap.textContent) seekCap.textContent = T().seekCaps[seekPhase];
    if (fx && !reduce) {
      wipeIn(Array.prototype.slice.call(i18nEls));
      langBtn.classList.remove('is-fx'); void langBtn.offsetWidth; langBtn.classList.add('is-fx');
    }
  }
  setLang(lang);
  langBtn.addEventListener('click', function () {
    var next = lang === 'en' ? 'zh' : 'en';
    try { localStorage.setItem(LS_KEY, next); } catch (e) {}
    setLang(next, true);
  });

  /* ---------- calling card: 【…】 becomes P5 ransom-note letters; the seal opens the envelope ---------- */
  function ransom() {
    Array.prototype.forEach.call(document.querySelectorAll('.p5 [data-i18n]'), function (el) {
      if (el.innerHTML.indexOf('【') < 0) return;
      var n = 0;
      el.innerHTML = el.innerHTML.replace(/【([^】]+)】/g, function (_, w) {
        return '<span class="rn">' + Array.prototype.map.call(w, function (ch) {
          n++;
          return '<i class="rn' + (n % 4) + '" style="--r:' + (((n * 37) % 13) - 6) + 'deg">' + ch + '</i>';
        }).join('') + '</span>';
      });
    });
  }
  ransom();
  var p5 = document.getElementById('p5');
  function sealCard() { p5.classList.remove('is-open'); }
  p5.addEventListener('click', function (event) { if (event.target.closest('.env-seal, .p5-hint')) p5.classList.add('is-open'); });
  document.getElementById('p5Again').addEventListener('click', function () {
    sealCard();
    setTimeout(function () { p5.classList.add('is-open'); }, 650);
  });

  /* ---------- open source widget: the cat studies, thinks, then reviews issues ---------- */
  var seekEl = document.getElementById('seek');
  var seekCap = document.getElementById('seekCap');
  var seekPhase = 0;
  (function buildSeek() {
    var K = 'stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    var code = '';
    var ws = [44, 30, 62, 38, 52, 26, 58, 34];
    var cs = ['#6fe3c4', '#ff9db5', '#ffd36e', '#b9a8ff'];
    for (var r = 0; r < 16; r++) {
      var y = 104 + r * 8, ind = (r % 4 === 1 || r % 4 === 2) ? 8 : 0;
      code += '<rect x="' + (238 + ind) + '" y="' + y + '" width="' + ws[r % 8] * .9 + '" height="3.4" rx="1.7" fill="' + cs[r % 4] + '" opacity=".85"/>';
    }
    var card = function (y, cls) {
      return '<g class="' + (cls || '') + '"><rect class="sc-card" x="238" y="' + y + '" width="88" height="15" rx="3.5" fill="rgba(255,255,255,.1)"/>' +
        '<circle cx="246" cy="' + (y + 7.5) + '" r="4" fill="' + (cls ? '#ff9db5' : '#6f6680') + '"/>' +
        '<rect x="254" y="' + (y + 4) + '" width="40" height="3" rx="1.5" fill="#d8cfe6"/><rect x="254" y="' + (y + 9) + '" width="26" height="2.5" rx="1.25" fill="#7f768f"/></g>';
    };
    var star = function (x, y, c, cls) {
      return '<g transform="translate(' + x + ',' + y + ')"><path class="seek-spark ' + cls + '" d="M0 -7 l2.3 5.4 5.4 .8 -3.9 3.8 .9 5.4 -4.7 -2.9 -4.7 2.9 .9 -5.4 -3.9 -3.8 5.4 -.8z" fill="' + c + '" stroke="' + INK + '" stroke-width="2"/></g>';
    };
    seekEl && (document.getElementById('seekScene').innerHTML =
      '<svg class="seek-svg" viewBox="0 0 360 196" preserveAspectRatio="xMidYMax meet">' +
      '<defs><clipPath id="seekClip"><rect x="234" y="98" width="96" height="62" rx="3"/></clipPath></defs>' +
      // thought bubble
      '<g class="seek-bub"><circle cx="118" cy="82" r="4.5" fill="#fffdf9" ' + K + '/><circle cx="130" cy="93" r="2.8" fill="#fffdf9" ' + K + '/>' +
      '<circle cx="78" cy="46" r="29" fill="#fffdf9" ' + K + '/>' +
      '<g class="si si-learn"><path d="M63 38 Q70 34 78 38 Q86 34 93 38 V57 Q86 53 78 57 Q70 53 63 57Z" fill="#c8f3e6" ' + K + ' stroke-width="2.5"/><path d="M78 38 V57" ' + K + ' stroke-width="2.5"/><path d="M67 43 H74 M67 48 H74 M82 43 H89 M82 48 H87" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round" opacity=".5"/></g>' +
      '<g class="si si-think"><g class="seek-rays" stroke="#ffc94d" stroke-width="2.5" stroke-linecap="round"><path d="M78 23 V27 M62 31 L65 34 M94 31 L91 34 M57 45 H61 M95 45 H99"/></g><circle cx="78" cy="43" r="10" fill="#ffe27a" ' + K + ' stroke-width="2.5"/><rect x="73" y="52" width="10" height="7" rx="2" fill="#d8cfe6" ' + K + ' stroke-width="2.5"/></g>' +
      '<g class="si si-seek"><rect x="61" y="35" width="34" height="25" rx="5" fill="#ffb8c9" ' + K + ' stroke-width="2.5"/><path d="m72 43-5 4.5 5 4.5m12-9 5 4.5-5 4.5m-4-11-4 13" fill="none" ' + K + ' stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '</g>' +
      // books + mug
      '<rect x="26" y="161" width="78" height="15" rx="3" fill="#ffd6e2" ' + K + '/><rect x="34" y="147" width="66" height="14" rx="3" fill="#c8f3e6" ' + K + '/><rect x="28" y="134" width="70" height="13" rx="3" fill="#e9e3ff" ' + K + '/>' +
      '<path d="M40 161 V176 M88 147 V161 M42 134 V147" stroke="' + INK + '" stroke-width="2" opacity=".35"/>' +
      '<g class="seek-steam" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" opacity=".45"><path class="st1" d="M58 110 q-4 -5 0 -10 q4 -5 0 -10"/><path class="st2" d="M66 110 q-4 -5 0 -10 q4 -5 0 -10"/></g>' +
      '<path d="M52 114 H72 V128 Q72 134 66 134 H58 Q52 134 52 128Z" fill="#fffdf9" ' + K + '/><path d="M72 118 Q79 118 79 123 Q79 128 72 128" fill="none" ' + K + '/>' +
      // cat (nested viewport keeps the shared tail / blink animations aligned)
      '<svg x="110" y="64" width="114" height="107" viewBox="48 46 132 124" overflow="visible"><g class="c-squash seek-cat">' +
      '<g class="c-tail"><path d="' + TAIL + '" fill="none" stroke="#fffdf9" stroke-width="9" stroke-linecap="round"/><path class="k" d="' + TAIL + '" fill="none"/></g>' +
      '<path class="k" d="' + BODY_POINTY + '" fill="#e9e3ff"/>' +
      '<g class="seek-eyes"><g class="seek-read"><g class="c-eye"><ellipse cx="84" cy="110" rx="5.5" ry="7.5" fill="' + INK + '"/></g><g class="c-eye"><ellipse cx="116" cy="110" rx="5.5" ry="7.5" fill="' + INK + '"/></g></g></g>' +
      '<g fill="rgba(255,255,255,.35)" stroke="' + INK + '" stroke-width="3"><circle cx="84" cy="110" r="12.5"/><circle cx="116" cy="110" r="12.5"/></g><path d="M96.5 108 Q100 104 103.5 108" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="k" d="M93 128 Q96.5 133 100 128 Q103.5 133 107 128" fill="none"/>' +
      blush.replace('cy="126"', 'cy="130"').replace('cy="126"', 'cy="130"') +
      '</g></svg>' +
      // laptop
      '<rect x="228" y="92" width="108" height="74" rx="7" fill="#2b2433" ' + K + '/>' +
      '<g clip-path="url(#seekClip)">' +
      '<g class="sc sc-learn"><g class="sc-code">' + code + '</g></g>' +
      '<g class="sc sc-think" fill="#fffdf9"><circle class="d1" cx="266" cy="129" r="4"/><circle class="d2" cx="282" cy="129" r="4"/><circle class="d3" cx="298" cy="129" r="4"/></g>' +
      '<g class="sc sc-seek">' + card(102) + card(121, 'sc-hit') + card(140) +
      '<g class="sc-check"><circle cx="322" cy="128.5" r="6.5" fill="#6fe3c4" stroke="#2b2433" stroke-width="2"/><path d="M318.8 128.6 l2.2 2.2 4 -4.2" fill="none" stroke="#2b2433" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<g class="sc-mag"><circle cx="252" cy="112" r="8" fill="rgba(255,255,255,.18)" stroke="#fffdf9" stroke-width="2.5"/><path d="M258 118 L264 124" stroke="#ffc94d" stroke-width="3.5" stroke-linecap="round"/></g></g>' +
      '</g>' +
      '<path d="M216 176 H348 L339 167 H225Z" fill="#d8cfe6" ' + K + '/>' +
      '<ellipse class="seek-paw" cx="219" cy="166" rx="9" ry="6" fill="#e9e3ff" ' + K + '/>' +
      // desk
      '<rect x="8" y="176" width="344" height="12" rx="6" fill="#ead8c6" ' + K + '/>' +
      star(208, 76, '#ffd36e', 'k1') + star(342, 86, '#9fe3ff', 'k2') +
      '</svg>');
  })();
  var SEEK_SCENES = ['learn', 'seek', 'think', 'learn', 'seek'];
  var SEEK_MS = 5000;
  function setSeek(index) {
    seekPhase = index;
    if (!seekEl) return;
    seekEl.setAttribute('data-p', SEEK_SCENES[index]);
    seekCap.classList.remove('in'); void seekCap.offsetWidth;
    seekCap.textContent = T().seekCaps[index];
    seekCap.classList.add('in');
  }
  function loopSeek() {
    setSeek((seekPhase + 1) % SEEK_SCENES.length);
    setTimeout(loopSeek, SEEK_MS);
  }
  function placeSeek() {
    if (!seekEl) return;
    if (mobile.matches) { seekEl.style.cssText = ''; seekEl.classList.remove('off'); return; }
    var about = document.getElementById('w-about'), st = document.querySelector('.stickies');
    var top = about.offsetTop + about.offsetHeight + 22;
    desktop.classList.remove('seek-roomy');
    var limit = st && st.offsetParent ? st.offsetTop - 26 : desktop.clientHeight - 112;
    if (limit - top < 200) { desktop.classList.add('seek-roomy'); limit = desktop.clientHeight - 112; }
    var h = Math.min(limit - top, 360);
    if (h < 200) desktop.classList.remove('seek-roomy');
    seekEl.classList.toggle('off', h < 200);
    seekEl.style.cssText = 'left:' + about.offsetLeft + 'px;top:' + top + 'px;width:' + Math.min(about.offsetWidth, 640) + 'px;height:' + h + 'px';
  }

  /* ---------- theme ---------- */
  var TH_KEY = 'cocofhu-theme';
  var darkMq = window.matchMedia('(prefers-color-scheme: dark)');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function theme() { return doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function setTheme(t) {
    doc.setAttribute('data-theme', t);
    if (themeMeta) themeMeta.setAttribute('content', t === 'dark' ? '#15111b' : '#f6eee6');
    syncFrame();
  }
  document.getElementById('themeBtn').addEventListener('click', function () {
    var next = theme() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(TH_KEY, next); } catch (e) {}
    setTheme(next);
  });
  function followSystem() {
    try { if (localStorage.getItem(TH_KEY)) return; } catch (e) {}
    setTheme(darkMq.matches ? 'dark' : 'light');
  }
  if (darkMq.addEventListener) darkMq.addEventListener('change', followSystem);
  function syncFrame() {
    var f = document.querySelector('.cv-frame iframe');
    if (f && f.contentWindow && f.getAttribute('src')) f.contentWindow.postMessage({ type: 'cocofhu-prefs', lang: lang, theme: theme() }, location.origin);
  }
  setTheme(theme());

  /* ---------- clock ---------- */
  var clock = document.getElementById('clock');
  function tick() {
    var d = new Date();
    clock.textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    clock.setAttribute('datetime', d.toISOString());
  }
  tick(); setInterval(tick, 15000);

  /* ---------- windows ---------- */
  var mobile = window.matchMedia('(max-width: 820px)');
  var desktop = document.getElementById('desktop');
  var wins = Array.prototype.slice.call(document.querySelectorAll('.win'));
  var zTop = 20;
  function isOpen(w) { return !w.classList.contains('is-closed') && !w.classList.contains('is-min'); }
  function syncDock() {
    Array.prototype.forEach.call(document.querySelectorAll('.dk[data-open]'), function (b) {
      var w = document.getElementById(b.getAttribute('data-open'));
      b.classList.toggle('running', !!w && isOpen(w));
      b.classList.toggle('active', !!w && isOpen(w) && w.classList.contains('is-top'));
      b.classList.toggle('minned', !!w && w.classList.contains('is-min'));
    });
  }
  function focusWin(w) {
    w.style.zIndex = ++zTop;
    wins.forEach(function (o) { o.classList.toggle('is-top', o === w); });
    syncDock();
  }
  /* ---------- genie minimize: the window is sliced into strips that bend along a funnel into its dock icon ---------- */
  var dockEl = document.querySelector('.dock');
  var genieBusy = false;
  function dockTarget(w) { return document.querySelector('.dock [data-open="' + w.id + '"]') || dockEl; }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function easeInOut(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function genie(w, out, done) {
    if (reduce || mobile.matches) { done(); return; }
    genieBusy = true;
    var r = w.getBoundingClientRect();
    var t = dockTarget(w).getBoundingClientRect();
    var x0 = r.left, y0 = r.top, W = r.width, H = r.height;
    var tx = t.left + t.width * .14, tw = t.width * .72, ty = t.top + t.height * .2;
    var D = ty - y0, N = Math.max(36, Math.min(90, Math.round(H / 5))), bh = H / N;
    var src = w.cloneNode(true);
    src.removeAttribute('id');
    Array.prototype.forEach.call(src.querySelectorAll('[id]'), function (el) { el.removeAttribute('id'); });
    Array.prototype.forEach.call(src.querySelectorAll('iframe'), function (f) {
      var ph = document.createElement('div'); ph.className = 'genie-ph'; f.parentNode.replaceChild(ph, f);
    });
    src.classList.remove('is-min', 'is-closed', 'is-max', 'dragging');
    src.classList.add('genie-strip');
    var layer = document.createElement('div');
    layer.className = 'genie';
    var strips = [], scrolls = Array.prototype.map.call(w.querySelectorAll('.wb'), function (el) { return el.scrollTop; });
    for (var i = 0; i < N; i++) {
      var band = document.createElement('div'), c = src.cloneNode(true);
      band.className = 'genie-band';
      band.style.cssText = 'left:' + x0 + 'px;top:' + (y0 + i * bh) + 'px;width:' + W + 'px;height:' + (bh + .6) + 'px';
      c.style.cssText = 'top:' + (-i * bh) + 'px;width:' + W + 'px;height:' + H + 'px';
      band.appendChild(c); layer.appendChild(band); strips.push(band);
    }
    document.body.appendChild(layer);
    strips.forEach(function (c) { Array.prototype.forEach.call(c.querySelectorAll('.wb'), function (el, k) { el.scrollTop = scrolls[k] || 0; }); });
    w.style.visibility = 'hidden';
    var dur = out ? 620 : 520, start = 0;
    function frame(now) {
      if (!start) start = now;
      var p = Math.min(1, (now - start) / dur);
      var q = easeInOut(out ? p : 1 - p);
      var bend = smooth(Math.min(1, q / .42)), slide = smooth(Math.max(0, (q - .26) / .74));
      for (var i = 0; i < N; i++) {
        var s0 = i * bh, yy = y0 + s0 + slide * D, mid = yy + bh / 2;
        var c = strips[i];
        if (mid >= ty) { c.style.opacity = '0'; continue; }
        var f = smooth(Math.min(1, Math.max(0, (mid - y0) / D)));
        var L = x0 + (tx - x0) * f * bend, R = x0 + W + (tx + tw - x0 - W) * f * bend;
        c.style.opacity = '1';
        c.style.transform = 'translate(' + (L - x0).toFixed(2) + 'px,' + (slide * D).toFixed(2) + 'px) scaleX(' + Math.max(.002, (R - L) / W).toFixed(4) + ')';
      }
      if (p < 1) requestAnimationFrame(frame);
      else { layer.remove(); w.style.visibility = ''; genieBusy = false; done(); }
    }
    requestAnimationFrame(frame);
  }
  function bounceDock(w) {
    var b = dockTarget(w);
    if (b === dockEl) return;
    b.classList.remove('bounce'); void b.offsetWidth; b.classList.add('bounce');
  }

  function openWin(id) {
    var w = document.getElementById(id);
    if (!w) return;
    var f = w.querySelector('iframe[data-src]');
    if (f) { f.src = f.getAttribute('data-src') + '&lang=' + lang + '&theme=' + theme(); f.removeAttribute('data-src'); }
    if (w.classList.contains('is-min') && !genieBusy) {
      bounceDock(w);
      focusWin(w);
      genie(w, false, function () { w.classList.remove('is-min'); syncDock(); });
      w.classList.remove('is-closed');
      w.style.visibility = reduce || mobile.matches ? '' : 'hidden';
      w.classList.remove('is-min');
      return;
    }
    if (id === 'w-card' && w.classList.contains('is-closed')) sealCard();
    w.classList.remove('is-closed', 'is-min');
    focusWin(w);
    syncDock();
    if (mobile.matches && getComputedStyle(w).position !== 'fixed') w.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (id === 'w-term' && !mobile.matches) setTimeout(function () { termIn.focus({ preventScroll: true }); }, 60);
  }
  var zooms = new WeakMap();
  function stopZoom(win) {
    var animation = zooms.get(win);
    if (!animation) return;
    zooms.delete(win);
    animation.cancel();
    win.classList.remove('is-zooming');
  }
  function windowFrame(win) {
    return {
      left: win.offsetLeft + 'px', top: win.offsetTop + 'px',
      width: win.offsetWidth + 'px', height: win.offsetHeight + 'px',
      margin: '0px', maxHeight: 'none'
    };
  }
  function toggleMax(win) {
    var start = windowFrame(win);
    stopZoom(win);
    win.classList.toggle('is-max');
    if (reduce || mobile.matches || !win.animate) return;
    var end = windowFrame(win);
    win.classList.add('is-zooming');
    var animation = win.animate([start, end], {
      duration: 420, easing: 'cubic-bezier(.22, .8, .25, 1)', fill: 'both'
    });
    zooms.set(win, animation);
    animation.onfinish = function () {
      if (zooms.get(win) === animation) stopZoom(win);
    };
  }
  function closeWin(w, cls) { stopZoom(w); w.classList.add(cls); w.classList.remove('is-top'); syncDock(); }
  function minWin(w) {
    if (genieBusy) return;
    stopZoom(w);
    genie(w, true, function () { closeWin(w, 'is-min'); });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-open]'), function (b) {
    var inDock = !!b.closest('.dock');
    b.addEventListener('click', function () {
      var w = document.getElementById(b.getAttribute('data-open'));
      if (inDock && w && isOpen(w) && !mobile.matches) {
        if (w.classList.contains('is-top')) minWin(w); else focusWin(w);
        return;
      }
      openWin(b.getAttribute('data-open'));
    });
  });
  wins.forEach(function (w) {
    w.addEventListener('pointerdown', function (e) {
      focusWin(w);
      var r = w.getBoundingClientRect();
      if (!mobile.matches && e.clientX > r.right - 18 && e.clientY > r.bottom - 18) {
        stopZoom(w);
        w.classList.add('resizing');
        document.addEventListener('pointerup', function () { w.classList.remove('resizing'); }, { once: true });
      }
    });
    w.querySelector('.l-close').addEventListener('click', function (e) { e.stopPropagation(); closeWin(w, 'is-closed'); });
    w.querySelector('.l-min').addEventListener('click', function (e) { e.stopPropagation(); minWin(w); });
    w.querySelector('.l-max').addEventListener('click', function (e) { e.stopPropagation(); toggleMax(w); });
    var tb = w.querySelector('.tb');
    tb.addEventListener('dblclick', function (e) { if (!e.target.closest('.lights')) toggleMax(w); });
    tb.addEventListener('pointerdown', function (e) {
      if (mobile.matches || e.button !== 0 || e.target.closest('.lights') || w.classList.contains('is-max')) return;
      stopZoom(w);
      var sx = e.clientX - w.offsetLeft, sy = e.clientY - w.offsetTop;
      w.classList.add('dragging');
      tb.setPointerCapture(e.pointerId);
      function move(ev) {
        var W = desktop.clientWidth, H = desktop.clientHeight;
        var x = Math.min(W - 90, Math.max(90 - w.offsetWidth, ev.clientX - sx));
        var y = Math.min(H - 48, Math.max(30, ev.clientY - sy));
        w.style.left = x + 'px'; w.style.top = y + 'px'; w.style.marginLeft = '0';
      }
      function up() { w.classList.remove('dragging'); tb.removeEventListener('pointermove', move); tb.removeEventListener('pointerup', up); tb.removeEventListener('pointercancel', up); }
      tb.addEventListener('pointermove', move); tb.addEventListener('pointerup', up); tb.addEventListener('pointercancel', up);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var top = wins.filter(isOpen).sort(function (a, b) { return (+b.style.zIndex || 0) - (+a.style.zIndex || 0); })[0];
    if (top && top.classList.contains('is-max')) toggleMax(top);
    else if (top && (top.id === 'w-cv' || top.id === 'w-card')) closeWin(top, 'is-closed');
  });
  focusWin(document.getElementById('w-about'));
  syncDock();

  /* ---------- draggable bits (sticky notes, pet) ---------- */
  function draggable(el, onTap) {
    var dx = 0, dy = 0;
    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || (mobile.matches && el !== pet)) { return; }
      var sx = e.clientX - dx, sy = e.clientY - dy, moved = false, ox = e.clientX, oy = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.style.zIndex = el === pet ? 870 : 30;
      function move(ev) {
        if (!moved && Math.abs(ev.clientX - ox) + Math.abs(ev.clientY - oy) < 5) return;
        if (!moved) { moved = true; el.classList.add('dragging'); }
        dx = ev.clientX - sx; dy = ev.clientY - sy;
        el.style.translate = dx + 'px ' + dy + 'px';
      }
      function up() {
        el.classList.remove('dragging');
        el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
        if (!moved && onTap) onTap();
      }
      el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.sticky'), function (s) { draggable(s); });

  /* ---------- desktop pet ---------- */
  var pet = document.getElementById('pet');
  var petBody = document.getElementById('petBody');
  var petSay = document.getElementById('petSay');
  var FORMS = ['yume', 'yozora', 'sakura', 'soda', 'nemu', 'kaito', 'hanli', 'kurumi'];
  var form = 0, sayTimer = 0;
  function say(text, ms) {
    petSay.textContent = text;
    petSay.classList.add('on');
    clearTimeout(sayTimer);
    sayTimer = setTimeout(function () { petSay.classList.remove('on'); }, ms || 2600);
  }
  function transform() {
    form = (form + 1) % FORMS.length;
    petBody.innerHTML = catSVG(FORMS[form]);
    pet.classList.remove('boing'); void pet.offsetWidth; pet.classList.add('boing');
    say(T().tf[FORMS[form]], 2400);
  }
  draggable(pet, transform);
  setTimeout(function () { say(mobile.matches ? T().greetM : T().greet, 4200); }, reduce ? 0 : 1200);
  var lineIdx = 0;
  setInterval(function () {
    if (document.hidden || petSay.classList.contains('on')) return;
    var L = T().lines; say(L[lineIdx++ % L.length], 2800);
  }, 16000);

  /* ---------- terminal ---------- */
  var termOut = document.getElementById('termOut');
  var termIn = document.getElementById('termIn');
  var termBox = document.getElementById('term');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function print(html) { var d = document.createElement('div'); d.innerHTML = html; termOut.appendChild(d); termBox.scrollTop = termBox.scrollHeight; }
  function t2(en, zh) { return lang === 'en' ? en : zh; }
  function tk(cmd, label) { return '<button type="button" class="tk" data-run="' + esc(cmd) + '">' + esc(label || cmd) + '</button>'; }
  function opt(cmd, label) { return '<button type="button" class="tk tk-opt" data-run="' + esc(cmd) + '">' + esc(label) + '</button>'; }
  function seq(lines, gap, done) {
    var i = 0;
    (function next() {
      if (i >= lines.length) { if (done) done(); return; }
      print(lines[i++]);
      setTimeout(next, reduce ? 0 : gap);
    })();
  }
  var HELP = [
    ['whoami', 'who is this', '我是谁'], ['projects', 'what I built', '做过什么'], ['skills', 'tech stack', '技术栈'],
    ['now', 'what I am up to', '最近在做'], ['resume', 'open my résumé', '打开简历'], ['contact', 'how to reach me', '联系方式'],
    ['theme', 'dark / light', '切换深浅色'], ['lang', 'English / 中文', '切换语言'], ['open card', 'a letter for you', '一封给你的信'],
    ['grasp solo "…"', 'run a (demo) cloud agent', '跑一个（演示）云端 Agent'], ['cat', 'poke the desktop cat', '戳一下桌宠'], ['clear', 'clear the screen', '清屏']
  ];
  var CMDS = {
    help: function () {
      return t2('Commands (click or type, Tab completes):', '可用命令（点一下或输入，Tab 补全）：') + '\n' +
        HELP.map(function (h) {
          var run = h[0] === 'grasp solo "…"' ? t2('grasp solo "make the cat dance"', 'grasp solo "让猫跳支舞"') : h[0];
          return '  ' + tk(run, h[0]) + '                '.slice(h[0].length) + t2(h[1], h[2]);
        }).join('\n') +
        '\n<span class="dim">' + t2('psst… try ', '悄悄说：试试 ') + '</span>' + tk('open card');
    },
    whoami: function () {
      return t2('cocofhu · backend engineer, 5 years at Tencent\nBuilding AI agent platforms: SkillHub, LoopForge, Grasp\nINTP · <span class="ok">Say hello</span> → ' + tk('contact'),
        'cocofhu · 腾讯 5 年后端研发\n在做 AI Agent 平台：SkillHub、LoopForge、Grasp\nINTP · <span class="ok">欢迎交流</span> → ' + tk('contact'));
    },
    projects: function () {
      openWin('w-work');
      return t2('<span class="ok">✓</span> opened Work\n  SkillHub   core backend   10× faster skill evals\n  LoopForge  open-source    6.3k★, led ~90% of promotion\n  Grasp      solo author    353★, 48 releases in 4 months  ' + tk('grasp solo "fix the flaky test"', 'try it →'),
        '<span class="ok">✓</span> 已打开「作品」\n  SkillHub   核心后端   Skill 评测提速 10×\n  LoopForge  开源运营   6.3k★，约 90% 的宣发与直播\n  Grasp      独立作者   353★，4 个月 48 个版本  ' + tk('grasp solo "修好那个偶发失败的测试"', '试一下 →'));
    },
    skills: function () {
      return t2('agents   Multi-Agent (ReAct / Planner / A2A) · MCP / ACP · E2B sandboxes · evals\nlang     Go (main) · Scala · PHP · TypeScript / Vue 3\ndata     MySQL · Redis · ClickHouse · Spark · Calcite · vector DB\ninfra    Docker · Kubernetes / Helm · CI gates · observability',
        'agent    Multi-Agent（ReAct / Planner / A2A）· MCP / ACP · E2B 沙箱 · 评测\n语言     Go（主力）· Scala · PHP · TypeScript / Vue 3\n数据     MySQL · Redis · ClickHouse · Spark · Calcite · 向量库\n工程     Docker · Kubernetes / Helm · CI 门禁 · 可观测');
    },
    now: function () { openWin('w-notes'); return t2('<span class="ok">✓</span> opened Notes', '<span class="ok">✓</span> 已打开「备忘录」'); },
    resume: function () { openWin('w-cv'); return t2('<span class="ok">✓</span> opened resume.pdf · <a href="resume/" target="_blank" rel="noopener">full page ↗</a>', '<span class="ok">✓</span> 已打开 简历.pdf · <a href="resume/" target="_blank" rel="noopener">完整页面 ↗</a>'); },
    contact: function () { return 'email   <a href="mailto:cocofhu@outlook.com">cocofhu@outlook.com</a>\ngithub  <a href="https://github.com/cocofhu" target="_blank" rel="noopener">github.com/cocofhu</a>'; },
    cat: function () { transform(); return '<span class="dim">' + t2('(the cat transformed)', '（桌宠变身了）') + '</span>'; },
    ls: function () {
      return [tk('open about', 'about.md'), tk('open work', t2('work/', '作品/')), tk('open notes', t2('notes.md', '备忘录.md')), tk('open resume', t2('resume.pdf', '简历.pdf')), tk('open card', t2('invite.txt', '邀请函.txt'))].join('  ');
    },
    pwd: function () { return '/home/cocofhu'; },
    date: function () { return new Date().toString(); },
    history: function () { return hist.map(function (h, i) { return '  ' + (i + 1) + '  ' + tk(h); }).join('\n') || t2('(empty)', '（空）'); },
    clear: function () { termOut.innerHTML = ''; return null; },
    exit: function () { closeWin(document.getElementById('w-term'), 'is-closed'); return null; },
    a: function () { return pick('A'); },
    b: function () { return pick('B'); }
  };
  CMDS.work = CMDS.projects; CMDS.cv = CMDS.resume; CMDS.mail = CMDS.contact; CMDS['?'] = CMDS.help;
  CMDS.card = function () { return CMDS['open card'](); };
  var ALIAS = { '帮助': 'help', '我是谁': 'whoami', '作品': 'projects', '项目': 'projects', '技能': 'skills', '最近': 'now', '简历': 'resume', '联系': 'contact', '邮件': 'contact', '清屏': 'clear', '主题': 'theme', '深色': 'theme dark', '浅色': 'theme light', '语言': 'lang', '猫': 'cat', '邀请函': 'open card', '开源邀请函': 'open card', '1': 'a', '2': 'b' };
  var WINS = { about: 'w-about', work: 'w-work', notes: 'w-notes', resume: 'w-cv', cv: 'w-cv', card: 'w-card', term: 'w-term' };
  Object.keys(WINS).forEach(function (k) {
    CMDS['open ' + k] = function () { openWin(WINS[k]); return '<span class="ok">✓</span> ' + t2('opened ', '已打开 ') + k; };
  });
  CMDS.open = function () { return t2('usage: open ', '用法：open ') + Object.keys(WINS).map(function (k) { return tk('open ' + k, k); }).join(' '); };
  function themeTo(t) {
    try { localStorage.setItem(TH_KEY, t); } catch (e) {}
    setTheme(t);
  }
  CMDS.theme = function () { var t = theme() === 'dark' ? 'light' : 'dark'; themeTo(t); return '<span class="ok">✓</span> theme → ' + t; };
  CMDS['theme dark'] = function () { themeTo('dark'); return '<span class="ok">✓</span> theme → dark'; };
  CMDS['theme light'] = function () { themeTo('light'); return '<span class="ok">✓</span> theme → light'; };
  function langTo(l) { try { localStorage.setItem(LS_KEY, l); } catch (e) {} setLang(l, true); renderChips(); }
  CMDS.lang = function () { var l = lang === 'en' ? 'zh' : 'en'; langTo(l); return '<span class="ok">✓</span> lang → ' + l; };
  CMDS['lang en'] = function () { langTo('en'); return '<span class="ok">✓</span> lang → en'; };
  CMDS['lang zh'] = function () { langTo('zh'); return '<span class="ok">✓</span> lang → zh'; };

  // the boot run asks a question; answering it really switches the palette
  function pick(c) {
    Array.prototype.forEach.call(termOut.querySelectorAll('.tk-opt'), function (b) { b.disabled = true; b.classList.toggle('on', b.getAttribute('data-run') === c); });
    var t = c === 'A' ? 'light' : 'dark';
    busy = true;
    seq([
      '<span class="dim">' + t2('→ applying palette ', '→ 应用配色 ') + c + ' · ' + (t === 'dark' ? t2('night', '夜色') : t2('cream', '奶油')) + '…</span>',
      '<span class="ok">✓ ' + t2('palette applied — look around', '配色已生效，看看四周') + '</span>',
      '<span class="ok">✓ tests 12/12 · e2e passed</span>',
      '<span class="ok">✓ PR #42 ' + t2('opened · waiting for your review', '已创建 · 等你审阅') + '</span>',
      '<span class="dim">' + t2('changed your mind? ', '想换一个？') + '</span>' + opt(c === 'A' ? 'B' : 'A', c === 'A' ? t2('[B] night', '[B] 夜色') : t2('[A] cream', '[A] 奶油'))
    ], 380, function () { busy = false; });
    setTimeout(function () { themeTo(t); }, reduce ? 0 : 380);
    return null;
  }
  function question() {
    return '<span class="q">? ' + t2('two palettes, which one?', '两种配色，选哪个？') + '</span> ' + opt('A', t2('[A] cream', '[A] 奶油')) + ' ' + opt('B', t2('[B] night', '[B] 夜色'));
  }
  function graspSolo(task) {
    busy = true;
    seq([
      '<span class="dim">' + t2('→ provisioning sandbox for: ', '→ 为任务准备沙箱：') + esc(task) + '</span>',
      '<span class="ok">✓ sandbox ready · e2b · ' + (1.6 + Math.random()).toFixed(1) + 's</span>',
      '<span class="ok">✓ agent connected · ' + ['claude-code', 'codex', 'cursor', 'kimi-code'][Math.floor(Math.random() * 4)] + '</span>',
      '<span class="dim">' + t2('… agent is reading the repo, writing code, running tests', '… Agent 正在读仓库、写代码、跑测试') + '</span>',
      '<span class="ok">✓ ' + t2('done · diff ready for review', '完成 · diff 等你审阅') + '</span>',
      '<span class="dim">' + t2('(this is a demo — the real thing: ', '（这是演示，真家伙在这：') + '<a href="https://github.com/cocofhu/grasp" target="_blank" rel="noopener">github.com/cocofhu/grasp ↗</a>' + t2(')', '）') + '</span>'
    ], 420, function () { busy = false; });
  }
  function dist(a, b) {
    var m = [], i, j;
    for (i = 0; i <= a.length; i++) { m[i] = [i]; }
    for (j = 1; j <= b.length; j++) m[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length];
  }
  var NAMES = ['help', 'whoami', 'projects', 'skills', 'now', 'resume', 'contact', 'theme', 'lang', 'open', 'grasp', 'cat', 'clear', 'ls', 'history', 'open card', 'exit'];
  var hist = [], hi = 0, busy = false;
  function run(raw) {
    var cmd = raw.trim().replace(/\s+/g, ' ');
    print('<span class="term-ps">~ $</span> <span class="cmd">' + esc(raw) + '</span>');
    if (!cmd) return;
    hist.push(cmd); hi = hist.length;
    var key = ALIAS[cmd] || cmd.toLowerCase();
    if (/^echo /.test(key)) { print(esc(cmd.slice(5))); return; }
    var g = /^grasp(?: solo)?\s*(.*)$/i.exec(cmd);
    if (g) {
      var task = g[1].replace(/^["“']|["”']$/g, '');
      if (!task) { print(t2('usage: ', '用法：') + tk(t2('grasp solo "make the cat dance"', 'grasp solo "让猫跳支舞"'), 'grasp solo "…"')); return; }
      graspSolo(task); return;
    }
    var fn = CMDS[key];
    if (fn) { var out = fn(); if (out != null) print(out); return; }
    var best = null, bd = 3;
    NAMES.forEach(function (n) { var d = dist(key, n); if (d < bd) { bd = d; best = n; } });
    print(t2('zsh: command not found: ', 'zsh: 找不到命令：') + esc(cmd) + '  <span class="dim">' +
      (best ? t2('did you mean ', '你是想输入 ') + '</span>' + tk(best) + '<span class="dim">' + t2('?', '？') : t2('(try ', '（试试 ') + '</span>' + tk('help') + '<span class="dim">' + t2(')', '）')) + '</span>');
  }
  termOut.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.tk');
    if (!b || b.disabled) return;
    e.stopPropagation();
    if (busy) return;
    run(b.getAttribute('data-run'));
    termIn.focus({ preventScroll: true });
  });
  var chips = document.createElement('div');
  chips.className = 'term-chips';
  termBox.appendChild(chips);
  function renderChips() {
    chips.innerHTML = ['help', 'whoami', 'projects', 'resume', 'theme', 'contact'].map(function (c) { return '<button type="button" data-run="' + c + '">' + c + '</button>'; }).join('');
  }
  renderChips();
  chips.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || busy) return;
    e.stopPropagation();
    run(b.getAttribute('data-run'));
    termIn.focus({ preventScroll: true });
  });
  termIn.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { if (busy) { e.preventDefault(); return; } run(termIn.value); termIn.value = ''; }
    else if (e.key === 'ArrowUp') { if (hi > 0) { termIn.value = hist[--hi]; } e.preventDefault(); }
    else if (e.key === 'ArrowDown') { termIn.value = hi < hist.length - 1 ? hist[++hi] : (hi = hist.length, ''); e.preventDefault(); }
    else if (e.key === 'l' && e.ctrlKey) { termOut.innerHTML = ''; e.preventDefault(); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      var v = termIn.value.toLowerCase();
      if (!v) return;
      var all = NAMES.concat(Object.keys(WINS).map(function (k) { return 'open ' + k; }), ['theme dark', 'theme light', 'lang en', 'lang zh', 'grasp solo "']);
      var hits = all.filter(function (n) { return n.indexOf(v) === 0; });
      if (hits.length === 1) termIn.value = hits[0] + (/"$/.test(hits[0]) ? '' : ' ');
      else if (hits.length > 1) print('<span class="term-ps">~ $</span> <span class="cmd">' + esc(termIn.value) + '</span>\n' + hits.map(function (h) { return tk(h.replace(/ "$/, ''), h); }).join('  '));
    }
  });
  termBox.addEventListener('click', function () { if (!String(window.getSelection())) termIn.focus({ preventScroll: true }); });

  // boot script: a Grasp Solo run, typed out once
  var BOOT = lang === 'en' ? [
    ['cmd', 'grasp solo "add a dark mode to the settings page"'],
    ['ok', '✓ sandbox ready · e2b · 2.1s'],
    ['ok', '✓ agent connected · claude-code'],
    ['ok', '✓ app preview → :5173'],
    ['q', ''],
    ['dim', 'This is my terminal. Pick a palette above, or type help.']
  ] : [
    ['cmd', 'grasp solo "给设置页加上深色模式"'],
    ['ok', '✓ sandbox ready · e2b · 2.1s'],
    ['ok', '✓ agent connected · claude-code'],
    ['ok', '✓ app preview → :5173'],
    ['q', ''],
    ['dim', '这是我的终端。点上面选个配色，或者输入 help 四处看看。']
  ];
  function boot(i) {
    if (i >= BOOT.length) return;
    var kind = BOOT[i][0], text = BOOT[i][1];
    if (kind === 'cmd') {
      var d = document.createElement('div');
      d.innerHTML = '<span class="term-ps">~ $</span> <span class="cmd"></span>';
      termOut.appendChild(d);
      var span = d.querySelector('.cmd'), k = 0;
      (function type() {
        if (k <= text.length) { span.textContent = text.slice(0, k++); setTimeout(type, reduce ? 0 : 38); }
        else setTimeout(function () { boot(i + 1); }, reduce ? 0 : 420);
      })();
    } else {
      print(kind === 'q' ? question() : '<span class="' + kind + '">' + esc(text) + '</span>');
      setTimeout(function () { boot(i + 1); }, reduce ? 0 : 360);
    }
  }
  setTimeout(function () { boot(0); }, reduce ? 0 : 700);
  /* ---------- open source widget boot ---------- */
  setSeek(reduce ? SEEK_SCENES.length - 1 : 0);
  if (!reduce) setTimeout(loopSeek, SEEK_MS);
  placeSeek();
  window.addEventListener('resize', placeSeek);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeSeek);
})();
