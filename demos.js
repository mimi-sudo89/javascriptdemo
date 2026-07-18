// ==================== CODEX LIBRARIES DEMO IMPLEMENTATIONS ====================
window.CodexDemos = {
  
  // 1. Chart.js
  chartjs: () => {
    const ctx = document.getElementById('chartjs-demo-canvas');
    if (!ctx) return;
    
    const myChart = new Chart(ctx.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
        datasets: [{
          label: '득표수 (Votes)',
          data: [12, 19, 3, 5, 2, 3],
          backgroundColor: [
            'rgba(255, 99, 132, 0.3)',
            'rgba(54, 162, 235, 0.3)',
            'rgba(255, 206, 86, 0.3)',
            'rgba(75, 192, 192, 0.3)',
            'rgba(153, 102, 255, 0.3)',
            'rgba(255, 159, 64, 0.3)'
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)'
          ],
          borderWidth: 1.5
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            labels: { color: 'var(--text-color)' }
          }
        },
        scales: {
          x: { grid: { color: 'var(--panel-border)' }, ticks: { color: 'var(--text-muted)' } },
          y: { grid: { color: 'var(--panel-border)' }, ticks: { color: 'var(--text-muted)' }, beginAtZero: true }
        }
      }
    });
    
    // Return instance for any possible cleanup
    return myChart;
  },

  // 2. ApexCharts
  apexcharts: () => {
    const el = document.querySelector("#apex-demo-chart");
    if (!el) return;
    
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    
    const options = {
      series: [{
        name: '방문자 수',
        data: [31, 40, 28, 51, 42, 109, 100]
      }, {
        name: '신규 가입자 수',
        data: [11, 32, 45, 32, 34, 52, 41]
      }],
      chart: {
        height: 320,
        type: 'area',
        foreColor: 'var(--text-muted)',
        background: 'transparent',
        toolbar: { show: false }
      },
      colors: ['#00f2fe', '#ec4899'],
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 3 },
      xaxis: {
        categories: ["월", "화", "수", "목", "금", "토", "일"],
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      grid: { borderColor: 'var(--panel-border)' },
      tooltip: { theme: theme },
      legend: { labels: { colors: 'var(--text-color)' } }
    };

    const chart = new ApexCharts(el, options);
    chart.render();
    return chart;
  },

  // 3. Vis.js Network
  visjs: () => {
    const container = document.getElementById("vis-demo-network");
    if (!container) return;
    
    const data = {
      nodes: new vis.DataSet([
        { id: 1, label: "중앙 서버", color: { background: "#6366f1", border: "#4f46e5" }, shape: "box", font: { color: "#ffffff" } },
        { id: 2, label: "클라이언트 A", color: { background: "#00f2fe", border: "#4facfe" }, shape: "dot" },
        { id: 3, label: "클라이언트 B", color: { background: "#00f2fe", border: "#4facfe" }, shape: "dot" },
        { id: 4, label: "데이터베이스", color: { background: "#ec4899", border: "#db2777" }, shape: "database", font: { color: "#ffffff" } },
        { id: 5, label: "백업 스토리지", color: { background: "#10b981", border: "#059669" }, shape: "box", font: { color: "#ffffff" } }
      ]),
      edges: new vis.DataSet([
        { from: 1, to: 2, color: { color: "#4facfe" } },
        { from: 1, to: 3, color: { color: "#4facfe" } },
        { from: 1, to: 4, color: { color: "#6366f1" } },
        { from: 4, to: 5, color: { color: "#10b981" } }
      ])
    };

    const options = {
      physics: { stabilization: true },
      nodes: { font: { size: 13, color: 'var(--text-color)' } },
      edges: { width: 2 }
    };

    const network = new vis.Network(container, data, options);
    return network;
  },

  // 4. Swiper.js
  swiper: () => {
    if (!document.querySelector('.swiper-demo-container')) return;
    
    const sw = new Swiper('.swiper-demo-container', {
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
    });
    return sw;
  },

  // 5. SortableJS
  sortablejs: () => {
    const el = document.getElementById('sortable-list');
    if (!el) return;
    
    const sortable = Sortable.create(el, {
      animation: 180,
      ghostClass: 'sortable-ghost',
      dragClass: 'sortable-drag'
    });
    return sortable;
  },

  // 6. Flatpickr
  flatpickr: () => {
    const el = document.getElementById('flatpickr-demo');
    if (!el) return;
    
    const fp = flatpickr(el, {
      mode: "range",
      minDate: "today",
      dateFormat: "Y-m-d",
      theme: "dark"
    });
    return fp;
  },

  // 7. Choices.js
  choices: () => {
    const element = document.getElementById('choices-demo');
    if (!element) return;
    
    const choices = new Choices(element, {
      removeItemButton: true,
      maxItemCount: 5,
      searchResultLimit: 5,
      renderChoiceLimit: 5,
      noChoicesText: '선택할 수 있는 태그가 없습니다.',
      noResultsText: '결과가 없습니다.'
    });
    return choices;
  },

  // 8. SweetAlert2
  sweetalert: () => {
    const successBtn = document.getElementById('swal-btn-success');
    const confirmBtn = document.getElementById('swal-btn-confirm');
    
    if (successBtn) {
      successBtn.addEventListener('click', () => {
        Swal.fire({
          icon: 'success',
          title: '성공적으로 처리되었습니다!',
          text: '코덱스 프로젝트의 SweetAlert 데모입니다.',
          confirmButtonColor: '#6366f1'
        });
      });
    }

    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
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
            Swal.fire({
              title: '삭제 완료!',
              text: '파일이 성공적으로 삭제되었습니다.',
              icon: 'success',
              confirmButtonColor: '#6366f1'
            });
          }
        });
      });
    }
  },

  // 9. Tippy.js
  tippy: () => {
    const hoverEl = document.getElementById('tippy-hover');
    const clickEl = document.getElementById('tippy-click');
    
    if (hoverEl) {
      tippy(hoverEl, {
        content: '안녕하세요! 이것은 호버 툴팁입니다 🚀',
        placement: 'top',
        animation: 'scale'
      });
    }

    if (clickEl) {
      tippy(clickEl, {
        content: '클릭형 툴팁입니다! 바깥쪽을 클릭하면 닫힙니다.',
        trigger: 'click',
        placement: 'bottom'
      });
    }
  },

  // 10. Quill.js
  quill: () => {
    if (!document.getElementById('quill-editor')) return;
    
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
    });
    return quill;
  },

  // 11. Grid.js
  gridjs: () => {
    const container = document.getElementById("gridjs-table-container");
    if (!container) return;
    
    const grid = new gridjs.Grid({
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
      language: {
        search: { placeholder: '검색...' },
        pagination: {
          showing: '표시 중:',
          to: '부터',
          of: '까지, 전체',
          results: '개 결과'
        }
      }
    });
    
    grid.render(container);
    return grid;
  },

  // 12. Split.js
  splitjs: () => {
    if (!document.getElementById('split-pane-1') || !document.getElementById('split-pane-2')) return;
    
    const split = Split(['#split-pane-1', '#split-pane-2'], {
      sizes: [50, 50],
      minSize: 100,
      gutterSize: 8,
      cursor: 'col-resize'
    });
    return split;
  },

  // 13. Intro.js
  introjs: () => {
    const btn = document.getElementById('run-intro-btn');
    if (!btn) return;
    
    btn.addEventListener('click', () => {
      introJs().setOptions({
        nextLabel: '다음',
        prevLabel: '이전',
        doneLabel: '완료',
        steps: [{
          intro: "온보딩 데모 투어를 시작합니다! ✨"
        }, {
          element: document.querySelector('#demo-card-intro-target'),
          intro: "여기서 선택한 라이브러리의 데모 조각들이 직접 작동하고 렌더링됩니다.",
          position: 'bottom'
        }, {
          element: document.querySelector('#code-card-intro-target'),
          intro: "여기서 데모를 구현한 코드를 구문 색상이 강조된 상태로 확인할 수 있습니다.",
          position: 'left'
        }]
      }).start();
    });
  },

  // 14. AOS
  aos: () => {
    AOS.init({
      duration: 800,
      once: false
    });
    // Refresh for scroll inside specific container
    setTimeout(() => {
      AOS.refresh();
    }, 100);
  },

  // 15. Canvas-Confetti
  "canvas-confetti": () => {
    const basicBtn = document.getElementById('confetti-basic-btn');
    const sideBtn = document.getElementById('confetti-side-btn');
    
    if (basicBtn) {
      basicBtn.addEventListener('click', () => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      });
    }

    if (sideBtn) {
      sideBtn.addEventListener('click', () => {
        const duration = 2.5 * 1000;
        const end = Date.now() + duration;

        (function frame() {
          confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
          });
          confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        }());
      });
    }
  },

  // 16. Vanilla-Tilt.js
  "vanilla-tilt": () => {
    const el = document.getElementById("tilt-box-card");
    if (!el) return;
    
    VanillaTilt.init(el, {
      max: 20,
      speed: 300,
      glare: true,
      "max-glare": 0.4,
    });
  },

  // 17. Typed.js
  typedjs: () => {
    const target = document.getElementById('typed-text-target');
    if (!target) return;
    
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
    });
    
    return typed;
  },

  // 18. Particles.js
  particlesjs: () => {
    if (!document.getElementById('particles-demo-canvas')) return;
    
    particlesJS('particles-demo-canvas', {
      particles: {
        number: { value: 50, density: { enable: true, value_area: 800 } },
        color: { value: '#00f2fe' },
        shape: { type: 'circle' },
        opacity: { value: 0.6, random: false },
        size: { value: 3.5, random: true },
        line_linked: { enable: true, distance: 120, color: '#00f2fe', opacity: 0.35, width: 1 },
        move: { enable: true, speed: 2.5, direction: 'none', random: false, straight: false }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' }
        }
      },
      retina_detect: true
    });
  },

  // 19. Anime.js
  animejs: () => {
    const btn = document.getElementById('run-anime-btn');
    if (!btn) return;
    
    btn.addEventListener('click', () => {
      anime({
        targets: '.anime-box-item',
        translateX: 120,
        rotate: '1turn',
        backgroundColor: '#ffb199',
        duration: 1500,
        delay: anime.stagger(150),
        direction: 'alternate',
        loop: false,
        easing: 'easeInOutQuad'
      });
    });
  },

  // 20. ScrollReveal.js
  scrollreveal: () => {
    const container = document.getElementById('sr-reveal-wrapper');
    if (!container) return;
    
    const sr = ScrollReveal({
      container: container,
      reset: true
    });

    sr.reveal('.sr-reveal-title', {
      duration: 800,
      origin: 'bottom',
      distance: '40px',
      opacity: 0,
      scale: 0.9
    });
  },

  // 21. Vanta.js
  vantajs: () => {
    const el = document.getElementById("vanta-demo-viewport");
    if (!el) return;
    
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    const effect = VANTA.WAVES({
      el: "#vanta-demo-viewport",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      color: isDark ? 0x080c14 : 0xe2e8f0,
      shininess: isDark ? 40.00 : 25.00,
      waveHeight: 12.00,
      waveSpeed: 0.60,
      zoom: 1.05
    });
    
    return effect; // Pass back to save instance and call destroy() on route change
  },

  // 22. Cropper.js
  cropperjs: () => {
    const image = document.getElementById('cropper-demo-img');
    const getBtn = document.getElementById('cropper-get-btn');
    
    if (!image) return;
    
    const cropper = new Cropper(image, {
      aspectRatio: 1,
      viewMode: 1,
      autoCropArea: 0.7
    });

    if (getBtn) {
      getBtn.addEventListener('click', () => {
        const canvas = cropper.getCroppedCanvas({ width: 100, height: 100 });
        const preview = document.getElementById('cropper-result-preview');
        if (!preview) return;
        
        preview.innerHTML = '';
        preview.style.display = 'block';
        
        const croppedImg = document.createElement('img');
        croppedImg.src = canvas.toDataURL();
        croppedImg.style.width = '100%';
        croppedImg.style.height = '100%';
        preview.appendChild(croppedImg);
        
        // window alert substitute helper
        if (window.showToast) {
          window.showToast("크롭 이미지가 둥근 썸네일로 생성되었습니다!");
        }
      });
    }
    
    return cropper;
  },

  // 23. QRious
  qrious: () => {
    const input = document.getElementById('qr-input-text');
    const canvas = document.getElementById('qr-canvas-demo');
    
    if (!canvas || !input) return;
    
    const qr = new QRious({
      element: canvas,
      size: 140,
      value: input.value || 'https://google.com',
      background: '#ffffff',
      foreground: '#0b0f19'
    });

    input.addEventListener('input', (e) => {
      qr.value = e.target.value || ' ';
    });
  },

  // 24. Viewer.js
  viewerjs: () => {
    const gallery = document.getElementById('viewer-demo-gallery');
    if (!gallery) return;
    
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
    });
    return viewer;
  },

  // 25. Plyr
  plyr: () => {
    const video = document.getElementById('plyr-demo-video');
    if (!video) return;
    
    const player = new Plyr(video, {
      controls: ['play-large', 'play', 'progress', 'current-time', 'mute', 'volume', 'fullscreen']
    });
    return player;
  },

  // 26. Fuse.js
  fusejs: () => {
    const input = document.getElementById('fuse-demo-search-input');
    const resultsContainer = document.getElementById('fuse-search-results');
    
    if (!input || !resultsContainer) return;
    
    const demoData = [
      { title: "Chart.js", category: "Visualization" },
      { title: "Swiper.js", category: "Slider" },
      { title: "SweetAlert2", category: "Modal" },
      { title: "Canvas-Confetti", category: "Animation" }
    ];

    const fuseOptions = { keys: ['title', 'category'], threshold: 0.4 };
    const fuseEngine = new Fuse(demoData, fuseOptions);

    input.addEventListener('input', (e) => {
      const query = e.target.value;
      if (!query) {
        resultsContainer.innerText = "결과가 여기에 표시됩니다.";
        return;
      }
      const results = fuseEngine.search(query);
      if(results.length === 0) {
        resultsContainer.innerText = "일치하는 항목이 없습니다.";
      } else {
        resultsContainer.innerHTML = results.map(r => 
          `<b>${r.item.title}</b> (${r.item.category})`
        ).join('<br>');
      }
    });
  },

  // 27. Clipboard.js
  clipboard: () => {
    const btn = document.getElementById('clipboard-copy-demo-btn');
    if (!btn) return;
    
    const cp = new ClipboardJS(btn);

    cp.on('success', function(e) {
      if (window.showToast) {
        window.showToast("성공적으로 클립보드에 복사되었습니다!");
      }
      e.clearSelection();
    });

    cp.on('error', function(e) {
      if (window.showToast) {
        window.showToast("복사 실패 😢");
      }
    });
    
    return cp;
  },

  // 28. CountUp.js
  countup: () => {
    const target = document.getElementById('countup-demo-number');
    const trigger = document.getElementById('countup-trigger-btn');
    
    if (!target) return;
    
    const countUpObj = new window.countUp.CountUp('countup-demo-number', 2026, {
      duration: 2.2,
      useEasing: true,
      useGrouping: true,
      separator: ','
    });

    if (!countUpObj.error) {
      countUpObj.start();
    }

    if (trigger) {
      trigger.addEventListener('click', () => {
        countUpObj.reset();
        countUpObj.start();
      });
    }
    
    return countUpObj;
  },

  // 29. Day.js
  dayjs: () => {
    const todayEl = document.getElementById('dayjs-today');
    const diffEl = document.getElementById('dayjs-diff');
    
    if (todayEl) {
      todayEl.innerText = dayjs().format('YYYY년 MM월 DD일 HH시 mm분 ss초');
    }
    
    if (diffEl) {
      const newYear = dayjs('2027-01-01');
      const diffDays = newYear.diff(dayjs(), 'day');
      diffEl.innerText = diffDays;
    }
  },

  // 30. Prism.js
  prismjs: () => {
    // Loaded by default dynamically on selection of route.
  }
};
