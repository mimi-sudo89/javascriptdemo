// ==================== LIBRARIES METADATA DEFINITIONS ====================
const libraries = [
  // 1. Chart.js
  {
    id: "chartjs",
    name: "Chart.js",
    category: "Data Visualization",
    description: "간단하고 유연한 디자이너 및 개발자용 JavaScript 차트입니다. HTML5 Canvas 요소를 활용하여 다양한 반응형 차트를 손쉽게 그릴 수 있습니다.",
    license: "MIT",
    usecase: "통계 대시보드, 리포트 시각화",
    homepage: "https://www.chartjs.org/",
    html: `<div style="width: 100%; max-width: 500px; margin: auto;">
  <canvas id="chartjs-demo-canvas"></canvas>
</div>`,
    code: `// Chart.js 데모 초기화
const ctx = document.getElementById('chartjs-demo-canvas').getContext('2d');
const myChart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    datasets: [{
      label: '# of Votes',
      data: [12, 19, 3, 5, 2, 3],
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)'
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)'
      ],
      borderWidth: 1
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: { beginAtZero: true }
    }
  }
});`
  },
  // 2. ApexCharts
  {
    id: "apexcharts",
    name: "ApexCharts",
    category: "Data Visualization",
    description: "모던하고 미려한 디자인의 SVG 기반 인터랙티브 차트 라이브러리입니다. 실시간 데이터 줌, 툴팁, 커스텀 그라데이션 등을 제공하여 직관적인 통계를 제공합니다.",
    license: "MIT",
    usecase: "고급 주식 차트, 그라데이션 분석 그래프",
    homepage: "https://apexcharts.com/",
    html: `<div id="apex-demo-chart" style="width: 100%; height: 350px;"></div>`,
    code: `// ApexCharts 데모 초기화
const options = {
  series: [{
    name: '방문자 수',
    data: [31, 40, 28, 51, 42, 109, 100]
  }, {
    name: '신규 가입자 수',
    data: [11, 32, 45, 32, 34, 52, 41]
  }],
  chart: {
    height: 350,
    type: 'area',
    foreColor: 'var(--text-muted)',
    toolbar: { show: false }
  },
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth' },
  xaxis: {
    categories: ["월", "화", "수", "목", "금", "토", "일"]
  },
  tooltip: { x: { format: 'dd/MM/yy HH:mm' } },
  theme: { mode: document.documentElement.getAttribute('data-theme') || 'dark' }
};

const chart = new ApexCharts(document.querySelector("#apex-demo-chart"), options);
chart.render();`
  },
  // 3. Vis.js Network
  {
    id: "visjs",
    name: "Vis.js Network",
    category: "Data Visualization",
    description: "노드와 엣지로 이루어진 네트워크 형태의 다이나믹 데이터를 웹브라우저상에 시각화해 주는 강력한 Canvas 라이브러리입니다. 물리 법칙 엔진이 내장되어 노드 이동이 부드럽습니다.",
    license: "Apache 2.0 / MIT",
    usecase: "관계도 맵, 조직도 시각화, 소셜 네트워크 맵",
    homepage: "https://visjs.org/",
    html: `<div id="vis-demo-network" style="width: 100%; height: 350px; border: 1px solid var(--panel-border); border-radius: 8px; background-color: rgba(0,0,0,0.2);"></div>`,
    code: `// Vis.js Network 데모 초기화
const container = document.getElementById("vis-demo-network");
const data = {
  nodes: new vis.DataSet([
    { id: 1, label: "중앙 서버", color: "#6366f1" },
    { id: 2, label: "클라이언트 A", color: "#00f2fe" },
    { id: 3, label: "클라이언트 B", color: "#00f2fe" },
    { id: 4, label: "데이터베이스", color: "#ec4899" },
    { id: 5, label: "백업 스토리지", color: "#10b981" }
  ]),
  edges: new vis.DataSet([
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 1, to: 4 },
    { from: 4, to: 5 }
  ])
};

const options = {
  physics: { stabilization: true },
  nodes: { font: { color: 'var(--text-color)' } }
};

const network = new vis.Network(container, data, options);`
  },
  // 4. Swiper.js
  {
    id: "swiper",
    name: "Swiper.js",
    category: "UI Components",
    description: "모바일 터치 슬라이드에 최적화된 가장 현대적인 캐러셀(슬라이더) 라이브러리입니다. 하드웨어 가속 3D Transitions을 지원해 극도로 부드러운 슬라이드를 보장합니다.",
    license: "MIT",
    usecase: "이미지 배너 슬라이더, 제품 소개 캐러셀",
    homepage: "https://swiperjs.com/",
    html: `<!-- Swiper -->
<div class="swiper swiper-demo-container" style="width: 100%; max-width: 450px; height: 280px; border-radius: 12px; overflow: hidden;">
  <div class="swiper-wrapper">
    <div class="swiper-slide" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.5rem;">Slide 1</div>
    <div class="swiper-slide" style="background: linear-gradient(135deg, #2af598 0%, #009efd 100%); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.5rem;">Slide 2</div>
    <div class="swiper-slide" style="background: linear-gradient(135deg, #ff0844 0%, #ffb199 100%); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.5rem;">Slide 3</div>
  </div>
  <!-- Add Pagination -->
  <div class="swiper-pagination"></div>
  <!-- Add Navigation -->
  <div class="swiper-button-next" style="color: white;"></div>
  <div class="swiper-button-prev" style="color: white;"></div>
</div>`,
    code: `// Swiper 데모 초기화
const mySwiper = new Swiper('.swiper-demo-container', {
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  }
});`
  },
  // 5. SortableJS
  {
    id: "sortablejs",
    name: "SortableJS",
    category: "UI Components",
    description: "터치 디바이스를 완벽하게 지원하는 드래그 앤 드롭 정렬 라이브러리입니다. jQuery와 같은 큰 외부 프레임워크 의존성 없이 순수 자바스크립트로 가볍게 동작합니다.",
    license: "MIT",
    usecase: "칸반 보드, 할 일 목록 순서 재정렬",
    homepage: "https://sortablejs.github.io/Sortable/",
    html: `<div style="width: 100%; max-width: 320px;">
  <p style="font-size: 0.85rem; margin-bottom: 10px; color: var(--text-muted);">드래그하여 항목을 재정렬해 보세요:</p>
  <ul id="sortable-list" class="sortable-list-group" style="list-style: none; padding: 0;">
    <li class="sortable-item" style="padding: 12px; margin-bottom: 8px; background: var(--hover-bg); border: 1px solid var(--panel-border); border-radius: 6px; cursor: grab; display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-grip-vertical text-muted"></i> 🎯 기획안 작성하기</li>
    <li class="sortable-item" style="padding: 12px; margin-bottom: 8px; background: var(--hover-bg); border: 1px solid var(--panel-border); border-radius: 6px; cursor: grab; display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-grip-vertical text-muted"></i> 💻 UI 디자인 피드백</li>
    <li class="sortable-item" style="padding: 12px; margin-bottom: 8px; background: var(--hover-bg); border: 1px solid var(--panel-border); border-radius: 6px; cursor: grab; display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-grip-vertical text-muted"></i> 🛠️ 핵심 라이브러리 개발</li>
    <li class="sortable-item" style="padding: 12px; margin-bottom: 8px; background: var(--hover-bg); border: 1px solid var(--panel-border); border-radius: 6px; cursor: grab; display: flex; align-items: center; gap: 10px;"><i class="fa-solid fa-grip-vertical text-muted"></i> 🚀 최종 베타 배포</li>
  </ul>
</div>`,
    code: `// SortableJS 데모 초기화
const el = document.getElementById('sortable-list');
const sortable = Sortable.create(el, {
  animation: 150,
  ghostClass: 'blue-background-class',
  onEnd: function (evt) {
    console.log('재정렬 완료:', evt.oldIndex, '->', evt.newIndex);
  }
});`
  },
  // 6. Flatpickr
  {
    id: "flatpickr",
    name: "Flatpickr",
    category: "UI Components",
    description: "의존성이 없고 성능이 매우 뛰어나며, CSS 커스텀 스타일이 손쉬운 날짜 및 시간 선택기(Date Picker)입니다. 모바일 기기의 네이티브 데이트 피커 자동 감지도 지원합니다.",
    license: "MIT",
    usecase: "항공권 예약 날짜 지정, 캘린더 일정 작성",
    homepage: "https://flatpickr.js.org/",
    html: `<div style="width: 100%; max-width: 300px; display:flex; flex-direction:column; gap: 12px;">
  <label for="flatpickr-demo" style="font-size: 0.85rem; color: var(--text-muted);">날짜 범위를 선택하세요:</label>
  <input type="text" id="flatpickr-demo" placeholder="날짜 선택" style="padding: 10px; border-radius: 6px; border: 1px solid var(--panel-border); background: var(--input-bg); color: var(--text-color); outline:none;">
</div>`,
    code: `// Flatpickr 데모 초기화
flatpickr("#flatpickr-demo", {
  mode: "range",
  minDate: "today",
  dateFormat: "Y-m-d",
  theme: "dark" // index.html에 링크된 css에 영향
});`
  },
  // 7. Choices.js
  {
    id: "choices",
    name: "Choices.js",
    category: "UI Components",
    description: "기본 <select> 박스와 input 창을 훨씬 매끄럽고 고급스럽게 대체해 주는 셀렉트박스 유틸리티입니다. 다중 태깅 검색 기능이 매우 직관적입니다.",
    license: "MIT",
    usecase: "다중 태그 검색, 국가/지역 다중 선택 필터",
    homepage: "https://choices-js.github.io/Choices/",
    html: `<div style="width: 100%; max-width: 320px;">
  <label for="choices-demo" style="font-size: 0.85rem; color: var(--text-muted); display:block; margin-bottom:8px;">선호하는 기술 태그 선택:</label>
  <select id="choices-demo" multiple>
    <option value="HTML">HTML</option>
    <option value="CSS">CSS</option>
    <option value="JavaScript" selected>JavaScript</option>
    <option value="React">React</option>
    <option value="Vue">Vue</option>
    <option value="Next.js" selected>Next.js</option>
  </select>
</div>`,
    code: `// Choices.js 데모 초기화
const element = document.getElementById('choices-demo');
const choices = new Choices(element, {
  removeItemButton: true,
  maxItemCount: 5,
  searchResultLimit: 5,
  renderChoiceLimit: 5
});`
  },
  // 8. SweetAlert2
  {
    id: "sweetalert",
    name: "SweetAlert2",
    category: "UI Components",
    description: "브라우저의 밋밋한 기본 alert()과 confirm() 창을 대체하는, 매우 세련되고 접근성이 좋은 반응형 팝업/모달 알림 라이브러리입니다.",
    license: "MIT",
    usecase: "동작 성공/실패 안내, 중요 실행 재확인 컨펌 창",
    homepage: "https://sweetalert2.github.io/",
    html: `<div style="display: flex; flex-direction:column; gap:10px;">
  <button id="swal-btn-success" class="btn btn-secondary" style="background:#10b981; color:white;">성공 알림 띄우기</button>
  <button id="swal-btn-confirm" class="btn btn-secondary" style="background:#6366f1; color:white;">선택 확인 모달</button>
</div>`,
    code: `// SweetAlert2 데모 바인딩
document.getElementById('swal-btn-success').addEventListener('click', () => {
  Swal.fire({
    icon: 'success',
    title: '성공적으로 처리되었습니다!',
    text: '코덱스 프로젝트의 SweetAlert 데모입니다.',
    confirmButtonColor: '#6366f1'
  });
});

document.getElementById('swal-btn-confirm').addEventListener('click', () => {
  Swal.fire({
    title: '정말 삭제하시겠습니까?',
    text: '이 작업은 되돌릴 수 없습니다!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: '네, 삭제합니다',
    cancelButtonText: '취소'
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('삭제 완료!', '파일이 성공적으로 삭제되었습니다.', 'success');
    }
  });
});`
  },
  // 9. Tippy.js
  {
    id: "tippy",
    name: "Tippy.js",
    category: "UI Components",
    description: "웹 요소를 위한 완전하게 맞춤 설정할 수 있는 툴팁(Tooltip) 및 팝오버(Popover) 솔루션입니다. Popper 엔진을 기반으로 설계되어 자연스러운 위치 추적이 강점입니다.",
    license: "MIT",
    usecase: "상세 기능 도움말 툴팁, 마우스 호버 부가 설명",
    homepage: "https://atomiks.github.io/tippyjs/",
    html: `<div style="display:flex; gap:16px; align-items:center;">
  <button id="tippy-hover" class="btn btn-secondary">마우스를 올려보세요</button>
  <button id="tippy-click" class="btn btn-secondary">클릭해 보세요</button>
</div>`,
    code: `// Tippy.js 데모 초기화
tippy('#tippy-hover', {
  content: '안녕하세요! 이것은 호버 툴팁입니다 🚀',
  placement: 'top',
  animation: 'scale'
});

tippy('#tippy-click', {
  content: '클릭형 툴팁입니다! 바깥쪽을 클릭하면 닫힙니다.',
  trigger: 'click',
  placement: 'bottom',
  theme: 'light' // 또는 커스텀 테마
});`
  },
  // 10. Quill.js
  {
    id: "quill",
    name: "Quill.js",
    category: "UI Components",
    description: "모듈식 아키텍처와 표현력 있는 API를 갖춘 크로스 브라우저 리치 텍스트 에디터(WYSIWYG)입니다. 풍부한 텍스트 포맷과 깔끔한 에디팅 환경을 제공합니다.",
    license: "BSD 3-Clause",
    usecase: "게시판 본문 글쓰기, 메모장 및 리치 텍스트 에디터",
    homepage: "https://quilljs.com/",
    html: `<div style="width:100%; background: var(--code-bg); border-radius:8px; overflow:hidden; border:1px solid var(--panel-border);">
  <div id="quill-editor" style="height: 180px; color: var(--text-color);"></div>
</div>`,
    code: `// Quill 에디터 데모 초기화
const quill = new Quill('#quill-editor', {
  theme: 'snow',
  placeholder: '이곳에 텍스트를 자유롭게 에디팅해 보세요...',
  modules: {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      ['blockquote', 'code-block'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['clean']
    ]
  }
});`
  },
  // 11. Grid.js
  {
    id: "gridjs",
    name: "Grid.js",
    category: "UI Components",
    description: "특정 프레임워크에 종속되지 않고 검색, 열 정렬, 페이지 분할(Pagination) 등을 완벽히 지원하는 모던하고 가벼운 테이블(표) 라이브러리입니다.",
    license: "MIT",
    usecase: "관리자 페이지 데이터 리스트, 통계 테이블 정렬",
    homepage: "https://gridjs.io/",
    html: `<div id="gridjs-table-container" style="width: 100%;"></div>`,
    code: `// Grid.js 테이블 초기화
new gridjs.Grid({
  columns: ["이름", "이메일", "직업", "가입일"],
  data: [
    ["김철수", "cheolsu@example.com", "개발자", "2026-01-12"],
    ["이영희", "younghee@example.com", "디자이너", "2026-02-15"],
    ["박민수", "minsu@example.com", "기획자", "2026-03-01"],
    ["최수민", "sumin@example.com", "마케터", "2026-04-10"]
  ],
  search: true,
  sort: true,
  pagination: { limit: 2 },
  className: {
    table: 'gridjs-table-custom'
  }
}).render(document.getElementById("gridjs-table-container"));`
  },
  // 12. Split.js
  {
    id: "splitjs",
    name: "Split.js",
    category: "UI Components",
    description: "화면 분할(Split Pane) 레이아웃을 마우스 드래그를 이용해 직관적으로 제어할 수 있게 도와주는 경량 라이브러리입니다. Flexbox나 Grid 레이아웃과 호환됩니다.",
    license: "MIT",
    usecase: "웹 IDE 창 크기 조절, 양방향 비교 뷰어",
    homepage: "https://split.js.org/",
    html: `<div id="split-demo-wrapper" style="display:flex; width: 100%; height: 200px; border:1px solid var(--panel-border); border-radius:8px; overflow:hidden;">
  <div id="split-pane-1" class="split-pane" style="background: rgba(99, 102, 241, 0.1); display:flex; align-items:center; justify-content:center; font-weight:600;">왼쪽 영역 (드래그 조절)</div>
  <div id="split-pane-2" class="split-pane" style="background: rgba(236, 72, 153, 0.1); display:flex; align-items:center; justify-content:center; font-weight:600;">오른쪽 영역 (드래그 조절)</div>
</div>`,
    code: `// Split.js 초기화
Split(['#split-pane-1', '#split-pane-2'], {
  sizes: [50, 50],
  minSize: 100,
  gutterSize: 8,
  cursor: 'col-resize'
});`
  },
  // 13. Intro.js
  {
    id: "introjs",
    name: "Intro.js",
    category: "UI Components",
    description: "신규 유저 유입 시, 핵심 웹 요소들에 포커스를 맞추고 팝오버 말풍선 가이드를 통해 순차적으로 웹사이트 사용법을 알려주는 가이드 투어 도구입니다.",
    license: "AGPL-3.0 / Commercial license",
    usecase: "신규 기능 온보딩 가이드 투어",
    homepage: "https://introjs.com/",
    html: `<div style="text-align:center;">
  <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:15px;">이 가이드 버튼을 누르면 화면의 데모 카드와 코드 카드를 타겟팅하여 설명합니다.</p>
  <button id="run-intro-btn" class="btn btn-primary"><i class="fa-solid fa-circle-play"></i> 온보딩 가이드 실행</button>
</div>`,
    code: `// Intro.js 가이드 투어 바인딩
document.getElementById('run-intro-btn').addEventListener('click', () => {
  introJs().setOptions({
    steps: [{
      intro: "JS CODEX 대시보드 투어에 오신 것을 환영합니다! 👋"
    }, {
      element: document.querySelector('#demo-card-intro-target'),
      intro: "이 영역은 선택한 라이브러리의 <b>실시간 인터랙티브 데모</b>가 작동하는 공간입니다."
    }, {
      element: document.querySelector('#code-card-intro-target'),
      intro: "이 영역은 해당 데모가 어떻게 코드로 구현되었는지 직접 볼 수 있는 <b>실시간 코드 뷰어</b>입니다."
    }]
  }).start();
});`
  },
  // 14. AOS
  {
    id: "aos",
    name: "AOS (Animate On Scroll)",
    category: "Animations",
    description: "스크롤 동작에 반응하여, 스크롤 영역에 감지되는 HTML 요소에 다양한 CSS 애니메이션(페이드, 슬라이드, 플립 등)을 실시간으로 부여하는 애니메이션 도구입니다.",
    license: "MIT",
    usecase: "회사 랜딩 페이지 스크롤 그래픽 효과",
    homepage: "https://michalsnik.github.io/aos/",
    html: `<div id="aos-demo-wrapper" style="width:100%; height:320px; overflow-y:auto; border: 1px solid var(--panel-border); border-radius:8px; padding: 20px; background: rgba(0,0,0,0.1);">
  <div style="height:250px; display:flex; align-items:center; justify-content:center; border-bottom:1px dashed var(--panel-border);">⬇️ 아래로 스크롤하여 애니메이션을 확인하세요.</div>
  <div style="height:200px; display:flex; align-items:center; justify-content:center; margin-top:50px;">
    <div data-aos="fade-up" data-aos-anchor="#aos-demo-wrapper" style="width: 140px; height: 80px; background: var(--accent-gradient); border-radius:8px; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold; box-shadow: var(--neon-glow);">Fade Up</div>
  </div>
  <div style="height:200px; display:flex; align-items:center; justify-content:center; margin-top:50px;">
    <div data-aos="flip-left" data-aos-anchor="#aos-demo-wrapper" style="width: 140px; height: 80px; background: var(--accent-gradient-purple); border-radius:8px; display:flex; align-items:center; justify-content:center; color:white; font-weight:bold;">Flip Left</div>
  </div>
</div>`,
    code: `// AOS 애니메이션 설정
AOS.init({
  duration: 1000,
  once: false
});`
  },
  // 15. Canvas-Confetti
  {
    id: "canvas-confetti",
    name: "Canvas-Confetti",
    category: "Animations",
    description: "성공, 완료, 승리 등 축하 이벤트를 위해 화면 전체 혹은 타겟 캔버스에 풍부한 종이 폭죽(Confetti) 효과를 고성능 2D Canvas로 시뮬레이션해 줍니다.",
    license: "MIT",
    usecase: "회원가입 완료 축하 연출, 게임 승리 팡파레",
    homepage: "https://github.com/catdad/canvas-confetti",
    html: `<div style="display:flex; flex-direction:column; gap:10px;">
  <button id="confetti-basic-btn" class="btn btn-secondary">기본 폭죽 터뜨리기 💥</button>
  <button id="confetti-side-btn" class="btn btn-secondary">양방향 폭죽 연출 🎆</button>
</div>`,
    code: `// Canvas-Confetti 연출 바인딩
document.getElementById('confetti-basic-btn').addEventListener('click', () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
  });
});

document.getElementById('confetti-side-btn').addEventListener('click', () => {
  const duration = 3 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
});`
  },
  // 16. Vanilla-Tilt.js
  {
    id: "vanilla-tilt",
    name: "Vanilla-Tilt.js",
    category: "Animations",
    description: "마우스 커서의 3D 공간 상의 틸트 동작을 감지하여, HTML 카드 형태의 요소에 매끄러운 3D 원근법 기울기 애니메이션과 빛반사(Glare) 광원 효과를 부여합니다.",
    license: "MIT",
    usecase: "글래스모피즘 카드 아이템 강조, 고품격 포트폴리오 디자인",
    homepage: "https://micku7zu.github.io/vanilla-tilt.js/",
    html: `<div id="tilt-box-card" style="width: 250px; height: 160px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; cursor:pointer; transform-style: preserve-3d; box-shadow: var(--shadow);">
  <i class="fa-solid fa-gem" style="font-size:2rem; color:#00f2fe; transform: translateZ(20px);"></i>
  <span style="font-weight:600; font-size:1.1rem; transform: translateZ(15px);">3D TILT CARD</span>
  <p style="font-size:0.75rem; color:var(--text-muted); transform: translateZ(10px);">마우스를 올려 이리저리 움직여보세요</p>
</div>`,
    code: `// Vanilla-Tilt 데모 요소 적용
const tiltElement = document.getElementById("tilt-box-card");
VanillaTilt.init(tiltElement, {
  max: 25,
  speed: 400,
  glare: true,
  "max-glare": 0.5,
});`
  },
  // 17. Typed.js
  {
    id: "typedjs",
    name: "Typed.js",
    category: "Animations",
    description: "마치 키보드로 실시간 타이핑을 치는 듯한 생동감 있는 글자 애니메이션을 제공합니다. 타이핑 속도, 백스페이스 삭제 속도, 루프(반복) 등을 옵션으로 커스텀할 수 있습니다.",
    license: "MIT",
    usecase: "랜딩 페이지 메인 캐치프레이즈 타이핑 연출",
    homepage: "https://mattboldt.github.io/typed.js/",
    html: `<div style="font-size: 1.5rem; font-weight:700; width: 100%; text-align:center;">
  <span>JS Codex는 </span><br>
  <span id="typed-text-target" class="gradient-text"></span>
</div>`,
    code: `// Typed.js 글자 효과 구현
const typed = new Typed('#typed-text-target', {
  strings: [
    '매우 강력한 라이브러리를 소개합니다.',
    '실시간 인터랙티브 체험을 선사합니다.',
    '프리미엄 UI 컴포넌트를 지원합니다.'
  ],
  typeSpeed: 60,
  backSpeed: 30,
  loop: true,
  backDelay: 1500
});`
  },
  // 18. Particles.js
  {
    id: "particlesjs",
    name: "Particles.js",
    category: "Animations",
    description: "경량의 JavaScript 캔버스 파티클 노드 분사기입니다. 화면 전체나 특정 컨테이너에 거미줄처럼 상호 연결되어 춤추는 파티클 그물망을 렌더링합니다.",
    license: "MIT",
    usecase: "웹 어플리케이션 인터랙티브 배경 장식",
    homepage: "https://vincentgarreau.com/particles.js/",
    html: `<div id="particles-demo-canvas" style="width: 100%; height: 280px; background-color: #0b0f19; border-radius:12px; border:1px solid var(--panel-border); overflow:hidden; position:relative;">
  <p style="position:absolute; top:12px; left:12px; font-size:0.75rem; color:rgba(255,255,255,0.4); pointer-events:none;">Canvas 내부 영역 클릭/이동 반응</p>
</div>`,
    code: `// Particles.js 파티클 노드 렌더링
particlesJS('particles-demo-canvas', {
  particles: {
    number: { value: 60, density: { enable: true, value_area: 800 } },
    color: { value: '#00f2fe' },
    shape: { type: 'circle' },
    opacity: { value: 0.5, random: false },
    size: { value: 3, random: true },
    line_linked: { enable: true, distance: 150, color: '#00f2fe', opacity: 0.3, width: 1 },
    move: { enable: true, speed: 2, direction: 'none', random: false, straight: false }
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: { enable: true, mode: 'grab' },
      onclick: { enable: true, mode: 'push' }
    }
  },
  retina_detect: true
});`
  },
  // 19. Anime.js
  {
    id: "animejs",
    name: "Anime.js",
    category: "Animations",
    description: "CSS 속성, SVG 패스, DOM 속성 및 JS 객체를 애니메이션할 수 있는 가볍고 강력한 애니메이션 도구입니다. 강력하고 미세한 이징 및 타임라인 기능이 훌륭합니다.",
    license: "MIT",
    usecase: "복합 단계 모션 그래픽, SVG 모션 드로잉",
    homepage: "https://animejs.com/",
    html: `<div style="display:flex; flex-direction:column; align-items:center; gap:20px; width:100%;">
  <div style="display:flex; gap:10px;">
    <div class="anime-box-item" style="width:40px; height:40px; background:#00f2fe; border-radius:4px;"></div>
    <div class="anime-box-item" style="width:40px; height:40px; background:#6366f1; border-radius:4px;"></div>
    <div class="anime-box-item" style="width:40px; height:40px; background:#ec4899; border-radius:4px;"></div>
  </div>
  <button id="run-anime-btn" class="btn btn-secondary btn-sm">애니메이션 재생</button>
</div>`,
    code: `// Anime.js 다단계 애니메이션 바인딩
document.getElementById('run-anime-btn').addEventListener('click', () => {
  anime({
    targets: '.anime-box-item',
    translateX: 120,
    rotate: '1turn',
    backgroundColor: '#ffb199',
    duration: 1500,
    delay: anime.stagger(200),
    direction: 'alternate',
    loop: false,
    easing: 'easeInOutQuad'
  });
});`
  },
  // 20. ScrollReveal.js
  {
    id: "scrollreveal",
    name: "ScrollReveal.js",
    category: "Animations",
    description: "웹 브라우저 스크롤 시 화면 안에 들어오는 요소들을 감지하여 부드러운 전환과 등장 특수 효과를 주입하는 가볍고 강력한 라이브러리입니다.",
    license: "GPL-3.0 / Commercial license",
    usecase: "반응형 회사 소개 페이지 요소 등장 효과",
    homepage: "https://scrollrevealjs.org/",
    html: `<div id="sr-reveal-wrapper" style="width:100%; height:260px; overflow-y:auto; padding:20px; border:1px solid var(--panel-border); border-radius:8px; background:rgba(0,0,0,0.1); text-align:center;">
  <div style="height:150px; display:flex; align-items:center; justify-content:center; border-bottom:1px dashed var(--panel-border);">⬇️ 아래로 스크롤하여 관찰하세요.</div>
  <div style="height:150px; display:flex; align-items:center; justify-content:center; margin-top:30px;">
    <h3 class="sr-reveal-title" style="padding:15px; background:var(--accent-gradient); border-radius:8px; color:white; font-weight:700; width:180px;">스르륵 등장! ✨</h3>
  </div>
</div>`,
    code: `// ScrollReveal 초기화 및 감지 적용
const sr = ScrollReveal({
  container: document.getElementById('sr-reveal-wrapper'),
  reset: true
});

sr.reveal('.sr-reveal-title', {
  duration: 1000,
  origin: 'bottom',
  distance: '50px',
  opacity: 0,
  scale: 0.85
});`
  },
  // 21. Vanta.js
  {
    id: "vantajs",
    name: "Vanta.js",
    category: "Animations",
    description: "WebGL 기술과 Three.js를 사용해 단 1분 만에 화려한 3D 그래픽 인터랙티브 캔버스 배경(물결, 구름, 은하 등)을 렌더링해 주는 최고의 백그라운드 디자인 도구입니다.",
    license: "MIT",
    usecase: "랜딩 페이지 시각 압도형 3D 인터랙티브 히어로 헤더",
    homepage: "https://www.vantajs.com/",
    html: `<div id="vanta-demo-viewport" style="width: 100%; height: 280px; border-radius:12px; overflow:hidden; position:relative;">
  <div style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); color:white; font-weight:bold; font-size:1.5rem; text-shadow:0 2px 10px rgba(0,0,0,0.8); pointer-events:none; z-index:10;">3D WAVING SHAPE</div>
</div>`,
    code: `// Vanta.js 3D Waves 효과 초기화
const vantaEffect = VANTA.WAVES({
  el: "#vanta-demo-viewport",
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  scaleMobile: 1.00,
  color: 0x080c14,
  shininess: 40.00,
  waveHeight: 15.00,
  waveSpeed: 0.80,
  zoom: 1.10
});

// 메모리 누수 방지를 위해 탭 전환/파괴 시 vantaEffect.destroy() 호출이 권장됩니다.`
  },
  // 22. Cropper.js
  {
    id: "cropperjs",
    name: "Cropper.js",
    category: "Multimedia",
    description: "업로드하거나 삽입된 이미지 상에 마우스/터치 가이드를 제공하여, 이미지를 원하는 비율로 정교하게 잘라낼(Crop) 수 있는 최적의 사진 가공 솔루션입니다.",
    license: "MIT",
    usecase: "사용자 프로필 이미지 업로드 가공, 썸네일 크기 편집",
    homepage: "https://fengyuanchen.github.io/cropperjs/",
    html: `<div style="display:flex; flex-direction:column; align-items:center; gap:16px; width:100%;">
  <div style="width: 100%; max-width: 320px; height: 180px; overflow:hidden; border:1px solid var(--panel-border); border-radius:8px;">
    <img id="cropper-demo-img" src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80" alt="demo" style="max-width:100%; display:block;">
  </div>
  <div style="display:flex; gap:10px;">
    <button id="cropper-get-btn" class="btn btn-secondary btn-sm">자른 이미지 추출</button>
  </div>
  <div id="cropper-result-preview" style="width:100px; height:100px; border-radius:50%; overflow:hidden; border:2px solid var(--accent-color); display:none;"></div>
</div>`,
    code: `// Cropper.js 인스턴스 초기화 및 동작
const image = document.getElementById('cropper-demo-img');
const cropper = new Cropper(image, {
  aspectRatio: 1,
  viewMode: 1,
  autoCropArea: 0.8
});

document.getElementById('cropper-get-btn').addEventListener('click', () => {
  const canvas = cropper.getCroppedCanvas({ width: 100, height: 100 });
  const preview = document.getElementById('cropper-result-preview');
  preview.innerHTML = '';
  preview.style.display = 'block';
  
  const croppedImg = document.createElement('img');
  croppedImg.src = canvas.toDataURL();
  croppedImg.style.width = '100%';
  croppedImg.style.height = '100%';
  preview.appendChild(croppedImg);
  
  showToast("크롭 이미지가 하단에 생성되었습니다!");
});`
  },
  // 23. QRious
  {
    id: "qrious",
    name: "QRious",
    category: "Multimedia",
    description: "순수 자바스크립트로 HTML5 Canvas를 활용하여 초경량 속도로 커스텀 QR 코드를 동적으로 렌더링하고 다운로드할 수 있도록 도와주는 라이브러리입니다.",
    license: "GPL-3.0",
    usecase: "실시간 모바일 간편 로그인 QR, 모바일 쿠폰 연동",
    homepage: "https://github.com/neocotic/qrious",
    html: `<div style="display:flex; flex-direction:column; align-items:center; gap:14px; width:100%;">
  <input type="text" id="qr-input-text" value="https://google.com" style="width:100%; max-width:260px; padding:10px; border-radius:6px; border:1px solid var(--panel-border); background:var(--input-bg); color:var(--text-color); outline:none;">
  <canvas id="qr-canvas-demo"></canvas>
</div>`,
    code: `// QRious를 이용한 QR 코드 실시간 생성
const qr = new QRious({
  element: document.getElementById('qr-canvas-demo'),
  size: 150,
  value: 'https://google.com',
  background: '#ffffff',
  foreground: '#000000'
});

document.getElementById('qr-input-text').addEventListener('input', (e) => {
  qr.value = e.target.value || ' ';
});`
  },
  // 24. Viewer.js
  {
    id: "viewerjs",
    name: "Viewer.js",
    category: "Multimedia",
    description: "이미지나 갤러리를 클릭했을 때 터치 줌, 전체화면 슬라이드 쇼, 90도 회전, 가로/세로 대칭 반전 등의 정교한 모바일 친화형 액션을 제공해 주는 최고 수준의 이미지 뷰어입니다.",
    license: "MIT",
    usecase: "상세 페이지 제품 사진 확대경, 포토 갤러리 슬라이드",
    homepage: "https://fengyuanchen.github.io/viewerjs/",
    html: `<div id="viewer-demo-gallery" style="display:flex; gap:10px; justify-content:center;">
  <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=120&q=80" alt="바다" style="width:90px; height:60px; object-fit:cover; border-radius:6px; cursor:pointer; border:1px solid var(--panel-border);">
  <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=120&q=80" alt="계곡" style="width:90px; height:60px; object-fit:cover; border-radius:6px; cursor:pointer; border:1px solid var(--panel-border);">
</div>`,
    code: `// Viewer.js 데모 바인딩
const gallery = document.getElementById('viewer-demo-gallery');
const viewer = new Viewer(gallery, {
  navbar: false,
  toolbar: {
    zoomIn: 1,
    zoomOut: 1,
    oneToOne: 1,
    reset: 1,
    prev: 0,
    play: { show: 1, size: 'large' },
    next: 0,
    rotateLeft: 1,
    rotateRight: 1,
    flipHorizontal: 1,
    flipVertical: 1,
  }
});`
  },
  // 25. Plyr
  {
    id: "plyr",
    name: "Plyr",
    category: "Multimedia",
    description: "유튜브, 비메오 링크 및 HTML5 비디오/오디오 요소를 완벽하게 감싸서 세련된 반응형 프리미엄 플레이어로 변형해 주는 미디 컨트롤 유틸리티입니다.",
    license: "MIT",
    usecase: "통합 브랜드 동영상 플레이어 커스텀 마크업",
    homepage: "https://plyr.io/",
    html: `<div style="width: 100%; max-width: 450px; border-radius: 8px; overflow:hidden;">
  <video id="plyr-demo-video" playsinline controls data-poster="https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-HD.jpg">
    <source src="https://cdn.plyr.io/static/demo/View_From_A_Blue_Moon_Trailer-576p.mp4" type="video/mp4" />
  </video>
</div>`,
    code: `// Plyr 비디오 플레이어 초기화
const player = new Plyr('#plyr-demo-video', {
  controls: ['play-large', 'play', 'progress', 'current-time', 'mute', 'volume', 'fullscreen']
});`
  },
  // 26. Fuse.js
  {
    id: "fusejs",
    name: "Fuse.js",
    category: "Utilities",
    description: "외부 데이터베이스 쿼리나 서버 전송 필요 없이 브라우저 상에서 JSON 데이터를 대상으로 빠르고 오차를 수용하는 유사 단어(퍼지, Fuzzy) 검색을 제공하는 경량 자바스크립트 엔진입니다.",
    license: "Apache 2.0",
    usecase: "클라이언트 사이드 실시간 문서 검색, 자동완성",
    homepage: "https://www.fusejs.io/",
    html: `<div style="width:100%; max-width:320px; display:flex; flex-direction:column; gap:10px;">
  <input type="text" id="fuse-demo-search-input" placeholder="오타 검색 허용 (예: chrt, swip)" style="padding:10px; border-radius:6px; border:1px solid var(--panel-border); background:var(--input-bg); color:var(--text-color); outline:none;">
  <div id="fuse-search-results" style="font-size:0.85rem; color:var(--text-muted); line-height:1.5;">결과가 여기에 표시됩니다.</div>
</div>`,
    code: `// Fuse.js 퍼지 검색 연동
const demoData = [
  { title: "Chart.js", category: "Visualization" },
  { title: "Swiper.js", category: "Slider" },
  { title: "SweetAlert2", category: "Modal" },
  { title: "Canvas-Confetti", category: "Animation" }
];

const fuseOptions = { keys: ['title', 'category'], threshold: 0.4 };
const fuseEngine = new Fuse(demoData, fuseOptions);

document.getElementById('fuse-demo-search-input').addEventListener('input', (e) => {
  const query = e.target.value;
  if (!query) {
    document.getElementById('fuse-search-results').innerText = "결과가 여기에 표시됩니다.";
    return;
  }
  const results = fuseEngine.search(query);
  if(results.length === 0) {
    document.getElementById('fuse-search-results').innerText = "일치하는 항목이 없습니다.";
  } else {
    document.getElementById('fuse-search-results').innerHTML = results.map(r => 
      \`<b>\${r.item.title}</b> (\${r.item.category})\`
    ).join('<br>');
  }
});`
  },
  // 27. Clipboard.js
  {
    id: "clipboard",
    name: "Clipboard.js",
    category: "Utilities",
    description: "복잡하고 긴 navigator.clipboard 또는 브라우저 선택 영역 관련 API 없이 HTML 요소를 기반으로 텍스트를 클릭 한 번에 클립보드에 바인딩하고 복사해 주는 초경량 툴입니다.",
    license: "MIT",
    usecase: "할인 코드 복사 버튼, 주소 복사하기",
    homepage: "https://clipboardjs.com/",
    html: `<div style="display:flex; gap:10px; align-items:center;">
  <input type="text" id="copy-target-input" value="https://codex.showcase" readonly style="padding:10px; border-radius:6px; border:1px solid var(--panel-border); background:var(--input-bg); color:var(--text-color); outline:none; max-width:200px;">
  <button id="clipboard-copy-demo-btn" data-clipboard-target="#copy-target-input" class="btn btn-primary btn-sm">주소 복사</button>
</div>`,
    code: `// Clipboard.js 복사 이벤트 등록
const cp = new ClipboardJS('#clipboard-copy-demo-btn');

cp.on('success', function(e) {
  showToast("성공적으로 클립보드에 복사되었습니다!");
  e.clearSelection();
});

cp.on('error', function(e) {
  showToast("복사 실패 😢");
});`
  },
  // 28. CountUp.js
  {
    id: "countup",
    name: "CountUp.js",
    category: "Utilities",
    description: "방문자 수나 누적 데이터 값을 보여줄 때, 지정한 목표 수치까지 부드러운 숫자 변경 이징 모션 효과와 함께 가치가 상승하는 시각적 쾌감을 선사하는 숫자 카운터입니다.",
    license: "MIT",
    usecase: "대시보드 주요 통계 지표 등장 카운팅 효과",
    homepage: "https://inorganik.github.io/countUp.js/",
    html: `<div style="text-align:center;">
  <h2 id="countup-demo-number" style="font-size:3rem; font-weight:800; background:var(--accent-gradient); -webkit-background-clip:text; -webkit-text-fill-color:transparent; margin-bottom:12px;">0</h2>
  <button id="countup-trigger-btn" class="btn btn-secondary btn-sm">다시 세기</button>
</div>`,
    code: `// CountUp.js 숫자 증가 카운트
const countUpObj = new window.countUp.CountUp('countup-demo-number', 2026, {
  duration: 2.5,
  useEasing: true,
  useGrouping: true,
  separator: ','
});

if (!countUpObj.error) {
  countUpObj.start();
}

document.getElementById('countup-trigger-btn').addEventListener('click', () => {
  countUpObj.reset();
  countUpObj.start();
});`
  },
  // 29. Day.js
  {
    id: "dayjs",
    name: "Day.js",
    category: "Utilities",
    description: "기존의 무거운 Moment.js를 대체하여 단 2KB의 경량 크기로 날짜 포맷 변환, 시간차 계산, 상대적 포맷 등을 아주 간단한 체이닝 메소드로 가공해 주는 캘린더 라이브러리입니다.",
    license: "MIT",
    usecase: "게시글 작성 경과 시간 표시('방금 전', '10분 전')",
    homepage: "https://day.js.org/",
    html: `<div style="font-size:0.9rem; line-height:1.6; color:var(--text-muted);">
  <div><b>오늘 날짜:</b> <span id="dayjs-today" class="text-link"></span></div>
  <div><b>새해 첫날까지 남은 기간:</b> <span id="dayjs-diff" style="color:#ec4899; font-weight:bold;"></span>일</div>
</div>`,
    code: `// Day.js 날짜 연산 데모
const todayFormatted = dayjs().format('YYYY년 MM월 DD일 HH시 mm분 ss초');
document.getElementById('dayjs-today').innerText = todayFormatted;

const newYear = dayjs('2027-01-01');
const diffDays = newYear.diff(dayjs(), 'day');
document.getElementById('dayjs-diff').innerText = diffDays;`
  },
  // 30. Prism.js
  {
    id: "prismjs",
    name: "Prism.js",
    category: "Utilities",
    description: "웹 브라우저 상의 코드 소스 구문(Syntax)을 마크다운 문법이나 테마 컬러 스킴에 따라 가독성 좋고 미려하게 하이라이팅 처리해 주는 필수 개발 지원 도구입니다.",
    license: "MIT",
    usecase: "개발자 블로그, 문서화(Documentation) 가이드 사이트",
    homepage: "https://prismjs.com/",
    html: `<div style="width:100%; text-align:center;">
  <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:12px;">Prism.js는 현재 우측의 소스 코드를 파싱하고 강조하는 데 직접 사용되고 있습니다.</p>
  <span class="category-badge" style="background:#10b981; color:white; padding: 4px 10px; border-radius:4px; font-weight:bold;">동적 구문 강조 가동 중</span>
</div>`,
    code: `// Prism.js는 기본적으로 HTML 파싱 완료 시 DOM 스캔을 수행합니다.
// 자바스크립트로 코드를 동적 인젝션했을 경우 다음 함수를 호출하여 렌더링을 갱신합니다.
Prism.highlightElement(document.getElementById('lib-code-display'));`
  }
];

