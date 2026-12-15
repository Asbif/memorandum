/**
 * Latimojong Academy — Scroll-Responsive 3D Motion Engine
 * Renders a subtle floating South Sulawesi stylized mountain peak + compass ring + leaf motif.
 * Uses WebGPU adapter check (and native WebGPU render when supported) with Three.js WebGL fallback.
 * Strictly no dice or board game pawns. Respects prefers-reduced-motion.
 */
(function (global) {
  'use strict';

  async function initLatimojongMotion(canvasId) {
    const canvas = document.getElementById(canvasId || 'bg-motion-canvas');
    if (!canvas) return;

    const prefersReduced =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let scrollProgress = 0;
    function updateScrollProgress() {
      const docHeight = Math.max(
        document.documentElement.scrollHeight - global.innerHeight,
        1
      );
      scrollProgress = Math.min(Math.max(global.scrollY / docHeight, 0), 1);
    }
    updateScrollProgress();
    global.addEventListener('scroll', updateScrollProgress, { passive: true });

    // Check WebGPU availability first
    let webGpuDevice = null;
    let webGpuCtx = null;
    let webGpuFormat = null;

    if ('gpu' in navigator && !prefersReduced) {
      try {
        const adapter = await navigator.gpu.requestAdapter();
        if (adapter) {
          webGpuDevice = await adapter.requestDevice();
          webGpuCtx = canvas.getContext('webgpu');
          if (webGpuCtx && navigator.gpu.getPreferredCanvasFormat) {
            webGpuFormat = navigator.gpu.getPreferredCanvasFormat();
            webGpuCtx.configure({
              device: webGpuDevice,
              format: webGpuFormat,
              alphaMode: 'premultiplied'
            });
          } else {
            webGpuDevice = null;
          }
        }
      } catch (e) {
        webGpuDevice = null;
        webGpuCtx = null;
      }
    }

    // If Three.js WebGL is available (primary rich 3D stylized mountain + compass + leaf scene)
    // Note: WebGPU context cannot coexist on the same canvas with WebGL, so if WebGPU succeeded
    // we render a lightweight WebGPU 3D stylized mountain & compass shader pass; otherwise we use Three.js WebGL.
    if (webGpuDevice && webGpuCtx) {
      try {
        runWebGPUMountainScene(canvas, webGpuDevice, webGpuCtx, webGpuFormat, function () {
          return scrollProgress;
        });
        canvas.dataset.engine = 'webgpu';
        return;
      } catch (e) {
        // Fall through cleanly to Three.js WebGL
      }
    }

    if (typeof global.THREE !== 'undefined') {
      try {
        runThreeWebGLScene(canvas, prefersReduced, function () {
          return scrollProgress;
        });
        canvas.dataset.engine = 'three-webgl';
        return;
      } catch (e) {
        // Fall through to 2D canvas fallback
      }
    }

    // 2D Canvas lightweight fallback (e.g., offline without CDN or software-only)
    runCanvas2DFallback(canvas, prefersReduced, function () {
      return scrollProgress;
    });
    canvas.dataset.engine = 'canvas-2d';
  }

  function runThreeWebGLScene(canvas, prefersReduced, getScroll) {
    const THREE = global.THREE;
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power'
    });
    renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 1.75));
    renderer.setSize(global.innerWidth, global.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      global.innerWidth / Math.max(global.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 1.4, 9.2);

    // Warm sunlit lighting matching #F6F1EB / #8B865C / #D87355
    const ambient = new THREE.AmbientLight(0xfff6ec, 0.85);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffdfb8, 0.9);
    dirLight.position.set(5, 8, 6);
    scene.add(dirLight);

    const group = new THREE.Group();
    group.position.set(2.4, -0.3, 0);
    scene.add(group);

    // Stylized 3-Peak South Sulawesi Mountain Range (Bulusaraung, Lompobattang, Latimojong)
    const oliveMat = new THREE.MeshStandardMaterial({
      color: 0x8b865c,
      roughness: 0.78,
      metalness: 0.05,
      flatShading: true,
      transparent: true,
      opacity: 0.24
    });
    const terraMat = new THREE.MeshStandardMaterial({
      color: 0xd87355,
      roughness: 0.65,
      metalness: 0.08,
      flatShading: true,
      transparent: true,
      opacity: 0.22
    });
    const beigeMat = new THREE.MeshStandardMaterial({
      color: 0xd3bba3,
      roughness: 0.8,
      flatShading: true,
      transparent: true,
      opacity: 0.28
    });

    const mainPeak = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.8, 6), oliveMat);
    mainPeak.position.set(0, 0.2, 0);
    group.add(mainPeak);

    const leftPeak = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.9, 5), terraMat);
    leftPeak.position.set(-1.35, -0.25, -0.4);
    group.add(leftPeak);

    const rightPeak = new THREE.Mesh(new THREE.ConeGeometry(1.25, 2.1, 5), beigeMat);
    rightPeak.position.set(1.3, -0.15, -0.5);
    group.add(rightPeak);

    // Stylized Compass Ring orbiting the peaks
    const compassGeo = new THREE.TorusGeometry(2.35, 0.045, 12, 64);
    const compassMat = new THREE.MeshStandardMaterial({
      color: 0x0f1b36,
      roughness: 0.5,
      transparent: true,
      opacity: 0.16
    });
    const compassRing = new THREE.Mesh(compassGeo, compassMat);
    compassRing.rotation.x = Math.PI * 0.42;
    group.add(compassRing);

    // Compass Cardinal Needle Diamond (no dice!)
    const needleGeo = new THREE.OctahedronGeometry(0.18, 0);
    needleGeo.scale(0.6, 1.8, 0.4);
    const needleMesh = new THREE.Mesh(needleGeo, terraMat);
    needleMesh.position.set(2.35, 0.15, 0);
    compassRing.add(needleMesh);

    // Floating Botanical Leaf Motifs
    const leafGroup = new THREE.Group();
    const leafGeo = new THREE.SphereGeometry(0.32, 6, 4);
    leafGeo.scale(0.55, 1.35, 0.18);
    for (let i = 0; i < 4; i++) {
      const leaf = new THREE.Mesh(leafGeo, i % 2 === 0 ? oliveMat : terraMat);
      const angle = (i / 4) * Math.PI * 2;
      leaf.position.set(Math.cos(angle) * 2.7, Math.sin(angle) * 1.1 + 0.5, Math.sin(angle) * 0.6);
      leaf.rotation.z = angle + 0.6;
      leafGroup.add(leaf);
    }
    group.add(leafGroup);

    function handleResize() {
      const w = global.innerWidth;
      const h = Math.max(global.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    global.addEventListener('resize', handleResize);

    if (prefersReduced) {
      renderer.render(scene, camera);
      return;
    }

    let rafId = null;
    const clock = new THREE.Clock();
    function animate() {
      rafId = global.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const s = getScroll();

      // Smooth scroll-responsive drift from hero to footer
      group.position.x = 2.5 - s * 4.8;
      group.position.y = -0.25 + Math.sin(t * 0.6) * 0.14 - s * 0.5;
      group.rotation.y = t * 0.12 + s * Math.PI * 1.1;
      compassRing.rotation.z = t * 0.15 + s * 2.2;
      leafGroup.rotation.y = -t * 0.18 + s * 1.4;

      renderer.render(scene, camera);
    }
    animate();

    global.addEventListener('beforeunload', function () {
      if (rafId) global.cancelAnimationFrame(rafId);
      renderer.dispose();
    });
  }

  function runWebGPUMountainScene(canvas, device, ctx, format, getScroll) {
    // Lightweight WebGPU stylized wireframe mountain peak + compass triangle shader
    const shaderCode = `
      struct Uniforms {
        time: f32,
        scroll: f32,
        aspect: f32,
        pad: f32,
      };
      @group(0) @binding(0) var<uniform> u: Uniforms;

      struct VSOut {
        @builtin(position) pos: vec4<f32>,
        @location(0) color: vec4<f32>,
      };

      @vertex
      fn vs_main(@location(0) position: vec3<f32>, @location(1) col: vec4<f32>) -> VSOut {
        var out: VSOut;
        let angle = u.time * 0.25 + u.scroll * 3.14;
        let c = cos(angle);
        let s = sin(angle);
        let rx = position.x * c - position.z * s;
        let rz = position.x * s + position.z * c;
        let driftX = 0.55 - u.scroll * 1.1;
        let driftY = sin(u.time * 0.7) * 0.04 - 0.15;
        let px = (rx * 0.42) / max(u.aspect * 0.65, 0.7) + driftX;
        let py = (position.y * 0.42) + driftY;
        out.pos = vec4<f32>(px, py, 0.5 + rz * 0.1, 1.0);
        out.color = col;
        return out;
      }

      @fragment
      fn fs_main(@location(0) color: vec4<f32>) -> @location(0) vec4<f32> {
        return color;
      }
    `;

    // Stylized 3 mountain triangles + compass diamond vertices (x,y,z, r,g,b,a)
    const verts = new Float32Array([
      // Main peak (Olive #8B865C)
      0.0, 0.9, 0.0,   0.545, 0.525, 0.361, 0.22,
      -0.65, -0.35, 0.2, 0.545, 0.525, 0.361, 0.18,
      0.65, -0.35, -0.2, 0.545, 0.525, 0.361, 0.18,
      // Side peak (Terracotta #D87355)
      -0.55, 0.52, -0.25, 0.847, 0.451, 0.333, 0.20,
      -1.05, -0.35, 0.0, 0.847, 0.451, 0.333, 0.14,
      -0.15, -0.35, 0.2, 0.847, 0.451, 0.333, 0.14,
      // Compass leaf accent (Beige #D3BBA3)
      0.55, 0.6, 0.2,   0.827, 0.733, 0.639, 0.24,
      0.18, -0.35, -0.1, 0.827, 0.733, 0.639, 0.16,
      0.95, -0.35, 0.15, 0.827, 0.733, 0.639, 0.16
    ]);

    const vertexBuffer = device.createBuffer({
      size: verts.byteLength,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    });
    device.queue.writeBuffer(vertexBuffer, 0, verts);

    const uniformBuffer = device.createBuffer({
      size: 16,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });

    const module = device.createShaderModule({ code: shaderCode });
    const pipeline = device.createRenderPipeline({
      layout: 'auto',
      vertex: {
        module: module,
        entryPoint: 'vs_main',
        buffers: [{
          arrayStride: 28,
          attributes: [
            { shaderLocation: 0, offset: 0, format: 'float32x3' },
            { shaderLocation: 1, offset: 12, format: 'float32x4' }
          ]
        }]
      },
      fragment: {
        module: module,
        entryPoint: 'fs_main',
        targets: [{
          format: format,
          blend: {
            color: { srcFactor: 'src-alpha', dstFactor: 'one-minus-src-alpha', operation: 'add' },
            alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' }
          }
        }]
      },
      primitive: { topology: 'triangle-list' }
    });

    const bindGroup = device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [{ binding: 0, resource: { buffer: uniformBuffer } }]
    });

    function resize() {
      canvas.width = global.innerWidth;
      canvas.height = global.innerHeight;
    }
    resize();
    global.addEventListener('resize', resize);

    const start = performance.now();
    function frame(now) {
      const t = (now - start) / 1000;
      const uData = new Float32Array([
        t,
        getScroll(),
        global.innerWidth / Math.max(global.innerHeight, 1),
        0
      ]);
      device.queue.writeBuffer(uniformBuffer, 0, uData);

      const encoder = device.createCommandEncoder();
      const view = ctx.getCurrentTexture().createView();
      const pass = encoder.beginRenderPass({
        colorAttachments: [{
          view: view,
          clearValue: { r: 0, g: 0, b: 0, a: 0 },
          loadOp: 'clear',
          storeOp: 'store'
        }]
      });
      pass.setPipeline(pipeline);
      pass.setBindGroup(0, bindGroup);
      pass.setVertexBuffer(0, vertexBuffer);
      pass.draw(9);
      pass.end();
      device.queue.submit([encoder.finish()]);
      global.requestAnimationFrame(frame);
    }
    global.requestAnimationFrame(frame);
  }

  function runCanvas2DFallback(canvas, prefersReduced, getScroll) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      canvas.width = global.innerWidth;
      canvas.height = global.innerHeight;
    }
    resize();
    global.addEventListener('resize', resize);

    let tick = 0;
    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      const s = getScroll();
      ctx.clearRect(0, 0, w, h);

      const cx = w * (0.76 - s * 0.45);
      const cy = h * 0.55 + Math.sin(tick * 0.02) * 8;

      ctx.save();
      ctx.globalAlpha = 0.16;
      // Mountain peak silhouette
      ctx.fillStyle = '#8B865C';
      ctx.beginPath();
      ctx.moveTo(cx - 140, cy + 90);
      ctx.lineTo(cx - 15, cy - 110);
      ctx.lineTo(cx + 125, cy + 90);
      ctx.closePath();
      ctx.fill();

      // Compass arc
      ctx.strokeStyle = '#D87355';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy + 10, 115, s * 2, s * 2 + Math.PI * 1.35);
      ctx.stroke();
      ctx.restore();

      if (!prefersReduced) {
        tick++;
        global.requestAnimationFrame(draw);
      }
    }
    draw();
  }

  global.LatimojongMotion = {
    init: initLatimojongMotion
  };
})(window);
