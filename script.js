const STORAGE_KEY = "youchi-web2-state";

const navItems = {
  creator: [
    ["home", "홈", "요약"],
    ["channel", "내 채널", "분석"],
    ["value", "가치 분석", "가치"],
    ["offers", "제안함", "광고"],
    ["market", "마켓 등록", "매매"],
    ["my", "MY", "설정"],
  ],
  partner: [
    ["home", "홈", "요약"],
    ["ai", "인공지능 검색", "핵심"],
    ["ads", "광고 매칭", "광고"],
    ["investment", "투자 검토", "투자"],
    ["trade", "채널 매매", "매매"],
    ["saved", "관심 채널", "저장"],
    ["my", "MY", "설정"],
  ],
};

const categories = ["전체", "뷰티", "게임", "IT", "여행", "먹방", "경제"];
const formats = ["전체", "롱폼", "숏폼", "롱폼+숏폼"];
const statuses = ["전체", "진행중", "협의중", "완료"];

const state = {
  track: "creator",
  page: "home",
  homeStatus: "전체",
  saved: new Set(),
  promptHistory: [],
  lastAiQuery: "",
  lastAiResult: null,
};

const channels = [
  {
    id: "c01",
    name: "하루스킨연구소",
    category: "뷰티",
    format: "숏폼",
    subscribers: 482000,
    avgViews: 138000,
    fit: 94,
    growth: 91,
    fandom: 88,
    stability: 86,
    profit: 89,
    adPrice: 22000000,
    salePrice: 1180000000,
    tags: ["스킨케어", "20대 여성", "신뢰형 리뷰"],
    summary: "성분 설명과 사용 전후 비교 콘텐츠가 강해 기능성 화장품 캠페인에 적합합니다.",
  },
  {
    id: "c02",
    name: "개발자의 책상",
    category: "IT",
    format: "롱폼",
    subscribers: 318000,
    avgViews: 92000,
    fit: 88,
    growth: 84,
    fandom: 91,
    stability: 90,
    profit: 82,
    adPrice: 18000000,
    salePrice: 960000000,
    tags: ["생산성", "개발 도구", "B2B"],
    summary: "구독자의 구매 관여도가 높아 소프트웨어, 교육, 생산성 도구 협업에 강합니다.",
  },
  {
    id: "c03",
    name: "여행메이트",
    category: "여행",
    format: "롱폼+숏폼",
    subscribers: 612000,
    avgViews: 204000,
    fit: 86,
    growth: 79,
    fandom: 83,
    stability: 81,
    profit: 85,
    adPrice: 31000000,
    salePrice: 1460000000,
    tags: ["숙소", "항공", "지역 관광"],
    summary: "지역 체류형 영상과 숏폼 전환 콘텐츠를 함께 운영해 여행 브랜드 노출에 유리합니다.",
  },
  {
    id: "c04",
    name: "경제한잔",
    category: "경제",
    format: "롱폼",
    subscribers: 735000,
    avgViews: 188000,
    fit: 82,
    growth: 87,
    fandom: 92,
    stability: 94,
    profit: 91,
    adPrice: 34000000,
    salePrice: 2180000000,
    tags: ["재테크", "금융", "고소득 시청자"],
    summary: "장기 시청과 댓글 품질이 높아 금융, 투자 교육, 프리미엄 서비스 파트너십에 적합합니다.",
  },
  {
    id: "c05",
    name: "한입로드",
    category: "먹방",
    format: "숏폼",
    subscribers: 405000,
    avgViews: 156000,
    fit: 84,
    growth: 93,
    fandom: 80,
    stability: 78,
    profit: 79,
    adPrice: 17000000,
    salePrice: 820000000,
    tags: ["프랜차이즈", "신메뉴", "지역 맛집"],
    summary: "짧은 전환형 영상 반응이 빠르며 식음료 출시 캠페인에 즉시 활용하기 좋습니다.",
  },
  {
    id: "c06",
    name: "게임전략실",
    category: "게임",
    format: "롱폼+숏폼",
    subscribers: 558000,
    avgViews: 173000,
    fit: 90,
    growth: 89,
    fandom: 94,
    stability: 84,
    profit: 86,
    adPrice: 28000000,
    salePrice: 1320000000,
    tags: ["모바일 게임", "공략", "라이브"],
    summary: "팬덤 충성도와 반복 시청이 높아 게임 출시, 업데이트 캠페인에 강합니다.",
  },
];

const recentAds = [
  { brand: "라보나 스킨", target: "하루스킨연구소", budget: "2,200만원", status: "진행중", date: "2026.06.08" },
  { brand: "코드노트", target: "개발자의 책상", budget: "1,800만원", status: "협의중", date: "2026.06.07" },
  { brand: "트래블핏", target: "여행메이트", budget: "3,100만원", status: "완료", date: "2026.06.05" },
];

const recentInvestments = [
  { investor: "브릿지벤처스", target: "경제한잔", amount: "12억원", status: "진행중", date: "2026.06.08" },
  { investor: "넥스트미디어", target: "게임전략실", amount: "8억원", status: "협의중", date: "2026.06.06" },
  { investor: "콘텐츠그로스", target: "한입로드", amount: "5억원", status: "완료", date: "2026.06.03" },
];

const creatorOffers = [
  { brand: "라보나 스킨", campaign: "장벽 크림 숏폼 3편", price: "2,200만원", status: "진행중" },
  { brand: "아침연구소", campaign: "모닝 루틴 롱폼 협업", price: "1,600만원", status: "협의중" },
  { brand: "클린뷰티랩", campaign: "신제품 리뷰 패키지", price: "1,200만원", status: "완료" },
];

