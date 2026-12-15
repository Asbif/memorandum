/**
 * Latimojong Academy — 5-Mountain Linear Course Dashboard & 4-Stage Lesson Player
 * Pure linear progressive EdTech modules (zero dice or board game mechanics).
 */
(function (global) {
  'use strict';

  const Data = global.LatimojongData;
  const Auth = global.LatimojongAuth;
  const App = global.LatimojongApp;

  let selectedMountainId = 'bulusaraung';
  let activeStage = 1; // 1..4
  let survivalTimerId = null;

  function clearSurvivalTimer() {
    if (survivalTimerId) {
      global.clearInterval(survivalTimerId);
      survivalTimerId = null;
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function initCoursePage() {
    if (global.LatimojongMotion) {
      global.LatimojongMotion.init('bg-motion-canvas');
    }

    const user = Auth.getCurrentUser();
    const unauthEl = document.getElementById('course-unauth-state');
    const noPkgEl = document.getElementById('course-nopkg-state');
    const mainEl = document.getElementById('course-main-workspace');

    if (!user) {
      unauthEl.style.display = 'block';
      noPkgEl.style.display = 'none';
      mainEl.style.display = 'none';
      return;
    }

    if (!user.activePackageId) {
      unauthEl.style.display = 'none';
      noPkgEl.style.display = 'block';
      mainEl.style.display = 'none';
      document.getElementById('quick-claim-free-btn').addEventListener('click', function () {
        Auth.activatePackageForCurrentUser('free-bulusaraung', 'Aktivasi Gratis B2P');
        initCoursePage();
      });
      return;
    }

    unauthEl.style.display = 'none';
    noPkgEl.style.display = 'none';
    mainEl.style.display = 'block';

    // Default to first incomplete unlocked mountain
    const firstUnlocked = Data.MOUNTAINS.find(function (m) {
      return Auth.isMountainUnlocked(user, m.id) && !Auth.getMountainProgress(user, m.id).stage4Done;
    });
    if (firstUnlocked) {
      selectedMountainId = firstUnlocked.id;
    }

    bindTopbarControls();
    renderAll();
  }

  function bindTopbarControls() {
    const phaseSel = document.getElementById('course-phase-select');
    const projBtn = document.getElementById('projector-toggle-btn');
    const passportBtn = document.getElementById('open-passport-btn');
    const logoutBtn = document.getElementById('course-logout-btn');

    if (phaseSel && !phaseSel.dataset.bound) {
      phaseSel.dataset.bound = '1';
      phaseSel.addEventListener('change', function () {
        Auth.setGradePhase(phaseSel.value);
        renderAll();
      });
    }

    if (projBtn && !projBtn.dataset.bound) {
      projBtn.dataset.bound = '1';
      projBtn.addEventListener('click', function () {
        const active = document.body.classList.toggle('projector-mode');
        projBtn.textContent = active ? 'Keluar Mode Proyektor' : 'Mode Proyektor Kelas';
      });
    }

    if (passportBtn && !passportBtn.dataset.bound) {
      passportBtn.dataset.bound = '1';
      passportBtn.addEventListener('click', openPassportModal);
    }

    if (logoutBtn && !logoutBtn.dataset.bound) {
      logoutBtn.dataset.bound = '1';
      logoutBtn.addEventListener('click', function () {
        Auth.logout();
        global.location.href = 'login.html';
      });
    }

    document.querySelectorAll('[data-close-course-modal]').forEach(function (btn) {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', function () {
        App.closeAccessibleModal(btn.getAttribute('data-close-course-modal'));
      });
    });

    if (!document.body.dataset.courseModalBound) {
      document.body.dataset.courseModalBound = '1';
      document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
        backdrop.addEventListener('click', function (ev) {
          if (ev.target === backdrop) App.closeAccessibleModal(backdrop.id);
        });
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') {
          document.querySelectorAll('.modal-backdrop.is-open').forEach(function (m) {
            App.closeAccessibleModal(m.id);
          });
        }
      });
    }
  }

  function renderAll() {
    clearSurvivalTimer();
    const user = Auth.getCurrentUser();
    if (!user) return;
    renderTopbar(user);
    renderExpeditionHub(user);
    renderLessonPlayer(user);
  }

  function renderTopbar(user) {
    const pkgs = Data.getPackages();
    const pkg = pkgs.find(function (p) { return p.id === user.activePackageId; }) || { name: user.activePackageId, tier: 'free' };
    const summary = Auth.getUserLearningSummary(user);
    const phase = Data.GRADE_PHASES[user.gradePhase || 'A'];

    document.getElementById('student-name-badge').textContent = user.name;
    document.getElementById('student-school-meta').textContent =
      (user.schoolName || 'SD Sulawesi Selatan') + ' • Paket: ' + pkg.name + ' • Fokus: ' + phase.ipasFocus;
    document.getElementById('course-phase-select').value = user.gradePhase || 'A';
    document.getElementById('passport-counter-badge').textContent =
      'Paspor Satwa: ' + summary.discoveredAnimals + '/10 • Gunung: ' + summary.completedMountains + '/5 (' + summary.overallPercent + '%)';

    const progFill = document.getElementById('expedition-progress-fill');
    if (progFill) {
      progFill.style.width = summary.overallPercent + '%';
    }

    const upgradeBtn = document.getElementById('course-upgrade-btn');
    if (pkg.tier === 'free') {
      upgradeBtn.style.display = 'inline-flex';
      upgradeBtn.onclick = function () {
        openParentGateUpgradeModal('bawakaraeng');
      };
    } else {
      upgradeBtn.style.display = 'none';
    }
  }

  function renderExpeditionHub(user) {
    const hub = document.getElementById('expedition-hub');
    hub.innerHTML = Data.MOUNTAINS.map(function (m) {
      const unlocked = Auth.isMountainUnlocked(user, m.id);
      const prog = Auth.getMountainProgress(user, m.id);
      const isSelected = m.id === selectedMountainId;
      const cls = [
        'hub-node',
        isSelected ? 'is-selected' : '',
        prog.stage4Done ? 'is-completed' : '',
        !unlocked ? 'is-locked' : ''
      ].join(' ');

      let statusBadge = '<span class="pill pill-olive">Siap Dipelajari</span>';
      if (!unlocked) {
        statusBadge = `<span class="pill pill-terra">${Data.icon('lock', 'ui-icon-sm')}<span>Terkunci</span></span>`;
      } else if (prog.stage4Done) {
        statusBadge = `<span class="pill pill-success">${Data.icon('check', 'ui-icon-sm')}<span>Selesai</span></span>`;
      }

      return `
        <button type="button" class="${cls}" data-hub-mountain="${m.id}">
          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
            ${Data.renderMountainBadgeSVG(m.id, unlocked)}
            ${statusBadge}
          </div>
          <strong style="font-family:var(--font-display);font-size:0.98rem;">${m.order}. ${m.name}</strong>
          <span style="font-size:0.8rem;color:var(--navy-muted);">${m.elevation} • ${m.region}</span>
        </button>
      `;
    }).join('');

    hub.querySelectorAll('.hub-node').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mId = btn.getAttribute('data-hub-mountain');
        if (!Auth.isMountainUnlocked(user, mId)) {
          openParentGateUpgradeModal(mId);
          return;
        }
        selectedMountainId = mId;
        activeStage = 1;
        renderAll();
      });
    });
  }

  function renderLessonPlayer(user) {
    const m = Data.getMountainById(selectedMountainId);
    const prog = Auth.getMountainProgress(user, m.id);
    const phaseInfo = Data.GRADE_PHASES[user.gradePhase || 'A'];

    // Header of active mountain
    document.getElementById('active-mountain-title').textContent = 'Sub-Course ' + m.order + ': ' + m.name + ' (' + m.elevation + ')';
    document.getElementById('active-mountain-meta').textContent =
      'Basecamp: ' + m.basecamp + ' (' + m.language + ') • Kawasan: ' + m.reserve + ' • ' + phaseInfo.short;

    // 4-Stage Stepper
    const stages = [
      { num: 1, title: '1. Bahasa Adat Basecamp', done: prog.stage1Done },
      { num: 2, title: '2. Survival 5 Detik', done: prog.stage2Done },
      { num: 3, title: '3. Anatomi Satwa Endemik', done: isStage3Done(m, prog) },
      { num: 4, title: '4. Puncak & Voucher O2O', done: prog.stage4Done }
    ];

    const stepperEl = document.getElementById('stage-stepper');
    stepperEl.innerHTML = stages.map(function (st) {
      const cls = [
        'stage-tab',
        activeStage === st.num ? 'is-active' : '',
        st.done ? 'is-done' : ''
      ].join(' ');
      return `<button type="button" class="${cls}" data-stage="${st.num}">
        ${st.done ? '✓ ' : ''}${st.title}
      </button>`;
    }).join('');

    stepperEl.querySelectorAll('.stage-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeStage = Number(btn.getAttribute('data-stage'));
        clearSurvivalTimer();
        renderLessonPlayer(Auth.getCurrentUser());
      });
    });

    const stageHost = document.getElementById('stage-content-host');
    if (activeStage === 1) renderStage1Language(stageHost, m, prog, user);
    else if (activeStage === 2) renderStage2Survival(stageHost, m, prog, user);
    else if (activeStage === 3) renderStage3Fauna(stageHost, m, prog, user);
    else renderStage4Summit(stageHost, m, prog, user);
  }

  function isStage3Done(mountain, prog) {
    return mountain.animals.every(function (a) {
      const found = (prog.discoveredHotspots && prog.discoveredHotspots[a.id]) || [];
      return found.length >= a.hotspots.length;
    });
  }

  // --- STAGE 1: Basecamp Indigenous Language Speaking ---
  function renderStage1Language(host, m, prog, user) {
    const targetChips = m.wordChips;
    let assembled = prog.stage1Done ? targetChips.slice() : [];
    let bank = prog.stage1Done ? [] : shuffleArray(targetChips);

    function draw() {
      const isComplete = assembled.length === targetChips.length &&
        assembled.every(function (w, i) { return w === targetChips[i]; });

      host.innerHTML = `
        <span class="pill pill-olive">Tahap 1 • Bahasa Adat ${m.basecamp} (${m.language})</span>
        <h3 style="margin:0.65rem 0 0.3rem;">Susun &amp; Ucapkan Sapaan Penjaga Hutan</h3>
        <p style="margin:0 0 0.85rem;color:var(--navy-muted);">
          Arti kalimat: <em>"${m.sentenceMeaning}"</em>
        </p>

        <div class="alert alert-info" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
          <div>
            <strong>Kalimat Target (${m.language}):</strong><br>
            <span style="font-family:var(--font-display);font-size:1.08rem;">"${m.sentence}"</span>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.35rem;">
            <button type="button" id="s1-speak-btn" class="btn btn-secondary btn-sm">${Data.icon('speaker', 'ui-icon-sm')}<span>Putar Pelafalan</span></button>
            <span id="s1-audio-status" style="font-size:0.78rem;color:var(--navy-muted);"></span>
          </div>
        </div>

        <label class="form-label" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
          <span>Susunan Kalimat Kamu (ketuk kata di bawah untuk menyusun):</span>
          <span class="pill pill-olive">${assembled.length}/${targetChips.length} kata</span>
        </label>
        <div class="sentence-dropzone" id="s1-dropzone">
          ${assembled.length
            ? assembled.map(function (w, idx) {
                return `<button type="button" class="word-chip is-placed" data-remove-idx="${idx}">${w}</button>`;
              }).join('')
            : '<span style="color:var(--navy-muted);font-size:0.9rem;">Ketuk potongan kata di bawah secara berurutan...</span>'}
        </div>

        <div class="word-bank" id="s1-bank">
          ${bank.map(function (w, idx) {
            return `<button type="button" class="word-chip" data-pick-idx="${idx}">${w}</button>`;
          }).join('')}
        </div>

        <div id="s1-hint" class="alert alert-warning" style="display:none;margin-top:0.85rem;"></div>

        ${isComplete ? `
          <div class="takeaway-box" style="margin-top:1rem;">
            <strong>${Data.icon('sparkles', 'ui-icon-sm')} Hebat!</strong> ${m.languageTakeaway}
          </div>
          <div style="margin-top:1rem;display:flex;justify-content:flex-end;">
            <button type="button" id="s1-next-btn" class="btn btn-primary"><span>Lanjut ke Tahap 2: Survival 5 Detik</span>${Data.icon('arrowRight', 'ui-icon-sm')}</button>
          </div>
        ` : `
          <div style="margin-top:1rem;display:flex;gap:0.65rem;flex-wrap:wrap;">
            <button type="button" id="s1-reset-btn" class="btn btn-secondary btn-sm">Ulang Susunan</button>
            ${user.gradePhase === 'A' ? '<button type="button" id="s1-auto-btn" class="btn btn-olive btn-sm">Bantu Kata Berikutnya (Fase A)</button>' : ''}
          </div>
        `}
      `;

      document.getElementById('s1-speak-btn').addEventListener('click', function () {
        App.speakIndigenousSentence(m.sentence, document.getElementById('s1-audio-status'));
      });

      host.querySelectorAll('[data-pick-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const idx = Number(btn.getAttribute('data-pick-idx'));
          const word = bank[idx];
          const expected = targetChips[assembled.length];
          if (word !== expected) {
            // Zero-punishment visual hint
            const hintEl = document.getElementById('s1-hint');
            hintEl.textContent = 'Petunjuk ramah: Kata berikutnya seharusnya "' + expected + '". Yuk coba pilih kata itu!';
            hintEl.style.display = 'block';
            return;
          }
          bank.splice(idx, 1);
          assembled.push(word);
          if (assembled.length === targetChips.length) {
            Auth.saveMountainProgress(m.id, function (p) {
              p.stage1Done = true;
              return p;
            });
            App.playFriendlyChime();
          }
          draw();
        });
      });

      host.querySelectorAll('[data-remove-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (isComplete) return;
          const idx = Number(btn.getAttribute('data-remove-idx'));
          const removed = assembled.splice(idx, 1)[0];
          bank.push(removed);
          draw();
        });
      });

      const resetBtn = document.getElementById('s1-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          assembled = [];
          bank = shuffleArray(targetChips);
          draw();
        });
      }

      const autoBtn = document.getElementById('s1-auto-btn');
      if (autoBtn) {
        autoBtn.addEventListener('click', function () {
          const nextWord = targetChips[assembled.length];
          const bankIdx = bank.indexOf(nextWord);
          if (bankIdx !== -1) {
            bank.splice(bankIdx, 1);
            assembled.push(nextWord);
            if (assembled.length === targetChips.length) {
              Auth.saveMountainProgress(m.id, function (p) {
                p.stage1Done = true;
                return p;
              });
            }
            draw();
          }
        });
      }

      const nextBtn = document.getElementById('s1-next-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          activeStage = 2;
          renderAll();
        });
      }
    }
    draw();
  }

  // --- STAGE 2: Forest Survival 5-Second Interactive Challenge (Phase A/B/C Dynamic) ---
  function renderStage2Survival(host, m, prog, user) {
    const phase = user.gradePhase || 'A';
    const challenge = m.survivalByPhase[phase] || m.survivalByPhase.A;
    let timerRunning = false;
    let timeLeft = 5.0;
    let answeredCorrect = prog.stage2Done;
    let feedbackHtml = '';

    function renderSurvivalUI() {
      const optionsShuffled = challenge.options; // Keep clear order or shuffle cleanly
      host.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <span class="pill pill-terra">Tahap 2 • Misi Survival 5 Detik (${Data.GRADE_PHASES[phase].short})</span>
          <span class="pill pill-olive" id="s2-timer-label">${answeredCorrect ? 'Misi Selesai ✓' : 'Waktu: ' + timeLeft.toFixed(1) + ' detik'}</span>
        </div>
        <h3 style="margin:0.65rem 0 0.35rem;">${challenge.title}</h3>
        <p style="margin:0 0 0.65rem;font-size:1rem;">${challenge.prompt}</p>

        <div class="timer-bar-track" aria-hidden="true">
          <div id="s2-timer-fill" class="timer-bar-fill" style="width:${answeredCorrect ? 100 : (timeLeft / 5) * 100}%;"></div>
        </div>

        ${(!timerRunning && !answeredCorrect) ? `
          <div class="alert alert-info" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;">
            <span>Siap menguji ketangkasan bertahan hidup di alam selama 5 detik? Tidak ada hukuman jika waktu habis!</span>
            <button type="button" id="s2-start-btn" class="btn btn-primary btn-sm">${Data.icon('timer', 'ui-icon-sm')}<span>Mulai Hitung 5 Detik</span></button>
          </div>
        ` : ''}

        <div id="s2-options">
          ${optionsShuffled.map(function (opt, idx) {
            const cls = answeredCorrect && opt.correct ? 'quiz-option is-correct' : 'quiz-option';
            return `<button type="button" class="${cls}" data-opt-idx="${idx}">${opt.text}</button>`;
          }).join('')}
        </div>

        <div id="s2-feedback">${feedbackHtml}</div>

        ${answeredCorrect ? `
          <div class="takeaway-box" style="margin-top:0.85rem;">
            <strong>${challenge.takeaway}</strong>
          </div>
          <div style="margin-top:1rem;display:flex;justify-content:flex-end;">
            <button type="button" id="s2-next-btn" class="btn btn-primary"><span>Lanjut ke Tahap 3: Anatomi Satwa Endemik</span>${Data.icon('arrowRight', 'ui-icon-sm')}</button>
          </div>
        ` : ''}
      `;

      const startBtn = document.getElementById('s2-start-btn');
      if (startBtn) {
        startBtn.addEventListener('click', startTimer);
      }

      host.querySelectorAll('[data-opt-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const idx = Number(btn.getAttribute('data-opt-idx'));
          const opt = optionsShuffled[idx];
          clearSurvivalTimer();
          timerRunning = false;

          if (opt.correct) {
            answeredCorrect = true;
            Auth.saveMountainProgress(m.id, function (p) {
              p.stage2Done = true;
              return p;
            });
            App.playFriendlyChime();
            feedbackHtml = '<div class="alert alert-success">Tepat sekali! Keputusanmu menjaga keselamatan tim sekaligus kelestarian alam.</div>';
            renderSurvivalUI();
          } else {
            btn.classList.add('is-wrong');
            feedbackHtml = `<div class="alert alert-warning"><strong>Petunjuk Tanpa Hukuman:</strong> ${challenge.hint}</div>`;
            document.getElementById('s2-feedback').innerHTML = feedbackHtml;
          }
        });
      });

      const nextBtn = document.getElementById('s2-next-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          activeStage = 3;
          renderAll();
        });
      }
    }

    function startTimer() {
      clearSurvivalTimer();
      timerRunning = true;
      timeLeft = 5.0;
      feedbackHtml = '';
      renderSurvivalUI();

      survivalTimerId = global.setInterval(function () {
        timeLeft = Math.max(0, timeLeft - 0.1);
        const fill = document.getElementById('s2-timer-fill');
        const lbl = document.getElementById('s2-timer-label');
        if (fill) fill.style.width = ((timeLeft / 5) * 100) + '%';
        if (lbl) lbl.textContent = 'Waktu: ' + timeLeft.toFixed(1) + ' detik';

        if (timeLeft <= 0) {
          clearSurvivalTimer();
          timerRunning = false;
          const fb = document.getElementById('s2-feedback');
          if (fb) {
            fb.innerHTML = `<div class="alert alert-warning">
              <strong>Waktu 5 detik selesai — Tenang, tidak ada poin hilang!</strong> ${challenge.hint}
              <div style="margin-top:0.5rem;"><button type="button" id="s2-retry-timer" class="btn btn-secondary btn-sm">Coba Ulang 5 Detik</button></div>
            </div>`;
            document.getElementById('s2-retry-timer').addEventListener('click', startTimer);
          }
        }
      }, 100);
    }

    renderSurvivalUI();
  }

  // --- STAGE 3: Nature Reserve & Endemic Fauna Anatomical Tap ---
  let selectedAnimalTabIdx = 0;
  let selectedHotspotByAnimal = {};

  function renderStage3Fauna(host, m, prog) {
    const animal = m.animals[selectedAnimalTabIdx] || m.animals[0];
    const discovered = (prog.discoveredHotspots && prog.discoveredHotspots[animal.id]) || [];
    const activeHsId = selectedHotspotByAnimal[animal.id] || discovered[0] || animal.hotspots[0].id;
    const activeHs = animal.hotspots.find(function (h) { return h.id === activeHsId; }) || animal.hotspots[0];
    const stage3Complete = isStage3Done(m, prog);

    host.innerHTML = `
      <span class="pill pill-olive">Tahap 3 • Cagar Alam &amp; Ketuk Anatomi Satwa Endemik</span>
      <h3 style="margin:0.65rem 0 0.25rem;">${m.reserve}</h3>
      <p style="margin:0 0 1rem;color:var(--navy-muted);">Ketuk semua 3 titik nomor pada masing-masing satwa untuk mengoleksi stempel di Paspor 10 Satwa Endemik!</p>

      <div style="display:flex;gap:0.65rem;flex-wrap:wrap;margin-bottom:1.1rem;">
        ${m.animals.map(function (a, idx) {
          const count = ((prog.discoveredHotspots && prog.discoveredHotspots[a.id]) || []).length;
          const active = idx === selectedAnimalTabIdx ? 'btn-olive' : 'btn-secondary';
          return `<button type="button" class="btn btn-sm ${active}" data-fauna-tab="${idx}">
            ${count >= a.hotspots.length ? '✓ ' : ''}${a.name} (${count}/${a.hotspots.length})
          </button>`;
        }).join('')}
      </div>

      <div class="bento-2" style="align-items:center;">
        <div id="s3-svg-host">
          ${Data.renderAnimalSVG(animal.id, animal.hotspots, discovered, activeHs.id)}
        </div>
        <div style="display:flex;flex-direction:column;gap:0.8rem;">
          <div>
            <span class="pill pill-terra">${animal.badge}</span>
            <h4 style="margin:0.45rem 0 0.15rem;font-size:1.3rem;">${animal.name}</h4>
            <p style="margin:0;font-size:0.86rem;color:var(--navy-muted);"><em>${animal.latin}</em> — ${animal.summary}</p>
          </div>

          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            ${animal.hotspots.map(function (hs, idx) {
              const isDisc = discovered.indexOf(hs.id) !== -1;
              return `<button type="button" class="btn btn-sm ${hs.id === activeHs.id ? 'btn-primary' : 'btn-secondary'}" data-hs-btn="${hs.id}">
                ${isDisc ? '✓' : idx + 1}. ${hs.title}
              </button>`;
            }).join('')}
          </div>

          <div class="insight-box">
            <strong>${activeHs.title}:</strong>
            <p style="margin:0.35rem 0 0;">${activeHs.fact}</p>
          </div>
          <div class="takeaway-box">
            <strong>${activeHs.takeaway}</strong>
          </div>
        </div>
      </div>

      ${stage3Complete ? `
        <div class="alert alert-success" style="margin-top:1.15rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
          <span style="display:inline-flex;align-items:center;gap:0.45rem;">${Data.icon('sparkles', 'ui-icon-sm')} Kedua satwa endemik ${m.name} berhasil dicatat ke Paspor Digitalmu!</span>
          <button type="button" id="s3-next-btn" class="btn btn-primary btn-sm"><span>Lanjut ke Tahap 4: Milestone Puncak</span>${Data.icon('arrowRight', 'ui-icon-sm')}</button>
        </div>
      ` : ''}
    `;

    host.querySelectorAll('[data-fauna-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedAnimalTabIdx = Number(btn.getAttribute('data-fauna-tab'));
        renderLessonPlayer(Auth.getCurrentUser());
      });
    });

    function inspectHotspot(hsId) {
      selectedHotspotByAnimal[animal.id] = hsId;
      Auth.saveMountainProgress(m.id, function (p) {
        if (!p.discoveredHotspots) p.discoveredHotspots = {};
        const arr = p.discoveredHotspots[animal.id] || [];
        if (arr.indexOf(hsId) === -1) {
          arr.push(hsId);
          App.playFriendlyChime();
        }
        p.discoveredHotspots[animal.id] = arr;
        return p;
      });
      renderAll();
    }

    host.querySelectorAll('.svg-hotspot').forEach(function (hsEl) {
      hsEl.addEventListener('click', function () {
        inspectHotspot(hsEl.getAttribute('data-hotspot-id'));
      });
      hsEl.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          inspectHotspot(hsEl.getAttribute('data-hotspot-id'));
        }
      });
    });

    host.querySelectorAll('[data-hs-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        inspectHotspot(btn.getAttribute('data-hs-btn'));
      });
    });

    const nextBtn = document.getElementById('s3-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        activeStage = 4;
        renderAll();
      });
    }
  }

  // --- STAGE 4: Summit Milestone, Speaking Assessment & O2O Eco-Tourism Voucher ---
  function renderStage4Summit(host, m, prog, user) {
    const isSummitDone = prog.stage4Done;
    const isFreeUser = user.activePackageId === 'free-bulusaraung';

    host.innerHTML = `
      <span class="pill pill-terra">Tahap 4 • Milestone Puncak &amp; Penilaian Ucap Kalimat Penuh</span>
      <h3 style="margin:0.65rem 0 0.3rem;">Ucapkan Kalimat Penuh ${m.name} (${m.elevation})</h3>
      <p style="margin:0 0 1rem;color:var(--navy-muted);">
        Latih pengucapan kalimat adat lengkap dari ${m.basecamp} untuk merayakan pencapaian puncak dan membuka Voucher Ekowisata O2O!
      </p>

      <div class="bento-card" style="background:var(--olive-soft);margin-bottom:1.1rem;">
        <p style="margin:0 0 0.35rem;font-size:0.84rem;font-weight:700;color:var(--olive-dark);">${m.language}</p>
        <p style="margin:0 0 0.45rem;font-family:var(--font-display);font-size:1.3rem;">"${m.sentence}"</p>
        <p style="margin:0 0 0.85rem;font-size:0.94rem;color:var(--navy-muted);">Artinya: <em>${m.sentenceMeaning}</em></p>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center;">
          <button type="button" id="s4-listen-btn" class="btn btn-secondary btn-sm">${Data.icon('speaker', 'ui-icon-sm')}<span>Dengarkan Contoh</span></button>
          <button type="button" id="s4-complete-btn" class="btn btn-primary btn-sm">
            ${isSummitDone
              ? Data.icon('check', 'ui-icon-sm') + '<span>Kalimat Puncak Sudah Dikuasai</span>'
              : Data.icon('mic', 'ui-icon-sm') + '<span>Saya Sudah Ucapkan &amp; Selesaikan Puncak</span>'}
          </button>
          <span id="s4-speech-status" style="font-size:0.84rem;color:var(--navy-muted);"></span>
        </div>
      </div>

      ${isSummitDone ? `
        <div class="bento-2">
          <div class="bento-card" style="background:#F6FBF8;border-color:var(--success);">
            <span class="pill pill-success">Sertifikat Puncak Terbuka</span>
            <h4 style="margin:0.6rem 0 0.25rem;font-size:1.25rem;">Selamat, ${user.name}!</h4>
            <p style="margin:0 0 0.6rem;font-size:0.92rem;">Kamu telah menaklukkan Sub-Course ${m.order} <strong>${m.name}</strong> (${m.elevation}) pada level ${Data.GRADE_PHASES[user.gradePhase].short}.</p>
            <div class="takeaway-box"><strong>Kompetensi IPAS &amp; P5:</strong> Memahami hubungan tradisi lokal, pelestarian cagar alam, dan adaptasi satwa endemik Sulawesi Selatan.</div>
          </div>

          <div class="bento-card" style="background:#FFF8F5;border-color:var(--terra-btn);">
            <span class="pill pill-terra">Voucher Afiliasi Ekowisata O2O</span>
            <h4 style="margin:0.6rem 0 0.25rem;font-size:1.2rem;">${m.o2o.partner}</h4>
            <p style="margin:0 0 0.65rem;font-size:0.9rem;color:var(--navy-muted);">${m.o2o.discount} • ${m.o2o.commissionNote}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;background:#FFFFFF;border:2px dashed var(--terra-btn);border-radius:14px;padding:0.7rem 0.9rem;">
              <strong id="voucher-code-text" style="font-family:var(--font-display);font-size:1.2rem;letter-spacing:0.06em;">${prog.voucherCode}</strong>
              <button type="button" id="copy-voucher-btn" class="btn btn-secondary btn-sm">Salin Kode</button>
            </div>
          </div>
        </div>

        ${isFreeUser ? `
          <div class="sponsor-banner" style="margin-top:1.25rem;">
            <div>
              <span class="pill pill-terra">Langkah Berikutnya • Gerbang Orang Tua</span>
              <h4 style="margin:0.45rem 0 0.2rem;">Siap Melanjutkan ke Gunung Bawakaraeng, Lompobattang, Nona &amp; Latimojong?</h4>
              <p style="margin:0;font-size:0.9rem;color:var(--navy-muted);">Lihat laporan belajar mini anak dan buka seluruh 5 gunung dengan Paket Ekspedisi (Rp99.000/semester).</p>
            </div>
            <button type="button" id="s4-unlock-5-btn" class="btn btn-primary">Buka 5 Gunung via Parent Gate</button>
          </div>
        ` : ''}
      ` : ''}
    `;

    document.getElementById('s4-listen-btn').addEventListener('click', function () {
      App.speakIndigenousSentence(m.sentence, document.getElementById('s4-speech-status'));
    });

    document.getElementById('s4-complete-btn').addEventListener('click', function () {
      Auth.saveMountainProgress(m.id, function (p) {
        p.stage1Done = true;
        p.stage4Done = true;
        if (!p.voucherCode) {
          p.voucherCode = Auth.generateVoucherCode(m);
        }
        return p;
      });
      App.playFriendlyChime();
      renderAll();
    });

    const copyBtn = document.getElementById('copy-voucher-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const code = document.getElementById('voucher-code-text').textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code);
        }
        copyBtn.textContent = '✓ Tersalin';
      });
    }

    const unlock5Btn = document.getElementById('s4-unlock-5-btn');
    if (unlock5Btn) {
      unlock5Btn.addEventListener('click', function () {
        openParentGateUpgradeModal('bawakaraeng');
      });
    }
  }

  // --- Kid-Safe Parent Gate + Mini Learning Report + Upgrade Checkout Modal ---
  function openParentGateUpgradeModal(targetMountainId) {
    const user = Auth.getCurrentUser();
    const targetM = Data.getMountainById(targetMountainId);
    const summary = Auth.getUserLearningSummary(user);
    const challenge = Auth.createParentChallenge();
    const paidPkgs = Data.getPackages().filter(function (p) { return p.tier !== 'free'; });

    const body = document.getElementById('course-parent-modal-body');
    body.innerHTML = `
      <span class="pill pill-terra">Gerbang Orang Tua &amp; Laporan Belajar Mini</span>
      <h3 style="margin:0.65rem 0 0.3rem;">Buka ${targetM.name} &amp; Seluruh 5 Gunung Sulsel</h3>
      <p style="margin:0 0 0.85rem;font-size:0.9rem;color:var(--navy-muted);">
        Laporan progres <strong>${user.name}</strong> (${Data.GRADE_PHASES[user.gradePhase].short}):
      </p>
      <div class="alert alert-info">
        • Gunung selesai: <strong>${summary.completedMountains}/5</strong><br>
        • Satwa endemik ditelusuri: <strong>${summary.discoveredAnimals}/10</strong> (${summary.totalHotspots} titik anatomi)<br>
        • Kalimat bahasa daerah dikuasai: <strong>${summary.sentencesMastered}/5</strong><br>
        • Kemajuan keseluruhan IPAS &amp; P5: <strong>${summary.overallPercent}%</strong>
      </div>
      <div class="form-group">
        <label class="form-label" for="cp-pkg-select">Pilih Paket Akses Penuh</label>
        <select id="cp-pkg-select" class="form-control">
          ${paidPkgs.map(function (p) {
            return `<option value="${p.id}">${p.name} (${p.priceLabel} ${p.billingCycle})</option>`;
          }).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label" for="cp-pg-ans">Verifikasi Dewasa: Berapa <strong>${challenge.questionText}</strong></label>
        <input id="cp-pg-ans" type="number" class="form-control" placeholder="Masukkan hasil perkalian...">
      </div>
      <div class="form-group">
        <label class="form-label" for="cp-pay-method">Metode Simulasi</label>
        <select id="cp-pay-method" class="form-control">
          <option value="QRIS Simulasi">QRIS Instan (Simulasi)</option>
          <option value="e-Wallet Simulasi">GoPay / OVO / Dana (Simulasi)</option>
          <option value="Uji Coba Sekolah 14 Hari (Dana BOS)">Uji Coba 14 Hari Sekolah / BOS</option>
        </select>
      </div>
      <div id="cp-err" class="alert alert-error" style="display:none;"></div>
      <button type="button" id="cp-unlock-btn" class="btn btn-primary" style="width:100%;">Verifikasi &amp; Buka Semua 5 Gunung</button>
    `;

    App.openAccessibleModal('course-parent-modal');

    document.getElementById('cp-unlock-btn').addEventListener('click', function () {
      const val = Number(document.getElementById('cp-pg-ans').value);
      const err = document.getElementById('cp-err');
      if (val !== challenge.answer) {
        err.textContent = 'Jawaban verifikasi belum tepat. Silakan periksa kembali perkalian di atas.';
        err.style.display = 'block';
        return;
      }
      const pkgId = document.getElementById('cp-pkg-select').value;
      const method = document.getElementById('cp-pay-method').value;
      Auth.activatePackageForCurrentUser(pkgId, method + ' + Parent Gate');
      App.closeAccessibleModal('course-parent-modal');
      selectedMountainId = targetMountainId;
      activeStage = 1;
      App.playFriendlyChime();
      renderAll();
    });
  }

  // --- Paspor 10 Satwa Endemik & IPAS/P5 Report Modal ---
  function openPassportModal() {
    const user = Auth.getCurrentUser();
    const summary = Auth.getUserLearningSummary(user);
    const allAnimals = Data.getAllAnimals();

    const cards = allAnimals.map(function (a) {
      const p = Auth.getMountainProgress(user, a.mountainId);
      const found = (p.discoveredHotspots && p.discoveredHotspots[a.id]) || [];
      const complete = found.length >= a.hotspots.length;
      return `
        <div class="bento-card" style="padding:0.85rem;background:${complete ? '#F6FBF8' : '#F6F1EB'};">
          ${Data.renderAnimalSVG(a.id, [], [])}
          <strong style="display:block;margin-top:0.45rem;font-size:0.9rem;">${a.name}</strong>
          <span style="font-size:0.76rem;color:var(--navy-muted);">${a.mountainName}</span><br>
          <span class="pill ${complete ? 'pill-success' : 'pill-olive'}" style="margin-top:0.35rem;font-size:0.72rem;">
            ${complete ? '✓ Tercatat (' + found.length + '/' + a.hotspots.length + ')' : 'Anatomi: ' + found.length + '/' + a.hotspots.length}
          </span>
        </div>
      `;
    }).join('');

    const vouchersHtml = summary.vouchers.length
      ? summary.vouchers.map(function (v) {
          return `<li><strong>${v.code}</strong> — ${v.partner} (${v.discount})</li>`;
        }).join('')
      : '<li>Belum ada voucher terbuka. Selesaikan Tahap 4 di gunung mana saja untuk mendapat voucher O2O!</li>';

    document.getElementById('course-passport-body').innerHTML = `
      <span class="pill pill-olive">Paspor Digital 10 Satwa Endemik &amp; Rapor IPAS/P5</span>
      <h3 style="margin:0.6rem 0 0.25rem;">${user.name} • ${Data.GRADE_PHASES[user.gradePhase].label}</h3>
      <p style="margin:0 0 1rem;color:var(--navy-muted);font-size:0.9rem;">
        Progres Kurikulum: <strong>${summary.overallPercent}%</strong> • Satwa Dikuasai: <strong>${summary.discoveredAnimals}/10</strong> • Gunung Lulus: <strong>${summary.completedMountains}/5</strong>
      </p>
      <div class="bento-3" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:0.75rem;margin-bottom:1.1rem;">
        ${cards}
      </div>
      <div class="alert alert-info" style="margin-bottom:0;">
        <strong>Voucher Ekowisata O2O Anda:</strong>
        <ul style="margin:0.4rem 0 0 1.2rem;padding:0;">${vouchersHtml}</ul>
      </div>
    `;

    App.openAccessibleModal('course-passport-modal');
  }

  global.LatimojongCourse = {
    init: initCoursePage
  };
})(window);