// ==================== APP INITIALIZATION & NAVIGATION BUILD ====================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  buildNavigation();
  initRouter();
  initSearch();
  initTour();
  initSummaryFilters();
  
  // Custom particle animation on welcome view background (Particles.js)
  initWelcomeBackground();
});

// 1. Theme (Dark/Light) Management
function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  const storedTheme = localStorage.getItem("codex-theme") || "dark";
  
  document.documentElement.setAttribute("data-theme", storedTheme);
  updateThemeIcon(storedTheme);
  
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("codex-theme", nextTheme);
    updateThemeIcon(nextTheme);
    
    // If ApexCharts or Vanta is running, we might need to recreate/reset them to reflect theme
    const activeHash = window.location.hash;
    if (activeHash) {
      handleRoute(activeHash);
    }
  });
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("theme-toggle").querySelector("i");
  if (theme === "light") {
    icon.className = "fa-solid fa-sun";
  } else {
    icon.className = "fa-solid fa-moon";
  }
}

// 2. Build Sidebar Navigation
function buildNavigation() {
  const navContainer = document.querySelector(".sidebar-nav");
  
  // Group by categories
  const categories = {};
  libraries.forEach(lib => {
    if (!categories[lib.category]) {
      categories[lib.category] = [];
    }
    categories[lib.category].push(lib);
  });
  
  let navHTML = `
    <div class="nav-category">
      <h4 class="nav-category-title">개요</h4>
      <ul class="nav-list">
        <li class="nav-item">
          <a class="nav-link" href="#summary" data-id="summary">
            <i class="fa-solid fa-list-check" style="color: var(--text-muted);"></i>
            <span>전체 요약본 보기</span>
          </a>
        </li>
      </ul>
    </div>
  `;
  for (const category in categories) {
    navHTML += `
      <div class="nav-category">
        <h4 class="nav-category-title">${category}</h4>
        <ul class="nav-list">
    `;
    
    categories[category].forEach(lib => {
      let iconClass = "fa-solid fa-cube";
      if (category === "Data Visualization") iconClass = "fa-solid fa-chart-column";
      else if (category === "UI Components") iconClass = "fa-solid fa-puzzle-piece";
      else if (category === "Animations") iconClass = "fa-solid fa-circle-play";
      else if (category === "Multimedia") iconClass = "fa-solid fa-photo-film";
      else if (category === "Utilities") iconClass = "fa-solid fa-screwdriver-wrench";
      
      navHTML += `
        <li class="nav-item">
          <a class="nav-link" href="#${lib.id}" data-id="${lib.id}">
            <i class="${iconClass}" style="color: var(--text-muted);"></i>
            <span>${lib.name}</span>
          </a>
        </li>
      `;
    });
    
    navHTML += `
        </ul>
      </div>
    `;
  }
  
  navContainer.innerHTML = navHTML;
  
  // Handle sidebar show/hide in mobile
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebar-toggle-btn");
  const sidebarClose = document.getElementById("sidebar-close-btn");
  
  sidebarToggle.addEventListener("click", () => {
    sidebar.classList.add("active");
  });
  
  sidebarClose.addEventListener("click", () => {
    sidebar.classList.remove("active");
  });
  
  // Close sidebar on navigation item click in mobile
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("active");
    });
  });
}

