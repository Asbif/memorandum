// Latimojong Board: Mountain Animations & Three.js Scene
// ponytail: Three.js via CDN only, WebGPU with WebGL fallback, respects prefers-reduced-motion

const MotionEngine = {
  prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  threeScene: null,
  renderer: null,
  camera: null,
  mountains: [],
  particles: [],

  // Mountain Peak Preloader (SVG/CSS animation)
  showMountainLoader(targetElevation = 3478) {
    if (this.prefersReducedMotion) {
      // Skip animation, show static version briefly
      const loader = document.createElement('div');
      loader.id = 'mountain-loader';
      loader.className = 'fixed inset-0 bg-[#F6F1EB] z-50 flex items-center justify-center';
      loader.innerHTML = `
        <div class="text-center">
          <svg width="200" height="150" viewBox="0 0 200 150" class="mx-auto mb-4">
            <path d="M0,120 L50,80 L100,40 L150,70 L200,120 Z" fill="#8B865C" opacity="0.9"/>
            <path d="M20,120 L70,90 L120,60 L170,100 L200,120 Z" fill="#D3BBA3" opacity="0.7"/>
          </svg>
          <p class="text-[#0F1B36] text-lg font-semibold">Memuat ekspedisi...</p>
        </div>
      `;
      document.body.appendChild(loader);
      return;
    }

    const loader = document.createElement('div');
    loader.id = 'mountain-loader';
    loader.className = 'fixed inset-0 bg-[#F6F1EB] z-50 flex items-center justify-center overflow-hidden';
    
    loader.innerHTML = `
      <div class="relative w-full max-w-2xl px-8">
        <!-- Mountain SVG Animation -->
        <svg width="100%" height="300" viewBox="0 0 800 300" class="mountain-svg">
          <!-- Background peaks (karst hills) -->
          <path d="M0,250 L100,200 L200,220 L300,250 Z" fill="#D3BBA3" opacity="0.4" class="peak-layer peak-1">
            <animate attributeName="opacity" from="0" to="0.4" dur="0.6s" fill="freeze"/>
          </path>
          
          <!-- Mid peaks -->
          <path d="M50,250 L150,180 L250,160 L350,190 L450,250 Z" fill="#8B865C" opacity="0.6" class="peak-layer peak-2">
            <animate attributeName="opacity" from="0" to="0.6" dur="0.8s" fill="freeze" begin="0.2s"/>
          </path>
          
          <!-- Main peak (Latimojong) -->
          <path d="M200,250 L300,80 L400,100 L500,250 Z" fill="#8B865C" opacity="0.9" class="peak-layer peak-3">
            <animate attributeName="opacity" from="0" to="0.9" dur="1s" fill="freeze" begin="0.4s"/>
          </path>
          
          <!-- Trail path drawing -->
          <path d="M100,240 Q200,200 300,100" stroke="#D87355" stroke-width="3" fill="none" stroke-dasharray="300" stroke-dashoffset="300" class="trail-path">
            <animate attributeName="stroke-dashoffset" from="300" to="0" dur="1.5s" fill="freeze" begin="0.6s"/>
          </path>
          
          <!-- Mist clouds -->
          <ellipse cx="150" cy="180" rx="80" ry="20" fill="#fff" opacity="0.3" class="mist-cloud">
            <animate attributeName="cx" from="150" to="170" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" from="0.3" to="0.5" dur="2s" repeatCount="indefinite" direction="alternate"/>
          </ellipse>
          <ellipse cx="400" cy="150" rx="100" ry="25" fill="#fff" opacity="0.4" class="mist-cloud">
            <animate attributeName="cx" from="400" to="380" dur="4s" repeatCount="indefinite"/>
            <animate attributeName="opacity" from="0.4" to="0.6" dur="3s" repeatCount="indefinite" direction="alternate"/>
          </ellipse>
          
          <!-- Sun rising -->
          <circle cx="650" cy="260" r="40" fill="#D87355" opacity="0" class="sun">
            <animate attributeName="cy" from="260" to="100" dur="1.5s" fill="freeze" begin="0.8s"/>
            <animate attributeName="opacity" from="0" to="0.8" dur="1s" fill="freeze" begin="0.8s"/>
          </circle>
        </svg>
        
        <!-- Elevation counter -->
        <div class="text-center mt-6">
          <div class="text-5xl font-bold text-[#0F1B36] mb-2">
            <span id="elevation-counter">0</span> <span class="text-2xl">mdpl</span>
          </div>
          <div class="text-[#8B865C] text-lg font-medium">Memuat ekspedisi ke puncak...</div>
        </div>
      </div>
    `;
    
    document.body.appendChild(loader);
    
    // Animate elevation counter
    this.animateElevation(0, targetElevation, 1500);
  },

  hideMountainLoader() {
    const loader = document.getElementById('mountain-loader');
    if (loader) {
      if (this.prefersReducedMotion) {
        loader.remove();
      } else {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.5s ease-out';
        setTimeout(() => loader.remove(), 500);
      }
    }
  },

  animateElevation(start, end, duration) {
    const counter = document.getElementById('elevation-counter');
    if (!counter) return;

    const startTime = performance.now();
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      const current = Math.floor(start + (end - start) * easeOut);
      
      counter.textContent = current.toLocaleString('id-ID');
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  },

  // Mountain shimmer skeleton loader
  createShimmerSkeleton(type = 'card') {
    if (this.prefersReducedMotion) {
      return `<div class="bg-[#D3BBA3] rounded-xl h-48 opacity-30"></div>`;
    }

    return `
      <div class="relative bg-gradient-to-r from-[#D3BBA3] to-[#F6F1EB] rounded-xl h-48 overflow-hidden">
        <div class="absolute inset-0 shimmer-gradient"></div>
      </div>
    `;
  },

  // Three.js 3D Mountain Scene
  async initThreeScene(container) {
    if (this.prefersReducedMotion || !container) return;

    try {
      // Check if Three.js loaded
      if (typeof THREE === 'undefined') {
        console.warn('Three.js not loaded, skipping 3D scene');
        return;
      }

      // Setup scene
      this.threeScene = new THREE.Scene();
      this.threeScene.background = new THREE.Color(0xF6F1EB);
      this.threeScene.fog = new THREE.Fog(0xF6F1EB, 10, 50);

      // Camera
      this.camera = new THREE.PerspectiveCamera(
        60,
        container.clientWidth / container.clientHeight,
        0.1,
        100
      );
      this.camera.position.set(0, 5, 15);
      this.camera.lookAt(0, 2, 0);

      // Try WebGPU, fallback to WebGL
      let renderer;
      try {
        if (navigator.gpu) {
          const { default: WebGPURenderer } = await import('three/addons/renderers/webgpu/WebGPURenderer.js');
          renderer = new WebGPURenderer({ antialias: true });
          console.log('Using WebGPU renderer');
        } else {
          throw new Error('WebGPU not supported');
        }
      } catch (e) {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        console.log('Using WebGL renderer (fallback)');
      }

      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);
      this.renderer = renderer;

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
      this.threeScene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xD87355, 0.8);
      directionalLight.position.set(5, 10, 5);
      this.threeScene.add(directionalLight);

      // Create stylized mountains
      this.createMountainGeometry();

      // Create particle system (compass/leaves)
      this.createParticleSystem();

      // Animation loop
      this.animateThreeScene();

      // Handle resize
      window.addEventListener('resize', () => this.handleResize(container));

      // Scroll-linked rotation
      window.addEventListener('scroll', () => this.handleScroll(), { passive: true });

    } catch (error) {
      console.error('Three.js scene initialization failed:', error);
    }
  },

  createMountainGeometry() {
    const mountainGroup = new THREE.Group();

    // 5 stylized mountain peaks
    const peaks = [
      { height: 2, width: 3, x: -6, z: 0, color: 0x8B865C },
      { height: 3.5, width: 2.5, x: -3, z: -2, color: 0x8B865C },
      { height: 5, width: 3, x: 0, z: 0, color: 0x7A7548 }, // Latimojong (tallest)
      { height: 3, width: 2, x: 3, z: -1, color: 0x8B865C },
      { height: 2.5, width: 2.5, x: 6, z: 1, color: 0x9A956D }
    ];

    peaks.forEach(peak => {
      const geometry = new THREE.ConeGeometry(peak.width, peak.height, 4);
      const material = new THREE.MeshLambertMaterial({ 
        color: peak.color,
        flatShading: true
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(peak.x, peak.height / 2, peak.z);
      mesh.rotation.y = Math.PI / 4;
      mountainGroup.add(mesh);
    });

    this.threeScene.add(mountainGroup);
    this.mountains.push(mountainGroup);
  },

  createParticleSystem() {
    const particleCount = 50;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = Math.random() * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      
      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.01,
        z: (Math.random() - 0.5) * 0.02
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xD87355,
      size: 0.15,
      transparent: true,
      opacity: 0.6
    });

    const particles = new THREE.Points(geometry, material);
    this.threeScene.add(particles);
    this.particles = { mesh: particles, velocities };
  },

  animateThreeScene() {
    if (!this.renderer || !this.threeScene || !this.camera) return;

    const animate = () => {
      requestAnimationFrame(animate);

      // Rotate mountains slowly
      this.mountains.forEach(mountain => {
        mountain.rotation.y += 0.001;
      });

      // Animate particles
      if (this.particles.mesh) {
        const positions = this.particles.mesh.geometry.attributes.position.array;
        for (let i = 0; i < this.particles.velocities.length; i++) {
          positions[i * 3] += this.particles.velocities[i].x;
          positions[i * 3 + 1] += this.particles.velocities[i].y;
          positions[i * 3 + 2] += this.particles.velocities[i].z;

          // Respawn if out of bounds
          if (Math.abs(positions[i * 3]) > 10) positions[i * 3] *= -0.9;
          if (positions[i * 3 + 1] > 10 || positions[i * 3 + 1] < 0) positions[i * 3 + 1] = Math.random() * 10;
          if (Math.abs(positions[i * 3 + 2]) > 10) positions[i * 3 + 2] *= -0.9;
        }
        this.particles.mesh.geometry.attributes.position.needsUpdate = true;
      }

      this.renderer.render(this.threeScene, this.camera);
    };

    animate();
  },

  handleResize(container) {
    if (!this.camera || !this.renderer || !container) return;

    this.camera.aspect = container.clientWidth / container.clientHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(container.clientWidth, container.clientHeight);
  },

  handleScroll() {
    if (!this.camera || this.prefersReducedMotion) return;

    const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    this.camera.position.x = Math.sin(scrollPercent * Math.PI * 2) * 2;
    this.camera.lookAt(0, 2, 0);
  },

  // Utility: Swaying tree animation
  addSwayingTree(element) {
    if (this.prefersReducedMotion || !element) return;

    element.style.transformOrigin = 'bottom center';
    element.style.animation = 'sway 3s ease-in-out infinite';
  },

  // Utility: Floating mist layer
  addFloatingMist(container) {
    if (this.prefersReducedMotion || !container) return;

    const mist = document.createElement('div');
    mist.className = 'absolute inset-0 pointer-events-none overflow-hidden opacity-30';
    mist.innerHTML = `
      <div class="mist-layer mist-1"></div>
      <div class="mist-layer mist-2"></div>
    `;
    container.appendChild(mist);
  }
};

// CSS animations injected via style.css
// Export for modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MotionEngine;
}
