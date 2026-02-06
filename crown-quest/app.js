/* ══════════════════════════════════════════════
   PIXEL ART CHARACTER SYSTEM (Rich-Man Style)
   ══════════════════════════════════════════════ */

// Base 16x16 chibi sprite template
// Legend: .=transparent h=hair S=skin E=eyeWhite P=pupil R=blush M=mouth C=clothes L=legs B=shoes
const BASE_SPRITE = [
  '................',  // 0:  crown/accessory space
  '.....hhhhhh.....',  // 1:  hair top
  '....hhhhhhhh....',  // 2:  hair
  '...hhhhhhhhhh...',  // 3:  hair widest
  '...hhSSSSSShh...',  // 4:  face top + hair sides
  '...hSSSSSSSSh...',  // 5:  face
  '...SEPSSSSPES...',  // 6:  eyes
  '...SSSSSSSSSS...',  // 7:  face mid
  '...SSRRSSRRSS...',  // 8:  blush cheeks
  '....SSSMMSSS....',  // 9:  mouth + chin
  '.....CCCCCC.....',  // 10: collar
  '....CCCCCCCC....',  // 11: torso
  '....CCCCCCCC....',  // 12: torso
  '....CCCCCCCC....',  // 13: torso bottom
  '.....LL..LL.....',  // 14: legs
  '.....BB..BB.....',  // 15: shoes
];

// 11 evolution stages (Rich-Man idle game progression)
const PIXEL_STAGES = [
  {
    minLevel: 1,
    className: "NOVICE",
    title: "견습생",
    glowColor: "#94a3b8",
    palette: {
      h:'#8B6914', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#808080', L:'#4A5568', B:'#6B4423',
    },
    overrides: [],
  },
  {
    minLevel: 5,
    className: "INTERN",
    title: "인턴",
    glowColor: "#60a5fa",
    palette: {
      h:'#5C4033', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#E0E0E0', L:'#C4A882', B:'#C8C8C8',
    },
    overrides: [],
  },
  {
    minLevel: 10,
    className: "WORKER",
    title: "직장인",
    glowColor: "#34d399",
    palette: {
      h:'#2D2D2D', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#F0F0F0', L:'#6B7280', B:'#333333',
      T:'#2563EB',
    },
    overrides: [
      [10,7,'T'],[10,8,'T'],
      [11,7,'T'],[11,8,'T'],
      [12,7,'T'],[12,8,'T'],
    ],
  },
  {
    minLevel: 15,
    className: "TEAM LEAD",
    title: "팀장",
    glowColor: "#38bdf8",
    palette: {
      h:'#1A1A2E', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#2563EB', L:'#1E3A5F', B:'#8B4513',
      F:'#4A4A4A',
    },
    overrides: [
      // glasses frames
      [6,3,'F'],[6,6,'F'],[6,7,'F'],[6,8,'F'],[6,9,'F'],[6,12,'F'],
    ],
  },
  {
    minLevel: 20,
    className: "MANAGER",
    title: "부장",
    glowColor: "#a78bfa",
    palette: {
      h:'#111111', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#1E3A5F', L:'#1E3A5F', B:'#222222',
      T:'#DC2626',
    },
    overrides: [
      [10,7,'T'],[10,8,'T'],
      [11,7,'T'],[11,8,'T'],
      [12,7,'T'],[12,8,'T'],
    ],
  },
  {
    minLevel: 25,
    className: "DIRECTOR",
    title: "이사",
    glowColor: "#fbbf24",
    palette: {
      h:'#1a1a2e', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#374151', L:'#374151', B:'#722F37',
      G:'#FFD700',
    },
    overrides: [
      [10,7,'G'],[10,8,'G'],
      [11,7,'G'],[11,8,'G'],
    ],
  },
  {
    minLevel: 30,
    className: "EXECUTIVE",
    title: "임원",
    glowColor: "#60a5fa",
    palette: {
      h:'#1F2937', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#111827', L:'#111827', B:'#111111',
      W:'#E8E8E8', G:'#FFD700',
    },
    overrides: [
      [10,6,'W'],[10,9,'W'],
      [11,7,'G'],[12,7,'G'],[13,7,'G'],
      [11,4,'G'],[11,11,'G'],
    ],
  },
  {
    minLevel: 35,
    className: "CEO",
    title: "CEO",
    glowColor: "#f59e0b",
    palette: {
      h:'#1A1A2E', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#1F2937', L:'#1F2937', B:'#1a1a1a',
      G:'#FFD700', W:'#E8E8E8',
    },
    overrides: [
      [10,6,'W'],[10,7,'G'],[10,8,'G'],[10,9,'W'],
      [11,7,'G'],[12,7,'G'],
      [11,4,'G'],[11,11,'G'],
      [12,4,'G'],[12,11,'G'],
    ],
  },
  {
    minLevel: 40,
    className: "MILLIONAIRE",
    title: "백만장자",
    glowColor: "#c084fc",
    palette: {
      h:'#1A1A2E', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#6B21A8', L:'#6B21A8', B:'#222222',
      G:'#FFD700',
    },
    overrides: [
      // gold chain
      [10,5,'G'],[10,6,'G'],[10,7,'G'],[10,8,'G'],[10,9,'G'],[10,10,'G'],
    ],
  },
  {
    minLevel: 45,
    className: "TYCOON",
    title: "재벌",
    glowColor: "#fcd34d",
    palette: {
      h:'#C0C0C0', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#F0F0F0', L:'#E8E8E8', B:'#D4A017',
      G:'#FFD700',
    },
    overrides: [
      [10,5,'G'],[10,10,'G'],
      [11,4,'G'],[11,11,'G'],
      [12,4,'G'],[12,11,'G'],
      [13,4,'G'],[13,11,'G'],
    ],
  },
  {
    minLevel: 50,
    className: "CROWN KING",
    title: "왕관의 주인",
    glowColor: "#fbbf24",
    palette: {
      h:'#1A1A2E', S:'#FFCC99', E:'#FFFFFF', P:'#1a1a2e',
      R:'#FFB3B3', M:'#FF8888', C:'#4C1D95', L:'#4C1D95', B:'#FFD700',
      G:'#FFD700', J:'#EF4444',
    },
    overrides: [
      // Crown
      [0,5,'G'],[0,7,'G'],[0,8,'G'],[0,10,'G'],
      [1,5,'G'],[1,6,'G'],[1,7,'J'],[1,8,'J'],[1,9,'G'],[1,10,'G'],
      // Gold trim on robe
      [10,5,'G'],[10,10,'G'],
      [11,4,'G'],[11,11,'G'],
      [12,4,'G'],[12,11,'G'],
      [13,4,'G'],[13,11,'G'],
      [14,5,'G'],[14,8,'G'],
      [15,5,'G'],[15,8,'G'],
    ],
  },
];