// 3. Hash Router implementation
let activeVantaEffect = null; // Store active Vanta instance to destroy it properly

function initRouter() {
  window.addEventListener("hashchange", () => {
    handleRoute(window.location.hash);
  });
  
  // Initial route
  handleRoute(window.location.hash);
}

function handleRoute(hash) {
  const welcomeView = document.getElementById("welcome-view");
  const libraryView = document.getElementById("library-view");
  const summaryView = document.getElementById("summary-view");
  
  // Clean up Vanta or any persistent background animations
  if (activeVantaEffect) {
    activeVantaEffect.destroy();
    activeVantaEffect = null;
  }
  
  // Remove active class from all links
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
  });
  
  if (!hash || hash === "" || hash === "#") {
    // Show Welcome page
    welcomeView.classList.add("active");
    libraryView.classList.remove("active");
    summaryView.classList.remove("active");
    initWelcomeBackground();
    return;
  }
  
  if (hash === "#summary") {
    // Show Summary page
    welcomeView.classList.remove("active");
    libraryView.classList.remove("active");
    summaryView.classList.add("active");
    
    // Mark sidebar link active
    const activeLink = document.querySelector(`.nav-link[data-id="summary"]`);
    if (activeLink) activeLink.classList.add("active");
    
    // Render summary data dynamically
    renderSummaryView();
    return;
  }
  
  const libId = hash.replace("#", "");
  const lib = libraries.find(l => l.id === libId);
  
  if (!lib) {
    // Falls back to home if wrong ID
    window.location.hash = "";
    return;
  }
  
  // Mark sidebar link active
  const activeLink = document.querySelector(`.nav-link[data-id="${lib.id}"]`);
  if (activeLink) activeLink.classList.add("active");
  
  // Toggle views
  welcomeView.classList.remove("active");
  libraryView.classList.add("active");
  summaryView.classList.remove("active");
  
  // Bind Meta Data
  document.getElementById("lib-title").innerText = lib.name;
  document.getElementById("lib-category").innerText = lib.category;
  document.getElementById("lib-description").innerText = lib.description;
  document.getElementById("lib-license").innerText = lib.license;
  document.getElementById("lib-usecase").innerText = lib.usecase;
  document.getElementById("lib-homepage").href = lib.homepage;
  
  // Inject HTML Viewport content
  const viewport = document.getElementById("lib-demo-viewport");
  viewport.innerHTML = lib.html;
  
  // Show Code in pre code
  const codeDisplay = document.getElementById("lib-code-display");
  codeDisplay.textContent = lib.code;
  Prism.highlightElement(codeDisplay);
  
  // Initialize Demo Logic
  try {
    if (window.CodexDemos && typeof window.CodexDemos[lib.id] === 'function') {
      // Execute the demo initialize function
      const cleanup = window.CodexDemos[lib.id]();
      // If the initialization returns a function, we save it (e.g. for Vanta cleanup)
      if (cleanup && typeof cleanup === 'object' && cleanup.destroy) {
        activeVantaEffect = cleanup;
      }
    }
  } catch (err) {
    console.error(`라이브러리 [${lib.name}] 실행 중 에러가 발생했습니다:`, err);
    viewport.innerHTML = `
      <div style="text-align:center; color:#ef4444; padding:20px;">
        <i class="fa-solid fa-triangle-exclamation" style="font-size:2rem; margin-bottom:10px;"></i>
        <p>데모 초기화 중 오류가 발생했습니다.</p>
        <small style="opacity:0.8;">${err.message}</small>
      </div>
    `;
  }
  
  // Copy to clipboard setup
  setupCopyCode(lib.code);
}

