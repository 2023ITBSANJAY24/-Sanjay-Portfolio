/* ============================================================
   RIYA SHARMA — WEB DEV STUDENT PORTFOLIO
   script.js
   ============================================================ */

(function () {
  'use strict';

  /* ═══════════════════════════════════════════════
     1. LOADING SCREEN
  ═══════════════════════════════════════════════ */
  const ldBar = document.getElementById('ldbar');
  const ldPct = document.getElementById('ldpct');
  let progress = 0;

  const loaderInterval = setInterval(() => {
    progress += Math.random() * 8 + 2;

    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderInterval);
      setTimeout(() => {
        document.getElementById('loader').classList.add('out');
      }, 400);
    }

    ldBar.style.width = progress + '%';
    ldPct.textContent = Math.floor(progress) + '%';
  }, 60);


  /* ═══════════════════════════════════════════════
     2. CUSTOM CURSOR
  ═══════════════════════════════════════════════ */
  const cur  = document.getElementById('cur');
  const cur2 = document.getElementById('cur2');
  let curX = -100, curY = -100;
  let ringX = -100, ringY = -100;

  document.addEventListener('mousemove', (e) => {
    curX = e.clientX;
    curY = e.clientY;
  });

  // Animate ring with lag
  function animateCursor() {
    ringX += (curX - ringX) * 0.12;
    ringY += (curY - ringY) * 0.12;

    cur.style.left  = curX + 'px';
    cur.style.top   = curY + 'px';
    cur2.style.left = ringX + 'px';
    cur2.style.top  = ringY + 'px';

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll(
    'a, button, .proj-card, .skill-card, .tech-badge, .cert-card, .social-btn, .filter-btn, .btn, .tag'
  );

  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cur-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cur-hover'));
  });


  /* ═══════════════════════════════════════════════
     3. SCROLL PROGRESS BAR & BACK-TO-TOP BUTTON
  ═══════════════════════════════════════════════ */
  const scrollProg = document.getElementById('scroll-prog');
  const bttBtn     = document.getElementById('btt');

  window.addEventListener('scroll', () => {
    const scrolled = document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    // Update progress bar
    scrollProg.style.width = ((scrolled / maxScroll) * 100) + '%';

    // Show/hide back-to-top button
    if (scrolled > 300) {
      bttBtn.classList.add('show');
    } else {
      bttBtn.classList.remove('show');
    }
  });


  /* ═══════════════════════════════════════════════
     4. THREE.JS 3D BACKGROUND
  ═══════════════════════════════════════════════ */
  const bgCanvas   = document.getElementById('bg-canvas');
  const renderer   = new THREE.WebGLRenderer({ canvas: bgCanvas, antialias: true, alpha: true });
  const scene      = new THREE.Scene();
  const camera     = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 800);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.position.set(0, 0, 100);

  // — Particle Field —
  const PARTICLE_COUNT = 2000;
  const particleGeo    = new THREE.BufferGeometry();
  const positions      = new Float32Array(PARTICLE_COUNT * 3);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 260;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 120;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0x39ff85,
    size: 0.28,
    transparent: true,
    opacity: 0.5
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // — Wireframe Sphere —
  const sphereGeo = new THREE.SphereGeometry(28, 18, 18);
  const sphereMat = new THREE.MeshBasicMaterial({
    color: 0x4d9fff,
    wireframe: true,
    transparent: true,
    opacity: 0.05
  });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  scene.add(sphere);

  // — Torus Knot —
  const torusGeo = new THREE.TorusKnotGeometry(16, 1.2, 100, 14);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0xff4dac,
    wireframe: true,
    transparent: true,
    opacity: 0.06
  });
  const torusKnot = new THREE.Mesh(torusGeo, torusMat);
  scene.add(torusKnot);

  // — Icosahedron —
  const icoGeo = new THREE.IcosahedronGeometry(18, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0x39ff85,
    wireframe: true,
    transparent: true,
    opacity: 0.04
  });
  const icosahedron = new THREE.Mesh(icoGeo, icoMat);
  scene.add(icosahedron);

  // — Mouse Parallax —
  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // — Resize Handler —
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // — Animation Loop —
  let time = 0;

  function animate3D() {
    requestAnimationFrame(animate3D);
    time += 0.004;

    // Rotate objects
    particles.rotation.y  = time * 0.03;
    particles.rotation.x  = time * 0.015;
    sphere.rotation.x     = time * 0.04;
    sphere.rotation.y     = time * 0.06;
    torusKnot.rotation.x  = time * 0.05;
    torusKnot.rotation.z  = time * 0.03;
    icosahedron.rotation.y = time * 0.07;
    icosahedron.rotation.x = time * 0.04;

    // Mouse parallax on camera
    camera.position.x += (mouseX * 10 - camera.position.x) * 0.025;
    camera.position.y += (-mouseY * 7  - camera.position.y) * 0.025;
    camera.lookAt(0, 0, 0);

    // Subtle particle pulsation
    const posAttr = particleGeo.attributes.position;
    for (let i = 0; i < PARTICLE_COUNT; i += 3) {
      posAttr.array[i * 3 + 1] += Math.sin(time + i * 0.05) * 0.01;
    }
    posAttr.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate3D();


  /* ═══════════════════════════════════════════════
     5. 3D MONITOR TILT (Mouse-Driven)
  ═══════════════════════════════════════════════ */
  const monitorEl = document.getElementById('mon3d');

  if (monitorEl) {
    document.addEventListener('mousemove', (e) => {
      const xDeg = (e.clientX / window.innerWidth  - 0.5) * 16;
      const yDeg = (e.clientY / window.innerHeight - 0.5) * 12;
      monitorEl.style.transform = `rotateY(${-xDeg}deg) rotateX(${yDeg}deg)`;
    });
  }


  /* ═══════════════════════════════════════════════
     6. GENERATIVE PROJECT THUMBNAILS (Canvas Art)
  ═══════════════════════════════════════════════ */

  /**
   * Creates a 2D canvas inside a given element and calls drawFn to paint it.
   * @param {string}   id     - Element ID to draw inside
   * @param {Function} drawFn - (ctx, width, height) => void
   */
  function makeProjectThumb(id, drawFn) {
    const container = document.getElementById(id);
    if (!container) return;

    const canvas = document.createElement('canvas');
    const dpr    = window.devicePixelRatio || 1;
    const W      = container.offsetWidth  || 600;
    const H      = container.offsetHeight || 190;

    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width  = W + 'px';
    canvas.style.height = H + 'px';

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    container.appendChild(canvas);

    drawFn(ctx, W, H);
  }

  // ── Project 1: StudyBuddy (App UI mockup) ──────────────────────
  makeProjectThumb('pt1', (ctx, w, h) => {
    ctx.fillStyle = '#0c1424';
    ctx.fillRect(0, 0, w, h);

    // Sidebar
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fillRect(0, 0, w * 0.2, h);
    ctx.fillStyle = 'rgba(57,255,133,0.15)';
    ctx.fillRect(0, 0, 3, h);

    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = `rgba(255,255,255,${i === 1 ? 0.12 : 0.05})`;
      ctx.beginPath();
      ctx.roundRect(12, 16 + i * 30, w * 0.16, 18, 4);
      ctx.fill();
    }

    // Content cards
    const cardColors = [
      'rgba(57,255,133,0.12)',
      'rgba(77,159,255,0.12)',
      'rgba(255,77,172,0.12)'
    ];

    for (let c = 0; c < 3; c++) {
      const cx = w * 0.23 + c * (w * 0.25 + 8);
      ctx.fillStyle = cardColors[c];
      ctx.beginPath();
      ctx.roundRect(cx, 12, w * 0.24, h - 24, 8);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.fillRect(cx + 10, 22, w * 0.12, 6);

      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      for (let r = 0; r < 3; r++) {
        ctx.fillRect(cx + 10, 36 + r * 14, w * 0.15 - r * 10, 4);
      }
    }

    // Header bar
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fillRect(w * 0.2, 0, w * 0.8, 28);

    const gradient = ctx.createLinearGradient(0, 0, w, 0);
    gradient.addColorStop(0, 'rgba(57,255,133,0.07)');
    gradient.addColorStop(1, 'rgba(77,159,255,0.07)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
  });

  // ── Project 2: SolarSim (Space / 3D) ──────────────────────────
  makeProjectThumb('pt2', (ctx, w, h) => {
    ctx.fillStyle = '#020510';
    ctx.fillRect(0, 0, w, h);

    // Stars
    for (let i = 0; i < 180; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.1 + Math.random() * 0.7})`;
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sun glow
    const sunGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, 35);
    sunGrad.addColorStop(0,   'rgba(255,220,80,1)');
    sunGrad.addColorStop(0.5, 'rgba(255,140,30,0.6)');
    sunGrad.addColorStop(1,   'rgba(255,80,0,0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, w, h);

    // Orbit rings and planets
    const orbitRadii  = [55, 85, 115, 145];
    const planetColors = ['#4d9fff', '#39ff85', '#ff4dac', 'rgba(255,200,100,0.9)'];
    const planetSizes  = [5, 4, 6, 9];

    orbitRadii.forEach((r, i) => {
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth   = 0.7;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 2);
      ctx.stroke();

      const angle = i * 1.1;
      const px    = w * 0.5 + Math.cos(angle) * r;
      const py    = h * 0.5 + Math.sin(angle) * r;

      ctx.fillStyle = planetColors[i];
      ctx.beginPath();
      ctx.arc(px, py, planetSizes[i], 0, Math.PI * 2);
      ctx.fill();
    });
  });

  // ── Project 3: DevFlow (Kanban Board) ─────────────────────────
  makeProjectThumb('pt3', (ctx, w, h) => {
    ctx.fillStyle = '#0a0f1c';
    ctx.fillRect(0, 0, w, h);

    const columns     = ['Todo', 'In Progress', 'Done'];
    const columnColors = [
      'rgba(255,255,255,0.04)',
      'rgba(57,255,133,0.06)',
      'rgba(77,159,255,0.06)'
    ];
    const cardColorMap = ['255,77,172', '57,255,133', '77,159,255'];

    columns.forEach((label, i) => {
      const x  = 12 + i * (w / 3);
      const cw = w / 3 - 16;

      ctx.fillStyle = columnColors[i];
      ctx.beginPath();
      ctx.roundRect(x, 10, cw, h - 20, 6);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font      = 'bold 9px monospace';
      ctx.fillText(label, x + 10, 26);

      const cardHeights = [32, 24, 36, 20];
      let y = 32;

      cardHeights.slice(0, i === 1 ? 3 : 2).forEach((ch) => {
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.beginPath();
        ctx.roundRect(x + 6, y + 4, cw - 12, ch, 4);
        ctx.fill();

        ctx.fillStyle = `rgba(${cardColorMap[i]},0.4)`;
        ctx.fillRect(x + 10, y + 10, cw - 20, 2);
        y += ch + 8;
      });
    });
  });

  // ── Project 4: LinkVault (Analytics Dashboard) ────────────────
  makeProjectThumb('pt4', (ctx, w, h) => {
    ctx.fillStyle = '#060d18';
    ctx.fillRect(0, 0, w, h);

    // Bar chart
    const barData = [0.3, 0.6, 0.45, 0.8, 0.55, 0.9, 0.4, 0.7, 0.5, 0.85, 0.65, 0.75];

    barData.forEach((value, i) => {
      const bw  = (w - 40) / (barData.length * 1.6);
      const bx  = 20 + i * ((w - 40) / barData.length);
      const bh  = value * (h * 0.65);
      const by  = h * 0.8 - bh;

      const barGrad = ctx.createLinearGradient(0, by, 0, h * 0.8);
      barGrad.addColorStop(0, 'rgba(57,255,133,0.8)');
      barGrad.addColorStop(1, 'rgba(57,255,133,0.1)');

      ctx.fillStyle = barGrad;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 2);
      ctx.fill();
    });

    // Trend line overlay
    ctx.strokeStyle = '#4d9fff';
    ctx.lineWidth   = 1.5;
    ctx.beginPath();

    [0.25, 0.45, 0.35, 0.6, 0.5, 0.75, 0.55, 0.7, 0.6, 0.8, 0.65, 0.72].forEach((v, i) => {
      const x = 20 + i * ((w - 40) / 11);
      const y = h * 0.8 - v * h * 0.65;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Axis label
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font      = '8px monospace';
    ctx.fillText('Clicks per day →', 10, h * 0.92);

    // Stats boxes
    ['3.2k', '89%', '42ms'].forEach((val, i) => {
      const bx = w * 0.62 + i * (w * 0.12 + 6);
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.beginPath();
      ctx.roundRect(bx, 8, w * 0.11, 28, 4);
      ctx.fill();

      ctx.fillStyle = 'rgba(57,255,133,0.8)';
      ctx.font      = 'bold 9px monospace';
      ctx.fillText(val, bx + 4, 22);
    });
  });

  // ── Project 5: WeatherNow (Night Sky) ─────────────────────────
  makeProjectThumb('pt5', (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0,   '#0a1628');
    bg.addColorStop(0.5, '#1a2a4a');
    bg.addColorStop(1,   '#0d1f35');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Moon crescent
    ctx.fillStyle = 'rgba(255,230,100,0.9)';
    ctx.beginPath();
    ctx.arc(w * 0.75, h * 0.25, 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(10,22,40,1)';
    ctx.beginPath();
    ctx.arc(w * 0.75 + 12, h * 0.25 - 8, 18, 0, Math.PI * 2);
    ctx.fill();

    // Stars
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.7 + 0.2})`;
      ctx.beginPath();
      ctx.arc(
        Math.random() * w,
        Math.random() * h * 0.6,
        Math.random() * 0.7 + 0.2,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    // Temperature
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font      = 'bold 32px sans-serif';
    ctx.fillText('22°', w * 0.05, h * 0.6);

    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.font      = '11px monospace';
    ctx.fillText('New Delhi • Partly Cloudy', w * 0.05, h * 0.75);

    // Bottom info cards
    ['🌅', '💧', '💨', '👁️'].forEach((icon, i) => {
      const cx = 8 + i * (w * 0.23 + 4);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.beginPath();
      ctx.roundRect(cx, h * 0.82, w * 0.22, h * 0.16, 6);
      ctx.fill();

      ctx.font = '12px serif';
      ctx.fillText(icon, cx + 10, h * 0.88 + 4);
    });
  });


  /* ═══════════════════════════════════════════════
     7. PROJECT FILTER BUTTONS
  ═══════════════════════════════════════════════ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projCards  = document.querySelectorAll('.proj-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {

      // Toggle active class
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.f;

      projCards.forEach((card) => {
        const category = card.dataset.cat || '';
        const matches  = filter === 'all' || category.includes(filter);

        if (matches) {
          card.style.display = '';
          setTimeout(() => {
            card.style.opacity   = '1';
            card.style.transform = '';
          }, 50);
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  /* ═══════════════════════════════════════════════
     8. SCROLL REVEAL (IntersectionObserver)
  ═══════════════════════════════════════════════ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach((el) => revealObserver.observe(el));


  /* ═══════════════════════════════════════════════
     9. SKILL BAR ANIMATIONS (Scroll-Triggered)
  ═══════════════════════════════════════════════ */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        target.style.width = target.dataset.w + '%';
        skillObserver.unobserve(target);
      }
    });
  }, { threshold: 0.4 });

  skillFills.forEach((fill) => skillObserver.observe(fill));


  /* ═══════════════════════════════════════════════
     10. CONTACT FORM SUBMIT FEEDBACK
  ═══════════════════════════════════════════════ */
  const contactBtn = document.getElementById('contactBtn');

  if (contactBtn) {
    contactBtn.addEventListener('click', function () {
      const original = this.textContent;

      this.textContent = 'Sending... ⏳';
      this.disabled    = true;

      setTimeout(() => {
        this.textContent = "Sent! ✅ I'll reply soon";
      }, 1500);

      setTimeout(() => {
        this.textContent = original;
        this.disabled    = false;
      }, 4000);
    });
  }

})();

// ── Your Profile Links (update these once) ──
const GITHUB_URL   = 'https://github.com/sanjay24';
const LINKEDIN_URL = 'https://www.linkedin.com/in/sanjay24-p';

// Apply to all matching links automatically
document.querySelectorAll('a[data-link="github"]')
  .forEach(a => a.href = GITHUB_URL);
document.querySelectorAll('a[data-link="linkedin"]')
  .forEach(a => a.href = LINKEDIN_URL);
  