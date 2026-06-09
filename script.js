const state = {
  track: localStorage.getItem("youchi-web2-track") || "creator",
  page: "home",
  status: "전체",
  saved: JSON.parse(localStorage.getItem("youchi-web2-saved") || "[]"),
};

const navs = {
  creator: [
    ["home", "홈", "⌂"],
    ["channel", "내 채널", "◉"],
    ["value", "가치 분석", "◆"],
    ["offers", "제안함", "✉"],
    ["market", "마켓 등록", "＋"],
    ["my", "MY", "●"],
  ],
  partner: [
    ["home", "홈", "⌂"],
    ["ad", "광고 매칭", "◎"],
    ["investment", "투자 검토", "△"],
    ["trade", "채널 매매", "◇"],
    ["saved", "관심 채널", "☆"],
    ["my", "MY", "●"],
  ],
};

const creatorProfile = {
  name: "글로우 루틴",
  category: "뷰티",
  tier: "미드",
  civ: 87.4,
  subscribers: 284000,
  monthlyViews: 990522,
  fandom: 82,
  adFit: 90,
  growth: 93,
  stability: 88,
  revenue: 18400000,
};

const offers = [
  { id: "of-1", brand: "글로우랩", title: "저자극 스킨케어 세트 리뷰", fee: 3200000, status: "협의중", due: "2026.06.18" },
  { id: "of-2", brand: "퓨어보틀", title: "텀블러 데일리 루틴 숏폼", fee: 2400000, status: "진행중", due: "2026.06.21" },
  { id: "of-3", brand: "더마노트", title: "7일 장벽 크림 테스트", fee: 4800000, status: "완료", due: "2026.06.04" },
  { id: "of-4", brand: "코지웨어", title: "출근 전 10분 준비 루틴", fee: 2100000, status: "대기", due: "2026.06.27" },
];

const channels = [
  {
    id: "ch-beauty-01",
    name: "하루스킨연구소",
    owner: "한유나",
    category: "뷰티",
    tier: "미드",
    type: "개인 채널",
    format: "롱폼+숏폼",
    subscribers: 284000,
    avgViews: 110058,
    monthlyViews: 990522,
    civ: 87,
    adFit: 92,
    fandom: 82,
    growth: 93,
    growthLevel: "높음",
    stability: 88,
    viewGrowth: 86,
    risk: "낮음",
    feeMin: 5200000,
    feeMax: 11800000,
    expectedRevenue: 190000000,
    saleMin: 470000000,
    saleMax: 610000000,
    status: "협의중",
    desc: "스킨케어 비교 리뷰와 루틴형 콘텐츠에 강한 채널입니다.",
  },
  {
    id: "ch-it-01",
    name: "개발자의 책상",
    owner: "이도윤",
    category: "IT",
    tier: "마이크로",
    type: "개인 채널",
    format: "롱폼+숏폼",
    subscribers: 67000,
    avgViews: 38510,
    monthlyViews: 346590,
    civ: 77,
    adFit: 78,
    fandom: 69,
    growth: 96,
    growthLevel: "높음",
    stability: 76,
    viewGrowth: 95,
    risk: "중간",
    feeMin: 1600000,
    feeMax: 4100000,
    expectedRevenue: 72000000,
    saleMin: 130000000,
    saleMax: 200000000,
    status: "진행중",
    desc: "생산성 도구, AI 도구, 업무 자동화 콘텐츠에 적합합니다.",
  },
  {
    id: "ch-travel-01",
    name: "여행메이트",
    owner: "박소민",
    category: "여행",
    tier: "미드",
    type: "운영 대행 가능",
    format: "롱폼",
    subscribers: 342000,
    avgViews: 121241,
    monthlyViews: 1091169,
    civ: 81,
    adFit: 84,
    fandom: 78,
    growth: 82,
    growthLevel: "중간",
    stability: 91,
    viewGrowth: 81,
    risk: "낮음",
    feeMin: 6500000,
    feeMax: 13500000,
    expectedRevenue: 230000000,
    saleMin: 560000000,
    saleMax: 780000000,
    status: "완료",
    desc: "지역 관광, 숙박, 이동 서비스 협업 전환율이 높은 채널입니다.",
  },
  {
    id: "ch-finance-01",
    name: "경제한잔",
    owner: "정민재",
    category: "경제",
    tier: "매크로",
    type: "브랜드 채널",
    format: "롱폼",
    subscribers: 925000,
    avgViews: 161039,
    monthlyViews: 1449351,
    civ: 86,
    adFit: 88,
    fandom: 85,
    growth: 88,
    growthLevel: "중간",
    stability: 82,
    viewGrowth: 79,
    risk: "중간",
    feeMin: 18500000,
    feeMax: 42000000,
    expectedRevenue: 580000000,
    saleMin: 1620000000,
    saleMax: 2100000000,
    status: "진행중",
    desc: "금융, 자산관리, 생활경제 브랜드에 적합한 교육형 채널입니다.",
  },
  {
    id: "ch-food-01",
    name: "한입로드",
    owner: "문지호",
    category: "먹방",
    tier: "마이크로",
    type: "개인 채널",
    format: "숏폼",
    subscribers: 59000,
    avgViews: 41220,
    monthlyViews: 370980,
    civ: 66,
    adFit: 74,
    fandom: 64,
    growth: 98,
    growthLevel: "높음",
    stability: 73,
    viewGrowth: 89,
    risk: "중간",
    feeMin: 1300000,
    feeMax: 3300000,
    expectedRevenue: 64000000,
    saleMin: 110000000,
    saleMax: 180000000,
    status: "협의중",
    desc: "지역 맛집과 간편식 숏폼 반응이 빠르게 올라오는 채널입니다.",
  },
  {
    id: "ch-game-01",
    name: "게임전략실",
    owner: "강준호",
    category: "게임",
    tier: "메가",
    type: "브랜드 채널",
    format: "롱폼",
    subscribers: 1280000,
    avgViews: 290410,
    monthlyViews: 2613690,
    civ: 83,
    adFit: 82,
    fandom: 83,
    growth: 83,
    growthLevel: "안정",
    stability: 89,
    viewGrowth: 74,
    risk: "낮음",
    feeMin: 26000000,
    feeMax: 59000000,
    expectedRevenue: 810000000,
    saleMin: 2300000000,
    saleMax: 3100000000,
    status: "완료",
    desc: "신작 게임 리뷰와 종합 게임 예능 운영 경험이 많은 채널입니다.",
  },
];