// 4. Copy Code Utility
function setupCopyCode(codeString) {
  const copyBtn = document.getElementById("copy-code-btn");
  
  // Clean up previous event listeners by cloning button
  const newCopyBtn = copyBtn.cloneNode(true);
  copyBtn.parentNode.replaceChild(newCopyBtn, copyBtn);
  
  newCopyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(codeString)
      .then(() => {
        showToast("코드가 성공적으로 복사되었습니다! 📋");
      })
      .catch(err => {
        console.error('복사 중 오류 발생:', err);
      });
  });
}

// 5. Toast Notification System
function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <i class="fa-solid fa-circle-check"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = "fadeIn 0.3s ease-out reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2500);
}

// 6. Fuzzy Search using Fuse.js
function initSearch() {
  const searchInput = document.getElementById("library-search");
  const dropdown = document.getElementById("search-results-dropdown");
  
  const options = {
    keys: ["name", "category", "description"],
    threshold: 0.4
  };
  
  const fuse = new Fuse(libraries, options);
  
  searchInput.addEventListener("input", () => {
    const query = searchInput.value;
    if (!query) {
      dropdown.style.display = "none";
      return;
    }
    
    const results = fuse.search(query);
    if (results.length === 0) {
      dropdown.innerHTML = `<div style="padding:16px; text-align:center; color:var(--text-muted); font-size:0.85rem;">일치하는 라이브러리가 없습니다.</div>`;
      dropdown.style.display = "block";
      return;
    }
    
    let dropdownHTML = "";
    results.slice(0, 5).forEach(res => {
      dropdownHTML += `
        <div class="search-result-item" data-id="${res.item.id}">
          <span class="search-result-title">${res.item.name}</span>
          <span class="search-result-category">${res.item.category}</span>
        </div>
      `;
    });
    
    dropdown.innerHTML = dropdownHTML;
    dropdown.style.display = "block";
    
    // Bind click events on search results
    document.querySelectorAll(".search-result-item").forEach(item => {
      item.addEventListener("click", () => {
        const libId = item.getAttribute("data-id");
        window.location.hash = `#${libId}`;
        dropdown.style.display = "none";
        searchInput.value = "";
      });
    });
  });
  
  // Close dropdown on click outside
  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.style.display = "none";
    }
  });
}