function getPixelStage(level) {
  let stage = PIXEL_STAGES[0];
  for (const s of PIXEL_STAGES) {
    if (level >= s.minLevel) stage = s;
  }
  return stage;
}

function buildSprite(stage) {
  const rows = BASE_SPRITE.map(r => r.split(''));
  for (const [y, x, ch] of stage.overrides) {
    if (y < rows.length && x < rows[y].length) {
      rows[y][x] = ch;
    }
  }
  return rows;
}

function drawPixelCharacter(ctx, stage) {
  ctx.clearRect(0, 0, 16, 16);
  const sprite = buildSprite(stage);
  for (let y = 0; y < sprite.length; y++) {
    for (let x = 0; x < sprite[y].length; x++) {
      const ch = sprite[y][x];
      if (ch === '.') continue;
      const color = stage.palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

/* ── Badge Icons ── */
const BADGE_ICONS = {
  "iron-routine": "\u{1F6E1}\uFE0F",
  "output-engine": "\u{2699}\uFE0F",
  "cash-shield": "\u{1F4B0}",
  "health-core": "\u{1F49A}",
};

/* ── Shop Item Icons ── */
const SHOP_ICONS = {
  "reward-200": "\u{2615}",
  "reward-400": "\u{1F3AC}",
  "reward-700": "\u{1F3D6}\uFE0F",
  "reward-1200": "\u{1F31F}",
};

/* ══════════════════════════════════════
   QUEST & GAME DATA
   ══════════════════════════════════════ */

const QUESTS = {
  daily: [
    { id: "D1", label: "오늘의 1순위(왕관 프로젝트) 확정", xp: 20 },
    { id: "D2", label: "딥워크 90분 x 2회 완료", xp: 30 },
    { id: "D3", label: "핵심 결과물 1개 발행/공유", xp: 20 },
    { id: "D4", label: "핵심 관계자 1명 업데이트/질문", xp: 10 },
    { id: "D5", label: "소비/지출 기록", xp: 10 },
    { id: "D6", label: "30분 운동 또는 8,000보", xp: 10 },
    { id: "D7", label: "카페인 컷오프(권장 오후 2시)", xp: 5 },
    { id: "D8", label: "취침 30분 전 화면 차단", xp: 5 },
    { id: "D9", label: "내일 Top3 작성", xp: 10 },
  ],
  weekly: [
    { id: "W1", label: "월요일 주간 목표 3개(KPI 숫자 포함)", xp: 30 },
    { id: "W2", label: "수요일 리스크 점검(일정/관계/현금흐름)", xp: 20 },
    { id: "W3", label: "금요일 성과 리포트 발송", xp: 30 },
    { id: "W4", label: "상위 의사결정자/핵심 협업자 1:1 2회", xp: 30 },
    { id: "W5", label: "자동화/템플릿 개선 1개", xp: 30 },
    { id: "W6", label: "주간 회고(3/2/1 형식)", xp: 20 },
  ],
  monthly: [
    { id: "M1", label: "왕관 프로젝트 성과 숫자 문서화", xp: 80 },
    { id: "M2", label: "불필요한 업무/모임 1개 이상 중단", xp: 50 },
    { id: "M3", label: "저축/투자 비율 점검 + 자동이체 유지", xp: 50 },
    { id: "M4", label: "건강지표(수면/체력/피로도) 점검", xp: 50 },
    { id: "M5", label: "다음 달 집중 1개 + 보조 2개 확정", xp: 70 },
  ],
};

const SHOP_ITEMS = [
  { id: "reward-200", label: "좋아하는 커피/디저트 1회", cost: 200 },
  { id: "reward-400", label: "영화/책/게임 1개 구매", cost: 400 },
  { id: "reward-700", label: "반나절 완전 오프", cost: 700 },
  { id: "reward-1200", label: "1일 리프레시 데이", cost: 1200 },
];

const BADGES = [
  { id: "iron-routine", title: "철벽 루틴", desc: "데일리 9/9를 7일 연속 달성", key: "ironRoutine" },
  { id: "output-engine", title: "성과 엔진", desc: "W3(금요일 리포트) 4주 연속 달성", key: "outputEngine" },
  { id: "cash-shield", title: "현금 방패", desc: "M3 3개월 연속 달성", key: "cashShield" },
  { id: "health-core", title: "체력 코어", desc: "D6 + D8 14일 연속 달성", key: "healthCore" },
];

const STORAGE_KEY = "crownQuest90StateV1";

const DAILY_IDS = QUESTS.daily.map((q) => q.id);
const WEEKLY_IDS = QUESTS.weekly.map((q) => q.id);
const MONTHLY_IDS = QUESTS.monthly.map((q) => q.id);

const DAILY_XP = Object.fromEntries(QUESTS.daily.map((q) => [q.id, q.xp]));
const WEEKLY_XP = Object.fromEntries(QUESTS.weekly.map((q) => [q.id, q.xp]));
const MONTHLY_XP = Object.fromEntries(QUESTS.monthly.map((q) => [q.id, q.xp]));

/* ── DOM Elements ── */
const els = {
  totalXp: document.getElementById("total-xp"),
  availableXp: document.getElementById("available-xp"),
  level: document.getElementById("level"),
  rank: document.getElementById("rank"),
  streak: document.getElementById("streak"),
  bestStreak: document.getElementById("best-streak"),
  dailyDate: document.getElementById("daily-date"),
  weeklyKey: document.getElementById("weekly-key"),
  monthlyKey: document.getElementById("monthly-key"),
  dailyList: document.getElementById("daily-list"),
  weeklyList: document.getElementById("weekly-list"),
  monthlyList: document.getElementById("monthly-list"),
  saveDaily: document.getElementById("save-daily"),
  saveWeekly: document.getElementById("save-weekly"),
  saveMonthly: document.getElementById("save-monthly"),
  clearDaily: document.getElementById("clear-daily"),
  clearWeekly: document.getElementById("clear-weekly"),
  clearMonthly: document.getElementById("clear-monthly"),
  badges: document.getElementById("badges"),
  warnings: document.getElementById("warnings"),
  shopGate: document.getElementById("shop-gate"),
  shopList: document.getElementById("shop-list"),
  purchaseLog: document.getElementById("purchase-log"),
  historyBody: document.getElementById("history-body"),
  charCanvas: document.getElementById("character-canvas"),
  charCtx: document.getElementById("character-canvas").getContext("2d"),
  charClassName: document.getElementById("char-class-name"),
  charLevelInfo: document.getElementById("char-level-info"),
  charGlow: document.getElementById("character-glow"),
  xpCurrent: document.getElementById("xp-current"),
  xpNext: document.getElementById("xp-next"),
  xpBarFill: document.getElementById("xp-bar-fill"),
};

const defaultState = () => ({
  difficulty: "normal",
  rawDaily: {},
  rawWeekly: {},
  rawMonthly: {},
  purchases: [],
});

let state = loadState();

renderQuestList(els.dailyList, QUESTS.daily, "daily");
renderQuestList(els.weeklyList, QUESTS.weekly, "weekly");
renderQuestList(els.monthlyList, QUESTS.monthly, "monthly");
renderShopItems();

initializeInputs();
bindEvents();
renderAll();

/* ── State Persistence ── */
function loadState() {
  const empty = defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return {
      difficulty: parsed.difficulty || "normal",
      rawDaily: parsed.rawDaily || {},
      rawWeekly: parsed.rawWeekly || {},
      rawMonthly: parsed.rawMonthly || {},
      purchases: Array.isArray(parsed.purchases) ? parsed.purchases : [],
    };
  } catch (_err) {
    return empty;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ── Initialization ── */
function initializeInputs() {
  els.dailyDate.value = getTodayDateString();
  els.weeklyKey.value = getCurrentWeekString();
  els.monthlyKey.value = getCurrentMonthString();
  updateDifficultyButtons(state.difficulty);
  loadDailySelection();
  loadWeeklySelection();
  loadMonthlySelection();
}

function bindEvents() {
  els.dailyDate.addEventListener("change", loadDailySelection);
  els.weeklyKey.addEventListener("change", loadWeeklySelection);
  els.monthlyKey.addEventListener("change", loadMonthlySelection);

  document.querySelectorAll(".diff-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.difficulty = btn.dataset.diff;
      updateDifficultyButtons(state.difficulty);
      saveState();
      renderAll();
    });
  });

  els.saveDaily.addEventListener("click", () => {
    const dateKey = els.dailyDate.value;
    if (!dateKey) return;
    state.rawDaily[dateKey] = getCheckedIds(els.dailyList);
    saveState();
    renderAll();
  });

  els.saveWeekly.addEventListener("click", () => {
    const weekKey = els.weeklyKey.value;
    if (!weekKey) return;
    state.rawWeekly[weekKey] = getCheckedIds(els.weeklyList);
    saveState();
    renderAll();
  });

  els.saveMonthly.addEventListener("click", () => {
    const monthKey = els.monthlyKey.value;
    if (!monthKey) return;
    state.rawMonthly[monthKey] = getCheckedIds(els.monthlyList);
    saveState();
    renderAll();
  });

  els.clearDaily.addEventListener("click", () => {
    const dateKey = els.dailyDate.value;
    if (!dateKey) return;
    delete state.rawDaily[dateKey];
    saveState();
    loadDailySelection();
    renderAll();
  });

  els.clearWeekly.addEventListener("click", () => {
    const weekKey = els.weeklyKey.value;
    if (!weekKey) return;
    delete state.rawWeekly[weekKey];
    saveState();
    loadWeeklySelection();
    renderAll();
  });

  els.clearMonthly.addEventListener("click", () => {
    const monthKey = els.monthlyKey.value;
    if (!monthKey) return;
    delete state.rawMonthly[monthKey];
    saveState();
    loadMonthlySelection();
    renderAll();
  });

  els.shopList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-shop-id]");
    if (!button) return;
    const shopId = button.dataset.shopId;
    const item = SHOP_ITEMS.find((shop) => shop.id === shopId);
    if (!item) return;
    buyReward(item);
  });

  document.querySelectorAll(".quest-list").forEach((list) => {
    list.addEventListener("change", (e) => {
      if (e.target.type === "checkbox") {
        const item = e.target.closest(".quest-item");
        if (item) item.classList.toggle("checked", e.target.checked);
      }
    });
  });
}

