/**
 * 自動渲染全站共用導航列、相關工具區及頁尾
 * 使用方式：在 <body data-tool-id="hk-buy-home" data-root="../"> 引入本檔案
 */
(function () {
  const body = document.body;
  const currentId = body.dataset.toolId || 'save-goal';
  const root = body.dataset.root || './';
  const cfg = window.SITE_CONFIG || { brandName: '今天存了沒', brandTag: '香港免費工具箱', year: 2026 };
  const tools = window.TOOLS_REGISTRY || [];

  function resolveUrl(path) {
    if (!path) return root;
    return root + path;
  }

  // 1. Render Top Navigation
  const navHost = document.getElementById('site-nav');
  if (navHost) {
    const liveTools = tools.filter(t => t.status === 'live');
    const linksHtml = liveTools.map(t => {
      const isActive = t.id === currentId;
      const newBadge = t.isNew && !isActive ? '<span class="nav-new-dot">NEW</span>' : '';
      return `<a class="site-nav-link${isActive ? ' active' : ''}" href="${resolveUrl(t.path)}">${t.icon} ${t.name}${newBadge}</a>`;
    }).join('');

    navHost.innerHTML = `
      <div class="site-nav-wrap">
        <nav class="site-nav" aria-label="主導航">
          <a class="site-brand" href="${resolveUrl('')}">
            <span class="site-brand-logo" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="24" fill="#fbbf24" />
                <text x="32" y="41" text-anchor="middle" font-size="28" font-weight="800" fill="#0f766e" font-family="sans-serif">$</text>
              </svg>
            </span>
            <span>${cfg.brandName}</span>
            <span class="site-brand-tag">${cfg.brandTag}</span>
          </a>
          <div class="site-nav-links">
            ${linksHtml}
            <a class="site-nav-link" href="#all-tools">🧰 全部工具</a>
          </div>
        </nav>
      </div>
    `;
  }

  // 2. Render Tool Hub Directory (Internal Linking)
  const hubHost = document.getElementById('site-tool-hub');
  if (hubHost) {
    const cardsHtml = tools.map(t => {
      const isCurrent = t.id === currentId;
      const isLive = t.status === 'live';
      const badgeClass = isCurrent ? 'live' : (t.isNew ? 'hot' : (isLive ? 'live' : ''));
      const badgeText = isCurrent ? '正在使用' : t.badge;

      if (isLive) {
        return `
          <a class="tool-card${isCurrent ? ' current' : ''}" href="${resolveUrl(t.path)}">
            <div class="tool-card-top">
              <span class="tool-icon" aria-hidden="true">${t.icon}</span>
              <span class="tool-badge ${badgeClass}">${badgeText}</span>
            </div>
            <div class="tool-name">${t.fullName}</div>
            <div class="tool-desc">${t.desc}</div>
          </a>
        `;
      }

      return `
        <div class="tool-card planned" aria-disabled="true">
          <div class="tool-card-top">
            <span class="tool-icon" aria-hidden="true">${t.icon}</span>
            <span class="tool-badge">${badgeText}</span>
          </div>
          <div class="tool-name">${t.fullName}</div>
          <div class="tool-desc">${t.desc}</div>
        </div>
      `;
    }).join('');

    hubHost.innerHTML = `
      <section id="all-tools" class="hub-section" aria-label="更多免費工具">
        <div class="hub-header">
          <h2>🧰 免費香港理財 ＆ 生活工具箱</h2>
          <p>100% 瀏覽器本地運算・無需註冊・持續更新中</p>
        </div>
        <div class="tool-grid">${cardsHtml}</div>
      </section>
    `;
  }

  // 3. Render Unified Footer
  const footerHost = document.getElementById('site-footer');
  if (footerHost) {
    const note = body.dataset.footerNote || '本工具所有計算均於你的瀏覽器本地完成，不會上傳任何個人財務資料；結果僅供參考，不構成任何投資或按揭建議。';
    footerHost.innerHTML = `
      <footer class="footer">
        <div>© ${cfg.year} ${cfg.brandName} · ${cfg.brandTag}</div>
        <div>${note}</div>
      </footer>
    `;
  }
})();