// 7. Tour System (Intro.js)
function initTour() {
  const tourBtn = document.getElementById("start-tour-btn");
  if (tourBtn) {
    tourBtn.addEventListener("click", () => {
      // 1. Move to a target route that has demo space loaded e.g. #chartjs
      window.location.hash = "#chartjs";
      
      // Give browser brief moment to render before starting tour
      setTimeout(() => {
        introJs().setOptions({
          nextLabel: '다음',
          prevLabel: '이전',
          doneLabel: '완료',
          steps: [
            {
              intro: "JS CODEX 대시보드 온보딩 가이드에 오신 것을 환영합니다! 🚀"
            },
            {
              element: document.querySelector('.sidebar'),
              intro: "이 좌측 메뉴 영역에서 30가지의 라이브러리 목록을 카테고리별로 둘러볼 수 있습니다.",
              position: 'right'
            },
            {
              element: document.querySelector('.search-container'),
              intro: "특정 라이브러리를 빠르게 찾고 싶을 때는 오타 검색까지 지원하는 검색바를 이용해 보세요."
            },
            {
              element: document.querySelector('#theme-toggle'),
              intro: "눈이 편안한 라이트 모드와 다크 모드 전환 기능도 기본 지원합니다."
            },
            {
              element: document.querySelector('#demo-card-intro-target'),
              intro: "선택한 라이브러리의 실제 인터랙티브한 핵심 구동 데모를 확인할 수 있는 구역입니다."
            },
            {
              element: document.querySelector('#code-card-intro-target'),
              intro: "데모에서 쓰인 HTML 및 JS 소스 코드를 구문 분석을 통해 시각적으로 쉽게 파악하고 복사할 수 있는 패널입니다.",
              position: 'left'
            }
          ]
        }).start();
      }, 500);
    });
  }
}