function updateDifficultyButtons(difficulty) {
  document.querySelectorAll(".diff-btn").forEach((btn) => {
    btn.classList.remove("active", "active-hard", "active-light");
    if (btn.dataset.diff === difficulty) {
      if (difficulty === "hard") btn.classList.add("active-hard");
      else if (difficulty === "light") btn.classList.add("active-light");
      else btn.classList.add("active");
    }
  });
}

/* ── Quest Rendering ── */
function renderQuestList(container, quests, type) {
  container.innerHTML = quests
    .map(
      (quest) => `
      <label class="quest-item">
        <input type="checkbox" name="${type}" value="${quest.id}" />
        <span class="quest-code">${quest.id}</span>
        <span class="quest-label">${escapeHtml(quest.label)}</span>
        <span class="quest-xp">+${quest.xp} XP</span>
      </label>
    `
    )
    .join("");
}

function renderShopItems() {
  els.shopList.innerHTML = SHOP_ITEMS.map(
    (item) => `
      <article class="shop-card">
        <div class="shop-item-icon">${SHOP_ICONS[item.id] || "\u{1F381}"}</div>
        <div class="shop-top">
          <span class="shop-label">${escapeHtml(item.label)}</span>
          <span class="shop-cost">${item.cost} XP</span>
        </div>
        <button class="shop-btn" data-shop-id="${item.id}">Purchase</button>
      </article>
    `
  ).join("");
}

