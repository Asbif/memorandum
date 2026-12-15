/**
 * Latimojong Academy — Landing Page Controller & Shared UI Helpers (UI/UX Pro Max)
 */
(function (global) {
  'use strict';

  const Data = global.LatimojongData;
  const Auth = global.LatimojongAuth;
  let lastFocusedEl = null;

  // Shared Speech + Gentle Audio Fallback
  function speakIndigenousSentence(text, statusEl) {
    if (statusEl) {
      statusEl.textContent = 'Memutar pelafalan...';
    }
    if ('speechSynthesis' in global && typeof global.SpeechSynthesisUtterance !== 'undefined') {
      try {
        global.speechSynthesis.cancel();
        const utter = new global.SpeechSynthesisUtterance(text);
        utter.lang = 'id-ID';
        utter.rate = 0.86;
        utter.pitch = 1.05;
        utter.onend = function () {
          if (statusEl) statusEl.textContent = 'Selesai diputar — yuk ucapkan bersama!';
        };
        utter.onerror = function () {
          playFriendlyChime();
          if (statusEl) statusEl.textContent = 'Simulasi audio aktif — ikuti irama kata di atas!';
        };
        global.speechSynthesis.speak(utter);
        return;
      } catch (e) {
        // Fall through to Web Audio chime
      }
    }
    playFriendlyChime();
    if (statusEl) statusEl.textContent = 'Simulasi audio aktif — ucapkan dengan lantang!';
  }

  function playFriendlyChime() {
    try {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99];
      notes.forEach(function (freq, i) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.12);
        osc.stop(ctx.currentTime + i * 0.12 + 0.26);
      });
    } catch (e) {
      // Ignore audio errors
    }
  }

  function initMobileNav() {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('primary-nav');
    if (btn && nav) {
      btn.addEventListener('click', function () {
        const open = nav.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          nav.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  function initScrollReveal() {
    const prefersReduced =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in global)) return;

    const cards = document.querySelectorAll('.bento-card, .mountain-card, .package-card, .story-card');
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    cards.forEach(function (card, idx) {
      card.classList.add('reveal-card');
      // Only animate below-the-fold cards gently
      if (card.getBoundingClientRect().top > global.innerHeight * 0.9) {
        card.style.transitionDelay = ((idx % 4) * 50) + 'ms';
        card.classList.add('is-pending');
        obs.observe(card);
      }
    });
  }

  function openAccessibleModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    lastFocusedEl = document.activeElement;
    el.classList.add('is-open');
    const focusable = el.querySelector('input, select, button.btn-primary, button.modal-close');
    if (focusable) {
      global.setTimeout(function () { focusable.focus(); }, 20);
    }
  }

  function closeAccessibleModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function bindModalEvents() {
    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeAccessibleModal(btn.getAttribute('data-close-modal'));
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (ev) {
        if (ev.target === backdrop) {
          closeAccessibleModal(backdrop.id);
        }
      });
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.is-open').forEach(function (m) {
          closeAccessibleModal(m.id);
        });
      }
    });
  }

  function initLandingPage() {
    initMobileNav();
    bindModalEvents();
    if (global.LatimojongMotion) {
      global.LatimojongMotion.init('bg-motion-canvas');
    }

    const headerCta = document.getElementById('header-primary-cta');
    const currentUser = Auth.getCurrentUser();
    if (headerCta && currentUser) {
      headerCta.textContent = currentUser.activePackageId
        ? 'Masuk Kelas (' + currentUser.name.split(' ')[0] + ')'
        : 'Pilih Paket (' + currentUser.name.split(' ')[0] + ')';
      headerCta.href = currentUser.activePackageId ? 'course.html' : 'login.html';
    }

    // --- Hero Interactive Course & Endemic Fauna Preview ---
    let previewMountainId = 'latimojong';
    let previewAnimalIdx = 0;
    let previewHotspotIdx = 0;

    function renderHeroPreview() {
      const m = Data.getMountainById(previewMountainId);
      const tabsEl = document.getElementById('hero-elev-tabs');
      const bodyEl = document.getElementById('hero-preview-body');
      if (!tabsEl || !bodyEl) return;

      tabsEl.innerHTML = Data.MOUNTAINS.map(function (mt) {
        const active = mt.id === previewMountainId;
        const barH = Math.max(12, Math.round((mt.elevationNum / 3478) * 34));
        return `<button type="button" class="elev-tab ${active ? 'is-active' : ''}" role="tab" aria-selected="${active ? 'true' : 'false'}" data-mt-id="${mt.id}">
          <span class="elev-bar-meter" style="height:${barH}px;" aria-hidden="true"></span>
          <span>${mt.order}. ${mt.name.replace('Gunung ', '').split(' ')[0]}</span>
          <span style="font-size:0.68rem;opacity:0.85">${mt.elevation}</span>
        </button>`;
      }).join('');

      tabsEl.querySelectorAll('.elev-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          previewMountainId = btn.getAttribute('data-mt-id');
          previewAnimalIdx = 0;
          previewHotspotIdx = 0;
          renderHeroPreview();
        });
      });

      const animal = m.animals[previewAnimalIdx] || m.animals[0];
      const hotspot = animal.hotspots[previewHotspotIdx] || animal.hotspots[0];

      bodyEl.innerHTML = `
        <div class="preview-svg-wrap" id="hero-svg-container">
          ${Data.renderAnimalSVG(animal.id, animal.hotspots, [hotspot.id], hotspot.id)}
          <div style="display:flex;gap:0.45rem;margin-top:0.65rem;flex-wrap:wrap;">
            ${m.animals.map(function (a, idx) {
              return `<button type="button" class="btn btn-sm ${idx === previewAnimalIdx ? 'btn-olive' : 'btn-secondary'}" data-animal-idx="${idx}">${a.name}</button>`;
            }).join('')}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:0.75rem;">
          <div>
            <span class="pill ${m.tier === 'free' ? 'pill-success' : 'pill-terra'}">${m.tier === 'free' ? 'GRATIS • Sub-Course 1' : 'Paket 5 Gunung • Sub-Course ' + m.order}</span>
            <h3 style="margin:0.45rem 0 0.2rem;font-size:1.15rem;">${animal.name}</h3>
            <p style="margin:0;font-size:0.84rem;color:var(--navy-muted);"><em>${animal.latin}</em> • ${m.basecamp} (${m.language})</p>
          </div>
          <div class="insight-box">
            <strong>Titik Anatomi (${hotspot.title}):</strong>
            <p style="margin:0.3rem 0 0;font-size:0.88rem;">${hotspot.fact}</p>
          </div>
          <div class="takeaway-box" style="font-size:0.86rem;">
            <strong>${hotspot.takeaway}</strong>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="hero-speak-btn">
            ${Data.icon('speaker', 'ui-icon-sm')}
            <span>Dengar Sapaan ${m.language}</span>
          </button>
        </div>
      `;

      bodyEl.querySelectorAll('[data-animal-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          previewAnimalIdx = Number(btn.getAttribute('data-animal-idx'));
          previewHotspotIdx = 0;
          renderHeroPreview();
        });
      });

      bodyEl.querySelectorAll('.svg-hotspot').forEach(function (hsEl) {
        function selectHs() {
          const hsId = hsEl.getAttribute('data-hotspot-id');
          const foundIdx = animal.hotspots.findIndex(function (h) { return h.id === hsId; });
          if (foundIdx !== -1) {
            previewHotspotIdx = foundIdx;
            renderHeroPreview();
          }
        }
        hsEl.addEventListener('click', selectHs);
        hsEl.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            selectHs();
          }
        });
      });

      const speakBtn = document.getElementById('hero-speak-btn');
      if (speakBtn) {
        speakBtn.addEventListener('click', function () {
          speakIndigenousSentence(m.sentence);
        });
      }
    }
    renderHeroPreview();

    // --- 5-Mountain Curriculum Grid ---
    const curriculumEl = document.getElementById('curriculum-grid');
    if (curriculumEl) {
      curriculumEl.innerHTML = Data.MOUNTAINS.map(function (m) {
        return `
          <article class="mountain-card">
            <div style="display:flex;flex-direction:column;gap:0.65rem;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
                ${Data.renderMountainBadgeSVG(m.id, true)}
                <span class="pill ${m.tier === 'free' ? 'pill-success' : 'pill-olive'}">${m.tier === 'free' ? 'GRATIS' : 'PAKET'}</span>
              </div>
              <div>
                <p style="margin:0;font-size:0.78rem;font-weight:700;color:var(--terra-btn);">Sub-Course ${m.order} • ${m.elevation}</p>
                <h3 style="margin:0.2rem 0;font-size:1.1rem;">${m.name}</h3>
                <p style="margin:0;font-size:0.84rem;color:var(--navy-muted);">${m.region} • ${m.gradeRec}</p>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:0.55rem;">
              <div style="font-size:0.84rem;background:var(--bg-sand);padding:0.68rem;border-radius:12px;">
                <strong>Basecamp:</strong> ${m.basecamp} (${m.language})<br>
                <strong>Satwa:</strong> ${m.animals.map(function (a) { return a.name; }).join(' & ')}
              </div>
              <p style="margin:0;font-size:0.82rem;color:var(--navy-muted);">${m.reserve}</p>
            </div>
          </article>
        `;
      }).join('');
    }

    // --- Packages Showcase (Dynamic from localStorage) ---
    function renderPackages() {
      const pkgGrid = document.getElementById('packages-grid');
      if (!pkgGrid) return;
      const pkgs = Data.getPackages();
      if (!pkgs.length) {
        pkgGrid.innerHTML = '<div class="alert alert-info">Belum ada paket belajar tersedia. Tambahkan melalui Dashboard Admin.</div>';
        return;
      }

      pkgGrid.innerHTML = pkgs.map(function (pkg) {
        const featured = pkg.highlight ? 'is-featured' : '';
        const user = Auth.getCurrentUser();
        const isOwned = user && user.activePackageId === pkg.id;
        return `
          <article class="package-card ${featured}">
            <div>
              <span class="pill ${pkg.tier === 'free' ? 'pill-success' : (pkg.highlight ? 'pill-terra' : 'pill-olive')}">${pkg.badge}</span>
              <h3 style="margin:0.8rem 0 0.35rem;font-size:1.25rem;">${pkg.name}</h3>
              <div class="price-row">${pkg.priceLabel} <span class="price-cycle">${pkg.billingCycle}</span></div>
              <p style="font-size:0.9rem;color:var(--navy-muted);margin:0.6rem 0 1rem;">${pkg.description}</p>
              <ul class="feature-list">
                ${(pkg.features || []).map(function (f) {
                  return `<li>${Data.icon('check', 'ui-icon-sm')}<span>${f}</span></li>`;
                }).join('')}
              </ul>
            </div>
            <button type="button" class="btn ${pkg.highlight ? 'btn-primary' : 'btn-olive'} pkg-select-btn" data-pkg-id="${pkg.id}" style="width:100%;">
              ${isOwned ? Data.icon('check', 'ui-icon-sm') + '<span>Paket Aktif — Masuk Kelas</span>' : (pkg.ctaText || 'Pilih Paket Ini')}
            </button>
          </article>
        `;
      }).join('');

      pkgGrid.querySelectorAll('.pkg-select-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          handlePackageSelectionOnLanding(btn.getAttribute('data-pkg-id'));
        });
      });
    }
    renderPackages();

    // --- Microblog / Field Notes Stories (Dynamic from localStorage) ---
    function renderStories() {
      const storiesGrid = document.getElementById('stories-grid');
      if (!storiesGrid) return;
      const stories = Data.getStories();
      if (!stories.length) {
        storiesGrid.innerHTML = '<div class="alert alert-info">Belum ada cerita lapangan. Tambahkan artikel di Admin Dashboard.</div>';
        return;
      }
      storiesGrid.innerHTML = stories.map(function (st) {
        return `
          <article class="story-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.6rem;">
                <span class="pill pill-olive">${st.category}</span>
                <span style="font-size:0.8rem;color:var(--navy-muted);">${st.readTime || '2 menit'}</span>
              </div>
              <h3 style="font-size:1.15rem;margin-bottom:0.45rem;">${st.title}</h3>
              <p style="margin:0;font-size:0.92rem;color:var(--navy-muted);">${st.excerpt}</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm read-story-btn" data-story-id="${st.id}">
              <span>Baca Catatan Lapangan</span>
              ${Data.icon('arrowRight', 'ui-icon-sm')}
            </button>
          </article>
        `;
      }).join('');

      storiesGrid.querySelectorAll('.read-story-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-story-id');
          const story = Data.getStories().find(function (s) { return s.id === id; });
          if (story) openStoryModal(story);
        });
      });
    }
    renderStories();

    function openStoryModal(story) {
      const content = document.getElementById('story-modal-content');
      if (!content) return;
      content.innerHTML = `
        <span class="pill pill-olive">${story.category}</span>
        <h3 id="story-modal-title" style="margin:0.75rem 0 0.5rem;font-size:1.4rem;">${story.title}</h3>
        <p style="color:var(--navy-muted);line-height:1.75;">${story.body}</p>
        <div class="takeaway-box"><strong>${story.takeaway}</strong></div>
      `;
      openAccessibleModal('story-modal');
    }

    function handlePackageSelectionOnLanding(pkgId) {
      const user = Auth.getCurrentUser();
      if (!user) {
        global.location.href = 'login.html?package=' + encodeURIComponent(pkgId);
        return;
      }
      if (user.activePackageId === pkgId) {
        global.location.href = 'course.html';
        return;
      }
      const pkg = Data.getPackages().find(function (p) { return p.id === pkgId; });
      if (!pkg) return;

      if (pkg.tier === 'free') {
        Auth.activatePackageForCurrentUser(pkg.id, 'Aktivasi Gratis B2P');
        global.location.href = 'course.html';
        return;
      }

      const challenge = Auth.createParentChallenge();
      const summary = Auth.getUserLearningSummary(user);
      const body = document.getElementById('checkout-modal-content');
      if (!body) return;

      body.innerHTML = `
        <span class="pill pill-terra">Gerbang Orang Tua &amp; Checkout Demo</span>
        <h3 style="margin:0.7rem 0 0.3rem;">Aktifkan ${pkg.name}</h3>
        <p style="margin:0 0 1rem;color:var(--navy-muted);font-size:0.92rem;">
          Siswa: <strong>${user.name}</strong> (${Data.GRADE_PHASES[user.gradePhase].short}) • Total: <strong>${pkg.priceLabel} ${pkg.billingCycle}</strong>
        </p>
        <div class="alert alert-info">
          <strong>Mini Laporan Belajar Anak Saat Ini:</strong><br>
          Gunung selesai: ${summary.completedMountains}/5 • Satwa ditemukan: ${summary.discoveredAnimals}/10 • Kalimat adat dikuasai: ${summary.sentencesMastered}/5
        </div>
        <div class="form-group">
          <label class="form-label" for="pg-answer">Verifikasi Orang Tua (Perkalian Dewasa): Berapa <strong>${challenge.questionText}</strong></label>
          <input id="pg-answer" type="number" class="form-control" placeholder="Masukkan jawaban angka..." required>
        </div>
        <div class="form-group">
          <label class="form-label" for="pg-method">Metode Pembayaran Simulasi</label>
          <select id="pg-method" class="form-control">
            <option value="QRIS Simulasi">QRIS Instan (Simulasi)</option>
            <option value="GoPay / OVO / Dana Simulasi">e-Wallet (Simulasi)</option>
            ${pkg.tier === 'school' ? '<option value="Uji Coba Sekolah 14 Hari (Dana BOS)">Uji Coba Gratis 14 Hari Sekolah / BOS</option>' : ''}
          </select>
        </div>
        <div id="pg-error" class="alert alert-error" style="display:none;" role="alert"></div>
        <button type="button" class="btn btn-primary" id="pg-confirm-btn" style="width:100%;">Verifikasi &amp; Buka Akses Belajar</button>
      `;

      openAccessibleModal('checkout-modal');
      document.getElementById('pg-confirm-btn').addEventListener('click', function () {
        const val = Number(document.getElementById('pg-answer').value);
        const errEl = document.getElementById('pg-error');
        if (val !== challenge.answer) {
          errEl.textContent = 'Jawaban verifikasi orang tua belum tepat. Coba hitung lagi dengan tenang.';
          errEl.style.display = 'block';
          return;
        }
        const method = document.getElementById('pg-method').value;
        Auth.activatePackageForCurrentUser(pkg.id, method + ' + Parent Gate');
        global.location.href = 'course.html';
      });
    }

    const sponsorBtn = document.getElementById('open-sponsor-btn');
    if (sponsorBtn) {
      sponsorBtn.addEventListener('click', function () {
        openAccessibleModal('sponsor-modal');
      });
    }
    const sponsorForm = document.getElementById('sponsor-form');
    if (sponsorForm) {
      sponsorForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const org = document.getElementById('sp-org').value.trim();
        const route = document.getElementById('sp-route').value;
        const email = document.getElementById('sp-email').value.trim();
        if (!org || !email) return;
        Data.addSponsorInquiry({
          id: 'sp-' + Date.now(),
          org: org,
          route: route,
          email: email,
          createdAt: new Date().toISOString()
        });
        document.getElementById('sponsor-feedback').style.display = 'block';
        sponsorForm.reset();
      });
    }

    initScrollReveal();
  }

  global.LatimojongApp = {
    initLandingPage: initLandingPage,
    initMobileNav: initMobileNav,
    speakIndigenousSentence: speakIndigenousSentence,
    playFriendlyChime: playFriendlyChime,
    openAccessibleModal: openAccessibleModal,
    closeAccessibleModal: closeAccessibleModal
  };
})(window);