const promptSamples = [
  "예산 3천만원으로 20대 여성 스킨케어 브랜드에 맞는 숏폼 크리에이터 찾아줘",
  "성장성이 높고 팬덤 충성도가 좋은 IT 채널 투자 후보 비교해줘",
  "매매 후보 중 안정성이 높은 경제 채널만 추려줘",
  "게임 출시 캠페인에 맞는 롱폼과 숏폼 병행 채널 추천해줘",
];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (Array.isArray(saved.saved)) state.saved = new Set(saved.saved);
    if (Array.isArray(saved.promptHistory)) state.promptHistory = saved.promptHistory.slice(0, 5);
  } catch {
    state.saved = new Set();
    state.promptHistory = [];
  }
}

function persistState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      saved: Array.from(state.saved),
      promptHistory: state.promptHistory,
    }),
  );
}

function formatNumber(value) {
  return new Intl.NumberFormat("ko-KR").format(value);
}

function formatMoney(value) {
  if (value >= 100000000) return `${Math.round(value / 100000000)}억원`;
  return `${Math.round(value / 10000).toLocaleString("ko-KR")}만원`;
}

function channelCiv(channel) {
  return channel.civ ?? Math.round(channel.fit * 0.34 + channel.growth * 0.24 + channel.fandom * 0.22 + channel.stability * 0.2);
}

function channelBrandSafety(channel) {
  return channel.brandSafety ?? channel.stability;
}

function channelRoas(channel) {
  return channel.roas ?? Math.round((channel.fit * 0.7 + channel.profit * 0.9 + channel.fandom * 0.35) * 10) / 10;
}

function channelMonthlyViews(channel) {
  return channel.monthlyViews ?? Math.round(channel.avgViews * 8.7);
}

function brandFit(channel) {
  return Math.round((channel.fit + channel.growth + channelBrandSafety(channel) + channelCiv(channel)) / 4);
}

function marketScore(channel) {
  return Math.round(
    channelCiv(channel) * 0.28 +
      channel.growth * 0.22 +
      channel.fandom * 0.18 +
      channelBrandSafety(channel) * 0.17 +
      channelRoas(channel) * 0.15,
  );
}

function channelHistory(channel) {
  const seed = channel.name.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const baseCiv = channelCiv(channel);
  const baseViews = channelMonthlyViews(channel);
  return [5, 4, 3, 2, 1, 0].map((offset) => {
    const wave = ((seed + offset * 13) % 9) - 4;
    const growthFactor = (5 - offset) * channel.growth * 0.003;
    return {
      month: `${6 - offset}월`,
      civ: Math.max(40, Math.min(98, Math.round(baseCiv - offset * 1.7 + wave * 0.55))),
      fandom: Math.max(35, Math.min(98, Math.round(channel.fandom - offset * 1.15 + wave * 0.5))),
      growth: Math.max(35, Math.min(98, Math.round(channel.growth - offset * 1.35 + wave * 0.45))),
      subscribers: Math.round(channel.subscribers * (1 - offset * 0.019 + growthFactor)),
      views: Math.round(baseViews * (1 - offset * 0.024 + growthFactor)),
      fit: Math.max(35, Math.min(98, Math.round(channel.fit - offset * 1.1 + wave * 0.4))),
    };
  });
}