const partnerTasks = [
  { type: "광고", title: "저자극 스킨케어 세트", channel: "하루스킨연구소", amount: 9200000, status: "협의중" },
  { type: "투자", title: "AI 생산성 도구 채널 검토", channel: "개발자의 책상", amount: 130000000, status: "진행중" },
  { type: "매매", title: "여행 채널 인수 실사", channel: "여행메이트", amount: 780000000, status: "완료" },
  { type: "광고", title: "경제 앱 브랜디드 영상", channel: "경제한잔", amount: 32000000, status: "진행중" },
];

const app = document.querySelector(".app");
const sideNav = document.querySelector("#sideNav");
const content = document.querySelector("#appContent");
const pageTitle = document.querySelector("#pageTitle");
const pageEyebrow = document.querySelector("#pageEyebrow");
const accountName = document.querySelector("#accountName");
const accountRole = document.querySelector("#accountRole");
const modal = document.querySelector("#detailModal");
const toast = document.querySelector("#toast");

function krw(value) {
  if (value >= 100000000) return `${(value / 100000000).toFixed(1)}억`;
  return `${Math.round(value / 10000).toLocaleString("ko-KR")}만원`;
}

function count(value) {
  if (value >= 10000) return `${(value / 10000).toFixed(value >= 100000 ? 1 : 0)}만`;
  return value.toLocaleString("ko-KR");
}

function feeRange(item) {
  return `${krw(item.feeMin)}~${krw(item.feeMax)}`;
}

function saleRange(item) {
  return `${krw(item.saleMin)}~${krw(item.saleMax)}`;
}

