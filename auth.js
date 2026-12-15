// Latimojong Board: Authentication & Package Management
// ponytail: localStorage only, NOT production-ready, demo purposes

const AuthManager = {
  STORAGE_KEY: 'latimojong_user',
  ADMIN_CREDENTIALS: { username: 'admin', password: 'latimojong2026' },

  // Get current user
  getCurrentUser() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  },

  // Register/Login student
  loginStudent(name, email, gradePhase) {
    const user = {
      id: 'user_' + Date.now(),
      name,
      email,
      gradePhase, // 'A', 'B', or 'C'
      role: 'student',
      package: null, // Will be set after package selection
      progress: {
        mountainsCompleted: [],
        animalsUnlocked: [],
        badges: [],
        currentElevation: 0,
        vouchers: []
      },
      createdAt: new Date().toISOString()
    };

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  // Admin login
  loginAdmin(username, password) {
    if (username === this.ADMIN_CREDENTIALS.username && 
        password === this.ADMIN_CREDENTIALS.password) {
      const admin = {
        id: 'admin',
        username,
        role: 'admin',
        loginAt: new Date().toISOString()
      };
      sessionStorage.setItem('admin_session', JSON.stringify(admin));
      return admin;
    }
    return null;
  },

  // Check if admin logged in
  isAdminLoggedIn() {
    const session = sessionStorage.getItem('admin_session');
    return session !== null;
  },

  // Logout
  logout() {
    localStorage.removeItem(this.STORAGE_KEY);
    sessionStorage.removeItem('admin_session');
  },

  // Activate package
  activatePackage(packageId) {
    const user = this.getCurrentUser();
    if (!user) return false;

    user.package = {
      id: packageId,
      activatedAt: new Date().toISOString(),
      expiresAt: this.calculateExpiry(packageId)
    };

    // Unlock mountains based on package
    if (packageId === 'free') {
      user.progress.mountainsUnlocked = [1];
    } else {
      user.progress.mountainsUnlocked = [1, 2, 3, 4, 5];
    }

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    return true;
  },

  calculateExpiry(packageId) {
    const now = new Date();
    switch (packageId) {
      case 'free':
        return null; // No expiry
      case 'semester':
        return new Date(now.setMonth(now.getMonth() + 6)).toISOString();
      case 'monthly':
        return new Date(now.setMonth(now.getMonth() + 1)).toISOString();
      case 'school':
      case 'csr':
        return new Date(now.setFullYear(now.getFullYear() + 1)).toISOString();
      default:
        return null;
    }
  },

  // Check if user has active package
  hasActivePackage() {
    const user = this.getCurrentUser();
    if (!user || !user.package) return false;

    if (!user.package.expiresAt) return true; // Free tier

    const expiry = new Date(user.package.expiresAt);
    return expiry > new Date();
  },

  // Update progress
  updateProgress(updates) {
    const user = this.getCurrentUser();
    if (!user) return false;

    user.progress = { ...user.progress, ...updates };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    return true;
  },

  // Complete mountain
  completeMountain(mountainId) {
    const user = this.getCurrentUser();
    if (!user) return false;

    if (!user.progress.mountainsCompleted.includes(mountainId)) {
      user.progress.mountainsCompleted.push(mountainId);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    }
    return true;
  },

  // Unlock animal
  unlockAnimal(animalId) {
    const user = this.getCurrentUser();
    if (!user) return false;

    if (!user.progress.animalsUnlocked.includes(animalId)) {
      user.progress.animalsUnlocked.push(animalId);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    }
    return true;
  },

  // Add badge
  addBadge(badge) {
    const user = this.getCurrentUser();
    if (!user) return false;

    user.progress.badges.push({
      ...badge,
      earnedAt: new Date().toISOString()
    });
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    return true;
  },

  // Generate voucher
  generateVoucher(mountainId, destination) {
    const code = 'LATI' + mountainId + Date.now().toString(36).toUpperCase();
    const voucher = {
      code,
      mountainId,
      destination,
      discount: '10%',
      generatedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(), // 180 days
      used: false
    };

    const user = this.getCurrentUser();
    if (user) {
      user.progress.vouchers.push(voucher);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    }

    return voucher;
  },

  // Parent gate (multiplication check)
  verifyParentGate(answer, correctAnswer) {
    return parseInt(answer) === correctAnswer;
  },

  // Get grade-appropriate difficulty
  getDifficulty(gradePhase) {
    const difficulties = {
      'A': 'easy',    // Grades 1-2
      'B': 'medium',  // Grades 3-4
      'C': 'hard'     // Grades 5-6
    };
    return difficulties[gradePhase] || 'medium';
  },

  // Admin: Get all users (from localStorage, demo only)
  getAllUsers() {
    // In real app, this would be backend API
    // For demo, return sample data + current user
    const currentUser = this.getCurrentUser();
    const sampleUsers = [
      {
        id: 'demo_1',
        name: 'Aisyah Putri',
        email: 'aisyah@demo.com',
        gradePhase: 'B',
        package: { id: 'semester' },
        progress: { mountainsCompleted: [1, 2], animalsUnlocked: [1, 2, 3, 4] }
      },
      {
        id: 'demo_2',
        name: 'Muhammad Rizki',
        email: 'rizki@demo.com',
        gradePhase: 'A',
        package: { id: 'free' },
        progress: { mountainsCompleted: [1], animalsUnlocked: [1, 2] }
      }
    ];

    return currentUser ? [currentUser, ...sampleUsers] : sampleUsers;
  },

  // Admin: Get analytics
  getAnalytics() {
    const users = this.getAllUsers();
    return {
      totalUsers: users.length,
      freeUsers: users.filter(u => u.package?.id === 'free').length,
      paidUsers: users.filter(u => u.package?.id !== 'free').length,
      totalRevenue: users.filter(u => u.package?.id === 'semester').length * 99000 +
                    users.filter(u => u.package?.id === 'monthly').length * 29000,
      mountainCompletions: users.reduce((sum, u) => sum + (u.progress?.mountainsCompleted?.length || 0), 0),
      animalUnlocks: users.reduce((sum, u) => sum + (u.progress?.animalsUnlocked?.length || 0), 0)
    };
  }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AuthManager;
}
