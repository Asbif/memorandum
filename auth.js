/**
 * Latimojong Academy — Demonstration Auth, Parent Gate, Package Checkout & Progress Persistence
 * Note: Authentication is demonstration-only via browser localStorage.
 */
(function (global) {
  'use strict';

  const Data = global.LatimojongData;

  function getCurrentUserId() {
    try {
      return localStorage.getItem(Data.STORAGE_KEYS.CURRENT_USER);
    } catch (e) {
      return null;
    }
  }

  function setCurrentUserId(userId) {
    try {
      if (userId) {
        localStorage.setItem(Data.STORAGE_KEYS.CURRENT_USER, userId);
      } else {
        localStorage.removeItem(Data.STORAGE_KEYS.CURRENT_USER);
      }
    } catch (e) {
      // Ignore storage errors
    }
  }

  function getCurrentUser() {
    const id = getCurrentUserId();
    if (!id) return null;
    const users = Data.getUsers();
    return users.find(function (u) { return u.id === id; }) || null;
  }

  function updateUser(updatedUser) {
    const users = Data.getUsers();
    const idx = users.findIndex(function (u) { return u.id === updatedUser.id; });
    if (idx !== -1) {
      users[idx] = updatedUser;
    } else {
      users.unshift(updatedUser);
    }
    Data.saveUsers(users);
    return updatedUser;
  }

  function loginByEmailOrId(identifier) {
    const clean = (identifier || '').trim().toLowerCase();
    if (!clean) return { ok: false, error: 'Masukkan email atau nama pengguna.' };
    const users = Data.getUsers();
    const found = users.find(function (u) {
      return u.id.toLowerCase() === clean ||
             u.email.toLowerCase() === clean ||
             u.name.toLowerCase() === clean;
    });
    if (!found) {
      return { ok: false, error: 'Akun demo belum terdaftar. Gunakan tab Daftar Cepat di sebelah atau pilih akun demo.' };
    }
    setCurrentUserId(found.id);
    return { ok: true, user: found };
  }

  function registerDemoUser(payload) {
    const name = (payload.name || '').trim();
    const email = (payload.email || '').trim().toLowerCase();
    const gradePhase = payload.gradePhase || 'A';
    const schoolName = (payload.schoolName || '').trim() || 'Sekolah Dasar Sulawesi Selatan';

    if (!name || name.length < 2) {
      return { ok: false, error: 'Nama siswa minimal 2 huruf.' };
    }
    if (!email) {
      return { ok: false, error: 'Email atau username demo wajib diisi.' };
    }

    const users = Data.getUsers();
    const existing = users.find(function (u) { return u.email.toLowerCase() === email; });
    if (existing) {
      // Update grade phase & log in smoothly for frictionless demo UX
      existing.name = name;
      existing.gradePhase = gradePhase;
      existing.schoolName = schoolName;
      updateUser(existing);
      setCurrentUserId(existing.id);
      return { ok: true, user: existing, existed: true };
    }

    const newUser = {
      id: 'stu-' + Date.now(),
      name: name,
      email: email,
      gradePhase: ['A', 'B', 'C'].indexOf(gradePhase) !== -1 ? gradePhase : 'A',
      schoolName: schoolName,
      activePackageId: null,
      unlockedMountains: [],
      progress: {},
      createdAt: new Date().toISOString()
    };

    users.unshift(newUser);
    Data.saveUsers(users);
    setCurrentUserId(newUser.id);
    return { ok: true, user: newUser, existed: false };
  }

  function logout() {
    setCurrentUserId(null);
  }

  function setGradePhase(phase) {
    const user = getCurrentUser();
    if (!user) return null;
    if (['A', 'B', 'C'].indexOf(phase) === -1) return user;
    user.gradePhase = phase;
    return updateUser(user);
  }

  function activatePackageForCurrentUser(packageId, paymentMethod) {
    const user = getCurrentUser();
    if (!user) return { ok: false, error: 'Silakan masuk terlebih dahulu.' };
    const packages = Data.getPackages();
    const pkg = packages.find(function (p) { return p.id === packageId; });
    if (!pkg) return { ok: false, error: 'Paket tidak ditemukan.' };

    user.activePackageId = pkg.id;
    const existingUnlocked = Array.isArray(user.unlockedMountains) ? user.unlockedMountains : [];
    const merged = Array.from(new Set(existingUnlocked.concat(pkg.unlockedMountains || ['bulusaraung'])));
    user.unlockedMountains = merged;
    updateUser(user);

    Data.addPurchaseLog({
      id: 'log-' + Date.now(),
      userName: user.name,
      userEmail: user.email,
      packageId: pkg.id,
      packageName: pkg.name,
      amount: pkg.priceValue || 0,
      method: paymentMethod || (pkg.tier === 'free' ? 'Aktivasi Gratis B2P' : 'QRIS Simulasi + Parent Gate'),
      timestamp: new Date().toISOString()
    });

    return { ok: true, user: user, pkg: pkg };
  }

  function isMountainUnlocked(user, mountainId) {
    if (!user || !user.activePackageId) return false;
    const unlocked = user.unlockedMountains || [];
    return unlocked.indexOf(mountainId) !== -1;
  }

  function getMountainProgress(user, mountainId) {
    if (!user || !user.progress || !user.progress[mountainId]) {
      return {
        stage1Done: false,
        stage2Done: false,
        discoveredHotspots: {},
        stage4Done: false,
        voucherCode: null
      };
    }
    return user.progress[mountainId];
  }

  function saveMountainProgress(mountainId, updater) {
    const user = getCurrentUser();
    if (!user) return null;
    if (!user.progress) user.progress = {};
    const current = getMountainProgress(user, mountainId);
    const updated = updater(Object.assign({}, current));
    user.progress[mountainId] = updated;
    return updateUser(user);
  }

  function generateVoucherCode(mountain) {
    const prefix = (mountain.o2o && mountain.o2o.codePrefix) ? mountain.o2o.codePrefix : 'LTM-SUL';
    const rand = Math.floor(1000 + Math.random() * 9000);
    return prefix + '-' + rand;
  }

  function getUserLearningSummary(user) {
    const targetUser = user || getCurrentUser();
    if (!targetUser) {
      return {
        completedMountains: 0,
        discoveredAnimals: 0,
        totalHotspots: 0,
        sentencesMastered: 0,
        vouchers: [],
        overallPercent: 0
      };
    }

    let completedMountains = 0;
    let discoveredAnimals = 0;
    let totalHotspots = 0;
    let sentencesMastered = 0;
    let totalStepsDone = 0;
    const vouchers = [];

    Data.MOUNTAINS.forEach(function (m) {
      const p = getMountainProgress(targetUser, m.id);
      if (p.stage1Done) {
        sentencesMastered++;
        totalStepsDone++;
      }
      if (p.stage2Done) totalStepsDone++;
      let animalSteps = 0;
      m.animals.forEach(function (a) {
        const found = (p.discoveredHotspots && p.discoveredHotspots[a.id]) || [];
        totalHotspots += found.length;
        if (found.length >= a.hotspots.length) {
          discoveredAnimals++;
          animalSteps++;
        }
      });
      if (animalSteps === m.animals.length) totalStepsDone++;
      if (p.stage4Done) {
        completedMountains++;
        totalStepsDone++;
      }
      if (p.voucherCode) {
        vouchers.push({
          mountainName: m.name,
          partner: m.o2o.partner,
          discount: m.o2o.discount,
          code: p.voucherCode
        });
      }
    });

    const overallPercent = Math.round((totalStepsDone / (Data.MOUNTAINS.length * 4)) * 100);
    return {
      completedMountains: completedMountains,
      discoveredAnimals: discoveredAnimals,
      totalHotspots: totalHotspots,
      sentencesMastered: sentencesMastered,
      vouchers: vouchers,
      overallPercent: overallPercent
    };
  }

  function createParentChallenge() {
    const pairs = [
      [12, 7], [14, 6], [13, 8], [15, 6], [16, 4], [11, 9], [17, 5], [18, 4]
    ];
    const pick = pairs[Math.floor(Math.random() * pairs.length)];
    return {
      a: pick[0],
      b: pick[1],
      answer: pick[0] * pick[1],
      questionText: pick[0] + ' × ' + pick[1] + ' = ?'
    };
  }

  // Admin demo session (clearly labeled demonstration-only)
  function isAdminLoggedIn() {
    try {
      return localStorage.getItem(Data.STORAGE_KEYS.ADMIN_SESSION) === 'active';
    } catch (e) {
      return false;
    }
  }

  function adminLogin(email, password) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();
    if (cleanEmail === 'admin@latimojong.id' && cleanPass === 'demo1234') {
      try {
        localStorage.setItem(Data.STORAGE_KEYS.ADMIN_SESSION, 'active');
      } catch (e) {}
      return { ok: true };
    }
    return { ok: false, error: 'Gunakan akun demo: admin@latimojong.id / demo1234' };
  }

  function adminLogout() {
    try {
      localStorage.removeItem(Data.STORAGE_KEYS.ADMIN_SESSION);
    } catch (e) {}
  }

  global.LatimojongAuth = {
    getCurrentUserId: getCurrentUserId,
    getCurrentUser: getCurrentUser,
    loginByEmailOrId: loginByEmailOrId,
    registerDemoUser: registerDemoUser,
    logout: logout,
    setGradePhase: setGradePhase,
    activatePackageForCurrentUser: activatePackageForCurrentUser,
    isMountainUnlocked: isMountainUnlocked,
    getMountainProgress: getMountainProgress,
    saveMountainProgress: saveMountainProgress,
    generateVoucherCode: generateVoucherCode,
    getUserLearningSummary: getUserLearningSummary,
    createParentChallenge: createParentChallenge,
    isAdminLoggedIn: isAdminLoggedIn,
    adminLogin: adminLogin,
    adminLogout: adminLogout
  };
})(window);