/* ── Selection Loaders ── */
function loadDailySelection() {
  const dateKey = els.dailyDate.value;
  const ids = state.rawDaily[dateKey] || [];
  setCheckedIds(els.dailyList, ids);
}

function loadWeeklySelection() {
  const weekKey = els.weeklyKey.value;
  const ids = state.rawWeekly[weekKey] || [];
  setCheckedIds(els.weeklyList, ids);
}

function loadMonthlySelection() {
  const monthKey = els.monthlyKey.value;
  const ids = state.rawMonthly[monthKey] || [];
  setCheckedIds(els.monthlyList, ids);
}

function setCheckedIds(container, ids) {
  const set = new Set(ids);
  const checkboxes = container.querySelectorAll('input[type="checkbox"]');
  checkboxes.forEach((checkbox) => {
    checkbox.checked = set.has(checkbox.value);
    const item = checkbox.closest(".quest-item");
    if (item) item.classList.toggle("checked", checkbox.checked);
  });
}

function getCheckedIds(container) {
  return Array.from(container.querySelectorAll('input[type="checkbox"]:checked')).map(
    (checkbox) => checkbox.value
  );
}

/* ── Shop ── */
function buyReward(item) {
  const view = computeView(state);
  if (!view.shopUnlocked) {
    window.alert("Shop Locked: D6+D8 must be cleared 4+ days this week.");
    return;
  }
  if (view.availableXp < item.cost) {
    window.alert("Not enough XP.");
    return;
  }
  state.purchases.push({
    id: `buy-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    label: item.label,
    cost: item.cost,
    date: new Date().toISOString(),
  });
  saveState();
  renderAll();
}

/* ══════════════════════════════════════
   MAIN RENDER
   ══════════════════════════════════════ */

let prevStageIndex = -1;

function renderAll() {
  const view = computeView(state);
  renderCharacter(view);
  renderSummary(view);
  renderBadges(view.badges);
  renderWarnings(view.warnings);
  renderHistory(view.dailyHistory);
  renderPurchases(view.purchases);
  renderShopGate(view);
}

function renderCharacter(view) {
  const stage = getPixelStage(view.level);
  const stageIdx = PIXEL_STAGES.indexOf(stage);

  // Draw pixel art character on canvas
  drawPixelCharacter(els.charCtx, stage);

  // Update labels
  els.charClassName.textContent = stage.className;
  els.charClassName.style.color = stage.glowColor;
  els.charLevelInfo.textContent = `Lv.${view.level} — ${stage.title}`;
  els.charGlow.style.background = `radial-gradient(ellipse, ${stage.glowColor}80, transparent)`;

  // XP progress within current level
  const xpInLevel = view.earnedXp % 250;
  const pct = Math.min(100, (xpInLevel / 250) * 100);
  els.xpCurrent.textContent = `${xpInLevel} XP`;
  els.xpNext.textContent = `/ 250 XP`;
  els.xpBarFill.style.width = `${pct}%`;

  // Level-up flash effect
  if (prevStageIndex !== -1 && stageIdx > prevStageIndex) {
    els.charCanvas.style.filter = 'drop-shadow(0 0 20px #FFD700) brightness(1.5)';
    setTimeout(() => {
      els.charCanvas.style.filter = 'drop-shadow(0 4px 20px rgba(0,0,0,0.5))';
    }, 800);
  }
  prevStageIndex = stageIdx;
}

function renderSummary(view) {
  els.totalXp.textContent = formatNumber(view.earnedXp);
  els.availableXp.textContent = formatNumber(view.availableXp);
  els.level.textContent = `Lv.${view.level}`;
  els.rank.innerHTML = `<span class="rank-badge rank-${view.rank}">${view.rank}</span>`;
  els.streak.textContent = String(view.currentStreak);
  els.bestStreak.textContent = String(view.bestStreak);
}

function renderBadges(badges) {
  els.badges.innerHTML = badges
    .map((badge, i) => {
      const badgeDef = BADGES[i];
      const icon = BADGE_ICONS[badgeDef?.id] || "\u{1F3C5}";
      const stateClass = badge.unlocked ? "ok" : "no";
      const stateText = badge.unlocked ? "UNLOCKED" : "LOCKED";
      return `
        <article class="badge ${badge.unlocked ? "unlocked" : "locked"}">
          <div class="badge-icon">${icon}</div>
          <h4>${escapeHtml(badge.title)}</h4>
          <p>${escapeHtml(badge.desc)}</p>
          <div class="state ${stateClass}">${stateText}</div>
        </article>
      `;
    })
    .join("");
}

function renderWarnings(warnings) {
  if (warnings.length === 0) {
    els.warnings.innerHTML = '<li class="empty-item">No active alerts</li>';
    return;
  }
  els.warnings.innerHTML = warnings
    .map((w) => `<li class="warn-item">\u26A0\uFE0F ${escapeHtml(w)}</li>`)
    .join("");
}

function renderHistory(rows) {
  if (rows.length === 0) {
    els.historyBody.innerHTML = '<tr><td class="empty" colspan="4">No quest records yet.</td></tr>';
    return;
  }
  els.historyBody.innerHTML = rows
    .map((row) => {
      const notes = row.notes.length ? row.notes.join(", ") : "-";
      return `<tr><td>${row.date}</td><td>${row.doneCount}/9</td><td>${row.xp >= 0 ? "+" : ""}${row.xp}</td><td>${escapeHtml(notes)}</td></tr>`;
    })
    .join("");
}

function renderPurchases(purchases) {
  if (purchases.length === 0) {
    els.purchaseLog.innerHTML = '<li class="empty">No purchases yet</li>';
    return;
  }
  els.purchaseLog.innerHTML = purchases
    .slice().reverse().slice(0, 12)
    .map((p) => `<li>${toLocalDate(p.date)} - ${escapeHtml(p.label)} (${p.cost} XP)</li>`)
    .join("");
}

function renderShopGate(view) {
  if (view.shopUnlocked) {
    els.shopGate.textContent = `Shop Open: D6+D8 cleared ${view.healthDaysThisWeek} days this week`;
    els.shopGate.className = "shop-gate-msg unlocked";
  } else {
    els.shopGate.textContent = `Shop Locked: D6+D8 cleared ${view.healthDaysThisWeek}/4 days this week`;
    els.shopGate.className = "shop-gate-msg locked";
  }
}

/* ══════════════════════════════════════
   CORE COMPUTATION (unchanged logic)
   ══════════════════════════════════════ */

function computeView(currentState) {
  const difficulty = currentState.difficulty || "normal";

  const weekRawCounts = {};
  Object.entries(currentState.rawDaily).forEach(([dateKey, ids]) => {
    const set = new Set(ids || []);
    const weekKey = getIsoWeekKeyFromDate(dateKey);
    if (!weekRawCounts[weekKey]) weekRawCounts[weekKey] = { d7: 0, d8: 0 };
    if (set.has("D7")) weekRawCounts[weekKey].d7 += 1;
    if (set.has("D8")) weekRawCounts[weekKey].d8 += 1;
  });

  const sortedDates = Object.keys(currentState.rawDaily).sort();
  const dailyRows = [];
  let dailyXpTotal = 0;
  let currentStreak = 0, bestStreak = 0;
  let perfectStreak = 0, bestPerfectStreak = 0;
  let healthStreak = 0, bestHealthStreak = 0;
  let d2FailStreak = 0, d8FailStreak = 0;
  let latestD2FailStreak = 0, latestD8FailStreak = 0;
  let prevMissed = [];
  const healthByWeek = {};

  sortedDates.forEach((dateKey) => {
    const rawSet = new Set(currentState.rawDaily[dateKey] || []);
    const weekKey = getIsoWeekKeyFromDate(dateKey);
    const effectiveSet = new Set(rawSet);

    if (difficulty === "light") {
      const wc = weekRawCounts[weekKey] || { d7: 0, d8: 0 };
      if (wc.d7 >= 5) effectiveSet.add("D7");
      if (wc.d8 >= 5) effectiveSet.add("D8");
    }

    const doneCount = DAILY_IDS.filter((id) => effectiveSet.has(id)).length;
    const baseXp = DAILY_IDS.reduce((s, id) => s + (effectiveSet.has(id) ? DAILY_XP[id] : 0), 0);

    let penalty = doneCount <= 5 ? -20 : 0;
    if (difficulty === "hard") {
      if (!effectiveSet.has("D2")) penalty -= 10;
      if (!effectiveSet.has("D3")) penalty -= 10;
    }

    const recoveryXp = prevMissed.filter((id) => effectiveSet.has(id)).length * 5;

    const clear = doneCount >= 8;
    currentStreak = clear ? currentStreak + 1 : 0;
    bestStreak = Math.max(bestStreak, currentStreak);
    const streakBonus = clear && currentStreak % 7 === 0 ? 70 : 0;

    perfectStreak = doneCount === 9 ? perfectStreak + 1 : 0;
    bestPerfectStreak = Math.max(bestPerfectStreak, perfectStreak);

    if (effectiveSet.has("D6") && effectiveSet.has("D8")) {
      healthStreak += 1;
      healthByWeek[weekKey] = (healthByWeek[weekKey] || 0) + 1;
    } else {
      healthStreak = 0;
    }
    bestHealthStreak = Math.max(bestHealthStreak, healthStreak);

    d2FailStreak = rawSet.has("D2") ? 0 : d2FailStreak + 1;
    d8FailStreak = rawSet.has("D8") ? 0 : d8FailStreak + 1;
    latestD2FailStreak = d2FailStreak;
    latestD8FailStreak = d8FailStreak;

    prevMissed = DAILY_IDS.filter((id) => !effectiveSet.has(id));

    const xp = baseXp + penalty + recoveryXp + streakBonus;
    dailyXpTotal += xp;

    const notes = [];
    if (penalty < 0) notes.push(`penalty ${penalty}XP`);
    if (recoveryXp > 0) notes.push(`recovery +${recoveryXp}XP`);
    if (streakBonus > 0) notes.push("7-streak bonus +70XP");
    dailyRows.push({ date: dateKey, doneCount, xp, notes });
  });

  const sortedWeeks = Object.keys(currentState.rawWeekly).sort();
  let weeklyXpTotal = 0, w3Streak = 0, bestW3Streak = 0;
  sortedWeeks.forEach((weekKey) => {
    const set = new Set(currentState.rawWeekly[weekKey] || []);
    weeklyXpTotal += WEEKLY_IDS.reduce((s, id) => s + (set.has(id) ? WEEKLY_XP[id] : 0), 0);
    w3Streak = set.has("W3") ? w3Streak + 1 : 0;
    bestW3Streak = Math.max(bestW3Streak, w3Streak);
  });

  const sortedMonths = Object.keys(currentState.rawMonthly).sort();
  let monthlyXpTotal = 0, m3Streak = 0, bestM3Streak = 0;
  sortedMonths.forEach((monthKey) => {
    const set = new Set(currentState.rawMonthly[monthKey] || []);
    monthlyXpTotal += MONTHLY_IDS.reduce((s, id) => s + (set.has(id) ? MONTHLY_XP[id] : 0), 0);
    m3Streak = set.has("M3") ? m3Streak + 1 : 0;
    bestM3Streak = Math.max(bestM3Streak, m3Streak);
  });

  const earnedXp = dailyXpTotal + weeklyXpTotal + monthlyXpTotal;
  const spentXp = (currentState.purchases || []).reduce((s, p) => s + Number(p.cost || 0), 0);
  const availableXp = earnedXp - spentXp;
  const level = Math.floor(Math.max(0, earnedXp) / 250) + 1;
  const rank = getRank(earnedXp);

  const warnings = [];
  if (latestD2FailStreak >= 2) warnings.push("D2 2+ consecutive fails: Mandatory 90min deep work block tomorrow AM.");
  if (latestD8FailStreak >= 3) warnings.push("D8 3+ consecutive fails: Caffeine limited to 1 cup tomorrow.");

  const thisWeek = getCurrentWeekString();
  const healthDaysThisWeek = healthByWeek[thisWeek] || 0;

  return {
    earnedXp, availableXp, level, rank,
    currentStreak, bestStreak,
    warnings,
    badges: BADGES.map((b) => ({
      title: b.title, desc: b.desc,
      unlocked: {
        ironRoutine: bestPerfectStreak >= 7,
        outputEngine: bestW3Streak >= 4,
        cashShield: bestM3Streak >= 3,
        healthCore: bestHealthStreak >= 14,
      }[b.key],
    })),
    purchases: currentState.purchases || [],
    healthDaysThisWeek,
    shopUnlocked: healthDaysThisWeek >= 4,
    dailyHistory: dailyRows.slice().reverse().slice(0, 21),
  };
}

function getRank(xp) {
  if (xp >= 12000) return "S";
  if (xp >= 10000) return "A";
  if (xp >= 8000) return "B";
  if (xp >= 6000) return "C";
  return "D";
}

/* ── Utilities ── */
function formatNumber(v) { return new Intl.NumberFormat("ko-KR").format(v); }

function escapeHtml(text) {
  return String(text).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
}

function getTodayDateString() { return dateToYmd(new Date()); }

function getCurrentMonthString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function getCurrentWeekString() {
  const iso = getIsoWeek(new Date());
  return `${iso.year}-W${String(iso.week).padStart(2, "0")}`;
}

function getIsoWeekKeyFromDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return getCurrentWeekString();
  const iso = getIsoWeek(date);
  return `${iso.year}-W${String(iso.week).padStart(2, "0")}`;
}

function getIsoWeek(dateInput) {
  const d = new Date(dateInput.getTime());
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const w1 = new Date(d.getFullYear(), 0, 4);
  const week = 1 + Math.round(((d.getTime() - w1.getTime()) / 86400000 - 3 + ((w1.getDay() + 6) % 7)) / 7);
  return { year: d.getFullYear(), week };
}

function dateToYmd(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function toLocalDate(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : dateToYmd(d);
}
