/**
 * 數簿仔 HKBookJai 全站導航、相片展示牆、動態轉場及頁尾渲染器
 * 採用 Phosphor 單一線寬 SVG 圖示與 IntersectionObserver 動畫
 */
(function () {
  const body = document.body;
  const currentId = body.dataset.toolId || 'save-goal';
  const root = body.dataset.root || './';
  const cfg = window.SITE_CONFIG || {
    brandZh: '數簿仔',
    brandEn: 'HKBookJai',
    brandName: '數簿仔 HKBookJai',
    brandTag: '香港免費理財及生活工具箱',
    year: 2026
  };
  const tools = window.TOOLS_REGISTRY || [];

  function resolveUrl(path) {
    if (!path) return root;
    return root + path;
  }

  // Phosphor Regular (stroke-width 1.75) inline SVGs
  const ICONS = {
    ledger: '<svg width="16" height="16" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="40" y="32" width="176" height="192" rx="16"/><line x1="80" y1="32" x2="80" y2="224"/><line x1="116" y1="88" x2="176" y2="88"/><line x1="116" y1="128" x2="176" y2="128"/></svg>',
    arrowUpRight: '<svg class="icon-svg" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="64" y1="192" x2="192" y2="64"/><polyline points="88 64 192 64 192 168"/></svg>',
    check: '<svg class="icon-svg" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="40 144 96 200 224 72"/></svg>'
  };

  // 0. Inject Skip-to-Content Link
  const mainTarget = document.querySelector('main');
  if (mainTarget && !mainTarget.id) {
    mainTarget.id = 'main-workspace';
  }
  if (mainTarget && !document.querySelector('.skip-link')) {
    const skip = document.createElement('a');
    skip.className = 'skip-link';
    skip.href = '#' + mainTarget.id;
    skip.textContent = '跳至主要計算器內容';
    body.insertBefore(skip, body.firstChild);
  }

  // 1. Render Floating Translucent Navigation + Full-Height Mobile Drawer
  const navHost = document.getElementById('site-nav');
  if (navHost) {
    const liveTools = tools.filter(t => t.status === 'live');
    const desktopLinks = liveTools.map(t => {
      const isActive = t.id === currentId;
      return `<a class="site-nav-link${isActive ? ' active' : ''}" href="${resolveUrl(t.path)}"${isActive ? ' aria-current="page"' : ''}>${t.name}</a>`;
    }).join('');

    const mobileLinks = liveTools.map((t, idx) => {
      const isActive = t.id === currentId;
      const delay = Math.min(340, idx * 60);
      return `
        <a class="mobile-drawer-link${isActive ? ' active' : ''}" href="${resolveUrl(t.path)}" style="transition-delay:${delay}ms"${isActive ? ' aria-current="page"' : ''}>
          <div>
            <div class="mobile-link-cat">${t.category}</div>
            <div class="mobile-link-title">${t.fullName}</div>
          </div>
          ${isActive ? ICONS.check : ICONS.arrowUpRight}
        </a>
      `;
    }).join('');

    navHost.innerHTML = `
      <div class="nav-float-shell">
        <nav class="site-nav" aria-label="全站工具導航">
          <a class="site-brand" href="${resolveUrl('')}">
            <span class="site-brand-mark">${ICONS.ledger}</span>
            <span>${cfg.brandZh}</span>
            <span class="site-brand-en">${cfg.brandEn}</span>
          </a>
          <div class="site-nav-links">
            ${desktopLinks}
          </div>
          <button type="button" id="mobileMenuBtn" class="menu-toggle-btn" aria-expanded="false" aria-controls="mobileDrawer" aria-label="開啟工具選單">
            <span class="menu-bars" aria-hidden="true">
              <span class="menu-bar top"></span>
              <span class="menu-bar bottom"></span>
            </span>
          </button>
        </nav>
      </div>
      <div id="mobileDrawer" class="mobile-drawer" aria-hidden="true">
        <div class="mobile-drawer-list">
          ${mobileLinks}
        </div>
        <div class="footer-bottom">
          <span>${cfg.brandName} · ${cfg.brandTag}</span>
          <a href="${resolveUrl('privacy/')}">私隱及免責聲明</a>
        </div>
      </div>
    `;

    const menuBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const open = body.classList.toggle('menu-open');
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? '關閉工具選單' : '開啟工具選單');
        drawer.setAttribute('aria-hidden', String(!open));
      });
      drawer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          body.classList.remove('menu-open');
          menuBtn.setAttribute('aria-expanded', 'false');
          drawer.setAttribute('aria-hidden', 'true');
        });
      });
    }
  }

  // 2. Render Asymmetric Photographic Tool Bento Showcase
  const hubHost = document.getElementById('site-tool-hub');
  if (hubHost) {
    const cardsHtml = tools.map(t => {
      const isCurrent = t.id === currentId;
      const spanClass = t.bentoSpan || 'bento-6';
      const imgUrl = resolveUrl(t.image);

      return `
        <a class="tool-photo-card ${spanClass}${isCurrent ? ' current' : ''}" href="${resolveUrl(t.path)}"${isCurrent ? ' aria-current="page"' : ''}>
          <div class="tool-card-media">
            <img src="${imgUrl}" alt="${t.imageAlt}" loading="lazy" width="640" height="360" />
            <span class="tool-card-tag">${isCurrent ? '目前使用中' : t.category}</span>
          </div>
          <div class="tool-card-body">
            <h3 class="tool-name">${t.fullName}</h3>
            <p class="tool-desc">${t.desc}</p>
            <span class="tool-cta-line">
              <span>${isCurrent ? '正在此頁面試算' : t.ctaText}</span>
              ${isCurrent ? ICONS.check : ICONS.arrowUpRight}
            </span>
          </div>
        </a>
      `;
    }).join('');

    hubHost.innerHTML = `
      <section id="all-tools" class="hub-section reveal-on-scroll" aria-label="全部香港理財及生活工具">
        <div class="hub-header">
          <div>
            <h2>香港日常理財與生活工具集</h2>
          </div>
          <p>專為香港稅制、置業按揭、旅途分帳與小店經營而設，所有數據只留在你的裝置瀏覽器內。</p>
        </div>
        <div class="tool-bento">${cardsHtml}</div>
      </section>
    `;
  }

  // 3. Render Editorial Footer with Legal & Main Paths
  const footerHost = document.getElementById('site-footer');
  if (footerHost) {
    const note = body.dataset.footerNote || '本站所有計算均於你的瀏覽器本地完成，不會上傳任何個人財務資料；試算結果僅供日常規劃參考，不構成任何投資、稅務或按揭建議。';
    const quickLinks = tools
      .filter(t => t.status === 'live')
      .map(t => `<a href="${resolveUrl(t.path)}">${t.name}</a>`)
      .join('');

    footerHost.innerHTML = `
      <footer class="footer-card reveal-on-scroll">
        <div class="footer-top">
          <div>
            <div class="footer-brand-title">${cfg.brandName}</div>
            <p class="footer-note">${note}</p>
          </div>
          <nav class="footer-links" aria-label="頁尾快速連結">
            ${quickLinks}
            <a href="${resolveUrl('privacy/')}">私隱政策及使用條款</a>
          </nav>
        </div>
        <div class="footer-bottom">
          <span>© ${cfg.year} ${cfg.brandName} · ${cfg.brandTag}</span>
          <span>100% 瀏覽器本地運算 · 零伺服器追蹤</span>
        </div>
      </footer>
    `;
  }

  // 4. IntersectionObserver Scroll Reveals (once, weighted curve)
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll('.reveal-on-scroll');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    revealTargets.forEach(el => io.observe(el));
  }

  // 5. Word-by-word Tagline Reveal on Scroll (B11)
  const taglineEl = document.querySelector('[data-tagline-reveal]');
  if (taglineEl) {
    const words = taglineEl.querySelectorAll('.reveal-word');
    if (prefersReduced || words.length === 0) {
      words.forEach(w => w.classList.add('active'));
    } else {
      let ticking = false;
      function updateWords() {
        const rect = taglineEl.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        // Start activating when top enters 82% of viewport, finish by 32%
        const progress = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (vh * 0.50)));
        const activeCount = Math.round(progress * words.length);
        words.forEach((w, idx) => {
          w.classList.toggle('active', idx < activeCount);
        });
        ticking = false;
      }

      const tagObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            updateWords();
          }
        });
      }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
      tagObserver.observe(taglineEl);

      window.addEventListener('scroll', () => {
        if (!ticking) {
          window.requestAnimationFrame(updateWords);
          ticking = true;
        }
      }, { passive: true });
      updateWords();
    }
  }
})();
