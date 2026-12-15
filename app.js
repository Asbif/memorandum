// Latimojong Board: Landing Page Logic
// ponytail: Vanilla JS, no framework

const LandingApp = {
  init() {
    this.renderHero();
    this.renderPackages();
    this.renderFieldNotes();
    this.renderTestimonials();
    this.initThreeScene();
    this.initSmoothScroll();
  },

  renderHero() {
    const container = document.getElementById('hero-section');
    if (!container) return;

    // Interactive 5-mountain preview
    const mountainPreview = MOUNTAINS.slice(0, 5).map((m, idx) => `
      <div class="mountain-preview-card group cursor-pointer transform hover:scale-105 transition-transform"
           onmouseenter="LandingApp.showMountainTooltip(${m.id}, event)"
           onmouseleave="LandingApp.hideTooltip()">
        <div class="text-3xl mb-2">${idx === 4 ? '🏔️' : '⛰️'}</div>
        <div class="text-sm font-semibold text-[#0F1B36]">${m.elevation}m</div>
      </div>
    `).join('');

    container.innerHTML = `
      <div class="relative overflow-hidden" id="hero-container">
        <div class="container mx-auto px-4 py-16 relative z-10">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 class="text-5xl lg:text-6xl font-bold text-[#0F1B36] mb-6 leading-tight">
                Jejak Alam & Tradisi<br/>
                <span class="text-[#D87355]">Sulawesi Selatan</span>
              </h1>
              <p class="text-xl text-[#8B865C] mb-8 leading-relaxed">
                Platform pembelajaran digital interaktif untuk siswa SD (Kelas 1–6). 
                Jelajahi 5 gunung, 10 satwa endemik, dan budaya lokal Sulawesi Selatan.
              </p>
              <div class="flex flex-wrap gap-4 mb-8">
                <a href="login.html" 
                   class="inline-block bg-[#D87355] hover:bg-[#C86345] text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                  🚀 Masuk / Mulai Belajar
                </a>
                <a href="#packages" 
                   class="inline-block bg-white hover:bg-[#F6F1EB] text-[#0F1B36] font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all border-2 border-[#D3BBA3]">
                  📦 Lihat Paket
                </a>
              </div>
              <div class="flex items-center gap-6 text-sm text-[#8B865C]">
                <div class="flex items-center gap-2">
                  <span class="text-green-500">✓</span> Kurikulum Merdeka
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-green-500">✓</span> IPAS & P5
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-green-500">✓</span> 100% Digital
                </div>
              </div>
            </div>
            
            <div class="relative">
              <div class="bg-gradient-to-br from-[#F6F1EB] to-[#D3BBA3] rounded-3xl p-8 shadow-2xl">
                <h3 class="text-2xl font-bold text-[#0F1B36] mb-6 text-center">
                  Tangga Ekspedisi 5 Gunung
                </h3>
                <div class="flex justify-around items-end mb-6">
                  ${mountainPreview}
                </div>
                <div class="grid grid-cols-2 gap-4">
                  ${ANIMALS.slice(0, 4).map(a => `
                    <div class="bg-white/50 rounded-xl p-3 text-center">
                      <div class="text-2xl mb-1">${this.getAnimalEmoji(a.type)}</div>
                      <div class="text-xs font-medium text-[#0F1B36]">${a.name.split(' ')[0]}</div>
                    </div>
                  `).join('')}
                </div>
                <div class="text-center mt-4 text-sm text-[#8B865C]">
                  + 6 satwa endemik lainnya
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div id="mountain-tooltip" class="hidden"></div>
      </div>
    `;
  },

  showMountainTooltip(mountainId, event) {
    const mountain = MOUNTAINS.find(m => m.id === mountainId);
    if (!mountain) return;

    const tooltip = document.getElementById('mountain-tooltip');
    tooltip.className = 'absolute bg-[#0F1B36] text-white px-4 py-3 rounded-lg shadow-xl z-20 text-sm max-w-xs';
    tooltip.innerHTML = `
      <div class="font-bold mb-1">${mountain.name}</div>
      <div class="text-xs opacity-80">${mountain.elevation} mdpl · ${mountain.region}</div>
    `;
    tooltip.style.left = event.clientX + 'px';
    tooltip.style.top = (event.clientY - 80) + 'px';
  },

  hideTooltip() {
    const tooltip = document.getElementById('mountain-tooltip');
    if (tooltip) tooltip.className = 'hidden';
  },

  getAnimalEmoji(type) {
    const emojis = { insect: '🦋', mammal: '🐒', bird: '🦅' };
    return emojis[type] || '🦎';
  },

  renderPackages() {
    const container = document.getElementById('packages-section');
    if (!container) return;

    container.innerHTML = `
      <div class="container mx-auto px-4 py-16">
        <h2 class="text-4xl font-bold text-[#0F1B36] text-center mb-4">
          📦 Paket Belajar
        </h2>
        <p class="text-xl text-[#8B865C] text-center mb-12 max-w-3xl mx-auto">
          Pilih paket yang sesuai dengan kebutuhan belajar anak atau sekolah Anda
        </p>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          ${PACKAGES.map(pkg => `
            <div class="package-card ${pkg.popular ? 'popular' : ''} bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow relative">
              ${pkg.popular ? '<div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D87355] text-white px-4 py-1 rounded-full text-sm font-bold">🌟 Populer</div>' : ''}
              
              <div class="text-center mb-6">
                <h3 class="text-2xl font-bold text-[#0F1B36] mb-2">${pkg.name}</h3>
                <p class="text-sm text-[#8B865C] mb-4">${pkg.subtitle}</p>
                <div class="text-4xl font-bold text-[#D87355] mb-2">${pkg.priceLabel}</div>
                <div class="text-sm text-[#8B865C]">${pkg.duration}</div>
              </div>
              
              <ul class="space-y-3 mb-8">
                ${pkg.features.map(f => `
                  <li class="flex items-start gap-2 text-sm text-[#0F1B36]">
                    <span class="text-green-500 mt-0.5">✓</span>
                    <span>${f}</span>
                  </li>
                `).join('')}
              </ul>
              
              <a href="login.html?package=${pkg.id}" 
                 class="block w-full text-center ${pkg.popular ? 'bg-[#D87355] hover:bg-[#C86345] text-white' : 'bg-[#F6F1EB] hover:bg-[#D3BBA3] text-[#0F1B36]'} font-bold py-3 px-6 rounded-xl transition-colors">
                ${pkg.cta}
              </a>
            </div>
          `).join('')}
        </div>
        
        <div class="mt-12 text-center">
          <p class="text-[#8B865C] mb-4">Khusus sekolah atau perusahaan? Hubungi kami untuk harga khusus.</p>
          <a href="mailto:info@latimojongboard.com" 
             class="inline-block text-[#D87355] hover:text-[#C86345] font-semibold underline">
            info@latimojongboard.com
          </a>
        </div>
      </div>
    `;
  },

  renderFieldNotes() {
    const container = document.getElementById('field-notes-section');
    if (!container) return;

    container.innerHTML = `
      <div class="container mx-auto px-4 py-16">
        <h2 class="text-4xl font-bold text-[#0F1B36] text-center mb-4">
          📔 Cerita Satwa & Alam
        </h2>
        <p class="text-xl text-[#8B865C] text-center mb-12 max-w-3xl mx-auto">
          Catatan lapangan dari ekspedisi ke kawasan konservasi Sulawesi Selatan
        </p>
        
        <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          ${FIELD_NOTES.map(note => `
            <article class="field-note-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
              <div class="h-48 bg-gradient-to-br from-[#8B865C] to-[#D3BBA3] flex items-center justify-center">
                <span class="text-6xl">${this.getFieldNoteIcon(note.image)}</span>
              </div>
              <div class="p-6">
                <div class="text-xs text-[#8B865C] mb-2">${new Date(note.date).toLocaleDateString('id-ID', {year: 'numeric', month: 'long', day: 'numeric'})}</div>
                <h3 class="text-xl font-bold text-[#0F1B36] mb-3">${note.title}</h3>
                <p class="text-sm text-[#8B865C] mb-4">${note.summary}</p>
                <button onclick="LandingApp.showFullNote(${note.id})" 
                        class="text-[#D87355] hover:text-[#C86345] font-semibold text-sm">
                  Baca Selengkapnya →
                </button>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  },

  getFieldNoteIcon(imageType) {
    const icons = {
      'karst-waterfall': '🦋',
      'pine-mist': '🌲',
      'mappalili-ritual': '🌾'
    };
    return icons[imageType] || '🏔️';
  },

  showFullNote(noteId) {
    const note = FIELD_NOTES.find(n => n.id === noteId);
    if (!note) return;

    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto';
    modal.innerHTML = `
      <div class="bg-[#F6F1EB] rounded-2xl max-w-2xl w-full p-8 my-8 relative">
        <button onclick="this.closest('.fixed').remove()" 
                class="absolute top-4 right-4 text-3xl text-[#8B865C] hover:text-[#0F1B36]">&times;</button>
        
        <div class="mb-6">
          <div class="text-sm text-[#8B865C] mb-2">${new Date(note.date).toLocaleDateString('id-ID', {year: 'numeric', month: 'long', day: 'numeric'})}</div>
          <h2 class="text-3xl font-bold text-[#0F1B36] mb-2">${note.title}</h2>
          <div class="text-sm text-[#8B865C]">Oleh ${note.author}</div>
        </div>
        
        <div class="prose prose-lg max-w-none">
          <p class="text-[#0F1B36] leading-relaxed">${note.content}</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  renderTestimonials() {
    const container = document.getElementById('testimonials-section');
    if (!container) return;

    container.innerHTML = `
      <div class="container mx-auto px-4 py-16">
        <h2 class="text-4xl font-bold text-[#0F1B36] text-center mb-4">
          💬 Kata Mereka
        </h2>
        <p class="text-xl text-[#8B865C] text-center mb-12 max-w-3xl mx-auto">
          <em>(Konten demo untuk ilustrasi — bukan testimoni terverifikasi)</em>
        </p>
        
        <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          ${TESTIMONIALS.map(test => `
            <div class="testimonial-card bg-white rounded-2xl p-6 shadow-lg">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-12 h-12 rounded-full bg-gradient-to-br from-[#8B865C] to-[#D87355] flex items-center justify-center text-white text-xl font-bold">
                  ${test.name.charAt(0)}
                </div>
                <div>
                  <div class="font-bold text-[#0F1B36]">${test.name}</div>
                  <div class="text-xs text-[#8B865C]">${test.school}</div>
                </div>
              </div>
              
              <div class="flex gap-1 mb-3">
                ${'⭐'.repeat(test.rating)}
              </div>
              
              <p class="text-sm text-[#0F1B36] mb-4 italic">"${test.text}"</p>
              
              <div class="inline-block bg-[#F6F1EB] px-3 py-1 rounded-full text-xs font-medium text-[#8B865C]">
                ${test.badge}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  initThreeScene() {
    const container = document.getElementById('three-scene-container');
    if (container) {
      MotionEngine.initThreeScene(container);
    }
  },

  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }
};

// Auto-init on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => LandingApp.init());
} else {
  LandingApp.init();
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LandingApp;
}