function statusClass(status) {
  if (status === "완료") return "status done";
  if (status === "협의중" || status === "대기") return "status pending";
  return "status";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function routeTo(track, page) {
  location.hash = `/${track}/${page}`;
}

function parseRoute() {
  const [, track, page] = location.hash.match(/^#\/(creator|partner)\/([a-z-]+)$/) || [];
  if (track && page) {
    state.track = track;
    state.page = page;
  } else {
    state.page = "home";
    location.replace(`#/${state.track}/home`);
  }
}

function setTrack(track) {
  state.track = track;
  localStorage.setItem("youchi-web2-track", track);
  routeTo(track, "home");
}

function renderShell() {
  app.dataset.track = state.track;
  document.querySelectorAll("[data-track-switch]").forEach((button) => {
    button.classList.toggle("active", button.dataset.trackSwitch === state.track);
  });

  sideNav.innerHTML = navs[state.track]
    .map(
      ([key, label, icon]) => `
        <a class="${state.page === key ? "active" : ""}" href="#/${state.track}/${key}">
          <span class="nav-icon">${icon}</span>
          <span>${label}</span>
        </a>
      `,
    )
    .join("");

  if (state.track === "creator") {
    accountName.textContent = creatorProfile.name;
    accountRole.textContent = "크리에이터 계정";
    pageEyebrow.textContent = "Creator Workspace";
  } else {
    accountName.textContent = "파트너 컴퍼니";
    accountRole.textContent = "파트너 계정";
    pageEyebrow.textContent = "Partner Workspace";
  }
}

function pageHead(title, desc, toolbar = "") {
  return `
    <section class="page-head">
      <div>
        <h2>${title}</h2>
        <p>${desc}</p>
      </div>
      ${toolbar ? `<div class="toolbar">${toolbar}</div>` : ""}
    </section>
  `;
}

function kpi(label, value, hint) {
  return `<article class="kpi-card"><span>${label}</span><strong>${value}</strong><em>${hint}</em></article>`;
}

function progress(label, value) {
  return `
    <div class="progress-row">
      <div><span>${label}</span><strong>${value}</strong></div>
      <span class="bar"><i style="--value:${value}%"></i></span>
    </div>
  `;
}

function metric(label, value) {
  return `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`;
}

function creatorHome() {
  pageTitle.textContent = "크리에이터 홈";
  return `
    <div class="page-stack">
      ${pageHead("내 채널의 가치와 제안 현황", "채널 가치, 광고 제안, 성장 가이드를 한 화면에서 확인합니다.")}
      <section class="kpi-grid">
        ${kpi("채널 가치 지수", creatorProfile.civ, "상위 9% 수준")}
        ${kpi("구독자", count(creatorProfile.subscribers), "최근 30일 +6,800")}
        ${kpi("월 조회수", count(creatorProfile.monthlyViews), "전월 대비 +14.1%")}
        ${kpi("예상 월 수익", krw(creatorProfile.revenue), "광고 제안 기준")}
      </section>
      <section class="grid-two">
        <article class="panel">
          <div class="panel-head"><h3>최근 광고 제안</h3><a class="ghost-button" href="#/creator/offers">전체 보기</a></div>
          <div class="list">${offers.slice(0, 3).map(offerRow).join("")}</div>
        </article>
        <article class="panel">
          <div class="panel-head"><h3>성장 개선 가이드</h3><span class="status">AI 분석</span></div>
          <div class="progress-list">
            ${progress("콘텐츠 성장성", creatorProfile.growth)}
            ${progress("조회수 안정성", creatorProfile.stability)}
            ${progress("팬덤 충성도", creatorProfile.fandom)}
            ${progress("브랜드 적합성", creatorProfile.adFit)}
          </div>
        </article>
      </section>
      <section class="grid-three">
        <article class="panel"><h3>다음 콘텐츠 제안</h3><p>비교형 리뷰와 7일 사용 후기 포맷을 정규 시리즈로 운영하세요.</p></article>
        <article class="panel"><h3>추천 업로드 시간</h3><p>수요일 20~22시, 일요일 19~21시에 초기 댓글 속도가 높습니다.</p></article>
        <article class="panel"><h3>수익화 상태</h3><p>협의중 제안 1건, 진행중 제안 1건, 완료 제안 1건이 있습니다.</p></article>
      </section>
    </div>
  `;
}

function creatorChannel() {
  pageTitle.textContent = "내 채널";
  return `
    <div class="page-stack">
      ${pageHead("채널 프로필", "등록된 채널 정보와 운영 지표를 확인합니다.")}
      <section class="grid-two">
        <article class="panel">
          <div class="panel-head"><h3>${creatorProfile.name}</h3><span class="tag">${creatorProfile.category}</span></div>
          <div class="metric-grid">
            ${metric("채널 티어", creatorProfile.tier)}
            ${metric("구독자", count(creatorProfile.subscribers))}
            ${metric("월 조회수", count(creatorProfile.monthlyViews))}
            ${metric("팬덤 점수", creatorProfile.fandom)}
          </div>
        </article>
        <article class="panel">
          <h3>채널 운영 체크리스트</h3>
          <div class="list">
            ${simpleRow("채널 인증", "완료", "done")}
            ${simpleRow("광고 제안 수신", "활성", "")}
            ${simpleRow("마켓 등록", "미등록", "pending")}
          </div>
        </article>
      </section>
    </div>
  `;
}

function creatorValue() {
  pageTitle.textContent = "가치 분석";
  return `
    <div class="page-stack">
      ${pageHead("CIV 가치 분석", "조회수와 구독자 수만이 아니라 콘텐츠 품질, 성장성, 팬덤, 브랜드 적합성을 함께 봅니다.")}
      <section class="grid-two">
        <article class="panel">
          <div class="panel-head"><h3>종합 점수</h3><strong class="status">${creatorProfile.civ}</strong></div>
          <div class="progress-list">
            ${progress("성장성", creatorProfile.growth)}
            ${progress("안정성", creatorProfile.stability)}
            ${progress("팬덤 충성도", creatorProfile.fandom)}
            ${progress("브랜드 적합성", creatorProfile.adFit)}
          </div>
        </article>
        <article class="panel">
          <h3>개선 우선순위</h3>
          <div class="list">
            ${textRow("썸네일", "제품명보다 결과 중심 표현을 우선 배치하세요.")}
            ${textRow("콘텐츠", "민감성 피부, 성분 비교, 블라인드 테스트를 시리즈화하세요.")}
            ${textRow("업로드", "업로드 시간을 주 2회 고정해 초기 반응을 모으세요.")}
          </div>
        </article>
      </section>
    </div>
  `;
}

function creatorOffers() {
  pageTitle.textContent = "제안함";
  const toolbar = `
    <select id="offerStatus">
      <option>전체</option><option>진행중</option><option>협의중</option><option>완료</option><option>대기</option>
    </select>
  `;
  return `
    <div class="page-stack">
      ${pageHead("광고 제안 현황", "파트너가 보낸 제안과 진행 상태를 확인합니다.", toolbar)}
      <section class="panel"><div class="list" id="offerList"></div></section>
    </div>
  `;
}

function creatorMarket() {
  pageTitle.textContent = "마켓 등록";
  return `
    <div class="page-stack">
      ${pageHead("채널 마켓 등록", "채널 판매 또는 투자 관심 등록을 위한 기본 정보를 관리합니다.")}
      <section class="grid-two">
        <form class="panel form-grid">
          <label>희망 형태<select><option>투자 제안 받기</option><option>채널 매매 검토</option><option>광고 제안 확대</option></select></label>
          <label>희망 금액<input value="5억원 이상" /></label>
          <label>운영 조건<textarea>브랜드 안정성을 해치지 않는 범위에서 공동 운영 검토 가능</textarea></label>
          <button class="primary-button" type="button" data-demo-action="market-save">등록 정보 저장</button>
        </form>
        <article class="panel">
          <h3>파트너에게 보이는 주요 정보</h3>
          <div class="metric-grid">
            ${metric("CIV", creatorProfile.civ)}
            ${metric("구독자", count(creatorProfile.subscribers))}
            ${metric("팬덤 점수", creatorProfile.fandom)}
            ${metric("브랜드 적합성", `${creatorProfile.adFit}%`)}
          </div>
        </article>
      </section>
    </div>
  `;
}

function creatorMy() {
  pageTitle.textContent = "MY";
  return `
    <div class="page-stack">
      ${pageHead("계정 및 정산", "계정 정보, 결제 정보, 정산 예정 금액을 확인합니다.")}
      <section class="grid-three">
        <article class="panel"><h3>계정 정보</h3><p>글로우 루틴 · 크리에이터 계정</p></article>
        <article class="panel"><h3>정산 예정</h3><p>${krw(8450000)} · 다음 정산일 2026.07.05</p></article>
        <article class="panel"><h3>알림</h3><p>신규 광고 제안 2건, 마켓 관심 4건</p></article>
      </section>
    </div>
  `;
}

function partnerHome() {
  pageTitle.textContent = "파트너 홈";
  const filtered = filteredPartnerTasks();
  const toolbar = statusSelect("partnerStatus");
  return `
    <div class="page-stack">
      ${pageHead("광고와 투자를 한 워크스페이스에서 관리", "파트너는 광고 매칭, 투자 검토, 채널 매매를 하나의 기준으로 조회합니다.", toolbar)}
      <section class="kpi-grid">
        ${kpi("진행 작업", filtered.length, `필터: ${state.status}`)}
        ${kpi("평균 광고 적합도", "83%", "추천 후보 기준")}
        ${kpi("평균 성장성", "90", "투자 후보 기준")}
        ${kpi("관심 채널", state.saved.length, "로컬 저장")}
      </section>
      <section class="grid-two">
        <article class="panel">
          <div class="panel-head"><h3>최근 광고 매칭</h3><a class="ghost-button" href="#/partner/ad">광고 화면</a></div>
          <div class="list">${filtered.filter((task) => task.type === "광고").map(taskRow).join("") || emptyMini("광고 매칭 작업이 없습니다.")}</div>
        </article>
        <article class="panel">
          <div class="panel-head"><h3>최근 투자 검토</h3><a class="ghost-button" href="#/partner/investment">투자 화면</a></div>
          <div class="list">${filtered.filter((task) => task.type === "투자").map(taskRow).join("") || emptyMini("투자 검토 작업이 없습니다.")}</div>
        </article>
      </section>
      <section class="panel">
        <div class="panel-head"><h3>전체 진행 현황</h3><span class="status">${filtered.length}건</span></div>
        <div class="table">
          <div class="table-row table-head"><span>작업명</span><span>유형</span><span>채널</span><span>금액</span><span>상태</span></div>
          ${filtered.map(taskTableRow).join("")}
        </div>
      </section>
    </div>
  `;
}

function partnerAd() {
  pageTitle.textContent = "광고 매칭";
  return `
    <div class="page-stack">
      ${pageHead("제품 조건 기반 유튜버 추천", "제품명, 예산, 카테고리, 플랫폼 유형을 입력해 적합한 채널을 조회합니다.")}
      <section class="filter-layout">
        <form class="panel form-grid filter-panel">
          <label>제품명<input id="adProduct" value="저자극 스킨케어 세트" /></label>
          <label>광고 예산 범위<input id="adBudget" type="range" min="100" max="7000" step="100" value="2800" /><input id="adBudgetText" value="2,800만원" /></label>
          <label>원하는 유튜버 카테고리${categorySelect("adCategory", "뷰티")}</label>
          <label>플랫폼 유형${formatSelect("adFormat", "롱폼+숏폼")}</label>
          <button class="primary-button" type="button" data-run-search="ad">추천 조회</button>
        </form>
        <section class="panel">
          <div class="result-head"><h3>추천 결과</h3><span class="status" id="resultCount"></span></div>
          <div class="card-list" id="resultList"></div>
        </section>
      </section>
    </div>
  `;
}

function partnerInvestment() {
  pageTitle.textContent = "투자 검토";
  return `
    <div class="page-stack">
      ${pageHead("성장 가능성이 높은 채널 탐색", "섹터, 구독자 규모, 성장성, 플랫폼 유형을 기준으로 투자 검토 대상을 찾습니다.")}
      <section class="filter-layout">
        <form class="panel form-grid filter-panel">
          <label>원하는 섹터${categorySelect("investmentSector", "뷰티")}</label>
          <label>구독자 규모${tierSelect("investmentTier")}</label>
          <label>성장성<select id="investmentGrowth"><option>전체</option><option>높음</option><option>중간</option><option>안정</option></select></label>
          <label>플랫폼 유형${formatSelect("investmentFormat", "전체")}</label>
          <button class="primary-button" type="button" data-run-search="investment">투자 대상 조회</button>
        </form>
        <section class="panel">
          <div class="result-head"><h3>투자 검토 후보</h3><span class="status" id="resultCount"></span></div>
          <div class="card-list" id="resultList"></div>
        </section>
      </section>
    </div>
  `;
}

function partnerTrade() {
  pageTitle.textContent = "채널 매매";
  return `
    <div class="page-stack">
      ${pageHead("매매 후보 채널 조회", "채널 유형, 카테고리, 구독자 규모 기반으로 인수 검토 후보를 조회합니다.")}
      <section class="filter-layout">
        <form class="panel form-grid filter-panel">
          <label>채널 유형<select id="tradeType"><option>전체</option><option>개인 채널</option><option>브랜드 채널</option><option>운영 대행 가능</option></select></label>
          <label>카테고리${categorySelect("tradeCategory", "전체")}</label>
          <label>구독자 규모${tierSelect("tradeTier")}</label>
          <button class="primary-button" type="button" data-run-search="trade">매매 후보 조회</button>
        </form>
        <section class="panel">
          <div class="result-head"><h3>매매 후보 채널</h3><span class="status" id="resultCount"></span></div>
          <div class="card-list" id="resultList"></div>
        </section>
      </section>
    </div>
  `;
}

function partnerSaved() {
  pageTitle.textContent = "관심 채널";
  const savedChannels = channels.filter((channel) => state.saved.includes(channel.id));
  return `
    <div class="page-stack">
      ${pageHead("관심 채널", "광고, 투자, 매매 검토를 위해 저장한 채널입니다.")}
      <section class="panel">
        <div class="card-list">
          ${savedChannels.map((item) => channelCard(item, "saved")).join("") || emptyBlock("저장된 관심 채널이 없습니다.")}
        </div>
      </section>
    </div>
  `;
}

function partnerMy() {
  pageTitle.textContent = "MY";
  return `
    <div class="page-stack">
      ${pageHead("파트너 계정", "광고, 투자, 매매 검토 권한과 알림을 관리합니다.")}
      <section class="grid-three">
        <article class="panel"><h3>계정 정보</h3><p>파트너 컴퍼니 · 브랜드/투자사 계정</p></article>
        <article class="panel"><h3>관심 채널</h3><p>${state.saved.length}개 채널 저장됨</p></article>
        <article class="panel"><h3>알림</h3><p>협의중 광고 1건, 투자 검토 1건</p></article>
      </section>
    </div>
  `;
}

function statusSelect(id) {
  return `
    <select id="${id}" aria-label="상태 필터">
      ${["전체", "진행중", "협의중", "완료"].map((item) => `<option ${state.status === item ? "selected" : ""}>${item}</option>`).join("")}
    </select>
  `;
}

function categorySelect(id, selected) {
  return `<select id="${id}">${["전체", "뷰티", "게임", "IT", "여행", "먹방", "경제"].map((item) => `<option ${selected === item ? "selected" : ""}>${item}</option>`).join("")}</select>`;
}

function tierSelect(id) {
  return `<select id="${id}"><option>전체</option><option>마이크로</option><option>미드</option><option>매크로</option><option>메가</option></select>`;
}

function formatSelect(id, selected) {
  return `<select id="${id}">${["전체", "롱폼", "숏폼", "롱폼+숏폼"].map((item) => `<option ${selected === item ? "selected" : ""}>${item}</option>`).join("")}</select>`;
}

function offerRow(offer) {
  return `
    <div class="row-item">
      <div><strong>${offer.brand}</strong><p>${offer.title} · 마감 ${offer.due}</p></div>
      <div><span class="${statusClass(offer.status)}">${offer.status}</span><p>${krw(offer.fee)}</p></div>
    </div>
  `;
}

function simpleRow(label, value, status = "") {
  return `<div class="row-item"><strong>${label}</strong><span class="${statusClass(status === "done" ? "완료" : status === "pending" ? "대기" : "진행중")}">${value}</span></div>`;
}

function textRow(label, text) {
  return `<div class="row-item"><div><strong>${label}</strong><p>${text}</p></div></div>`;
}

function taskRow(task) {
  return `
    <div class="row-item">
      <div><strong>${task.title}</strong><p>${task.channel} · ${task.type}</p></div>
      <div><span class="${statusClass(task.status)}">${task.status}</span><p>${krw(task.amount)}</p></div>
    </div>
  `;
}

function taskTableRow(task) {
  return `<div class="table-row"><strong>${task.title}</strong><span>${task.type}</span><span>${task.channel}</span><span>${krw(task.amount)}</span><span class="${statusClass(task.status)}">${task.status}</span></div>`;
}

function emptyMini(text) {
  return `<div class="row-item"><p>${text}</p></div>`;
}

function emptyBlock(text) {
  return `<div class="empty-state"><p>${text}</p></div>`;
}

function filteredPartnerTasks() {
  if (state.status === "전체") return partnerTasks;
  return partnerTasks.filter((task) => task.status === state.status);
}

function getAdResults() {
  const category = document.querySelector("#adCategory")?.value || "전체";
  const format = document.querySelector("#adFormat")?.value || "전체";
  return channels
    .filter((item) => category === "전체" || item.category === category)
    .filter((item) => format === "전체" || item.format.includes(format))
    .sort((a, b) => b.adFit - a.adFit);
}

function getInvestmentResults() {
  const sector = document.querySelector("#investmentSector")?.value || "전체";
  const tier = document.querySelector("#investmentTier")?.value || "전체";
  const growth = document.querySelector("#investmentGrowth")?.value || "전체";
  const format = document.querySelector("#investmentFormat")?.value || "전체";
  return channels
    .filter((item) => sector === "전체" || item.category === sector)
    .filter((item) => tier === "전체" || item.tier === tier)
    .filter((item) => growth === "전체" || item.growthLevel === growth)
    .filter((item) => format === "전체" || item.format.includes(format))
    .sort((a, b) => b.growth - a.growth);
}

function getTradeResults() {
  const type = document.querySelector("#tradeType")?.value || "전체";
  const category = document.querySelector("#tradeCategory")?.value || "전체";
  const tier = document.querySelector("#tradeTier")?.value || "전체";
  return channels
    .filter((item) => type === "전체" || item.type === type)
    .filter((item) => category === "전체" || item.category === category)
    .filter((item) => tier === "전체" || item.tier === tier)
    .sort((a, b) => b.stability - a.stability);
}

function channelCard(item, mode) {
  return `
    <article class="data-card">
      <div class="data-card__head">
        <div>
          <h4>${item.name}</h4>
          <div class="chip-row">
            <span class="tag">${item.category}</span>
            <span class="tag">${item.tier}</span>
            <span class="tag">${item.format}</span>
          </div>
        </div>
        <span class="${statusClass(item.status)}">${item.status}</span>
      </div>
      <p>${item.desc}</p>
      <div class="metric-grid">${cardMetrics(item, mode)}</div>
      <div class="button-row">
        <button class="primary-button" type="button" data-request="${mode}" data-channel="${item.id}">${requestLabel(mode)}</button>
        <button class="ghost-button" type="button" data-detail="${item.id}" data-mode="${mode}">상세 보기</button>
        <button class="ghost-button" type="button" data-save="${item.id}">${state.saved.includes(item.id) ? "저장됨" : "관심 저장"}</button>
      </div>
    </article>
  `;
}

function cardMetrics(item, mode) {
  if (mode === "ad") {
    return [
      metric("평균 조회수", count(item.avgViews)),
      metric("구독자 수", count(item.subscribers)),
      metric("광고 적합도", `${item.adFit}%`),
      metric("예상 광고 단가", feeRange(item)),
    ].join("");
  }
  if (mode === "investment") {
    return [
      metric("성장성", item.growth),
      metric("팬덤 점수", item.fandom),
      metric("광고 적합도", `${item.adFit}%`),
      metric("예상 수익성", krw(item.expectedRevenue)),
    ].join("");
  }
  return [
    metric("예상 매매가", saleRange(item)),
    metric("채널 안정성", item.stability),
    metric("조회수 성장성", item.viewGrowth),
    metric("팬덤 점수", item.fandom),
  ].join("");
}

function requestLabel(mode) {
  if (mode === "ad") return "광고 매칭 요청";
  if (mode === "investment") return "투자 검토 등록";
  if (mode === "trade") return "매매 검토 요청";
  return "작업 요청";
}

function renderResults(mode) {
  const list = mode === "ad" ? getAdResults() : mode === "investment" ? getInvestmentResults() : getTradeResults();
  document.querySelector("#resultCount").textContent = `${list.length}건`;
  document.querySelector("#resultList").innerHTML = list.map((item) => channelCard(item, mode)).join("") || emptyBlock("조건에 맞는 채널이 없습니다.");
}

function openChannelDetail(id, mode) {
  const item = channels.find((channel) => channel.id === id);
  if (!item) return;
  document.querySelector("#modalEyebrow").textContent = requestLabel(mode);
  document.querySelector("#modalTitle").textContent = item.name;
  document.querySelector("#modalBody").innerHTML = `
    <div class="page-stack">
      <p>${item.desc}</p>
      <div class="metric-grid">${cardMetrics(item, mode)}</div>
      <section class="panel" style="box-shadow:none">
        <h3>검토 메모</h3>
        <p>위험도는 ${item.risk}이며, ${item.category} 카테고리에서 ${item.growthLevel} 성장성을 보입니다. 파트너 조건에 따라 광고, 투자, 매매 검토로 확장할 수 있습니다.</p>
      </section>
      <div class="button-row">
        <button class="primary-button" type="button" data-request="${mode}" data-channel="${item.id}">${requestLabel(mode)}</button>
        <button class="ghost-button" type="button" data-save="${item.id}">관심 저장</button>
      </div>
    </div>
  `;
  modal.showModal();
}

function renderPage() {
  parseRoute();
  renderShell();
  const pageMap = {
    creator: {
      home: creatorHome,
      channel: creatorChannel,
      value: creatorValue,
      offers: creatorOffers,
      market: creatorMarket,
      my: creatorMy,
    },
    partner: {
      home: partnerHome,
      ad: partnerAd,
      investment: partnerInvestment,
      trade: partnerTrade,
      saved: partnerSaved,
      my: partnerMy,
    },
  };
  const renderer = pageMap[state.track][state.page] || pageMap[state.track].home;
  content.innerHTML = renderer();
  content.focus({ preventScroll: true });
  bindPage();
}

function bindPage() {
  document.querySelector("#partnerStatus")?.addEventListener("change", (event) => {
    state.status = event.target.value;
    renderPage();
  });

  document.querySelector("#offerStatus")?.addEventListener("change", (event) => {
    const selected = event.target.value;
    const list = selected === "전체" ? offers : offers.filter((offer) => offer.status === selected);
    document.querySelector("#offerList").innerHTML = list.map(offerRow).join("") || emptyBlock("조건에 맞는 제안이 없습니다.");
  });
  if (document.querySelector("#offerList")) {
    document.querySelector("#offerList").innerHTML = offers.map(offerRow).join("");
  }

  const budget = document.querySelector("#adBudget");
  budget?.addEventListener("input", () => {
    document.querySelector("#adBudgetText").value = `${Number(budget.value).toLocaleString("ko-KR")}만원`;
  });

  document.querySelectorAll("[data-run-search]").forEach((button) => {
    button.addEventListener("click", () => {
      renderResults(button.dataset.runSearch);
      showToast("조건에 맞는 채널을 다시 조회했습니다.");
    });
  });

  if (state.page === "ad") renderResults("ad");
  if (state.page === "investment") renderResults("investment");
  if (state.page === "trade") renderResults("trade");
}

document.querySelectorAll("[data-track-switch]").forEach((button) => {
  button.addEventListener("click", () => setTrack(button.dataset.trackSwitch));
});

document.querySelector("[data-mobile-menu]").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

document.querySelector("[data-open-search]").addEventListener("click", () => {
  if (state.track === "partner") routeTo("partner", "ad");
  else routeTo("creator", "channel");
});

document.querySelector("[data-open-action]").addEventListener("click", () => {
  if (state.track === "partner") routeTo("partner", "investment");
  else routeTo("creator", "market");
});

document.querySelector("[data-close-modal]").addEventListener("click", () => modal.close());

document.addEventListener("click", (event) => {
  const detail = event.target.closest("[data-detail]");
  if (detail) {
    openChannelDetail(detail.dataset.detail, detail.dataset.mode);
    return;
  }

  const save = event.target.closest("[data-save]");
  if (save) {
    const id = save.dataset.save;
    state.saved = state.saved.includes(id) ? state.saved.filter((item) => item !== id) : [...state.saved, id];
    localStorage.setItem("youchi-web2-saved", JSON.stringify(state.saved));
    showToast(state.saved.includes(id) ? "관심 채널에 저장했습니다." : "관심 채널에서 제거했습니다.");
    renderPage();
    return;
  }

  const request = event.target.closest("[data-request]");
  if (request) {
    const channel = channels.find((item) => item.id === request.dataset.channel);
    const label = requestLabel(request.dataset.request);
    showToast(`${channel?.name || "선택 채널"}에 ${label}을 보냈습니다.`);
    return;
  }

  const demo = event.target.closest("[data-demo-action]");
  if (demo) {
    showToast("입력 내용이 저장된 것처럼 처리했습니다.");
  }
});

window.addEventListener("hashchange", renderPage);
renderPage();
