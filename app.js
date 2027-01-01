/* ==========================================================================
   BEPIN.OS v2.7 // AGENTIC PORTFOLIO RUNTIME
   Neural Mesh Canvas · Project Matrix · Agentic AI Console · Command Palette
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. VERIFIED PORTFOLIO DATA (From Bepin E K's Dossier)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'sidekick_v2',
      code: 'SYS_01',
      category: 'mobile',
      featured: true,
      title: 'Sidekick 2.0 (sidekick_v2)',
      status: 'IN DEVELOPMENT',
      statusClass: 'status-dev',
      tagline:
        'Flutter & Firebase gamer social and matchmaking platform with live geo-radar for esports & turf players.',
      highlights: [
        'Live geo-radar discovery connecting nearby esports squads & turf players',
        '1v1 to 5v5 competitive challenges with regional leaderboards',
        '2.5D mythic hero avatars, Karma trust scores, guilds & gamer cards',
        'Sidecoin daily streak rewards and short-form gaming reels',
      ],
      stack: ['Flutter', 'Firebase', 'Geo-Radar', 'Realtime Matchmaking', '2.5D Avatars'],
      links: [],
    },
    {
      id: '247esports',
      code: 'SYS_02',
      category: 'esports',
      featured: false,
      title: '247 Esports (247esports.in)',
      status: 'LIVE PRODUCTION',
      statusClass: 'status-live',
      tagline:
        'Online gaming community and interactive hub built for competitive mobile & console players.',
      highlights: [
        'Dedicated community focus: BGMI, COD Mobile, FC Mobile / FC 26, and GTA 5',
        'Interactive esports web UX serving as the parent hub for 247 mini-game nodes',
        'Custom domain & edge deployment architecture via GoDaddy & Vercel',
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'GoDaddy DNS', 'Esports UX'],
      links: [{ label: 'Visit 247esports.in', url: 'https://247esports.in' }],
    },
    {
      id: 'midnight2027',
      code: 'SYS_03',
      category: 'esports',
      featured: false,
      title: 'MIDNIGHT 2027 (2027.247esports.in)',
      status: 'LAUNCHED DEC 2026',
      statusClass: 'status-live',
      tagline:
        'Browser mini-game hosted on Vercel with Firebase Realtime Database leaderboards and Adsterra monetization.',
      highlights: [
        'Real-time global score syncing powered by Firebase Realtime Database',
        'Deployed on Vercel with Adsterra monetization integrated cleanly',
        'Planned follow-up skill labs: 3D Stereo Audio Clutch Test (audio.247esports.in), Reflex & Micro-Flick Lab (reflex.247esports.in), and Heist Hack Terminal (hack.247esports.in)',
      ],
      stack: ['HTML5 Canvas', 'Vercel', 'Firebase RTDB', 'Adsterra', 'Subdomain Lab'],
      links: [{ label: 'Play MIDNIGHT 2027', url: 'https://2027.247esports.in' }],
    },
    {
      id: 'dlauncher',
      code: 'SYS_04',
      category: 'mobile',
      featured: false,
      title: 'DLauncher',
      status: 'COMPLETED APK',
      statusClass: 'status-done',
      tagline:
        'Minimalist, distraction-free, text-only native Android home screen launcher engineered in Kotlin.',
      highlights: [
        'Pure typography-driven interface designed to eliminate smartphone visual clutter',
        'Native Kotlin implementation built and compiled in Android Studio',
        'Features a hidden long-press developer signature Easter egg on the clock',
      ],
      stack: ['Native Android', 'Kotlin', 'Android Studio', 'Minimalist UI/UX'],
      links: [],
    },
    {
      id: 'indie_games',
      code: 'SYS_05',
      category: 'games',
      featured: false,
      title: 'Indie Mobile Games Suite',
      status: 'PROTOTYPES & BUILDS',
      statusClass: 'status-proto',
      tagline:
        'Collection of 2D/3D indie game builds: Blocky, Retro Racer, and a 3D Motorcycle Racing prototype.',
      highlights: [
        'Blocky: tactile 2D grid block puzzle game built for crisp spatial loop play',
        'Retro Racer: fast-paced 2D arcade racing game',
        '3D Motorcycle Racing Prototype: curved roads paired with combat kicking & chaining mechanics',
      ],
      stack: ['Unity', '2D/3D Prototyping', 'Mobile Physics', 'Game Design'],
      links: [],
    },
    {
      id: 'brand_work',
      code: 'SYS_06',
      category: 'automation',
      featured: false,
      title: 'Client & Brand Web Studio',
      status: 'DELIVERED',
      statusClass: 'status-done',
      tagline:
        'Bespoke interactive web & print design for Perfume Kompany (PK) and Nandhu Story.',
      highlights: [
        'Perfume Kompany (PK): interactive drag-and-drop showcase website',
        'Custom anime-inspired perfume bottle labels designed across 30ml, 50ml, and 100ml formats',
        'Nandhu Story: clean HTML/CSS portfolio site tailored for a wedding photography business',
      ],
      stack: ['HTML/CSS/JS', 'Drag & Drop UI', 'Label Design (30/50/100ml)', 'Brand UX'],
      links: [],
    },
    {
      id: 'fragomen_tools',
      code: 'SYS_07',
      category: 'automation',
      featured: true,
      title: 'Internal Workflow Automation Tools',
      status: 'PRIVATE / OFFLINE',
      statusClass: 'status-private',
      tagline:
        'Zero-dependency, single-file HTML/CSS/JS tools built for locked-down corporate laptops at Fragomen.',
      highlights: [
        'Engineered to run 100% offline inside restricted enterprise browser environments with zero external packages',
        'Drafting Data Copy-Paste Hub: streamlines structured extraction and transfer of filing data',
        'Real-Time Split-Pane Support Letter Drafter: live preview and accelerated drafting workflow for IV & NIV cases (conceptual architecture; zero confidential client data exposed)',
      ],
      stack: ['Single-File HTML/CSS/JS', 'Zero-Dependency', 'Offline Architecture', 'Immigration Ops'],
      links: [],
    },
  ];

  /* ------------------------------------------------------------------------
     2. SUBTLE WEB AUDIO SYNTH (Disabled by default; user-triggered only)
     ------------------------------------------------------------------------ */
  const AudioFX = {
    enabled: false,
    ctx: null,
    init() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC();
      }
    },
    blip(freq = 640, duration = 0.045, type = 'sine', gainVal = 0.025) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.28, this.ctx.currentTime + duration);

      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    },
  };

  /* ------------------------------------------------------------------------
     3. NEURAL MESH & SYNAPSE BACKGROUND CANVAS
     ------------------------------------------------------------------------ */
  function initNeuralCanvas() {
    const canvas = document.getElementById('neural-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: -9999, y: -9999 };

    const nodeCount = Math.min(68, Math.max(28, Math.floor((width * height) / 26000)));
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: Math.random() * 1.6 + 1,
      hue: i % 3 === 0 ? '139, 92, 246' : '0, 240, 255',
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    function render() {
      ctx.clearRect(0, 0, width, height);
      const speedMul = window.__neuralWarpBoost ? 6.5 : 1;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReduced) {
          if (window.__neuralWarpBoost) {
            const cx = width * 0.5;
            const cy = height * 0.5;
            const angle = Math.atan2(a.y - cy, a.x - cx);
            a.x += Math.cos(angle) * 5.2;
            a.y += Math.sin(angle) * 5.2;
          } else {
            a.x += a.vx * speedMul;
            a.y += a.vy * speedMul;
          }
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
          if (a.x < -20 || a.x > width + 20 || a.y < -20 || a.y > height + 20) {
            a.x = width * 0.5 + (Math.random() - 0.5) * 120;
            a.y = height * 0.5 + (Math.random() - 0.5) * 120;
          }
        }

        // Draw node
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${a.hue}, 0.65)`;
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect to mouse pointer
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 185) {
          const alpha = (1 - mdist / 185) * 0.42;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!prefersReduced) {
        requestAnimationFrame(render);
      }
    }

    render();
  }

  /* ------------------------------------------------------------------------
     4. LIVE ROLE ROTATOR & TRACE TELEMETRY
     ------------------------------------------------------------------------ */
  function initHeroDynamicText() {
    const roleEl = document.getElementById('role-rotator');
    const traceEl = document.getElementById('live-trace-text');
    const roles = [
      'Business Immigration Analyst @ Fragomen (2026 Top Rating)',
      'Flutter & Native Kotlin Mobile Architect',
      'Indie 2D/3D Game Developer (Unity & HTML5 Canvas)',
      'Zero-Dependency Workflow Automation Builder',
      'Esports Web Architect // 247esports.in',
    ];
    const traces = [
      'INITIALIZING_PROFILE_SYNTHESIS // KERALA_IN',
      'VERIFYING_FRAGOMEN_2026_RATING // TOP_TIER',
      'SYNCING_SIDEKICK_V2_GEO_RADAR_MODULES',
      'POLLING_FIREBASE_RTDB // 2027.247ESPORTS.IN',
      'OFFLINE_ZERO_DEP_AUTOMATION // READY',
    ];

    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % roles.length;
      if (roleEl && window.ScrambleEngine) {
        window.ScrambleEngine.decode(roleEl, roles[idx], { speed: 20, plainText: true });
      }
      if (traceEl && window.ScrambleEngine) {
        window.ScrambleEngine.decode(traceEl, traces[idx], { speed: 18, plainText: true });
      }
    }, 4200);
  }

  /* ------------------------------------------------------------------------
     5. PROJECTS RENDERING, FILTERING & SCHEMATIC MODAL
     ------------------------------------------------------------------------ */
  function renderProjects(filter = 'all') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const list =
      filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    grid.innerHTML = list
      .map((p) => {
        const isFeatured = filter === 'all' && p.featured ? 'featured' : '';
        const extLink =
          p.links.length > 0
            ? `<a href="${p.links[0].url}" target="_blank" rel="noopener noreferrer" class="card-ext-link font-mono">${p.links[0].label} ↗</a>`
            : `<span class="project-id font-mono">NODE // ${p.code}</span>`;

        return `
          <article class="project-card hud-corners ${isFeatured}" data-project-id="${p.id}">
            <div>
              <div class="project-top">
                <span class="project-id font-mono">${p.code} // ${p.category.toUpperCase()}</span>
                <span class="status-pill font-mono ${p.statusClass}">${p.status}</span>
              </div>
              <h3 class="project-title font-display" data-scramble data-scramble-decoded="1" data-scramble-hover>${p.title}</h3>
              <p class="project-sub">${p.tagline}</p>
              <ul class="project-highlights">
                ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
              </ul>
            </div>
            <div>
              <div class="project-tech" style="margin-bottom: 12px;">
                ${p.stack.map((s) => `<span class="tech-pill font-mono">${s}</span>`).join('')}
              </div>
              <div class="project-actions">
                <button type="button" class="card-btn font-mono" data-open-project="${p.id}">[ OPEN_SCHEMATIC ]</button>
                ${extLink}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    if (window.ScrambleEngine) {
      window.ScrambleEngine.bindHover(grid);
      grid.querySelectorAll('.project-title').forEach((el, i) => {
        window.ScrambleEngine.decode(el, el.textContent.trim(), {
          delay: i * 45,
          speed: 20,
        });
      });
    }
  }

  function openProjectModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('project-modal');
    const statusEl = document.getElementById('modal-status');
    const kickerEl = document.getElementById('modal-kicker');
    const titleEl = document.getElementById('modal-title');
    const summaryEl = document.getElementById('modal-summary');
    const featuresEl = document.getElementById('modal-features');
    const stackEl = document.getElementById('modal-stack');
    const linksEl = document.getElementById('modal-links');

    statusEl.textContent = project.status;
    kickerEl.textContent = `SYSTEM_SCHEMATIC // ${project.code} // ${project.category.toUpperCase()}`;
    summaryEl.textContent = project.tagline;
    featuresEl.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join('');
    stackEl.innerHTML = project.stack
      .map((s) => `<span class="tech-pill font-mono">${s}</span>`)
      .join('');

    if (project.links.length > 0) {
      linksEl.innerHTML = project.links
        .map(
          (l) =>
            `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="modal-link-btn">${l.label} <span>↗</span></a>`
        )
        .join('');
    } else {
      linksEl.innerHTML = `<div class="tech-pill font-mono">DEPLOYMENT: LOCAL / MOBILE / PRIVATE BUILD</div>`;
    }

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    AudioFX.blip(780, 0.05);

    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.focus();

    if (window.ScrambleEngine) {
      window.ScrambleEngine.decode(titleEl, project.title, { speed: 22 });
    } else {
      titleEl.textContent = project.title;
    }
  }

  function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE AGENTIC AI TERMINAL
     ------------------------------------------------------------------------ */
  const AGENT_RESPONSES = {
    'dual-track': {
      thought: 'Cross-referencing corporate performance records with independent build repositories...',
      answer:
        'Bepin operates on a dual-core model: (1) At Fragomen (Team Cococcia-Fallon), he earned the highest annual performance rating in 2026 handling IV and NIV cases. (2) Independently, he builds Flutter/Kotlin apps, Unity/Canvas games, and zero-dependency offline automation tools.',
    },
    sidekick: {
      thought: 'Loading architecture spec for sidekick_v2 [Flutter + Firebase]...',
      answer:
        'Sidekick 2.0 (In Development) is a gamer social & matchmaking app featuring live geo-radar for esports & turf players, 1v1–5v5 challenges, 2.5D mythic hero avatars, Karma trust scores, guilds, Sidecoin daily streak rewards, gamer cards, reels, and regional leaderboards.',
    },
    esports: {
      thought: 'Querying live DNS nodes: 247esports.in & 2027.247esports.in...',
      answer:
        '247 Esports (247esports.in) is live for BGMI, COD Mobile, FC Mobile / FC 26, and GTA 5 communities. MIDNIGHT 2027 (2027.247esports.in) launched Dec 2026 on Vercel + Firebase RTDB + Adsterra. Upcoming subdomain labs: audio.247esports.in (3D Stereo Audio Clutch Test), reflex.247esports.in (Reflex & Micro-Flick Lab), and hack.247esports.in (Heist Hack Terminal).',
    },
    automation: {
      thought: 'Sanitizing enterprise automation specs to preserve client confidentiality...',
      answer:
        'Built zero-dependency, single-file HTML/CSS/JS productivity tools tailored for locked-down corporate laptops at Fragomen—including a drafting data copy-paste hub and a real-time split-pane support letter drafter for IV & NIV workflows (zero external libraries, 100% offline).',
    },
    games: {
      thought: 'Retrieving mobile APK & Unity/Canvas game prototypes...',
      answer:
        'Mobile & Game Builds: DLauncher (completed minimalist text-only Kotlin Android launcher with a hidden clock long-press signature), Blocky (2D grid block puzzle), Retro Racer (2D racing), and a 3D Motorcycle Racing prototype featuring curved roads with kicking & chaining mechanics.',
    },
    brand: {
      thought: 'Loading client design & web delivery archive...',
      answer:
        'Brand & Client Work: Perfume Kompany (PK) featuring an interactive drag-and-drop showcase website and custom anime-inspired perfume bottle labels (30ml, 50ml, 100ml), plus Nandhu Story—an HTML/CSS portfolio site for a wedding photography business.',
    },
    skills: {
      thought: 'Aggregating verified toolchains across 6 capability clusters...',
      answer:
        'Stack: Flutter, Native Android (Kotlin), Android Studio, HTML/CSS/JS (single-file offline apps), Unity, HTML5 Canvas, Firebase Realtime Database, GitHub, Vercel, GoDaddy, Google Flow, ElevenLabs (promo videos, splash animations, voiceovers), ad scripting, and label design.',
    },
  };

  function resolveAgentQuery(raw) {
    const q = raw.toLowerCase();
    if (q.includes('sidekick') || q.includes('flutter') || q.includes('radar') || q.includes('karma')) {
      return AGENT_RESPONSES.sidekick;
    }
    if (q.includes('247') || q.includes('midnight') || q.includes('2027') || q.includes('esports') || q.includes('vercel') || q.includes('audio') || q.includes('reflex') || q.includes('hack')) {
      return AGENT_RESPONSES.esports;
    }
    if (q.includes('fragomen') || q.includes('niv') || q.includes('iv') || q.includes('automation') || q.includes('offline') || q.includes('immigration')) {
      return AGENT_RESPONSES.automation;
    }
    if (q.includes('game') || q.includes('unity') || q.includes('blocky') || q.includes('racer') || q.includes('dlauncher') || q.includes('kotlin') || q.includes('apk')) {
      return AGENT_RESPONSES.games;
    }
    if (q.includes('perfume') || q.includes('pk') || q.includes('nandhu') || q.includes('label') || q.includes('brand')) {
      return AGENT_RESPONSES.brand;
    }
    if (q.includes('skill') || q.includes('stack') || q.includes('elevenlabs') || q.includes('flow') || q.includes('tool')) {
      return AGENT_RESPONSES.skills;
    }
    return AGENT_RESPONSES['dual-track'];
  }

  function initAgentConsole() {
    const output = document.getElementById('console-output');
    const form = document.getElementById('console-form');
    const input = document.getElementById('console-input');
    const pipeNodes = document.querySelectorAll('.pipe-node');

    function animatePipeline() {
      pipeNodes.forEach((n) => n.classList.remove('processing'));
      pipeNodes.forEach((node, i) => {
        setTimeout(() => {
          node.classList.add('processing');
          setTimeout(() => node.classList.remove('processing'), 320);
        }, i * 160);
      });
    }

    function runQuery(label, keyOrText) {
      if (!output) return;
      AudioFX.blip(620, 0.04);
      animatePipeline();

      const userEntry = document.createElement('div');
      userEntry.className = 'log-entry log-user';
      userEntry.innerHTML = `<span class="log-tag">[USER]</span> ${label.replace(/</g, '&lt;')}`;
      output.appendChild(userEntry);

      const payload = AGENT_RESPONSES[keyOrText] || resolveAgentQuery(keyOrText);

      const thoughtEntry = document.createElement('div');
      thoughtEntry.className = 'log-entry log-thought';
      thoughtEntry.innerHTML = `<span class="log-tag">[THOUGHT]</span> <span class="thought-body"></span>`;
      output.appendChild(thoughtEntry);

      const thoughtSpan = thoughtEntry.querySelector('.thought-body');
      if (window.ScrambleEngine) {
        window.ScrambleEngine.decode(thoughtSpan, payload.thought, { speed: 12, plainText: true });
      } else {
        thoughtSpan.textContent = payload.thought;
      }

      output.scrollTop = output.scrollHeight;

      setTimeout(() => {
        AudioFX.blip(860, 0.05);
        const respEntry = document.createElement('div');
        respEntry.className = 'log-entry log-response';
        respEntry.innerHTML = `<span class="log-tag">[AGENT]</span> <span class="resp-body"></span>`;
        output.appendChild(respEntry);

        const respSpan = respEntry.querySelector('.resp-body');
        if (window.ScrambleEngine) {
          window.ScrambleEngine.decode(respSpan, payload.answer, { speed: 8, plainText: true });
        } else {
          respSpan.textContent = payload.answer;
        }
        output.scrollTop = output.scrollHeight;
      }, 260);
    }

    document.querySelectorAll('.prompt-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.query;
        runQuery(chip.textContent.trim(), key);
      });
    });

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value.trim();
        if (!val) return;
        input.value = '';
        runQuery(val, val);
      });
    }

    const focusBtn = document.getElementById('focus-console-btn');
    if (focusBtn && input) {
      focusBtn.addEventListener('click', () => {
        input.focus();
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. HUD CLOCK + DLAUNCHER LONG-PRESS EASTER EGG
     ------------------------------------------------------------------------ */
  function initClockAndEasterEgg() {
    const clockBtn = document.getElementById('hud-clock');
    const clockReadout = document.getElementById('clock-readout');
    const toast = document.getElementById('signature-toast');

    function updateClock() {
      if (!clockReadout) return;
      const now = new Date();
      try {
        const formatted = now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        clockReadout.textContent = `${formatted} IST`;
      } catch (_) {
        clockReadout.textContent = now.toTimeString().slice(0, 8);
      }
    }

    updateClock();
    setInterval(updateClock, 1000);

    if (!clockBtn || !toast) return;
    let holdTimer = null;
    let toastTimer = null;

    function triggerEasterEgg() {
      AudioFX.blip(980, 0.08, 'triangle', 0.04);
      toast.hidden = false;
      const sigMain = toast.querySelector('.sig-main');
      if (sigMain && window.ScrambleEngine) {
        window.ScrambleEngine.decode(sigMain, 'ARCHITECTED BY BEPIN E K — KERALA, IN', { speed: 24 });
      }
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.hidden = true;
      }, 4500);
    }

    function startHold() {
      clockBtn.classList.add('holding');
      holdTimer = setTimeout(() => {
        clockBtn.classList.remove('holding');
        triggerEasterEgg();
      }, 650);
    }

    function cancelHold() {
      clockBtn.classList.remove('holding');
      clearTimeout(holdTimer);
    }

    clockBtn.addEventListener('mousedown', startHold);
    clockBtn.addEventListener('touchstart', startHold, { passive: true });
    ['mouseup', 'mouseleave', 'touchend', 'touchcancel'].forEach((evt) => {
      clockBtn.addEventListener(evt, cancelHold);
    });
  }

  /* ------------------------------------------------------------------------
     8. COMMAND PALETTE (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  function initCommandPalette() {
    const modal = document.getElementById('cmd-modal');
    const search = document.getElementById('cmd-search');
    const results = document.getElementById('cmd-results');
    const openBtn = document.getElementById('cmd-open-btn');
    const closeBtn = document.getElementById('cmd-close');

    const commands = [
      { label: 'Jump to 00 // Hero & Agent Terminal', type: 'SECTION', run: () => location.hash = '#hero' },
      { label: 'Jump to 01 // Dual-Core Architecture', type: 'SECTION', run: () => location.hash = '#identity' },
      { label: 'Jump to 02 // Shipped & Active Deployments', type: 'SECTION', run: () => location.hash = '#deployments' },
      { label: 'Jump to 03 // Neural Capability Matrix', type: 'SECTION', run: () => location.hash = '#capabilities' },
      { label: 'Jump to 04 // Operational Trajectory & 2027 Roadmap', type: 'SECTION', run: () => location.hash = '#trajectory' },
      { label: 'Jump to 05 // Signal Uplink', type: 'SECTION', run: () => location.hash = '#uplink' },
      { label: 'Action // Re-Run Scramble Decode Matrix', type: 'ACTION', run: () => window.ScrambleEngine && window.ScrambleEngine.redecodeVisible() },
      ...PROJECTS.map((p) => ({
        label: `Schematic // ${p.title}`,
        type: p.status,
        run: () => openProjectModal(p.id),
      })),
    ];

    function renderCommands(filter = '') {
      const q = filter.trim().toLowerCase();
      const filtered = commands.filter((c) => c.label.toLowerCase().includes(q) || c.type.toLowerCase().includes(q));
      results.innerHTML = filtered
        .map(
          (c, i) => `
          <button type="button" class="cmd-item" data-cmd-idx="${i}">
            <span>${c.label}</span>
            <span class="cmd-item-type">${c.type}</span>
          </button>`
        )
        .join('');

      results.querySelectorAll('.cmd-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = filtered[Number(btn.dataset.cmdIdx)];
          closeCmd();
          item.run();
        });
      });
    }

    function openCmd() {
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      search.value = '';
      renderCommands('');
      setTimeout(() => search.focus(), 20);
      AudioFX.blip(700, 0.04);
    }

    function closeCmd() {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
    }

    if (openBtn) openBtn.addEventListener('click', openCmd);
    if (closeBtn) closeBtn.addEventListener('click', closeCmd);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeCmd();
      });
    }
    if (search) {
      search.addEventListener('input', () => renderCommands(search.value));
    }

    document.addEventListener('keydown', (e) => {
      if (document.body.classList.contains('gate-locked')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.hidden) openCmd();
        else closeCmd();
      } else if (e.key === 'Escape') {
        closeCmd();
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. GLOBAL SCROLL PROGRESS, REVEAL & CONTROLS
     ------------------------------------------------------------------------ */
  function initScrollAndControls() {
    const progressBar = document.getElementById('scroll-progress-bar');
    window.addEventListener(
      'scroll',
      () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        if (progressBar) progressBar.style.width = `${pct}%`;
      },
      { passive: true }
    );

    // Reveal-up IntersectionObserver
    const reveals = document.querySelectorAll('.reveal-up');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.03, rootMargin: '0px 0px -10px 0px' }
      );
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        AudioFX.blip(680, 0.04);
        renderProjects(btn.dataset.filter);
      });
    });

    // Delegate open schematic button clicks
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-project]');
      if (trigger) {
        openProjectModal(trigger.dataset.openProject);
      }
    });

    const modalClose = document.getElementById('modal-close');
    const projectModal = document.getElementById('project-modal');
    if (modalClose) modalClose.addEventListener('click', closeProjectModal);
    if (projectModal) {
      projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) closeProjectModal();
      });
    }

    // Re-decode button
    const redecodeBtn = document.getElementById('redecode-btn');
    if (redecodeBtn) {
      redecodeBtn.addEventListener('click', () => {
        AudioFX.blip(880, 0.06);
        if (window.ScrambleEngine) window.ScrambleEngine.redecodeVisible();
      });
    }

    // Audio toggle button
    const audioBtn = document.getElementById('audio-toggle');
    const audioLabel = document.getElementById('audio-label');
    if (audioBtn && audioLabel) {
      audioBtn.addEventListener('click', () => {
        AudioFX.enabled = !AudioFX.enabled;
        audioBtn.setAttribute('aria-pressed', String(AudioFX.enabled));
        audioLabel.textContent = AudioFX.enabled ? 'SFX: ON' : 'SFX: OFF';
        if (AudioFX.enabled) AudioFX.blip(740, 0.06);
      });
    }

    // Mobile nav drawer
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const isHidden = drawer.hidden;
        drawer.hidden = !isHidden;
        menuBtn.setAttribute('aria-expanded', String(isHidden));
      });
      drawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          drawer.hidden = true;
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Copy Neural Dossier
    const copyBtn = document.getElementById('copy-dossier-btn');
    const copyStatus = document.getElementById('copy-status');
    if (copyBtn && copyStatus) {
      copyBtn.addEventListener('click', async () => {
        const dossier = [
          'BEPIN E K — Kerala, India',
          'Business Immigration Analyst @ Fragomen (Team Cococcia-Fallon) | Highest Annual Performance Rating 2026 (IV and NIV cases)',
          'Builder: Sidekick 2.0 (Flutter/Firebase), 247 Esports (247esports.in), MIDNIGHT 2027 (2027.247esports.in), DLauncher (Kotlin APK), Indie Games (Blocky, Retro Racer, 3D Motorcycle Prototype), Perfume Kompany & Nandhu Story, Offline Zero-Dependency Fragomen Automation Tools.',
        ].join('\n');

        try {
          await navigator.clipboard.writeText(dossier);
          copyStatus.textContent = 'COPIED TO CLIPBOARD [OK]';
          AudioFX.blip(920, 0.06);
          setTimeout(() => {
            copyStatus.textContent = 'CLICK TO COPY PROFILE SUMMARY';
          }, 2600);
        } catch (_) {
          copyStatus.textContent = 'CLIPBOARD BLOCKED BY BROWSER';
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. INTERACTIVE 3D LAUNCH PORTAL & WARP TRANSITION
     ------------------------------------------------------------------------ */
  function initLaunchGate() {
    const gate = document.getElementById('launch-gate');
    const stage = document.getElementById('gate-stage');
    const shell = document.getElementById('portfolio-shell');
    const coreBtn = document.getElementById('reactor-core');
    const chargeArc = document.getElementById('charge-arc');
    const pctEl = document.getElementById('gate-pct');
    const ctaEl = document.getElementById('gate-cta');
    const traceEl = document.getElementById('gate-trace');
    const lockBadge = document.getElementById('gate-lock-badge');
    const nodeBtns = Array.from(document.querySelectorAll('.gate-node-btn'));

    if (!gate || !shell || !coreBtn) return;

    const CIRCUMFERENCE = 2 * Math.PI * 78; // ~490.09
    let syncedNodes = [false, false, false];
    let chargePct = 0;
    let holding = false;
    let launched = false;
    let holdStartTime = 0;
    let holdRaf = null;
    let downAt = 0;
    let lastTouchTime = 0;

    function updateVisuals(pct) {
      const clamped = Math.max(0, Math.min(100, pct));
      const offset = CIRCUMFERENCE * (1 - clamped / 100);
      if (chargeArc) chargeArc.style.strokeDashoffset = offset.toFixed(2);
      if (pctEl) pctEl.textContent = `${Math.round(clamped)}%`;

      const lockedCount = syncedNodes.filter(Boolean).length;
      if (clamped >= 100 && !launched) {
        launchPortfolio();
      } else if (lockedCount === 1 && traceEl) {
        traceEl.textContent = '> NODE_01 SYNCED // 2 REMAINING OR HOLD CORE';
      } else if (lockedCount === 2 && traceEl) {
        traceEl.textContent = '> NODE_02 SYNCED // 1 FINAL NODE TO BREACH PORTAL';
      }
    }

    function syncNode(idx) {
      if (launched || syncedNodes[idx]) return;
      syncedNodes[idx] = true;
      const btn = nodeBtns[idx];
      if (btn) {
        btn.classList.add('synced');
        btn.setAttribute('aria-pressed', 'true');
        const stateEl = btn.querySelector('.node-state');
        if (stateEl) {
          if (window.ScrambleEngine) {
            window.ScrambleEngine.decode(stateEl, 'SYNCED ✓', { speed: 18, plainText: true });
          } else {
            stateEl.textContent = 'SYNCED ✓';
          }
        }
      }
      AudioFX.blip(640 + idx * 140, 0.05);
      const count = syncedNodes.filter(Boolean).length;
      const targetPct = count === 3 ? 100 : Math.round((count / 3) * 100);
      if (chargePct < targetPct) chargePct = targetPct;
      updateVisuals(chargePct);
    }

    function launchPortfolio() {
      if (launched) return;
      launched = true;
      holding = false;
      cancelAnimationFrame(holdRaf);
      coreBtn.classList.remove('charging');

      if (lockBadge) {
        lockBadge.textContent = 'UNLOCKED // ENTERING';
        lockBadge.classList.add('unlocked');
      }
      if (ctaEl) ctaEl.textContent = 'WARP_ACTIVE';
      if (traceEl) {
        if (window.ScrambleEngine) {
          window.ScrambleEngine.decode(traceEl, '> NEURAL_LINK_ESTABLISHED // LAUNCHING BEPIN.OS...', { speed: 14, plainText: true });
        } else {
          traceEl.textContent = '> NEURAL_LINK_ESTABLISHED // LAUNCHING BEPIN.OS...';
        }
      }

      AudioFX.blip(980, 0.09, 'triangle', 0.035);
      window.__neuralWarpBoost = true;
      gate.classList.add('launching');
      shell.setAttribute('aria-hidden', 'false');
      shell.classList.remove('portal-standby');
      shell.classList.add('portal-entering');

      setTimeout(() => {
        window.__neuralWarpBoost = false;
        gate.hidden = true;
        document.body.classList.remove('gate-locked');
        shell.classList.remove('portal-entering');
        shell.classList.add('portal-entered');
        window.scrollTo(0, 0);

        if (window.ScrambleEngine) {
          window.ScrambleEngine.redecodeVisible();
        }
      }, 940);
    }

    // Node button taps/clicks
    nodeBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        syncNode(idx);
      });
    });

    // Core press-and-hold OR quick-tap fallback
    function holdLoop(now) {
      if (!holding || launched) return;
      const dt = (now - holdStartTime) / 1000;
      holdStartTime = now;
      chargePct = Math.min(100, chargePct + dt * 92);

      if (chargePct >= 33 && !syncedNodes[0]) syncNode(0);
      if (chargePct >= 66 && !syncedNodes[1]) syncNode(1);
      if (chargePct >= 99) {
        chargePct = 100;
        syncNode(2);
      }

      updateVisuals(chargePct);
      if (!launched) holdRaf = requestAnimationFrame(holdLoop);
    }

    function beginHold(e) {
      if (launched) return;
      if (e.type === 'touchstart') {
        lastTouchTime = performance.now();
      } else if (e.type === 'mousedown') {
        if (e.button !== 0 || performance.now() - lastTouchTime < 700) return;
      }
      downAt = performance.now();
      holding = true;
      holdStartTime = downAt;
      coreBtn.classList.add('charging');
      if (ctaEl) ctaEl.textContent = 'CHARGING...';
      holdRaf = requestAnimationFrame(holdLoop);
    }

    function endHold() {
      if (!holding || launched) return;
      holding = false;
      cancelAnimationFrame(holdRaf);
      coreBtn.classList.remove('charging');
      const heldMs = performance.now() - downAt;

      // Quick tap (< 220ms) locks the next orbital node automatically
      if (heldMs < 220) {
        const nextIdx = syncedNodes.findIndex((s) => !s);
        if (nextIdx !== -1) syncNode(nextIdx);
      }
      if (!launched && ctaEl) ctaEl.textContent = 'HOLD / TAP CORE';
    }

    coreBtn.addEventListener('mousedown', beginHold);
    coreBtn.addEventListener('touchstart', beginHold, { passive: true });
    window.addEventListener('mouseup', endHold);
    window.addEventListener('touchend', endHold);
    window.addEventListener('touchcancel', endHold);

    coreBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const nextIdx = syncedNodes.findIndex((s) => !s);
        if (nextIdx !== -1) syncNode(nextIdx);
      }
    });

    // Subtle 3D tilt on desktop pointer move
    if (stage && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      gate.addEventListener('mousemove', (e) => {
        if (launched) return;
        const rx = ((e.clientY / window.innerHeight) - 0.5) * -8;
        const ry = ((e.clientX / window.innerWidth) - 0.5) * 10;
        stage.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOT SEQUENCE
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.remove('booting');
    initNeuralCanvas();
    initLaunchGate();
    renderProjects('all');
    initHeroDynamicText();
    initAgentConsole();
    initClockAndEasterEgg();
    initCommandPalette();
    initScrollAndControls();

    if (window.ScrambleEngine) {
      window.ScrambleEngine.bindHover(document);
      window.ScrambleEngine.initScroll(document);
    }
  });
})();