// 8. Custom constellations background on welcome view
function initWelcomeBackground() {
  // Check if particles.js exists and is available
  if (typeof particlesJS !== 'undefined') {
    const bgContainer = document.getElementById("hero-bg-container");
    bgContainer.innerHTML = ''; // reset content
    
    const particlesDiv = document.createElement("div");
    particlesDiv.id = "vanta-or-particles-bg";
    particlesDiv.style.width = "100%";
    particlesDiv.style.height = "100%";
    bgContainer.appendChild(particlesDiv);
    
    particlesJS('vanta-or-particles-bg', {
      particles: {
        number: { value: 80, density: { enable: true, value_area: 1000 } },
        color: { value: '#6366f1' },
        shape: { type: 'circle' },
        opacity: { value: 0.25, random: false },
        size: { value: 2.5, random: true },
        line_linked: { enable: true, distance: 160, color: '#00f2fe', opacity: 0.15, width: 1 },
        move: { enable: true, speed: 1.5, direction: 'none', random: true, straight: false }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' }
        },
        modes: {
          grab: { distance: 180, line_linked: { opacity: 0.35 } }
        }
      },
      retina_detect: true
    });
  }
}

// ==================== SUMMARY VIEW LOGIC ====================
function renderSummaryView(filterCategory = "all") {
  const container = document.getElementById("summary-grid-container");
  if (!container) return;
  
  const filtered = filterCategory === "all" 
    ? libraries 
    : libraries.filter(lib => lib.category === filterCategory);
    
  let html = "";
  filtered.forEach(lib => {
    let iconClass = "fa-solid fa-cube";
    if (lib.category === "Data Visualization") iconClass = "fa-solid fa-chart-column";
    else if (lib.category === "UI Components") iconClass = "fa-solid fa-puzzle-piece";
    else if (lib.category === "Animations") iconClass = "fa-solid fa-circle-play";
    else if (lib.category === "Multimedia") iconClass = "fa-solid fa-photo-film";
    else if (lib.category === "Utilities") iconClass = "fa-solid fa-screwdriver-wrench";

    html += `
      <div class="summary-card" onclick="window.location.hash='#${lib.id}'">
        <div class="summary-card-header">
          <i class="${iconClass} summary-card-icon"></i>
          <span class="summary-card-category">${lib.category}</span>
        </div>
        <h3 class="summary-card-title">${lib.name}</h3>
        <p class="summary-card-desc">${lib.description}</p>
        <div class="summary-card-footer">
          <span class="summary-card-license"><i class="fa-solid fa-scale-balanced"></i> ${lib.license}</span>
          <span class="summary-card-usecase">${lib.usecase}</span>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

function initSummaryFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      filterButtons.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      const category = e.target.getAttribute("data-category");
      renderSummaryView(category);
    });
  });
}
