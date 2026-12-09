// ../assets/portfolio-engine.js
document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Render portfolio grid if sectorConfig is defined on the page
  if (typeof sectorConfig !== 'undefined') {
    renderPortfolio(sectorConfig);
  }
});

function renderPortfolio(config) {
  const gridContainer = document.getElementById('portfolio-grid');
  if (!gridContainer) return;
  gridContainer.innerHTML = '';

  config.projects.forEach((item) => {
    const article = document.createElement('article');
    article.className = 'card';

    let imageHtml = `<img src="${item.image}" alt="${item.title}" class="thumb">`;
    
    if (item.link && item.link.trim() !== "") {
      imageHtml = `<a href="#" onclick="openProjectViewer('${item.link}'); return false;">${imageHtml}</a>`;
    }

    article.innerHTML = `
      ${imageHtml}
      <h3>${item.link ? `<a href="#" onclick="openProjectViewer('${item.link}'); return false;" style="color: var(--accent);">${item.title}</a>` : item.title}</h3>
      <p class="meta">${item.meta ? item.meta : ""}</p>
      <p>${item.description}</p>
    `;

    gridContainer.appendChild(article);
  });
}

// Viewer Control Functions (Portfolio Iframe Viewer)
function openProjectViewer(url) {
  document.getElementById('mainPortfolioView').style.display = 'none';
  document.getElementById('viewerWrapper').classList.add('active');
  document.getElementById('projectIframe').src = url;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeProjectViewer() {
  const container = document.getElementById('projectViewerContainer');
  if (container && container.classList.contains('fullscreen')) {
    toggleFullscreen('projectViewerContainer', 'expandBtn');
  }
  
  document.getElementById('viewerWrapper').classList.remove('active');
  document.getElementById('mainPortfolioView').style.display = 'block';
  document.getElementById('projectIframe').src = '';
}

// Universal Fullscreen Toggle (Works for Portfolio Viewers & Maps)
function toggleFullscreen(containerId = 'projectViewerContainer', btnId = 'expandBtn') {
  const container = document.getElementById(containerId);
  const btn = document.getElementById(btnId);
  if (!container || !btn) return;
  
  container.classList.toggle('fullscreen');
  
  if (container.classList.contains('fullscreen')) {
    btn.textContent = ' 🗗 ';
    document.body.style.overflow = 'hidden';
  } else {
    btn.textContent = ' ⛶ ';
    document.body.style.overflow = '';
  }
}

// Append Google Translate script and hidden element on page load
document.addEventListener('DOMContentLoaded', () => {
  // 1. Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Render portfolio grid if sectorConfig is defined on the page
  if (typeof sectorConfig !== 'undefined') {
    renderPortfolio(sectorConfig);
  }

  // 3. Inject Google Translate hidden element and script globally
  if (!document.getElementById('google_translate_element')) {
    const translateDiv = document.createElement('div');
    translateDiv.id = 'google_translate_element';
    translateDiv.style.display = 'none';
    document.body.appendChild(translateDiv);

    // Define global callback expected by Google
    window.googleTranslateElementInit = function() {
      new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'fr,en',
        autoDisplay: false
      }, 'google_translate_element');
    };

    // Load Google Translate script dynamically
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(script);
  }
});

// Helper to execute the actual Google Translate switch
function executeFrenchTranslation() {
  const selectField = document.querySelector('.goog-te-combo');
  if (selectField) {
    selectField.value = 'fr';
    selectField.dispatchEvent(new Event('change'));

    // Reveal the translation disclaimer in the footer
    const disclaimer = document.getElementById('translationDisclaimer');
    if (disclaimer) {
      disclaimer.classList.add('visible');
    }
  } else {
    alert("Translation engine is still loading. Please try again in a moment.");
  }
}

// Create and show the Section 3.2 Google Translate notice modal
function showTranslateNoticeModal(onConfirm) {
  let modal = document.getElementById('translateNoticeModal');

  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'translateNoticeModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'translateModalTitle');
    modal.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      z-index: 9999;
    `;

    modal.innerHTML = `
      <div style="
        background: var(--bg, #181a1b);
        color: var(--text, #f1f1f1);
        border: 1px solid var(--border, #333);
        border-radius: 6px;
        max-width: 520px;
        width: 100%;
        padding: 1.5rem;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
        font-family: 'Montserrat', sans-serif;
        line-height: 1.6;
      ">
        <h3 id="translateModalTitle" style="margin: 0 0 0.75rem 0; font-size: 1.2rem; color: var(--accent, #4ade80);">
          Website Translation Notice (Privacy Policy – Section 3.2)
        </h3>
        <p style="margin: 0 0 1rem 0; font-size: 0.95rem;">
          Using the Google Translate widget is for convenience only; the original English version remains the sole official text.
        </p>
        <p style="margin: 0 0 1.25rem 0; font-size: 0.95rem;">
          Translation usage is subject to 
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style="color: var(--accent, #4ade80); text-decoration: underline;">Google’s Privacy Policy</a> 
          and terms. No data collected by Google is transmitted to or stored by Conception Radical. 
          See our <a href="privacy-policy.html" style="color: var(--accent, #4ade80); text-decoration: underline;">Privacy Policy</a> for details.
        </p>
        <div style="display: flex; justify-content: flex-end; gap: 0.75rem; flex-wrap: wrap;">
          <button type="button" id="translateCancelBtn" style="
            padding: 0.55rem 1rem;
            background: transparent;
            color: var(--muted, #bbb);
            border: 1px solid var(--border, #444);
            border-radius: 4px;
            font-family: inherit;
            font-weight: 500;
            cursor: pointer;
          ">Cancel</button>
          <button type="button" id="translateConfirmBtn" style="
            padding: 0.55rem 1.1rem;
            background: var(--accent, #4ade80);
            color: #181a1b;
            border: none;
            border-radius: 4px;
            font-family: inherit;
            font-weight: 600;
            cursor: pointer;
          ">Accept &amp; Translate to French</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Close when clicking the dark backdrop
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.style.display = 'none';
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.style.display === 'flex') {
        modal.style.display = 'none';
      }
    });
  }

  const cancelBtn = document.getElementById('translateCancelBtn');
  const confirmBtn = document.getElementById('translateConfirmBtn');

  cancelBtn.onclick = () => {
    modal.style.display = 'none';
  };

  confirmBtn.onclick = () => {
    modal.style.display = 'none';
    sessionStorage.setItem('cr_translate_notice_accepted', 'true');
    onConfirm();
  };

  modal.style.display = 'flex';
  confirmBtn.focus();
}

// Global function to trigger French translation after showing Section 3.2 notice
function triggerFrenchTranslation() {
  const selectField = document.querySelector('.goog-te-combo');
  if (!selectField) {
    alert("Translation engine is still loading. Please try again in a moment.");
    return;
  }

  // If already accepted in this browser session, translate immediately
  if (sessionStorage.getItem('cr_translate_notice_accepted') === 'true') {
    executeFrenchTranslation();
    return;
  }

  // Otherwise show the Section 3.2 privacy disclosure first
  showTranslateNoticeModal(executeFrenchTranslation);
}

