/**
 * Latimojong Academy — Admin Demo Dashboard Controller
 * Product & Package CRUD, Microblog Story CRUD, and Student Enrollment & Purchase Demo Log.
 */
(function (global) {
  'use strict';

  const Data = global.LatimojongData;
  const Auth = global.LatimojongAuth;

  function initAdminPage() {
    if (global.LatimojongMotion) {
      global.LatimojongMotion.init('bg-motion-canvas');
    }

    const loginView = document.getElementById('admin-login-view');
    const dashView = document.getElementById('admin-dashboard-view');

    function syncAuthView() {
      if (Auth.isAdminLoggedIn()) {
        loginView.style.display = 'none';
        dashView.style.display = 'block';
        renderAdminWorkspace();
      } else {
        loginView.style.display = 'block';
        dashView.style.display = 'none';
      }
    }

    document.getElementById('admin-login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const email = document.getElementById('admin-email').value;
      const pass = document.getElementById('admin-password').value;
      const errEl = document.getElementById('admin-login-error');
      const res = Auth.adminLogin(email, pass);
      if (!res.ok) {
        errEl.textContent = res.error;
        errEl.style.display = 'block';
        return;
      }
      errEl.style.display = 'none';
      syncAuthView();
    });

    document.getElementById('admin-quick-fill').addEventListener('click', function () {
      document.getElementById('admin-email').value = 'admin@latimojong.id';
      document.getElementById('admin-password').value = 'demo1234';
    });

    document.getElementById('admin-logout-btn').addEventListener('click', function () {
      Auth.adminLogout();
      syncAuthView();
    });

    syncAuthView();
  }

  function renderAdminWorkspace() {
    renderStats();
    renderPackagesCRUD();
    renderStoriesCRUD();
    renderEnrollmentsAndLogs();
  }

  function renderStats() {
    const users = Data.getUsers();
    const pkgs = Data.getPackages();
    const logs = Data.getPurchaseLogs();
    const sponsors = Data.getSponsorInquiries();
    const totalRevenue = logs.reduce(function (sum, l) { return sum + (Number(l.amount) || 0); }, 0);

    document.getElementById('admin-stats-grid').innerHTML = `
      <div class="bento-card">
        <span class="pill pill-olive">Siswa Terdaftar (Demo)</span>
        <div class="price-row" style="margin-top:0.4rem;">${users.length}</div>
      </div>
      <div class="bento-card">
        <span class="pill pill-terra">Paket Belajar Aktif</span>
        <div class="price-row" style="margin-top:0.4rem;">${pkgs.length}</div>
      </div>
      <div class="bento-card">
        <span class="pill pill-success">Simulasi Transaksi</span>
        <div class="price-row" style="margin-top:0.4rem;">${Data.formatIDR(totalRevenue)}</div>
      </div>
      <div class="bento-card">
        <span class="pill pill-navy">Pengajuan B2G / CSR</span>
        <div class="price-row" style="margin-top:0.4rem;">${sponsors.length}</div>
      </div>
    `;
  }

  // --- PACKAGES CRUD ---
  function renderPackagesCRUD() {
    const pkgs = Data.getPackages();
    const tbody = document.getElementById('admin-pkg-tbody');
    tbody.innerHTML = pkgs.map(function (p) {
      return `
        <tr>
          <td><strong>${p.name}</strong><br><span style="font-size:0.78rem;color:var(--navy-muted);">${p.badge}</span></td>
          <td>${p.priceLabel} <span style="font-size:0.8rem;color:var(--navy-muted);">${p.billingCycle}</span></td>
          <td>${p.tier}</td>
          <td>${(p.unlockedMountains || []).length} gunung</td>
          <td>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm pkg-edit-btn" data-id="${p.id}">Edit</button>
              <button type="button" class="btn btn-sm pkg-del-btn" data-id="${p.id}" style="background:#FDECEC;color:#841D1D;border:1px solid #E58C8C;">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.pkg-edit-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pkg = Data.getPackages().find(function (x) { return x.id === btn.getAttribute('data-id'); });
        if (!pkg) return;
        document.getElementById('pkg-edit-id').value = pkg.id;
        document.getElementById('pkg-name').value = pkg.name;
        document.getElementById('pkg-badge').value = pkg.badge;
        document.getElementById('pkg-price-label').value = pkg.priceLabel;
        document.getElementById('pkg-price-val').value = pkg.priceValue;
        document.getElementById('pkg-cycle').value = pkg.billingCycle;
        document.getElementById('pkg-tier').value = pkg.tier;
        document.getElementById('pkg-desc').value = pkg.description;
        document.getElementById('pkg-form-title').textContent = 'Edit Paket: ' + pkg.name;
      });
    });

    tbody.querySelectorAll('.pkg-del-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-id');
        const next = Data.getPackages().filter(function (x) { return x.id !== id; });
        Data.savePackages(next);
        renderAdminWorkspace();
      });
    });

    const pkgForm = document.getElementById('admin-pkg-form');
    if (!pkgForm.dataset.bound) {
      pkgForm.dataset.bound = '1';
      pkgForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const editId = document.getElementById('pkg-edit-id').value;
        const tier = document.getElementById('pkg-tier').value;
        const unlocked = tier === 'free'
          ? ['bulusaraung']
          : ['bulusaraung', 'bawakaraeng', 'lompobattang', 'nona', 'latimojong'];

        const pkgsList = Data.getPackages();
        const payload = {
          id: editId || ('pkg-' + Date.now()),
          name: document.getElementById('pkg-name').value.trim(),
          badge: document.getElementById('pkg-badge').value.trim() || 'PAKET BARU',
          priceLabel: document.getElementById('pkg-price-label').value.trim(),
          priceValue: Number(document.getElementById('pkg-price-val').value) || 0,
          billingCycle: document.getElementById('pkg-cycle').value.trim() || '/ semester',
          tier: tier,
          unlockedMountains: unlocked,
          highlight: tier === 'paid',
          description: document.getElementById('pkg-desc').value.trim(),
          features: [
            tier === 'free' ? 'Akses Sub-Course 1 Bulusaraung' : 'Akses penuh 5 Sub-Course Gunung Sulawesi Selatan',
            'Kurikulum Merdeka IPAS & P5 (Fase A, B, C)'
          ],
          ctaText: tier === 'free' ? 'Klaim Gratis' : 'Pilih Paket Ini'
        };

        const idx = pkgsList.findIndex(function (x) { return x.id === payload.id; });
        if (idx !== -1) {
          payload.features = pkgsList[idx].features || payload.features;
          payload.ctaText = pkgsList[idx].ctaText || payload.ctaText;
          pkgsList[idx] = payload;
        } else {
          pkgsList.push(payload);
        }
        Data.savePackages(pkgsList);
        pkgForm.reset();
        document.getElementById('pkg-edit-id').value = '';
        document.getElementById('pkg-form-title').textContent = 'Tambah Paket Baru';
        renderAdminWorkspace();
      });

      document.getElementById('pkg-reset-default-btn').addEventListener('click', function () {
        Data.resetPackages();
        pkgForm.reset();
        document.getElementById('pkg-edit-id').value = '';
        renderAdminWorkspace();
      });
    }
  }

  // --- STORIES / MICROBLOG CRUD ---
  function renderStoriesCRUD() {
    const stories = Data.getStories();
    const tbody = document.getElementById('admin-story-tbody');
    tbody.innerHTML = stories.map(function (st) {
      return `
        <tr>
          <td><strong>${st.title}</strong></td>
          <td>${st.category}</td>
          <td>${st.readTime || '2 menit'}</td>
          <td>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary btn-sm story-edit-btn" data-id="${st.id}">Edit</button>
              <button type="button" class="btn btn-sm story-del-btn" data-id="${st.id}" style="background:#FDECEC;color:#841D1D;border:1px solid #E58C8C;">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('.story-edit-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const st = Data.getStories().find(function (x) { return x.id === btn.getAttribute('data-id'); });
        if (!st) return;
        document.getElementById('story-edit-id').value = st.id;
        document.getElementById('story-title').value = st.title;
        document.getElementById('story-cat').value = st.category;
        document.getElementById('story-excerpt').value = st.excerpt;
        document.getElementById('story-body').value = st.body;
        document.getElementById('story-takeaway').value = st.takeaway;
        document.getElementById('story-form-title').textContent = 'Edit Cerita: ' + st.title;
      });
    });

    tbody.querySelectorAll('.story-del-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-id');
        Data.saveStories(Data.getStories().filter(function (x) { return x.id !== id; }));
        renderAdminWorkspace();
      });
    });

    const storyForm = document.getElementById('admin-story-form');
    if (!storyForm.dataset.bound) {
      storyForm.dataset.bound = '1';
      storyForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const editId = document.getElementById('story-edit-id').value;
        const list = Data.getStories();
        const payload = {
          id: editId || ('story-' + Date.now()),
          mountainId: 'bulusaraung',
          category: document.getElementById('story-cat').value.trim() || 'Konservasi Sulsel',
          readTime: '2 menit baca',
          title: document.getElementById('story-title').value.trim(),
          excerpt: document.getElementById('story-excerpt').value.trim(),
          body: document.getElementById('story-body').value.trim(),
          takeaway: document.getElementById('story-takeaway').value.trim() || 'Aku Tahu! Hutan lestari menjaga satwa endemik kita.'
        };
        const idx = list.findIndex(function (x) { return x.id === payload.id; });
        if (idx !== -1) list[idx] = payload;
        else list.unshift(payload);
        Data.saveStories(list);
        storyForm.reset();
        document.getElementById('story-edit-id').value = '';
        document.getElementById('story-form-title').textContent = 'Tambah Cerita Satwa / Gunung Baru';
        renderAdminWorkspace();
      });

      document.getElementById('story-reset-default-btn').addEventListener('click', function () {
        Data.resetStories();
        storyForm.reset();
        document.getElementById('story-edit-id').value = '';
        renderAdminWorkspace();
      });
    }
  }

  // --- STUDENT ENROLLMENT & PURCHASE DEMO LOG ---
  function renderEnrollmentsAndLogs() {
    const users = Data.getUsers();
    const pkgs = Data.getPackages();
    const stuTbody = document.getElementById('admin-students-tbody');

    stuTbody.innerHTML = users.map(function (u) {
      const summary = Auth.getUserLearningSummary(u);
      const pkg = pkgs.find(function (p) { return p.id === u.activePackageId; });
      const pkgName = pkg ? pkg.name : (u.activePackageId || 'Belum pilih paket');
      const voucherText = summary.vouchers.map(function (v) { return v.code; }).join(', ') || '-';
      return `
        <tr>
          <td><strong>${u.name}</strong><br><span style="font-size:0.78rem;color:var(--navy-muted);">${u.email}</span></td>
          <td>${Data.GRADE_PHASES[u.gradePhase || 'A'].short}<br><span style="font-size:0.78rem;color:var(--navy-muted);">${u.schoolName || '-'}</span></td>
          <td>${pkgName}</td>
          <td><strong>${summary.overallPercent}%</strong> IPAS/P5<br><span style="font-size:0.78rem;">Gunung: ${summary.completedMountains}/5 • Satwa: ${summary.discoveredAnimals}/10</span></td>
          <td><code>${voucherText}</code></td>
        </tr>
      `;
    }).join('');

    const logs = Data.getPurchaseLogs();
    const logTbody = document.getElementById('admin-logs-tbody');
    logTbody.innerHTML = logs.map(function (l) {
      return `
        <tr>
          <td>${new Date(l.timestamp).toLocaleString('id-ID')}</td>
          <td><strong>${l.userName}</strong><br><span style="font-size:0.78rem;color:var(--navy-muted);">${l.userEmail}</span></td>
          <td>${l.packageName}</td>
          <td>${Data.formatIDR(l.amount)}</td>
          <td>${l.method}</td>
        </tr>
      `;
    }).join('');

    const sponsors = Data.getSponsorInquiries();
    const spEl = document.getElementById('admin-sponsors-list');
    if (!sponsors.length) {
      spEl.innerHTML = '<p style="margin:0;color:var(--navy-muted);font-size:0.9rem;">Belum ada pengajuan B2G/CSR baru. Ajukan melalui tombol kemitraan di Beranda untuk melihat log di sini.</p>';
    } else {
      spEl.innerHTML = '<ul style="margin:0;padding-left:1.2rem;">' + sponsors.map(function (s) {
        return `<li><strong>${s.org}</strong> — ${s.route} (${s.email})</li>`;
      }).join('') + '</ul>';
    }
  }

  global.LatimojongAdmin = {
    init: initAdminPage
  };
})(window);