function sparkline(points, key, color = "var(--primary)") {
  const values = points.map((point) => point[key]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const step = values.length > 1 ? 290 / (values.length - 1) : 0;
  const pairs = values.map((value, index) => {
    const x = 14 + index * step;
    const y = 106 - ((value - min) / range) * 78;
    return { x, y, value, point: points[index] };
  });
  const coords = pairs.map((point) => `${point.x},${point.y}`).join(" ");
  return `<svg class="line-chart" viewBox="0 0 320 126" role="img" aria-label="${key} 추세">
    <polyline class="line-chart__grid" points="14,106 304,106"></polyline>
    <polyline class="line-chart__grid" points="14,67 304,67"></polyline>
    <polyline class="line-chart__grid" points="14,28 304,28"></polyline>
    <polyline class="line-chart__line" style="--line:${color}" points="${coords}"></polyline>
    ${pairs.map((item) => `<circle cx="${item.x}" cy="${item.y}" r="4"><title>${item.point.month} ${formatNumber(item.value)}</title></circle>`).join("")}
  </svg>`;
}

function scorePill(label, value) {
  return `<span class="score-pill"><b>${label}</b>${value}</span>`;
}

function scoreBoard(channel) {
  return `<div class="latest-score-board">
    ${scorePill("CIV", channelCiv(channel))}
    ${scorePill("팬덤", channel.fandom)}
    ${scorePill("성장", channel.growth)}
    ${scorePill("광고핏", channel.fit)}
    ${scorePill("안전성", channelBrandSafety(channel))}
    ${scorePill("ROAS", `${channelRoas(channel)}%`)}
  </div>`;
}

function trendCard(channel, title = "CIV / 팬덤 추세") {
  const history = channelHistory(channel);
  return `<section class="chart-card">
    <div class="section-header compact">
      <div>
        <h3>${title}</h3>
        <p>${channel.name} · 최근 6개월</p>
      </div>
    </div>
    ${sparkline(history, "civ", "var(--primary)")}
    ${sparkline(history, "fandom", "#64748b")}
    <div class="chart-legend"><span>CIV</span><span>팬덤</span></div>
  </section>`;
}

function signalBoard(channel) {
  const history = channelHistory(channel);
  const first = history[0];
  const last = history.at(-1);
  const subGrowth = ((last.subscribers / first.subscribers - 1) * 100).toFixed(1);
  const viewGrowth = ((last.views / first.views - 1) * 100).toFixed(1);
  return `<section class="section signal-board">
    <div class="section-header">
      <div>
        <p class="eyebrow">CIV 분석</p>
        <h2>${channel.name} 핵심 지표</h2>
        <p>1번 버전의 점수 진단처럼 CIV, 팬덤, 성장성, 광고 적합도, 안전성을 함께 비교합니다.</p>
      </div>
      <div class="score-ring">${channelCiv(channel)}</div>
    </div>
    ${scoreBoard(channel)}
    <div class="detail-layout">
      ${trendCard(channel)}
      <section class="chart-card">
        <div class="section-header compact">
          <div>
            <h3>구독자·월조회 추세</h3>
            <p>구독자 ${subGrowth}% · 월조회 ${viewGrowth}%</p>
          </div>
        </div>
        ${sparkline(history, "subscribers", "#2563eb")}
        ${sparkline(history, "views", "#f59e0b")}
        <div class="chart-legend"><span>구독자</span><span>월조회</span></div>
      </section>
    </div>
  </section>`;
}

function denseScoreTable(rows, mode = "ads") {
  const label = mode === "investment" ? "투자 점수" : mode === "trade" ? "마켓 점수" : "매칭 점수";
  return `<div class="dense-table-wrap">
    <table class="dense-table">
      <thead>
        <tr>
          <th>#</th><th>채널</th><th>카테고리</th><th>CIV</th><th>성장</th><th>팬덤</th><th>광고핏</th><th>안전성</th><th>ROAS</th><th>${label}</th><th>월조회</th><th>가치</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map((channel, index) => `<tr>
          <td>${index + 1}</td>
          <td><strong>${channel.name}</strong><span>${formatNumber(channel.subscribers)}명 · ${channel.format}</span></td>
          <td>${channel.category}</td>
          <td>${channelCiv(channel)}</td>
          <td>${channel.growth}</td>
          <td>${channel.fandom}</td>
          <td>${channel.fit}</td>
          <td>${channelBrandSafety(channel)}</td>
          <td>${channelRoas(channel)}%</td>
          <td><b>${mode === "trade" ? marketScore(channel) : mode === "investment" ? channel.growth : brandFit(channel)}</b></td>
          <td>${formatNumber(channelMonthlyViews(channel))}</td>
          <td>${formatMoney(channel.salePrice)}</td>
        </tr>`).join("")}
      </tbody>
    </table>
  </div>`;
}

function comparisonBoard(left = channels[0], right = channels[1]) {
  const rows = [
    ["CIV 점수", channelCiv(left), channelCiv(right), (value) => value],
    ["팬덤 점수", left.fandom, right.fandom, (value) => value],
    ["성장성", left.growth, right.growth, (value) => value],
    ["광고 적합도", left.fit, right.fit, (value) => value],
    ["브랜드 안전성", channelBrandSafety(left), channelBrandSafety(right), (value) => value],
    ["예상 ROAS", channelRoas(left), channelRoas(right), (value) => `${value}%`],
    ["예상 매매가", left.salePrice, right.salePrice, formatMoney],
  ];
  const hoverChart = (label, leftValue, rightValue, format) => {
    const high = Math.max(Number(leftValue), Number(rightValue));
    const scale = (value) => Math.max(54, (Number(value) / Math.max(high, 1)) * 100);
    const winner = Number(leftValue) === Number(rightValue) ? "동률" : Number(leftValue) > Number(rightValue) ? left.name : right.name;
    const delta = Math.abs(Number(leftValue) - Number(rightValue));
    return `<div class="comparison-hover-chart" role="tooltip">
      <div class="mini-compare-head"><strong>${label} 비교</strong><span>${winner}${winner === "동률" ? "" : ` +${format(delta)}`}</span></div>
      <div class="mini-bar-row"><span>${left.name}</span><i style="--bar:${scale(leftValue)}%"><em>${format(leftValue)}</em></i></div>
      <div class="mini-bar-row"><span>${right.name}</span><i class="alt" style="--bar:${scale(rightValue)}%"><em>${format(rightValue)}</em></i></div>
    </div>`;
  };
  return `<section class="section">
    <div class="section-header">
      <div>
        <p class="eyebrow">채널 비교</p>
        <h2>매매 후보 hover 비교</h2>
        <p>행 위에 마우스를 올리면 두 후보의 지표 차이가 막대 그래프로 표시됩니다.</p>
      </div>
    </div>
    <div class="comparison-board">
      <div class="comparison-head"><div><strong>${left.name}</strong><span>${left.category}</span></div><b>VS</b><div><strong>${right.name}</strong><span>${right.category}</span></div></div>
      ${rows.map(([label, a, b, format]) => `<div class="comparison-row" tabindex="0"><span>${label}</span><strong>${format(a)}</strong><strong>${format(b)}</strong>${hoverChart(label, a, b, format)}</div>`).join("")}
    </div>
  </section>`;
}

function $(selector) {
  return document.querySelector(selector);
}

function setHash(track, page) {
  location.hash = `/${track}/${page}`;
}

function readHash() {
  const [, track, page] = location.hash.replace("#", "").split("/");
  state.track = track === "partner" ? "partner" : "creator";
  const allowed = navItems[state.track].map(([id]) => id);
  state.page = allowed.includes(page) ? page : "home";
}

function render() {
  readHash();
  renderShell();
  renderPage();
}

function renderShell() {
  document.body.dataset.track = state.track;

  document.querySelectorAll(".track-button").forEach((button) => {
    const isActive = button.dataset.track === state.track;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  $("#sideNav").innerHTML = navItems[state.track]
    .map(
      ([id, label]) => `
        <button class="nav-link ${state.page === id ? "is-active" : ""}" data-page="${id}" type="button">
          <span>${label}</span>
        </button>
      `,
    )
    .join("");

  const trackLabel = state.track === "partner" ? "파트너" : "크리에이터";
  const current = navItems[state.track].find(([id]) => id === state.page);
  $("#breadcrumb").textContent = `${trackLabel} / ${current?.[1] || "홈"}`;
  $("#pageTitle").textContent = current?.[1] || "홈";
  $("#accountTitle").textContent = state.track === "partner" ? "파트너 콘솔" : "Glow Routine";
  $("#accountDescription").textContent =
    state.track === "partner"
      ? "광고, 투자, 채널 매매 후보를 한 화면에서 탐색하세요."
      : "광고 제안과 채널 가치 변화를 확인하세요.";
  $("#primaryAction").textContent = state.track === "partner" ? "인공지능 검색" : "새 제안 검토";
}

function renderPage() {
  const key = `${state.track}:${state.page}`;
  const pages = {
    "creator:home": creatorHomePage,
    "creator:channel": creatorChannelPage,
    "creator:value": creatorValuePage,
    "creator:offers": creatorOffersPage,
    "creator:market": creatorMarketPage,
    "creator:my": myPage,
    "partner:home": partnerHomePage,
    "partner:ai": partnerAiPage,
    "partner:ads": partnerAdsPage,
    "partner:investment": partnerInvestmentPage,
    "partner:trade": partnerTradePage,
    "partner:saved": savedPage,
    "partner:my": myPage,
  };
  $("#content").innerHTML = (pages[key] || creatorHomePage)();
  bindPageEvents();
}

function creatorHomePage() {
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">채널 현황</p>
          <h2>이번 주 채널 비즈니스 요약</h2>
          <p>광고 제안, 예상 가치, 콘텐츠 성과를 조회형으로 확인하는 크리에이터 화면입니다.</p>
        </div>
        <span class="badge primary">검토 가능 제안 2건</span>
      </div>
      <div class="grid four">
        ${metricCard("구독자", "48.2만명", "전주 대비 4.8% 증가")}
        ${metricCard("평균 조회수", "13.8만회", "최근 10개 영상 기준")}
        ${metricCard("광고 적합도", "94점", "뷰티 캠페인 기준")}
        ${metricCard("예상 채널 가치", "11.8억원", "거래 후보 산정 기준")}
      </div>
    </section>
    ${signalBoard(channels[0])}
    <section class="section">
      <div class="section-header">
        <div>
          <h2>최근 광고 제안</h2>
          <p>크리에이터가 받은 협업 제안을 상태별로 확인합니다.</p>
        </div>
      </div>
      ${listMarkup(
        creatorOffers,
        (item) => `
          <div>
            <h3>${item.brand}</h3>
            <p>${item.campaign}</p>
          </div>
          <strong>${item.price}</strong>
          <span class="badge">${item.status}</span>
          <button class="secondary-button" data-detail="offer:${item.brand}" type="button">상세</button>
        `,
      )}
    </section>
  `;
}

function creatorChannelPage() {
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">내 채널</p>
          <h2>Glow Routine 분석</h2>
          <p>뷰티 카테고리에서 브랜드 안정성과 광고 전환 가능성이 높은 채널로 분류됩니다.</p>
        </div>
      </div>
      <div class="grid three">
        ${metricCard("핵심 시청층", "20대 여성", "전체 시청자의 62%")}
        ${metricCard("주요 포맷", "숏폼", "최근 30일 반응 우수")}
        ${metricCard("브랜드 안전성", "높음", "논란 위험 낮음")}
      </div>
    </section>
    ${signalBoard(channels[0])}
    <section class="section">
      <h2>콘텐츠 성과</h2>
      ${listMarkup(
        [
          { title: "겨울 장벽 크림 리뷰", view: "18.4만회", score: "광고 전환 높음" },
          { title: "아침 스킨케어 루틴", view: "14.2만회", score: "저장률 높음" },
          { title: "성분 비교 실험", view: "11.8만회", score: "댓글 품질 높음" },
        ],
        (item) => `
          <div>
            <h3>${item.title}</h3>
            <p>${item.score}</p>
          </div>
          <strong>${item.view}</strong>
          <span class="badge primary">추천</span>
          <button class="secondary-button" type="button">분석</button>
        `,
      )}
    </section>
  `;
}

function creatorValuePage() {
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">가치 분석</p>
          <h2>채널 가치 추정</h2>
          <p>조회수 성장성, 팬덤 점수, 광고 적합도, 안정성을 기준으로 산정한 데모 결과입니다.</p>
        </div>
      </div>
      <div class="grid four">
        ${metricCard("예상 매매가", "11.8억원", "동종 채널 대비 상위권")}
        ${metricCard("팬덤 점수", "88점", "댓글과 재방문 기준")}
        ${metricCard("조회 성장성", "91점", "숏폼 성장 우수")}
        ${metricCard("수익성", "89점", "광고 단가 상승 가능")}
      </div>
    </section>
    ${signalBoard(channels[0])}
  `;
}

function creatorOffersPage() {
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h2>광고 제안함</h2>
          <p>브랜드가 보낸 협업 제안을 조회하고 검토하는 화면입니다.</p>
        </div>
      </div>
      ${listMarkup(
        creatorOffers,
        (item) => `
          <div>
            <h3>${item.brand}</h3>
            <p>${item.campaign}</p>
          </div>
          <strong>${item.price}</strong>
          <span class="badge">${item.status}</span>
          <button class="primary-button" data-detail="offer:${item.brand}" type="button">제안 보기</button>
        `,
      )}
    </section>
  `;
}

function creatorMarketPage() {
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h2>채널 마켓 등록</h2>
          <p>매매 검토를 원하는 크리에이터가 채널 정보를 등록하는 조회형 데모 화면입니다.</p>
        </div>
      </div>
      <div class="grid two">
        ${infoCard("등록 상태", "비공개 검토 중", "파트너에게 공개되기 전 운영팀 검토 단계로 표시됩니다.")}
        ${infoCard("희망 거래가", "12억원", "최근 매출과 성장성을 기준으로 한 희망 가격입니다.")}
      </div>
    </section>
  `;
}

function partnerHomePage() {
  return `
    ${aiSearchPanel("partner-home")}
    ${signalBoard(channels[1])}
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">파트너 요약</p>
          <h2>최근 광고 매칭과 투자 검토</h2>
          <p>광고와 투자를 하나의 파트너 트랙에서 상태별로 확인합니다.</p>
        </div>
        ${statusSelect()}
      </div>
      <div class="grid two">
        <div>
          <h3>최근 광고 매칭</h3>
          ${compactList(recentAds)}
        </div>
        <div>
          <h3>최근 투자 검토</h3>
          ${compactList(recentInvestments)}
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">파트너 점수표</p>
          <h2>CIV 기반 추천 후보 랭킹</h2>
          <p>광고, 투자, 매매 검토에 필요한 CIV, 팬덤, 성장성, 광고핏, 안전성, ROAS를 한 번에 비교합니다.</p>
        </div>
      </div>
      ${denseScoreTable(channels.slice(0, 6), "ads")}
    </section>
  `;
}

function partnerAiPage() {
  const result = state.lastAiResult || runAiSearch(state.lastAiQuery || promptSamples[0], false);
  return `
    ${aiSearchPanel("partner-ai", true)}
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">AI 추천 점수표</p>
          <h2>프롬프트 결과 상세 비교</h2>
          <p>검색 결과를 카드뿐 아니라 점수표로 같이 보여 광고 적합도와 투자 지표를 빠르게 비교합니다.</p>
        </div>
      </div>
      ${denseScoreTable(result.channels, result.mode)}
    </section>
    <section class="section">
      <div class="section-header">
        <div>
          <h2>최근 프롬프트</h2>
          <p>파트너가 반복적으로 쓰는 검색 조건을 저장해 다시 실행할 수 있습니다.</p>
        </div>
      </div>
      ${promptHistoryMarkup()}
    </section>
  `;
}

function partnerAdsPage() {
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">광고 매칭</p>
          <h2>브랜드 조건 기반 유튜버 추천</h2>
          <p>제품명, 예산, 카테고리, 플랫폼 유형을 입력해 광고 후보를 조회합니다.</p>
        </div>
      </div>
      ${structuredFilter("ads")}
      <div id="structuredResults" class="result-grid">
        ${channels.map((channel) => channelCard(channel, "ads")).join("")}
      </div>
    </section>
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">광고 점수표</p>
          <h2>광고 후보 세부 점수</h2>
          <p>카드에서 놓치는 CIV, 팬덤, 안전성, ROAS를 촘촘하게 비교합니다.</p>
        </div>
      </div>
      ${denseScoreTable(rankChannels("ads"), "ads")}
    </section>
  `;
}

function partnerInvestmentPage() {
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">투자 검토</p>
          <h2>성장 채널 탐색</h2>
          <p>섹터, 구독자 규모, 성장성, 플랫폼 유형을 기준으로 투자 후보를 검토합니다.</p>
        </div>
      </div>
      ${structuredFilter("investment")}
      <div id="structuredResults" class="result-grid">
        ${rankChannels("investment").map((channel) => channelCard(channel, "investment")).join("")}
      </div>
    </section>
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">투자 검토 점수표</p>
          <h2>성장성과 팬덤 기반 투자 후보 비교</h2>
          <p>성장성, 팬덤 점수, 광고 적합도, 예상 수익성을 표 형태로 검토합니다.</p>
        </div>
      </div>
      ${denseScoreTable(rankChannels("investment"), "investment")}
    </section>
  `;
}

function partnerTradePage() {
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">채널 매매</p>
          <h2>매매 후보 채널 조회</h2>
          <p>채널 유형, 카테고리, 구독자 규모를 기준으로 매매 가능 후보를 확인합니다.</p>
        </div>
      </div>
      ${structuredFilter("trade")}
      <div id="structuredResults" class="result-grid">
        ${rankChannels("trade").map((channel) => channelCard(channel, "trade")).join("")}
      </div>
    </section>
    ${comparisonBoard(rankChannels("trade")[0], rankChannels("trade")[1])}
    <section class="section">
      <div class="section-header">
        <div>
          <p class="eyebrow">매매 점수표</p>
          <h2>채널 매매 후보 상세 랭킹</h2>
          <p>예상 매매가, 안정성, 조회수 성장성, 팬덤 점수를 함께 비교합니다.</p>
        </div>
      </div>
      ${denseScoreTable(rankChannels("trade"), "trade")}
    </section>
  `;
}

function savedPage() {
  const savedChannels = channels.filter((channel) => state.saved.has(channel.id));
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h2>관심 채널</h2>
          <p>광고, 투자, 매매 검토를 위해 저장한 채널입니다.</p>
        </div>
      </div>
      ${
        savedChannels.length
          ? `<div class="result-grid">${savedChannels.map((channel) => channelCard(channel, "saved")).join("")}</div>`
          : `<div class="empty">아직 저장한 채널이 없습니다. 파트너 검색 결과에서 관심 채널을 저장하세요.</div>`
      }
    </section>
  `;
}

function myPage() {
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h2>계정 설정</h2>
          <p>데모 웹 페이지에서는 실제 로그인, 결제, 외부 API 연결을 제공하지 않습니다.</p>
        </div>
      </div>
      <div class="grid three">
        ${infoCard("데이터 방식", "브라우저 내부 데이터", "모든 화면은 정적 데이터로만 동작합니다.")}
        ${infoCard("외부 연동", "제외", "유튜브 API, DB, 결제, 실명 인증은 포함하지 않습니다.")}
        ${infoCard("배포 방식", "GitHub Pages", "정적 파일만으로 배포 가능한 구조입니다.")}
      </div>
    </section>
  `;
}

function aiSearchPanel(context, expanded = false) {
  const query =
    state.lastAiQuery ||
    "예산 3천만원으로 20대 여성 스킨케어 브랜드에 맞는 숏폼 크리에이터 찾아줘";
  const result = state.lastAiResult || runAiSearch(query, false);
  return `
    <section class="ai-panel">
      <div class="section-header">
        <div>
          <p class="eyebrow">파트너 인공지능 검색</p>
          <h2>문장으로 광고, 투자, 매매 후보를 바로 찾기</h2>
          <p>예산, 카테고리, 플랫폼 유형, 성장성, 안정성 같은 조건을 자연어로 입력하면 후보 채널을 추천합니다.</p>
        </div>
        <span class="badge accent">주요 진입점</span>
      </div>
      <div class="prompt-layout">
        <div class="prompt-box">
          <textarea id="aiPrompt" aria-label="인공지능 검색 프롬프트">${query}</textarea>
          <div class="prompt-actions">
            <button class="primary-button" id="aiSearchButton" type="button">검색 실행</button>
            <button class="secondary-button" id="aiClearButton" type="button">초기화</button>
          </div>
          <div class="chip-row" aria-label="추천 프롬프트">
            ${promptSamples
              .map((sample) => `<button class="chip" data-prompt="${escapeAttr(sample)}" type="button">${shortPrompt(sample)}</button>`)
              .join("")}
          </div>
        </div>
        <div class="prompt-hint">
          <strong>입력 예시</strong>
          <ul>
            <li>광고: 예산 2천만원, 숏폼, 뷰티, 광고 적합도 우선</li>
            <li>투자: 성장성 높은 IT 채널, 팬덤 점수 우선</li>
            <li>매매: 안정성 높은 경제 채널, 예상 매매가 비교</li>
          </ul>
        </div>
      </div>
      ${aiResultMarkup(result, expanded, context)}
    </section>
  `;
}

function aiResultMarkup(result, expanded, context) {
  const visible = expanded ? result.channels : result.channels.slice(0, 3);
  return `
    <div class="ai-summary">
      <span class="badge primary">검색 의도: ${result.intentLabel}</span>
      <span class="badge">우선 기준: ${result.priorityLabel}</span>
      <span class="badge">후보 ${result.channels.length}개</span>
      <span class="badge">조건: ${result.conditionLabel}</span>
    </div>
    <div id="aiResults" class="result-grid" data-context="${context}">
      ${visible.map((channel) => channelCard(channel, result.mode)).join("")}
    </div>
  `;
}

function runAiSearch(query, save = true) {
  const normalized = query.replace(/\s+/g, " ").trim();
  const mode = detectMode(normalized);
  const category = categories.find((item) => item !== "전체" && normalized.includes(item));
  const format = formats.find((item) => item !== "전체" && normalized.includes(item));
  const budget = extractBudget(normalized);
  const priority = detectPriority(normalized);

  let result = channels.filter((channel) => {
    const categoryMatch = !category || channel.category === category;
    const formatMatch = !format || channel.format === format || channel.format === "롱폼+숏폼";
    const budgetMatch = !budget || mode !== "ads" || channel.adPrice <= budget;
    return categoryMatch && formatMatch && budgetMatch;
  });

  if (!result.length) {
    result = channels.filter((channel) => !category || channel.category === category);
  }

  result = result
    .map((channel) => ({ ...channel, aiScore: scoreChannel(channel, mode, priority) }))
    .sort((a, b) => b.aiScore - a.aiScore);

  const output = {
    mode,
    channels: result,
    intentLabel: mode === "ads" ? "광고 매칭" : mode === "investment" ? "투자 검토" : "채널 매매",
    priorityLabel: priority.label,
    conditionLabel: [category || "전체 카테고리", format || "전체 플랫폼", budget ? `${formatMoney(budget)} 이하` : "예산 제한 없음"].join(" · "),
  };

  if (save && normalized) {
    state.lastAiQuery = normalized;
    state.lastAiResult = output;
    state.promptHistory = [normalized, ...state.promptHistory.filter((item) => item !== normalized)].slice(0, 5);
    persistState();
  }

  return output;
}

function detectMode(query) {
  if (query.includes("매매") || query.includes("인수") || query.includes("매각")) return "trade";
  if (query.includes("투자") || query.includes("성장") || query.includes("수익성")) return "investment";
  return "ads";
}

function detectPriority(query) {
  if (query.includes("성장")) return { key: "growth", label: "성장성" };
  if (query.includes("팬덤")) return { key: "fandom", label: "팬덤 점수" };
  if (query.includes("안정")) return { key: "stability", label: "채널 안정성" };
  if (query.includes("수익")) return { key: "profit", label: "예상 수익성" };
  if (query.includes("광고")) return { key: "fit", label: "광고 적합도" };
  return { key: "fit", label: "종합 적합도" };
}

function extractBudget(query) {
  const eokMatch = query.match(/(\d+)\s*억/);
  if (eokMatch) return Number(eokMatch[1]) * 100000000;
  const manMatch = query.match(/(\d+)\s*천?\s*만/);
  if (manMatch) {
    const value = Number(manMatch[1]);
    return query.includes("천") ? value * 10000000 : value * 10000;
  }
  return null;
}

function scoreChannel(channel, mode, priority) {
  const base =
    mode === "ads"
      ? channel.fit * 0.55 + channel.avgViews / 10000 + channel.fandom * 0.2
      : mode === "investment"
        ? channel.growth * 0.45 + channel.fandom * 0.25 + channel.profit * 0.3
        : channel.stability * 0.4 + channel.growth * 0.25 + channel.fandom * 0.2 + channel.profit * 0.15;
  return Math.round(base + channel[priority.key] * 0.25);
}

function structuredFilter(mode) {
  const title = mode === "ads" ? "제품명" : mode === "investment" ? "투자 테마" : "희망 채널 유형";
  const placeholder = mode === "ads" ? "예: 기능성 크림" : mode === "investment" ? "예: 고성장 숏폼 미디어" : "예: 안정형 경제 채널";
  return `
    <div class="toolbar" data-filter-mode="${mode}">
      <div class="field">
        <label>${title}</label>
        <input id="filterKeyword" type="text" placeholder="${placeholder}" />
      </div>
      <div class="field">
        <label>카테고리</label>
        <select id="filterCategory">${categories.map((item) => `<option>${item}</option>`).join("")}</select>
      </div>
      <div class="field">
        <label>플랫폼 유형</label>
        <select id="filterFormat">${formats.map((item) => `<option>${item}</option>`).join("")}</select>
      </div>
      <div class="field">
        <label>${mode === "ads" ? "광고 예산" : "구독자 규모"}</label>
        <div class="range-row">
          <input id="filterRange" type="range" min="10" max="100" value="60" />
          <input id="filterMin" type="number" value="${mode === "ads" ? "1000" : "10"}" />
          <input id="filterMax" type="number" value="${mode === "ads" ? "4000" : "100"}" />
        </div>
      </div>
      <button class="primary-button" id="structuredSearch" type="button">후보 조회</button>
    </div>
  `;
}

function filterStructured(mode) {
  const category = $("#filterCategory")?.value || "전체";
  const format = $("#filterFormat")?.value || "전체";
  const result = rankChannels(mode).filter((channel) => {
    const categoryMatch = category === "전체" || channel.category === category;
    const formatMatch = format === "전체" || channel.format === format || channel.format === "롱폼+숏폼";
    return categoryMatch && formatMatch;
  });
  $("#structuredResults").innerHTML = result.length
    ? result.map((channel) => channelCard(channel, mode)).join("")
    : `<div class="empty">조건에 맞는 후보가 없습니다. 카테고리나 플랫폼 유형을 넓혀서 다시 조회하세요.</div>`;
}

function rankChannels(mode) {
  const key = mode === "ads" ? "fit" : mode === "investment" ? "growth" : "stability";
  return [...channels].sort((a, b) => b[key] - a[key]);
}

function channelCard(channel, mode) {
  const score =
    mode === "investment" ? channel.growth : mode === "trade" ? channel.stability : mode === "saved" ? channel.fit : channel.fit;
  const saved = state.saved.has(channel.id);
  const actionLabel = mode === "investment" ? "투자 검토" : mode === "trade" ? "매매 문의" : "광고 매칭 요청";
  return `
    <article class="card creator-card">
      <div class="creator-head">
        <div style="display:flex; gap:12px; align-items:center;">
          <span class="avatar">${channel.name.slice(0, 1)}</span>
          <div>
            <h3>${channel.name}</h3>
            <p>${channel.category} · ${channel.format}</p>
          </div>
        </div>
        <span class="score">${score}</span>
      </div>
      <p>${channel.summary}</p>
      <div class="chip-row">
        ${channel.tags.map((tag) => `<span class="badge">${tag}</span>`).join("")}
      </div>
      ${scoreBoard(channel)}
      <div class="mini-trend">
        ${sparkline(channelHistory(channel), mode === "investment" ? "growth" : "civ", mode === "trade" ? "#f59e0b" : "var(--primary)")}
      </div>
      <div class="metric-list">
        <div class="metric-line"><span>CIV 점수</span><strong>${channelCiv(channel)}점</strong></div>
        <div class="metric-line"><span>평균 조회수</span><strong>${formatNumber(channel.avgViews)}회</strong></div>
        <div class="metric-line"><span>구독자 수</span><strong>${formatNumber(channel.subscribers)}명</strong></div>
        <div class="metric-line"><span>브랜드 안전성</span><strong>${channelBrandSafety(channel)}점</strong></div>
        ${mode === "investment" ? `<div class="metric-line"><span>예상 수익성</span><strong>${channel.profit}점</strong></div>` : ""}
        ${mode === "trade" ? `<div class="metric-line"><span>예상 매매가</span><strong>${formatMoney(channel.salePrice)}</strong></div>` : ""}
        ${mode !== "trade" ? `<div class="metric-line"><span>예상 광고 단가</span><strong>${formatMoney(channel.adPrice)}</strong></div>` : ""}
        <div class="metric-line"><span>팬덤 점수</span><strong>${channel.fandom}점</strong></div>
      </div>
      <div class="button-row">
        <button class="primary-button" data-request="${channel.id}:${mode}" type="button">${actionLabel}</button>
        <button class="secondary-button" data-detail="channel:${channel.id}:${mode}" type="button">상세</button>
        <button class="ghost-button" data-save="${channel.id}" type="button">${saved ? "저장 해제" : "관심 저장"}</button>
      </div>
    </article>
  `;
}

function metricCard(label, value, desc) {
  return `
    <article class="card metric-card">
      <span class="eyebrow">${label}</span>
      <strong>${value}</strong>
      <p>${desc}</p>
    </article>
  `;
}

function infoCard(title, value, desc) {
  return `
    <article class="card">
      <span class="eyebrow">${title}</span>
      <h3>${value}</h3>
      <p>${desc}</p>
    </article>
  `;
}

function listMarkup(items, renderer) {
  return `<div class="list">${items.map((item) => `<article class="list-item">${renderer(item)}</article>`).join("")}</div>`;
}

function compactList(items) {
  const filtered = state.homeStatus === "전체" ? items : items.filter((item) => item.status === state.homeStatus);
  if (!filtered.length) return `<div class="empty">선택한 상태의 항목이 없습니다.</div>`;
  return listMarkup(
    filtered,
    (item) => `
      <div>
        <h3>${item.brand || item.investor}</h3>
        <p>${item.target} · ${item.date}</p>
      </div>
      <strong>${item.budget || item.amount}</strong>
      <span class="badge">${item.status}</span>
      <button class="secondary-button" data-detail="activity:${item.target}" type="button">보기</button>
    `,
  );
}

function statusSelect() {
  return `
    <div class="field">
      <label for="homeStatus">상태 필터</label>
      <select id="homeStatus">
        ${statuses.map((status) => `<option ${state.homeStatus === status ? "selected" : ""}>${status}</option>`).join("")}
      </select>
    </div>
  `;
}

function promptHistoryMarkup() {
  if (!state.promptHistory.length) return `<div class="empty">아직 실행한 프롬프트가 없습니다.</div>`;
  return listMarkup(
    state.promptHistory.map((prompt) => ({ prompt })),
    (item) => `
      <div>
        <h3>${item.prompt}</h3>
        <p>저장된 검색 조건</p>
      </div>
      <span class="badge primary">프롬프트</span>
      <span class="badge">재실행 가능</span>
      <button class="secondary-button" data-prompt="${escapeAttr(item.prompt)}" type="button">다시 검색</button>
    `,
  );
}

function shortPrompt(prompt) {
  if (prompt.includes("예산")) return "광고 후보 찾기";
  if (prompt.includes("투자")) return "투자 후보 찾기";
  if (prompt.includes("매매")) return "매매 후보 찾기";
  return "게임 캠페인 찾기";
}

function escapeAttr(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function openDetail(token) {
  const [type, id, mode] = token.split(":");
  let html = "";
  if (type === "channel") {
    const channel = channels.find((item) => item.id === id);
    html = `
      <div class="modal-content">
        <p class="eyebrow">상세 검토</p>
        <h2 id="detailTitle">${channel.name}</h2>
        <p>${channel.summary}</p>
        <div class="grid two">
          ${metricCard("광고 적합도", `${channel.fit}점`, "브랜드 협업 기준")}
          ${metricCard("성장성", `${channel.growth}점`, "최근 성과 기준")}
          ${metricCard("팬덤 점수", `${channel.fandom}점`, "댓글과 재방문 기준")}
          ${metricCard("예상 매매가", formatMoney(channel.salePrice), "조회형 산정값")}
        </div>
        ${scoreBoard(channel)}
        <div class="detail-layout">
          ${trendCard(channel, "최근 6개월 CIV / 팬덤")}
          <section class="chart-card">
            <div class="section-header compact">
              <div>
                <h3>광고 적합도 추세</h3>
                <p>최근 콘텐츠 기준 점수 변화</p>
              </div>
            </div>
            ${sparkline(channelHistory(channel), "fit", "#f59e0b")}
            <div class="chart-legend"><span>광고 적합도</span></div>
          </section>
        </div>
        <div class="button-row" style="margin-top:16px;">
          <button class="primary-button" data-request="${channel.id}:${mode}" type="button">협업 요청 보내기</button>
          <button class="secondary-button" data-save="${channel.id}" type="button">관심 채널 저장</button>
        </div>
      </div>
    `;
  } else {
    html = `
      <div class="modal-content">
        <p class="eyebrow">진행 상세</p>
        <h2 id="detailTitle">검토 항목</h2>
        <p>실제 계약, 결제, 메시지 발송 없이 사용 흐름만 보여주는 데모 상세 화면입니다.</p>
      </div>
    `;
  }
  $("#modalBody").innerHTML = html;
  $("#detailModal").hidden = false;
}

function closeModal() {
  $("#detailModal").hidden = true;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 1800);
}

function bindPageEvents() {
  $("#sideNav").querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => setHash(state.track, button.dataset.page));
  });

  const homeStatus = $("#homeStatus");
  if (homeStatus) {
    homeStatus.addEventListener("change", () => {
      state.homeStatus = homeStatus.value;
      renderPage();
    });
  }

  const aiButton = $("#aiSearchButton");
  if (aiButton) {
    aiButton.addEventListener("click", () => {
      const prompt = $("#aiPrompt").value;
      state.lastAiResult = runAiSearch(prompt, true);
      renderPage();
      showToast("인공지능 검색 결과를 갱신했습니다.");
    });
  }

  const clearButton = $("#aiClearButton");
  if (clearButton) {
    clearButton.addEventListener("click", () => {
      state.lastAiQuery = "";
      state.lastAiResult = null;
      renderPage();
    });
  }

  document.querySelectorAll("[data-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lastAiQuery = button.dataset.prompt;
      state.lastAiResult = runAiSearch(button.dataset.prompt, true);
      if (state.track !== "partner" || state.page !== "ai") setHash("partner", "ai");
      else renderPage();
    });
  });

  const structuredSearch = $("#structuredSearch");
  if (structuredSearch) {
    structuredSearch.addEventListener("click", () => {
      const mode = document.querySelector("[data-filter-mode]")?.dataset.filterMode || "ads";
      filterStructured(mode);
      showToast("조건에 맞는 후보를 조회했습니다.");
    });
  }

  document.querySelectorAll("[data-save]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.save;
      if (state.saved.has(id)) {
        state.saved.delete(id);
        showToast("관심 채널에서 해제했습니다.");
      } else {
        state.saved.add(id);
        showToast("관심 채널에 저장했습니다.");
      }
      persistState();
      renderPage();
    });
  });

  document.querySelectorAll("[data-detail]").forEach((button) => {
    button.addEventListener("click", () => openDetail(button.dataset.detail));
  });

  document.querySelectorAll("[data-request]").forEach((button) => {
    button.addEventListener("click", () => {
      const [id, mode] = button.dataset.request.split(":");
      const channel = channels.find((item) => item.id === id);
      const label = mode === "investment" ? "투자 검토 요청" : mode === "trade" ? "매매 문의" : "광고 매칭 요청";
      showToast(`${channel.name}에 ${label}을 보낸 흐름으로 표시했습니다.`);
    });
  });
}

document.querySelectorAll(".track-button").forEach((button) => {
  button.addEventListener("click", () => setHash(button.dataset.track, "home"));
});

$("#primaryAction").addEventListener("click", () => {
  if (state.track === "partner") setHash("partner", "ai");
  else setHash("creator", "offers");
});

$("#globalSearch").addEventListener("input", (event) => {
  const value = event.target.value.trim();
  if (!value) return;
  const found = channels.find((channel) => channel.name.includes(value) || channel.category.includes(value));
  if (found && state.track === "partner") {
    state.lastAiQuery = `${value} 관련 광고 투자 매매 후보 찾아줘`;
    state.lastAiResult = runAiSearch(state.lastAiQuery, true);
  }
});

$("#modalClose").addEventListener("click", closeModal);
$("#detailModal").addEventListener("click", (event) => {
  if (event.target.id === "detailModal") closeModal();
});

window.addEventListener("hashchange", render);

loadState();
if (!location.hash) setHash("creator", "home");
else render();
