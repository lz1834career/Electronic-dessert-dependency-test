/**
 * 电子甜品依赖度 H5 — 逻辑与题库（与 docs/趣味人格测评-产品规划.md v0.2 对齐）
 * 选项顺序 A,B,C,D → 索引 0,1,2,3；分值见各题 scores
 */

const QUESTIONS = [
  {
    text: "你一天里最容易「无意识拿起手机」的时段是？",
    options: [
      "醒后 10 分钟内，还没下床",
      "通勤 / 走路 / 等电梯的碎片缝",
      "晚饭后到睡前那一段",
      "想不起来，没有固定时段",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "凌晨 0～3 点你还在刷的概率？",
    options: [
      "经常，且越刷越精神",
      "偶尔，一刷就后悔明天起不来",
      "很少，基本沾枕就停",
      "几乎不，这个点我在睡觉",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "刷到下面哪类内容时，你最容易「停不下来」？",
    options: [
      "抽象梗图 / 段子 / meme 串",
      "社会热点 / 吃瓜 / 吵架现场",
      "情感树洞 / 恋爱吐槽 / 伤感配乐短视频",
      "知识干货 / 教程 / 长文章",
    ],
    scores: [3, 3, 2, 1],
  },
  {
    text: "同一条内容，你更常哪种「结束方式」？",
    options: [
      "没看完就划走，下一条更香",
      "看完还要进评论区巡一圈",
      "先点赞或收藏，「稍后再看」然后没有然后",
      "关掉 app，去做别的事",
    ],
    scores: [3, 3, 2, 0],
  },
  {
    text: "看到群消息 99+，你的第一反应更接近？",
    options: [
      "先窥屏，绝不轻易第一个回",
      "直接划掉通知当没看见",
      "必须点进去把红点消了才舒服",
      "该回就回，不拖",
    ],
    scores: [3, 2, 3, 0],
  },
  {
    text: "发朋友圈 / 动态的频率与风格更接近？",
    options: [
      "很少发，但经常发「仅自己可见」小作文",
      "正常发，偶尔深夜加码情绪",
      "只发精修高光，文字能省就省",
      "基本不发，纯窥屏",
    ],
    scores: [3, 2, 1, 2],
  },
  {
    text: "聊天时表情包的使用频率？",
    options: [
      "没有表情包不会说话",
      "高频，但会配文字",
      "偶尔，文字为主",
      "几乎不用",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "吃饭 / 蹲坑时，手机不在身边的感受？",
    options: [
      "像没放盐，浑身不对",
      "有点空，但能忍",
      "正好专心吃 / 专心办大事",
      "经常刻意不带，享受离线",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "电量低于 20% 且暂时不能充时，你会？",
    options: [
      "焦虑拉满，疯狂找插座或省电模式",
      "有点慌，开始减少使用",
      "无所谓，低电也能活",
      "正好强迫自己不刷",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "工作或上课需要专注时，真实状态更接近？",
    options: [
      "小窗 / 切屏 / 厕所办公，摸鱼雷达满格",
      "会刷，但心里有愧疚感",
      "尽量忍住，刷是奖励",
      "手机放远，专注模式真开",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "说「再刷 5 分钟就睡」之后，通常？",
    options: [
      "天亮了，我还在，且我知道我会这样",
      "会拖半小时左右，然后自责",
      "偶尔失控，多数能停",
      "基本说停就停",
    ],
    scores: [3, 2, 1, 0],
  },
  {
    text: "刷到一条「信息量很大」的推送（新闻/长帖），你更常？",
    options: [
      "看标题就在评论区参战了",
      "先截图或收藏，正文以后再说",
      "会读完再决定回不回应",
      "不感兴趣直接划走",
    ],
    scores: [3, 2, 1, 0],
  },
];

const EGG_QUESTIONS = [
  {
    text: "你觉得自己「电子甜品依赖」严重吗？（不计分）",
    options: [
      "严重，但我骄傲",
      "严重，我想改",
      "一般，大家都这样",
      "不严重，我很健康",
    ],
  },
  {
    text: "今天你已经刷了多久手机？（诚实版，不计分）",
    options: [
      "别问，问就是「刚打开」",
      "3 小时以内",
      "3～6 小时",
      "6 小时以上 / 不敢算",
    ],
  },
];

const TIER_RULES = [
  { min: 28, max: 36, name: "胰岛素抵抗级摸鱼王", line: "不是手机离不开你，是你把互联网当主食。" },
  { min: 19, max: 27, name: "高糖预警冲浪选手", line: "清醒的时候在刷，不清醒的时候也在刷。" },
  { min: 10, max: 18, name: "代糖自律表演艺术家", line: "会控，但没完全控；戒断反应偶尔上线。" },
  { min: 0, max: 9, name: "清水辟谷互联网隐士", line: "你是来上网的，不是来被上网的。" },
];

/** 主档位配图（与 assets 文件名对应） */
const TIER_ASSETS = {
  胰岛素抵抗级摸鱼王: "./assets/tier-insulin-resistance.webp",
  高糖预警冲浪选手: "./assets/tier-high-sugar.webp",
  代糖自律表演艺术家: "./assets/tier-artificial-sweetener.webp",
  清水辟谷互联网隐士: "./assets/tier-plain-water-hermit.webp",
};

/** 副标签配图（与规划 16 条标签一一对应，资源均本地 ./assets） */
const TAG_ASSETS = {
  梗图消化不良者: "./assets/tag-meme-indigestion.webp",
  评论区哲学家: "./assets/tag-comments-philosopher.webp",
  "深夜 emo 冲锋手": "./assets/tag-late-night-emo.webp",
  电子榨菜搭饭专员: "./assets/tag-digital-pickle-meal.webp",
  红点驯兽师: "./assets/tag-red-dot-tamer.webp",
  算法饲养员: "./assets/tag-algorithm-feeder.webp",
  吃瓜一线驻场记者: "./assets/tag-gossip-reporter.webp",
  划重点但从划走选手: "./assets/tag-highlight-swipe.webp",
  壁纸级收藏家: "./assets/tag-wallpaper-hoarder.webp",
  睡前最后亿刷受害人: "./assets/tag-last-scroll-bed.webp",
  手机先睡我垫后: "./assets/tag-phone-sleeps-first.webp",
  充电口生物钟持有人: "./assets/tag-outlet-anxiety.webp",
  摸鱼雷达满格员: "./assets/tag-slacking-radar.webp",
  "@全员恐惧症候群": "./assets/tag-at-everyone-fear.webp",
  线上高强度线下省电模式: "./assets/tag-online-offline-mode.webp",
  嘴硬代糖人: "./assets/tag-denial-sweetener.webp",
};

/** @typedef {{ priority: number, label: string, test: (a: number[], s: number, egg: number[]) => boolean }} TagRule */

/** @type {TagRule[]} 优先级数字越小越优先 */
const TAG_RULES = [
  {
    priority: 1,
    label: "深夜 emo 冲锋手",
    test: (a) => (a[1] === 0 || a[1] === 1) && a[5] === 0,
  },
  {
    priority: 2,
    label: "梗图消化不良者",
    test: (a) => a[6] === 0 && a[2] === 0,
  },
  {
    priority: 3,
    label: "评论区哲学家",
    test: (a) => a[3] === 1 || a[11] === 0,
  },
  {
    priority: 4,
    label: "电子榨菜搭饭专员",
    test: (a) => a[7] === 0,
  },
  {
    priority: 5,
    label: "红点驯兽师",
    test: (a) => a[4] === 2,
  },
  {
    priority: 6,
    label: "算法饲养员",
    test: (a) => a[3] === 0 || a[10] === 0,
  },
  {
    priority: 7,
    label: "吃瓜一线驻场记者",
    test: (a) => a[2] === 1 || a[11] === 0,
  },
  {
    priority: 8,
    label: "划重点但从划走选手",
    test: (a) => a[3] === 2 || a[11] === 1,
  },
  {
    priority: 9,
    label: "壁纸级收藏家",
    test: (a) => a[11] === 1 && a[6] === 0,
  },
  {
    priority: 10,
    label: "睡前最后亿刷受害人",
    test: (a) => a[10] === 0,
  },
  {
    priority: 11,
    label: "手机先睡我垫后",
    test: (a) => a[1] === 0 && a[10] === 0,
  },
  {
    priority: 12,
    label: "充电口生物钟持有人",
    test: (a) => a[8] === 0,
  },
  {
    priority: 13,
    label: "摸鱼雷达满格员",
    test: (a) => a[9] === 0,
  },
  {
    priority: 14,
    label: "@全员恐惧症候群",
    test: (a) => a[4] === 0,
  },
  {
    priority: 15,
    label: "线上高强度线下省电模式",
    test: (a, s) => a[5] === 3 && s >= 15,
  },
  {
    priority: 16,
    label: "嘴硬代糖人",
    test: (a, s, egg) => egg[0] === 3 && s >= 19,
  },
];

const EGG2_LINES = [
  "彩蛋：嘴上说刚打开，身体已经在timeline买房了。",
  "彩蛋：还算诚实，奖励自己多喝一口电子糖水。",
  "彩蛋：中等剂量，建议起身接杯水再继续。",
  "彩蛋：高强度冲浪，关机前记得眨眨眼。",
];

function computeScore(answers) {
  let s = 0;
  for (let i = 0; i < 12; i++) {
    const idx = answers[i];
    s += QUESTIONS[i].scores[idx];
  }
  return s;
}

function getTier(score) {
  return TIER_RULES.find((t) => score >= t.min && score <= t.max) || TIER_RULES[3];
}

function collectTags(answers, score, eggAnswers) {
  const sorted = [...TAG_RULES].sort((x, y) => x.priority - y.priority);
  const labels = [];
  for (const rule of sorted) {
    if (rule.test(answers, score, eggAnswers)) labels.push(rule.label);
  }
  // 互斥：睡前最后亿刷（p10）与 手机先睡我垫后（p11）同时命中时保留更小 priority（先出现的即 p10）
  const iLate = labels.indexOf("睡前最后亿刷受害人");
  const iPhone = labels.indexOf("手机先睡我垫后");
  if (iLate !== -1 && iPhone !== -1) labels.splice(iPhone, 1);

  // 去重保序
  const seen = new Set();
  const unique = [];
  for (const l of labels) {
    if (!seen.has(l)) {
      seen.add(l);
      unique.push(l);
    }
  }
  return unique.slice(0, 3);
}

function contentHint(answers) {
  const m = { 0: "梗", 1: "瓜", 2: "Emo", 3: "课" };
  return m[answers[2]] || "";
}

/**
 * 生成 0..24 每小时「冲动」相对值，用于折线
 * @param {number[]} answers
 * @param {number} score
 */
function buildSeries(answers, score) {
  const base = 28 + (score / 36) * 42; // 28-70 基准带
  const y = Array(25).fill(base);

  const bump = (h0, h1, amount) => {
    for (let h = h0; h <= h1; h++) {
      if (h >= 0 && h <= 24) y[h] += amount;
    }
  };

  // Q1 时段
  if (answers[0] === 0) bump(7, 9, 22);
  else if (answers[0] === 1) {
    bump(7, 9, 14);
    bump(12, 14, 14);
  } else if (answers[0] === 2) bump(20, 23, 18);
  // D: 无额外峰

  // Q2 深夜
  if (answers[1] === 0 || answers[1] === 1) bump(0, 3, answers[1] === 0 ? 20 : 12);
  if (answers[1] === 3) bump(0, 3, -8);

  // 平滑：与邻居平均
  for (let pass = 0; pass < 2; pass++) {
    const next = [...y];
    for (let h = 1; h < 24; h++) {
      next[h] = (y[h - 1] + y[h] * 2 + y[h + 1]) / 4;
    }
    y.splice(0, y.length, ...next);
  }

  const min = Math.min(...y);
  const max = Math.max(...y);
  const norm = max - min < 1 ? y.map(() => 50) : y.map((v) => ((v - min) / (max - min)) * 70 + 15);
  return norm;
}

function renderChart(svgEl, series, hint) {
  const W = 320;
  const H = 120;
  const padL = 28;
  const padR = 8;
  const padT = 14;
  const padB = 22;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const points = series
    .map((v, h) => {
      const x = padL + (h / 24) * innerW;
      const y = padT + innerH - (v / 100) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const lastY = padT + innerH - (series[24] / 100) * innerH;
  const hintX = padL + innerW - 4;
  svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svgEl.innerHTML = `
    <defs>
      <linearGradient id="gLine" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#7cdbd9"/>
        <stop offset="100%" stop-color="#ff8fb8"/>
      </linearGradient>
      <linearGradient id="gFill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="rgba(255,143,184,0.35)"/>
        <stop offset="100%" stop-color="rgba(255,143,184,0)"/>
      </linearGradient>
    </defs>
    <text x="${padL}" y="11" fill="#9a92b0" font-size="9">电子甜品冲动（虚构）</text>
    ${hint ? `<text x="${hintX}" y="11" fill="#ff8fb8" font-size="9" text-anchor="end">${hint}</text>` : ""}
    <polyline fill="none" stroke="url(#gLine)" stroke-width="2.2" stroke-linejoin="round" points="${points}"/>
    <polygon fill="url(#gFill)" points="${padL},${padT + innerH} ${points} ${padL + innerW},${padT + innerH}"/>
    <circle cx="${padL + innerW}" cy="${lastY.toFixed(1)}" r="3.5" fill="#ff8fb8"/>
    ${[0, 6, 12, 18, 24]
      .map((h) => {
        const x = padL + (h / 24) * innerW;
        return `<text x="${x}" y="${H - 4}" fill="#6a6378" font-size="8" text-anchor="middle">${h}</text>`;
      })
      .join("")}
  `;
}

function sweetness(score) {
  return Math.round((score / 36) * 10);
}

function buildShareText(score, tier, tags, eggAnswers) {
  const tagStr = tags.length ? tags.join(" · ") : "（暂无副标签，你是清流）";
  const lines = [
    "【电子甜品依赖度】",
    `甜品冲动指数：${score}/36（甜度约 ${sweetness(score)}/10）`,
    `主档位：${tier.name}`,
    `副标签：${tagStr}`,
    `一句话：${tier.line}`,
    "",
  ];
  if (eggAnswers[1] != null && eggAnswers[1] >= 0) {
    lines.push(EGG2_LINES[eggAnswers[1]], "");
  }
  lines.push(
    "#电子甜品依赖度 #线上人格备案 #我的24小时冲浪甜度",
    "",
    "（娱乐自评，非心理诊断）",
  );
  return lines.join("\n");
}

// —— UI 状态 ——
let step = 0; // 0 welcome, 1..12 questions, 13-14 eggs, 15 result
let answers = /** @type {number[]} */ ([]);
let eggAnswers = /** @type {number[]} */ ([-1, -1]);

function $(id) {
  return document.getElementById(id);
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
  $(id).classList.add("active");
}

function totalSteps() {
  return 12 + EGG_QUESTIONS.length;
}

function currentStepIndex() {
  if (step >= 1 && step <= 12) return step;
  if (step === 13) return 13;
  if (step === 14) return 14;
  return 0;
}

function updateProgress() {
  const idx = currentStepIndex();
  if (idx === 0) return;
  const total = totalSteps();
  const done = Math.min(idx, total);
  const pct = (done / total) * 100;
  $("progress-fill").style.width = `${pct}%`;
  $("progress-label").textContent =
    step <= 12 ? `主问卷 ${step}/12` : step === 13 ? "彩蛋 1/2" : step === 14 ? "彩蛋 2/2" : "";
}

function renderQuestion() {
  if (step < 1 || step > 12) return;
  const q = QUESTIONS[step - 1];
  $("q-index").textContent = String(step);
  $("q-total").textContent = "12";
  $("q-title").textContent = q.text;
  const box = $("options");
  box.innerHTML = "";
  const labels = ["A", "B", "C", "D"];
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = `${labels[i]}. ${opt}`;
    btn.addEventListener("click", () => {
      answers[step - 1] = i;
      step++;
      if (step <= 12) {
        updateProgress();
        renderQuestion();
      } else {
        step = 13;
        updateProgress();
        renderEgg(0);
      }
    });
    box.appendChild(btn);
  });
  updateProgress();
}

function renderEgg(eggIdx) {
  step = 13 + eggIdx;
  $("q-index").textContent = String(12 + eggIdx + 1);
  $("q-total").textContent = String(12 + EGG_QUESTIONS.length);
  const q = EGG_QUESTIONS[eggIdx];
  $("q-title").textContent = q.text;
  const box = $("options");
  box.innerHTML = "";
  const labels = ["A", "B", "C", "D"];
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = `${labels[i]}. ${opt}`;
    btn.addEventListener("click", () => {
      eggAnswers[eggIdx] = i;
      if (eggIdx === 0) {
        updateProgress();
        renderEgg(1);
      } else {
        showResult();
      }
    });
    box.appendChild(btn);
  });
  updateProgress();
}

function showResult() {
  step = 15;
  const score = computeScore(answers);
  const tier = getTier(score);
  const tags = collectTags(answers, score, eggAnswers);
  const series = buildSeries(answers, score);
  const hint = contentHint(answers);

  showScreen("screen-result");
  $("res-score").textContent = String(score);
  $("res-sweet").textContent = String(sweetness(score));
  $("res-tier").textContent = tier.name;
  $("res-line").textContent = tier.line;

  const tierArt = $("tier-art");
  const tierSrc = TIER_ASSETS[tier.name];
  if (tierSrc) {
    tierArt.src = tierSrc;
    tierArt.alt = `${tier.name} 配图`;
    tierArt.loading = "eager";
    tierArt.decoding = "async";
    tierArt.removeAttribute("hidden");
  } else {
    tierArt.removeAttribute("src");
    tierArt.setAttribute("hidden", "");
  }

  const strip = $("tag-art-strip");
  strip.innerHTML = "";
  tags.forEach((t) => {
    const src = TAG_ASSETS[t];
    if (!src) return;
    const wrap = document.createElement("span");
    wrap.className = "tag-art-item";
    const img = document.createElement("img");
    img.src = src;
    img.alt = t;
    img.title = t;
    img.loading = "eager";
    img.decoding = "async";
    wrap.appendChild(img);
    strip.appendChild(wrap);
  });

  const tagsEl = $("res-tags");
  tagsEl.innerHTML = "";
  tags.forEach((t) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = t;
    tagsEl.appendChild(span);
  });

  renderChart($("chart-svg"), series, hint);

  $("egg-extra").textContent = EGG2_LINES[eggAnswers[1]] || "";

  const share = buildShareText(score, tier, tags, eggAnswers);
  $("share-text").value = share;

  $("btn-copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(share);
      $("btn-copy").textContent = "已复制到剪贴板";
      setTimeout(() => {
        $("btn-copy").textContent = "复制分享文案";
      }, 2000);
    } catch {
      $("share-text").select();
      document.execCommand("copy");
      $("btn-copy").textContent = "已尝试复制";
    }
  };

  $("btn-download").onclick = () => downloadResultCard();
}

function waitForResultImages(root) {
  const imgs = Array.from(root.querySelectorAll("img"));
  return Promise.all(
    imgs.map((img) => {
      if (img.complete && img.naturalHeight > 0) {
        return typeof img.decode === "function" ? img.decode().catch(() => {}) : Promise.resolve();
      }
      return new Promise((resolve) => {
        const done = () => {
          const p =
            typeof img.decode === "function" ? img.decode().catch(() => {}) : Promise.resolve();
          p.finally(resolve);
        };
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", () => resolve(), { once: true });
      });
    }),
  );
}

async function downloadResultCard() {
  const card = $("result-card");
  const btn = $("btn-download");
  if (typeof html2canvas !== "function") {
    alert("当前环境无法生成图片，请直接截图结果区域。\n（在线部署后可加载 html2canvas 导出）");
    return;
  }
  btn.disabled = true;
  const prevLabel = btn.textContent;
  btn.textContent = "正在生成…";
  try {
    await waitForResultImages(card);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const dpr = window.devicePixelRatio || 1;
    const exportScale = Math.min(4, Math.max(3, Math.round(dpr * 2)));
    const canvas = await html2canvas(card, {
      scale: exportScale,
      backgroundColor: "#1a1824",
      useCORS: true,
      allowTaint: false,
      imageTimeout: 30000,
      logging: false,
    });
    const a = document.createElement("a");
    a.download = "电子甜品依赖度.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  } catch {
    alert("生成图片失败，请直接截图结果区域重试。");
  } finally {
    btn.disabled = false;
    btn.textContent = prevLabel;
  }
}

function startQuiz() {
  answers = [];
  eggAnswers = [-1, -1];
  step = 1;
  showScreen("screen-quiz");
  $("progress-wrap").style.display = "block";
  updateProgress();
  renderQuestion();
}

function init() {
  $("btn-start").addEventListener("click", startQuiz);
  $("btn-retry").addEventListener("click", () => {
    showScreen("screen-welcome");
    $("progress-fill").style.width = "0%";
    $("progress-wrap").style.display = "none";
  });
}

init();
