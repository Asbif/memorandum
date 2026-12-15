// Latimojong Board: Admin Dashboard
// ponytail: localStorage only, demo CRUD, NOT production-ready

const AdminDashboard = {
  STORAGE_KEYS: {
    packages: 'admin_packages',
    fieldNotes: 'admin_field_notes',
    users: 'admin_users'
  },

  init() {
    if (!AuthManager.isAdminLoggedIn()) {
      window.location.href = 'admin.html?action=login';
      return;
    }

    this.renderStats();
    this.renderUserTable();
    this.renderPackageManager();
    this.renderFieldNoteManager();
  },

  renderStats() {
    const container = document.getElementById('admin-stats');
    if (!container) return;

    const analytics = AuthManager.getAnalytics();

    container.innerHTML = `
      <div class="grid md:grid-cols-4 gap-6">
        <div class="stat-card bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
          <div class="text-3xl mb-2">👥</div>
          <div class="text-4xl font-bold mb-1">${analytics.totalUsers}</div>
          <div class="text-sm opacity-80">Total Pengguna</div>
        </div>
        
        <div class="stat-card bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg">
          <div class="text-3xl mb-2">💰</div>
          <div class="text-4xl font-bold mb-1">Rp${(analytics.totalRevenue / 1000).toFixed(0)}K</div>
          <div class="text-sm opacity-80">Total Pendapatan (Demo)</div>
        </div>
        
        <div class="stat-card bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
          <div class="text-3xl mb-2">🏔️</div>
          <div class="text-4xl font-bold mb-1">${analytics.mountainCompletions}</div>
          <div class="text-sm opacity-80">Gunung Diselesaikan</div>
        </div>
        
        <div class="stat-card bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-6 shadow-lg">
          <div class="text-3xl mb-2">🦎</div>
          <div class="text-4xl font-bold mb-1">${analytics.animalUnlocks}</div>
          <div class="text-sm opacity-80">Satwa Terbuka</div>
        </div>
      </div>
    `;
  },

  renderUserTable() {
    const container = document.getElementById('user-table');
    if (!container) return;

    const users = AuthManager.getAllUsers();

    container.innerHTML = `
      <div class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="px-6 py-4 bg-[#F6F1EB] border-b border-[#D3BBA3]">
          <h3 class="text-xl font-bold text-[#0F1B36]">📊 Monitor Siswa & Progres</h3>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-[#F6F1EB]">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-semibold text-[#0F1B36] uppercase">Nama</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-[#0F1B36] uppercase">Email</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-[#0F1B36] uppercase">Fase</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-[#0F1B36] uppercase">Paket</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-[#0F1B36] uppercase">Gunung</th>
                <th class="px-6 py-3 text-left text-xs font-semibold text-[#0F1B36] uppercase">Satwa</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#D3BBA3]">
              ${users.map(user => `
                <tr class="hover:bg-[#F6F1EB] transition-colors">
                  <td class="px-6 py-4 text-sm font-medium text-[#0F1B36]">${user.name}</td>
                  <td class="px-6 py-4 text-sm text-[#8B865C]">${user.email}</td>
                  <td class="px-6 py-4 text-sm text-[#8B865C]">Fase ${user.gradePhase}</td>
                  <td class="px-6 py-4">
                    <span class="inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      user.package?.id === 'free' ? 'bg-gray-200 text-gray-800' : 'bg-green-200 text-green-800'
                    }">
                      ${user.package?.id || 'Belum Aktif'}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm text-[#8B865C]">
                    ${user.progress?.mountainsCompleted?.length || 0}/5
                  </td>
                  <td class="px-6 py-4 text-sm text-[#8B865C]">
                    ${user.progress?.animalsUnlocked?.length || 0}/10
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  renderPackageManager() {
    const container = document.getElementById('package-manager');
    if (!container) return;

    const packages = this.getPackages();

    container.innerHTML = `
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-bold text-[#0F1B36]">📦 Kelola Paket Belajar</h3>
          <button onclick="AdminDashboard.showPackageForm()" 
                  class="bg-[#D87355] hover:bg-[#C86345] text-white font-semibold py-2 px-4 rounded-lg transition-colors">
            + Tambah Paket
          </button>
        </div>
        
        <div class="grid md:grid-cols-2 gap-4">
          ${packages.map(pkg => `
            <div class="border-2 border-[#D3BBA3] rounded-xl p-4">
              <div class="flex items-start justify-between mb-3">
                <div>
                  <h4 class="font-bold text-[#0F1B36]">${pkg.name}</h4>
                  <p class="text-sm text-[#8B865C]">${pkg.priceLabel}</p>
                </div>
                <div class="flex gap-2">
                  <button onclick="AdminDashboard.editPackage('${pkg.id}')" 
                          class="text-blue-500 hover:text-blue-700 text-sm">✏️</button>
                  <button onclick="AdminDashboard.deletePackage('${pkg.id}')" 
                          class="text-red-500 hover:text-red-700 text-sm">🗑️</button>
                </div>
              </div>
              <p class="text-xs text-[#8B865C]">${pkg.features.length} fitur</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderFieldNoteManager() {
    const container = document.getElementById('fieldnote-manager');
    if (!container) return;

    const notes = this.getFieldNotes();

    container.innerHTML = `
      <div class="bg-white rounded-xl shadow-lg p-6">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-bold text-[#0F1B36]">📔 Kelola Cerita Satwa</h3>
          <button onclick="AdminDashboard.showFieldNoteForm()" 
                  class="bg-[#D87355] hover:bg-[#C86345] text-white font-semibold py-2 px-4 rounded-lg transition-colors">
            + Tambah Cerita
          </button>
        </div>
        
        <div class="space-y-4">
          ${notes.map(note => `
            <div class="border-2 border-[#D3BBA3] rounded-xl p-4">
              <div class="flex items-start justify-between">
                <div class="flex-1">
                  <h4 class="font-bold text-[#0F1B36] mb-1">${note.title}</h4>
                  <p class="text-sm text-[#8B865C] mb-2">${note.summary}</p>
                  <div class="text-xs text-[#8B865C]">${new Date(note.date).toLocaleDateString('id-ID')}</div>
                </div>
                <div class="flex gap-2 ml-4">
                  <button onclick="AdminDashboard.editFieldNote(${note.id})" 
                          class="text-blue-500 hover:text-blue-700">✏️</button>
                  <button onclick="AdminDashboard.deleteFieldNote(${note.id})" 
                          class="text-red-500 hover:text-red-700">🗑️</button>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  getPackages() {
    const stored = localStorage.getItem(this.STORAGE_KEYS.packages);
    return stored ? JSON.parse(stored) : PACKAGES;
  },

  getFieldNotes() {
    const stored = localStorage.getItem(this.STORAGE_KEYS.fieldNotes);
    return stored ? JSON.parse(stored) : FIELD_NOTES;
  },

  showPackageForm(packageId = null) {
    const pkg = packageId ? this.getPackages().find(p => p.id === packageId) : null;
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto';
    modal.innerHTML = `
      <div class="bg-[#F6F1EB] rounded-2xl max-w-2xl w-full p-8 my-8">
        <h3 class="text-2xl font-bold text-[#0F1B36] mb-6">
          ${pkg ? 'Edit Paket' : 'Tambah Paket Baru'}
        </h3>
        
        <form id="package-form" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-[#0F1B36] mb-2">Nama Paket</label>
            <input type="text" name="name" value="${pkg?.name || ''}" required
                   class="w-full px-4 py-2 rounded-lg border-2 border-[#D3BBA3] focus:border-[#D87355] focus:outline-none">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-[#0F1B36] mb-2">Harga (Rp)</label>
            <input type="number" name="price" value="${pkg?.price || 0}" required
                   class="w-full px-4 py-2 rounded-lg border-2 border-[#D3BBA3] focus:border-[#D87355] focus:outline-none">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-[#0F1B36] mb-2">Durasi</label>
            <input type="text" name="duration" value="${pkg?.duration || ''}" required
                   class="w-full px-4 py-2 rounded-lg border-2 border-[#D3BBA3] focus:border-[#D87355] focus:outline-none">
          </div>
          
          <div class="flex gap-3">
            <button type="button" onclick="this.closest('.fixed').remove()" 
                    class="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
              Batal
            </button>
            <button type="submit" 
                    class="flex-1 bg-[#D87355] hover:bg-[#C86345] text-white font-semibold py-3 px-6 rounded-xl transition-colors">
              ${pkg ? 'Update' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    document.getElementById('package-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const newPackage = {
        id: pkg?.id || 'custom_' + Date.now(),
        name: formData.get('name'),
        price: parseInt(formData.get('price')),
        priceLabel: 'Rp' + parseInt(formData.get('price')).toLocaleString('id-ID'),
        duration: formData.get('duration'),
        features: pkg?.features || [],
        cta: 'Beli Sekarang',
        popular: false
      };
      
      this.savePackage(newPackage);
      modal.remove();
      this.renderPackageManager();
    });
  },

  showFieldNoteForm(noteId = null) {
    const note = noteId ? this.getFieldNotes().find(n => n.id === noteId) : null;
    
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto';
    modal.innerHTML = `
      <div class="bg-[#F6F1EB] rounded-2xl max-w-2xl w-full p-8 my-8">
        <h3 class="text-2xl font-bold text-[#0F1B36] mb-6">
          ${note ? 'Edit Cerita' : 'Tambah Cerita Baru'}
        </h3>
        
        <form id="note-form" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-[#0F1B36] mb-2">Judul</label>
            <input type="text" name="title" value="${note?.title || ''}" required
                   class="w-full px-4 py-2 rounded-lg border-2 border-[#D3BBA3] focus:border-[#D87355] focus:outline-none">
          </div>
          
          <div>
            <label class="block text-sm font-medium text-[#0F1B36] mb-2">Ringkasan</label>
            <textarea name="summary" rows="2" required
                      class="w-full px-4 py-2 rounded-lg border-2 border-[#D3BBA3] focus:border-[#D87355] focus:outline-none">${note?.summary || ''}</textarea>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-[#0F1B36] mb-2">Konten Lengkap</label>
            <textarea name="content" rows="6" required
                      class="w-full px-4 py-2 rounded-lg border-2 border-[#D3BBA3] focus:border-[#D87355] focus:outline-none">${note?.content || ''}</textarea>
          </div>
          
          <div class="flex gap-3">
            <button type="button" onclick="this.closest('.fixed').remove()" 
                    class="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
              Batal
            </button>
            <button type="submit" 
                    class="flex-1 bg-[#D87355] hover:bg-[#C86345] text-white font-semibold py-3 px-6 rounded-xl transition-colors">
              ${note ? 'Update' : 'Simpan'}
            </button>
          </div>
        </form>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    document.getElementById('note-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const newNote = {
        id: note?.id || Date.now(),
        title: formData.get('title'),
        summary: formData.get('summary'),
        content: formData.get('content'),
        date: note?.date || new Date().toISOString(),
        author: 'Admin',
        image: note?.image || 'default'
      };
      
      this.saveFieldNote(newNote);
      modal.remove();
      this.renderFieldNoteManager();
    });
  },

  savePackage(pkg) {
    const packages = this.getPackages();
    const index = packages.findIndex(p => p.id === pkg.id);
    
    if (index >= 0) {
      packages[index] = pkg;
    } else {
      packages.push(pkg);
    }
    
    localStorage.setItem(this.STORAGE_KEYS.packages, JSON.stringify(packages));
  },

  saveFieldNote(note) {
    const notes = this.getFieldNotes();
    const index = notes.findIndex(n => n.id === note.id);
    
    if (index >= 0) {
      notes[index] = note;
    } else {
      notes.push(note);
    }
    
    localStorage.setItem(this.STORAGE_KEYS.fieldNotes, JSON.stringify(notes));
  },

  editPackage(packageId) {
    this.showPackageForm(packageId);
  },

  editFieldNote(noteId) {
    this.showFieldNoteForm(noteId);
  },

  deletePackage(packageId) {
    if (!confirm('Hapus paket ini?')) return;
    
    const packages = this.getPackages().filter(p => p.id !== packageId);
    localStorage.setItem(this.STORAGE_KEYS.packages, JSON.stringify(packages));
    this.renderPackageManager();
  },

  deleteFieldNote(noteId) {
    if (!confirm('Hapus cerita ini?')) return;
    
    const notes = this.getFieldNotes().filter(n => n.id !== noteId);
    localStorage.setItem(this.STORAGE_KEYS.fieldNotes, JSON.stringify(notes));
    this.renderFieldNoteManager();
  }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AdminDashboard;
}
