// Latimojong Board: Course Workspace Logic
// ponytail: Vanilla JS, no framework, localStorage state only

const CourseEngine = {
  currentMountain: null,
  currentChallenge: null,
  speechSynthesis: window.speechSynthesis,

  init() {
    this.loadCurrentProgress();
    this.renderMountainList();
    this.renderProgressBar();
    this.renderPassport();
  },

  loadCurrentProgress() {
    const user = AuthManager.getCurrentUser();
    if (!user) {
      window.location.href = 'login.html';
      return;
    }

    // Load first unlocked mountain
    const unlocked = user.progress?.mountainsUnlocked || [1];
    this.loadMountain(unlocked[0]);
  },

  renderMountainList() {
    const user = AuthManager.getCurrentUser();
    const unlocked = user.progress?.mountainsUnlocked || [1];
    const container = document.getElementById('mountain-list');
    if (!container) return;

    container.innerHTML = MOUNTAINS.map(mountain => {
      const isUnlocked = unlocked.includes(mountain.id);
      const isCompleted = user.progress?.mountainsCompleted?.includes(mountain.id);

      return `
        <button 
          class="mountain-card ${!isUnlocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}"
          onclick="CourseEngine.loadMountain(${mountain.id})"
          ${!isUnlocked ? 'disabled' : ''}>
          <div class="flex items-start justify-between mb-3">
            <div>
              <h3 class="font-bold text-lg text-[#0F1B36]">${mountain.name}</h3>
              <p class="text-sm text-[#8B865C]">${mountain.elevation} mdpl</p>
            </div>
            ${isCompleted ? '<span class="text-2xl">🏆</span>' : ''}
            ${!isUnlocked ? '<span class="text-2xl">🔒</span>' : ''}
          </div>
          <p class="text-xs text-[#0F1B36] opacity-70">${mountain.region}</p>
        </button>
      `;
    }).join('');
  },

  loadMountain(mountainId) {
    MotionEngine.showMountainLoader(MOUNTAINS.find(m => m.id === mountainId)?.elevation || 1353);

    setTimeout(() => {
      this.currentMountain = MOUNTAINS.find(m => m.id === mountainId);
      if (!this.currentMountain) return;

      this.renderMountainDetails();
      this.renderChallenges();
      this.renderAnimals();
      this.renderLanguageQuest();
      
      MotionEngine.hideMountainLoader();
    }, 2000);
  },

  renderMountainDetails() {
    const container = document.getElementById('mountain-details');
    if (!container || !this.currentMountain) return;

    container.innerHTML = `
      <div class="bg-gradient-to-br from-[#F6F1EB] to-[#D3BBA3] rounded-2xl p-8 shadow-lg">
        <div class="flex items-start justify-between mb-6">
          <div>
            <h2 class="text-3xl font-bold text-[#0F1B36] mb-2">${this.currentMountain.name}</h2>
            <p class="text-[#8B865C] text-lg font-medium">${this.currentMountain.elevation} mdpl · ${this.currentMountain.region}</p>
          </div>
          <div class="text-right">
            <div class="text-sm text-[#8B865C] mb-1">Basecamp</div>
            <div class="font-semibold text-[#0F1B36]">${this.currentMountain.basecamp}</div>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4 mb-6">
          <div class="bg-white/50 rounded-xl p-4">
            <div class="text-sm text-[#8B865C] mb-1">Kawasan Konservasi</div>
            <div class="font-medium text-[#0F1B36]">${this.currentMountain.reserve}</div>
          </div>
          <div class="bg-white/50 rounded-xl p-4">
            <div class="text-sm text-[#8B865C] mb-1">Ekologi</div>
            <div class="font-medium text-[#0F1B36]">${this.currentMountain.ecology}</div>
          </div>
        </div>

        <div class="relative h-3 bg-[#D3BBA3] rounded-full overflow-hidden">
          <div class="absolute top-0 left-0 h-full bg-gradient-to-r from-[#8B865C] to-[#D87355] rounded-full transition-all duration-1000"
               style="width: 0%"
               id="elevation-progress"></div>
        </div>
        <div class="text-sm text-[#8B865C] mt-2 text-center">Progres Ketinggian</div>
      </div>
    `;

    // Animate progress bar
    setTimeout(() => {
      const user = AuthManager.getCurrentUser();
      const completed = user.progress?.mountainsCompleted?.includes(this.currentMountain.id);
      const progress = completed ? 100 : (user.progress?.currentElevation || 0);
      document.getElementById('elevation-progress').style.width = progress + '%';
    }, 100);
  },

  renderChallenges() {
    const container = document.getElementById('challenges-section');
    if (!container || !this.currentMountain) return;

    container.innerHTML = `
      <h3 class="text-2xl font-bold text-[#0F1B36] mb-4">🌲 Tantangan Survival Hutan</h3>
      <div class="grid md:grid-cols-2 gap-4">
        ${this.currentMountain.challenges.map((challenge, idx) => `
          <div class="challenge-card bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow">
            <div class="flex items-center justify-between mb-3">
              <h4 class="font-bold text-lg text-[#0F1B36]">${challenge.title}</h4>
              <span class="text-2xl">${idx + 1}️⃣</span>
            </div>
            <p class="text-[#8B865C] mb-4">${challenge.instruction}</p>
            <button 
              onclick="CourseEngine.startChallenge('${challenge.id}')"
              class="w-full bg-[#D87355] hover:bg-[#C86345] text-white font-semibold py-3 px-6 rounded-xl transition-colors">
              Mulai Tantangan
            </button>
          </div>
        `).join('')}
      </div>
    `;
  },

  startChallenge(challengeId) {
    const challenge = this.currentMountain.challenges.find(c => c.id === challengeId);
    if (!challenge) return;

    this.currentChallenge = challenge;
    this.renderChallengeModal(challenge);
  },

  renderChallengeModal(challenge) {
    const modal = document.createElement('div');
    modal.id = 'challenge-modal';
    modal.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4';
    
    modal.innerHTML = `
      <div class="bg-[#F6F1EB] rounded-2xl max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
        <button onclick="document.getElementById('challenge-modal').remove()" 
                class="absolute top-4 right-4 text-3xl text-[#8B865C] hover:text-[#0F1B36]">&times;</button>
        
        <h3 class="text-2xl font-bold text-[#0F1B36] mb-4">${challenge.title}</h3>
        <p class="text-[#8B865C] mb-6">${challenge.instruction}</p>
        
        <div id="challenge-interface" class="mb-6">
          ${this.renderChallengeInterface(challenge)}
        </div>
        
        <div id="challenge-hint" class="hidden bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded mb-4">
          <p class="text-sm text-yellow-800"><strong>Petunjuk:</strong> ${challenge.hint}</p>
        </div>
        
        <div id="challenge-result" class="hidden"></div>
        
        <div class="flex gap-3">
          <button onclick="CourseEngine.showHint()" 
                  class="flex-1 bg-[#8B865C] hover:bg-[#7A7548] text-white font-semibold py-3 px-6 rounded-xl transition-colors">
            💡 Petunjuk
          </button>
          <button onclick="CourseEngine.checkChallengeAnswer()" 
                  id="check-answer-btn"
                  class="flex-1 bg-[#D87355] hover:bg-[#C86345] text-white font-semibold py-3 px-6 rounded-xl transition-colors">
            Cek Jawaban
          </button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
  },

  renderChallengeInterface(challenge) {
    // Simple interactive UI based on challenge type
    switch (challenge.type) {
      case 'stepping-stones':
        return `
          <div class="grid grid-cols-4 gap-3">
            ${Array.from({length: 8}, (_, i) => `
              <button class="stepping-stone aspect-square bg-[#D3BBA3] hover:bg-[#8B865C] rounded-lg transition-colors text-2xl"
                      data-index="${i}"
                      onclick="this.classList.toggle('selected'); this.classList.toggle('bg-[#D87355]')">
                🪨
              </button>
            `).join('')}
          </div>
          <p class="text-sm text-[#8B865C] mt-3">Klik batu untuk menyusun jalur (${challenge.correctPattern.length} batu)</p>
        `;

      case 'butterfly-habitat':
        return `
          <div class="grid grid-cols-3 gap-3">
            <button class="habitat-option p-4 bg-white rounded-xl hover:shadow-lg transition-shadow" data-answer="pipevine" onclick="CourseEngine.selectAnswer(this, 'pipevine')">
              <div class="text-4xl mb-2">🌿</div>
              <div class="text-sm font-medium">Tanaman Pipa</div>
            </button>
            <button class="habitat-option p-4 bg-white rounded-xl hover:shadow-lg transition-shadow" data-answer="grass" onclick="CourseEngine.selectAnswer(this, 'grass')">
              <div class="text-4xl mb-2">🌾</div>
              <div class="text-sm font-medium">Rumput</div>
            </button>
            <button class="habitat-option p-4 bg-white rounded-xl hover:shadow-lg transition-shadow" data-answer="cactus" onclick="CourseEngine.selectAnswer(this, 'cactus')">
              <div class="text-4xl mb-2">🌵</div>
              <div class="text-sm font-medium">Kaktus</div>
            </button>
          </div>
        `;

      case 'compass-summit':
        return `
          <div class="text-center">
            <div class="inline-block relative mb-4">
              <div class="w-48 h-48 rounded-full border-8 border-[#8B865C] relative bg-white">
                <div class="absolute top-2 left-1/2 -translate-x-1/2 font-bold text-[#D87355]">N</div>
                <div class="absolute bottom-2 left-1/2 -translate-x-1/2 font-bold">S</div>
                <div class="absolute left-2 top-1/2 -translate-y-1/2 font-bold">W</div>
                <div class="absolute right-2 top-1/2 -translate-y-1/2 font-bold">E</div>
              </div>
            </div>
            <div class="mt-4">
              <label class="block text-sm font-medium text-[#0F1B36] mb-2">Masukkan bearing kompas (dalam derajat):</label>
              <input type="number" id="compass-input" min="0" max="360" 
                     class="w-full px-4 py-3 rounded-xl border-2 border-[#D3BBA3] focus:border-[#D87355] focus:outline-none text-center text-2xl font-bold"
                     placeholder="000">
            </div>
          </div>
        `;

      default:
        return `<p class="text-[#8B865C]">Tantangan interaktif sedang dimuat...</p>`;
    }
  },

  selectAnswer(button, answer) {
    document.querySelectorAll('.habitat-option').forEach(b => b.classList.remove('ring-4', 'ring-[#D87355]'));
    button.classList.add('ring-4', 'ring-[#D87355]');
    button.dataset.selected = 'true';
  },

  showHint() {
    document.getElementById('challenge-hint').classList.remove('hidden');
  },

  checkChallengeAnswer() {
    const challenge = this.currentChallenge;
    if (!challenge) return;

    let isCorrect = false;
    const resultDiv = document.getElementById('challenge-result');

    switch (challenge.type) {
      case 'stepping-stones':
        const selected = Array.from(document.querySelectorAll('.stepping-stone.selected')).map(el => parseInt(el.dataset.index));
        isCorrect = JSON.stringify(selected.sort((a,b) => a-b)) === JSON.stringify(challenge.correctPattern);
        break;

      case 'butterfly-habitat':
      case 'eagle-spotting':
      case 'water-rattan':
        const selectedBtn = document.querySelector('.habitat-option[data-selected="true"]');
        isCorrect = selectedBtn?.dataset.answer === challenge.correctAnswer;
        break;

      case 'compass-summit':
        const compassInput = document.getElementById('compass-input');
        isCorrect = compassInput && compassInput.value === challenge.correctAnswer;
        break;

      default:
        isCorrect = true; // Auto-pass for unimplemented challenges
    }

    if (isCorrect) {
      resultDiv.className = 'bg-green-100 border-l-4 border-green-500 p-4 rounded';
      resultDiv.innerHTML = `
        <p class="text-green-800 font-semibold mb-2">🎉 Berhasil! Tantangan selesai!</p>
        <p class="text-green-700 text-sm">Kamu berhasil menyelesaikan tantangan ini. Lanjut ke satwa endemik!</p>
      `;
      
      // Unlock animals for this mountain
      const mountainAnimals = ANIMALS.filter(a => a.mountainId === this.currentMountain.id);
      mountainAnimals.forEach(animal => AuthManager.unlockAnimal(animal.id));
      
      this.updateElevation();
      
      setTimeout(() => {
        document.getElementById('challenge-modal').remove();
        this.renderAnimals();
      }, 2000);
      
    } else {
      resultDiv.className = 'bg-orange-100 border-l-4 border-orange-500 p-4 rounded';
      resultDiv.innerHTML = `
        <p class="text-orange-800 font-semibold mb-2">🤔 Belum tepat, coba lagi!</p>
        <p class="text-orange-700 text-sm">Lihat petunjuk untuk membantu kamu.</p>
      `;
    }

    resultDiv.classList.remove('hidden');
  },

  updateElevation() {
    const user = AuthManager.getCurrentUser();
    const newElevation = Math.min(100, (user.progress?.currentElevation || 0) + 20);
    AuthManager.updateProgress({ currentElevation: newElevation });
    
    if (newElevation >= 100) {
      AuthManager.completeMountain(this.currentMountain.id);
      this.showSummitBadge();
    }
  },

  showSummitBadge() {
    const badge = {
      mountainId: this.currentMountain.id,
      name: `Penakluk ${this.currentMountain.name}`,
      icon: '🏔️',
      elevation: this.currentMountain.elevation
    };
    AuthManager.addBadge(badge);

    // Generate voucher
    const voucher = AuthManager.generateVoucher(this.currentMountain.id, this.currentMountain.reserve);

    alert(`🎉 Selamat! Kamu mencapai puncak ${this.currentMountain.name}!\n\nVoucher diskon 10%: ${voucher.code}\nBerlaku untuk kunjungan ke ${voucher.destination}`);
    
    this.renderProgressBar();
    this.renderPassport();
  },

  renderAnimals() {
    const container = document.getElementById('animals-section');
    if (!container || !this.currentMountain) return;

    const user = AuthManager.getCurrentUser();
    const mountainAnimals = ANIMALS.filter(a => a.mountainId === this.currentMountain.id);
    const unlockedIds = user.progress?.animalsUnlocked || [];

    container.innerHTML = `
      <h3 class="text-2xl font-bold text-[#0F1B36] mb-4">🦎 Satwa Endemik</h3>
      <div class="grid md:grid-cols-2 gap-6">
        ${mountainAnimals.map(animal => {
          const isUnlocked = unlockedIds.includes(animal.id);
          return `
            <div class="animal-card bg-white rounded-xl p-6 shadow-md ${isUnlocked ? '' : 'opacity-50'}">
              <div class="flex items-start justify-between mb-4">
                <div>
                  <h4 class="font-bold text-lg text-[#0F1B36]">${isUnlocked ? animal.name : '???'}</h4>
                  <p class="text-sm italic text-[#8B865C]">${isUnlocked ? animal.scientificName : 'Selesaikan tantangan untuk buka'}</p>
                </div>
                <span class="text-3xl">${isUnlocked ? this.getAnimalEmoji(animal.type) : '🔒'}</span>
              </div>
              ${isUnlocked ? `
                <div class="mb-4">
                  <div class="text-sm text-[#8B865C] mb-2">Status Konservasi:</div>
                  <div class="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-medium">
                    ${animal.conservationStatus}
                  </div>
                </div>
                <p class="text-sm text-[#0F1B36] mb-4">${animal.funFact}</p>
                <div class="flex gap-2">
                  ${animal.hotspots.map((hotspot, idx) => `
                    <button onclick="CourseEngine.showHotspot(${animal.id}, ${idx})" 
                            class="flex-1 bg-[#D87355] hover:bg-[#C86345] text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors">
                      Aku Tahu #${idx + 1}
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  getAnimalEmoji(type) {
    const emojis = {
      insect: '🦋',
      mammal: '🐒',
      bird: '🦅'
    };
    return emojis[type] || '🦎';
  },

  showHotspot(animalId, hotspotIndex) {
    const animal = ANIMALS.find(a => a.id === animalId);
    if (!animal) return;

    const hotspot = animal.hotspots[hotspotIndex];
    if (!hotspot) return;

    // Show modal with hotspot info
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
      <div class="bg-[#F6F1EB] rounded-2xl max-w-md w-full p-8 text-center">
        <div class="text-6xl mb-4">${this.getAnimalEmoji(animal.type)}</div>
        <h3 class="text-xl font-bold text-[#0F1B36] mb-2">${hotspot.label}</h3>
        <p class="text-[#8B865C] text-lg mb-6">${hotspot.fact}</p>
        <button onclick="this.closest('.fixed').remove()" 
                class="bg-[#D87355] hover:bg-[#C86345] text-white font-semibold py-3 px-8 rounded-xl transition-colors">
          Aku Tahu! 🧠
        </button>
      </div>
    `;
    document.body.appendChild(modal);

    // Try text-to-speech
    this.speak(hotspot.fact);
  },

  speak(text) {
    if (!this.speechSynthesis || MotionEngine.prefersReducedMotion) return;

    this.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.9;
    this.speechSynthesis.speak(utterance);
  },

  renderLanguageQuest() {
    const container = document.getElementById('language-section');
    if (!container || !this.currentMountain) return;

    const words = this.currentMountain.sentence.split(' ');

    container.innerHTML = `
      <h3 class="text-2xl font-bold text-[#0F1B36] mb-4">🗣️ Kuis Bahasa ${this.currentMountain.language}</h3>
      <div class="bg-white rounded-xl p-6 shadow-md">
        <p class="text-[#8B865C] mb-4">Susun kata-kata ini menjadi kalimat yang benar:</p>
        <div class="mb-4">
          <div class="text-sm text-[#0F1B36] opacity-70 mb-2">Terjemahan:</div>
          <p class="italic text-[#8B865C]">"${this.currentMountain.sentenceTranslation}"</p>
        </div>
        <div id="word-blocks" class="flex flex-wrap gap-2 mb-4">
          ${this.shuffle(words).map((word, idx) => `
            <button class="word-block bg-[#D3BBA3] hover:bg-[#8B865C] hover:text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    data-word="${word}"
                    onclick="CourseEngine.addWordToSentence(this)">
              ${word}
            </button>
          `).join('')}
        </div>
        <div id="sentence-builder" class="min-h-[60px] bg-[#F6F1EB] rounded-xl p-4 mb-4 flex flex-wrap gap-2 items-center">
          <span class="text-[#8B865C] text-sm">Susun di sini...</span>
        </div>
        <div class="flex gap-3">
          <button onclick="CourseEngine.clearSentence()" 
                  class="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
            Reset
          </button>
          <button onclick="CourseEngine.checkLanguageQuest()" 
                  class="flex-1 bg-[#D87355] hover:bg-[#C86345] text-white font-semibold py-3 px-6 rounded-xl transition-colors">
            Cek & Ucapkan
          </button>
        </div>
        <div id="language-result" class="hidden mt-4"></div>
      </div>
    `;
  },

  shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  addWordToSentence(button) {
    const builder = document.getElementById('sentence-builder');
    const placeholder = builder.querySelector('span');
    if (placeholder) placeholder.remove();

    const word = button.dataset.word;
    const wordEl = document.createElement('div');
    wordEl.className = 'bg-[#8B865C] text-white px-3 py-1 rounded-lg font-medium cursor-pointer hover:bg-red-500 transition-colors';
    wordEl.textContent = word;
    wordEl.onclick = function() { this.remove(); };
    builder.appendChild(wordEl);

    button.disabled = true;
    button.classList.add('opacity-30');
  },

  clearSentence() {
    const builder = document.getElementById('sentence-builder');
    builder.innerHTML = '<span class="text-[#8B865C] text-sm">Susun di sini...</span>';
    
    document.querySelectorAll('.word-block').forEach(btn => {
      btn.disabled = false;
      btn.classList.remove('opacity-30');
    });
  },

  checkLanguageQuest() {
    const builder = document.getElementById('sentence-builder');
    const words = Array.from(builder.querySelectorAll('div')).map(el => el.textContent);
    const userSentence = words.join(' ');
    const correctSentence = this.currentMountain.sentence;

    const resultDiv = document.getElementById('language-result');
    
    if (userSentence === correctSentence) {
      resultDiv.className = 'bg-green-100 border-l-4 border-green-500 p-4 rounded';
      resultDiv.innerHTML = `
        <p class="text-green-800 font-semibold">🎉 Sempurna! Sekarang dengarkan pengucapannya:</p>
        <p class="text-green-700 italic mt-2">"${correctSentence}"</p>
      `;
      this.speak(correctSentence);
    } else {
      resultDiv.className = 'bg-orange-100 border-l-4 border-orange-500 p-4 rounded';
      resultDiv.innerHTML = `
        <p class="text-orange-800 font-semibold">Belum tepat, coba lagi!</p>
        <p class="text-orange-700 text-sm mt-2">Kalimat yang benar: "${correctSentence}"</p>
      `;
    }

    resultDiv.classList.remove('hidden');
  },

  renderProgressBar() {
    const container = document.getElementById('progress-bar');
    if (!container) return;

    const user = AuthManager.getCurrentUser();
    const completed = user.progress?.mountainsCompleted?.length || 0;
    const total = user.progress?.mountainsUnlocked?.length || 1;
    const percentage = (completed / total) * 100;

    container.innerHTML = `
      <div class="bg-white rounded-xl p-4 shadow-md">
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm font-medium text-[#0F1B36]">Progres Ekspedisi</span>
          <span class="text-sm font-bold text-[#D87355]">${completed}/${total} Gunung</span>
        </div>
        <div class="h-2 bg-[#D3BBA3] rounded-full overflow-hidden">
          <div class="h-full bg-[#D87355] rounded-full transition-all duration-500" style="width: ${percentage}%"></div>
        </div>
      </div>
    `;
  },

  renderPassport() {
    const container = document.getElementById('passport-section');
    if (!container) return;

    const user = AuthManager.getCurrentUser();
    const unlocked = user.progress?.animalsUnlocked || [];
    
    container.innerHTML = `
      <h3 class="text-2xl font-bold text-[#0F1B36] mb-4">🎒 Paspor Penjelajah Digital</h3>
      <div class="bg-white rounded-xl p-6 shadow-md">
        <div class="grid grid-cols-5 gap-3">
          ${ANIMALS.slice(0, 10).map(animal => {
            const isUnlocked = unlocked.includes(animal.id);
            return `
              <div class="text-center">
                <div class="text-4xl mb-1">${isUnlocked ? this.getAnimalEmoji(animal.type) : '🔒'}</div>
                <div class="text-xs text-[#8B865C]">${isUnlocked ? animal.name.split(' ')[0] : '???'}</div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="mt-4 text-center text-sm text-[#8B865C]">
          ${unlocked.length}/10 Spesies Terkumpul
        </div>
      </div>
    `;
  }
};

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CourseEngine;
}
