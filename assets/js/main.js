/**
 * MUHAMMED ASLAM | PORTFOLIO INTERACTIVITY ENGINE
 * Production Architecture: Lazy Web Audio, 3D Tilt, Battery-Safe Canvas,
 * System Architecture Highlights, Mobile Navigation, Command Palette, CLI Terminal,
 * Interactive Recruiter Role Matcher.
 */

// ==========================================
// 1. SOUND INTERFACE (MUTED FOR PURE EXECUTIVE UX)
// ==========================================
const sounds = {
  playPop: () => {},
  playClick: () => {},
  playHover: () => {},
  playChime: () => {}
};

// ==========================================
// 2. BATTERY-AWARE CYBER CONSTELLATION CANVAS
// ==========================================
function initCyberCanvas() {
  const canvas = document.getElementById('cyberCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 18 : 50;
  const mouse = { x: null, y: null, maxDist: 100 };
  let isTabActive = true;
  let isHeroVisible = true;
  let animFrameId = null;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  if (!isMobile) {
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });
  }

  const heroSection = document.getElementById('hero');
  if (heroSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isHeroVisible = entry.isIntersecting;
        if (isHeroVisible && isTabActive && !animFrameId) {
          animate();
        }
      });
    }, { threshold: 0.05 });
    observer.observe(heroSection);
  }

  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    if (isTabActive && isHeroVisible && !animFrameId) {
      animate();
    }
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * (isMobile ? 0.25 : 0.4);
      this.vy = (Math.random() - 0.5) * (isMobile ? 0.25 : 0.4);
      this.radius = Math.random() * 1.4 + 0.6;
      this.color = Math.random() > 0.6 ? 'rgba(0, 245, 255, ' : 'rgba(168, 85, 247, ';
      this.alpha = Math.random() * 0.35 + 0.15;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      if (!isMobile && mouse.x !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.maxDist) {
          const force = (mouse.maxDist - dist) / mouse.maxDist;
          this.x -= (dx / dist) * force * 1.1;
          this.y -= (dy / dist) * force * 1.1;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    if (!isTabActive || !isHeroVisible) {
      animFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    const maxLineDist = isMobile ? 70 : 95;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxLineDist) {
          const alpha = (1 - dist / maxLineDist) * (isMobile ? 0.06 : 0.1);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 245, 255, ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animFrameId = requestAnimationFrame(animate);
  }
  animate();
}

// ==========================================
// 3. 3D TILT EFFECT (DESKTOP ONLY)
// ==========================================
function initSpotlightAndTilt() {
  const isPointerFine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isPointerFine || window.innerWidth < 768) return;

  const cards = document.querySelectorAll('.tilt-element');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });

    card.addEventListener('mouseenter', () => {
      sounds.playHover();
    });
  });
}

// ==========================================
// 4. DYNAMIC ROTATING TEXT (TYPING EFFECT)
// ==========================================
function initDynamicTyping() {
  const target = document.getElementById('typingRole');
  if (!target) return;

  const roles = [
    ".NET Full Stack Developer",
    "Angular & TypeScript Engineer",
    "ASP.NET Core Web API Specialist",
    "Real-Time SignalR Architect",
    "SQL Server & Database Optimizer"
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 65;

  function type() {
    const current = roles[roleIdx];

    if (isDeleting) {
      target.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 30;
    } else {
      target.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 65;
    }

    if (!isDeleting && charIdx === current.length) {
      typingSpeed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 350;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

// ==========================================
// 6. INTERACTIVE RECRUITER TERMINAL CLI (FOCUSED ON ENGINEERING)
// ==========================================
function initRecruiterTerminal() {
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const terminalToggleBtn = document.getElementById('terminalToggleBtn');
  const terminalDrawer = document.getElementById('terminalDrawer');
  const terminalCloseBtn = document.getElementById('terminalCloseBtn');

  if (!terminalInput) return;

  const commands = {
    help: `Available commands:
  * <span class="text-cyan-400">help</span>         : Display this command index
  * <span class="text-cyan-400">status</span>       : Check availability &amp; work preferences
  * <span class="text-cyan-400">match</span>        : Verify candidate match against requirements
  * <span class="text-cyan-400">vitalq</span>       : Deep dive into VitalQ (.NET 8 + Angular 19 + Azure Container Apps)
  * <span class="text-cyan-400">jobnest</span>      : JobNest ATS Architecture & Azure deployment
  * <span class="text-cyan-400">cozastore</span>    : CozaStore E-Commerce ERP & CI/CD summary
  * <span class="text-cyan-400">skills</span>       : Full-Stack technical competencies breakdown
  * <span class="text-cyan-400">mongodb</span>      : NoSQL document store & aggregation pipelines
  * <span class="text-cyan-400">experience</span>   : Professional roles and company history
  * <span class="text-cyan-400">resume</span>       : Download official ATS-optimized PDF resume
  * <span class="text-cyan-400">contact</span>      : Phone, email, WhatsApp, and social channels
  * <span class="text-cyan-400">clear</span>        : Clear terminal display`,

    status: `<span class="text-emerald-400 font-bold">Candidate Availability Status:</span>
  * Availability         : Open to full-time Software Engineer / .NET Full Stack roles
  * Work Authorization   : Authorized for immediate employment
  * Preferred Locations  : Remote, Hybrid, or On-Site Relocation`,

    match: `<span class="text-cyan-400 font-bold">Candidate Compatibility Check:</span>
  * .NET / C# Web APIs   : 100% Match (VitalQ v1.7.0 1:1 Architecture, 102 Backend xUnit & SQL 2022 Integration Tests)
  * Angular & Signals    : 100% Match (60fps OnPush, 39 Jasmine Unit Tests & 7 Playwright E2E Journeys)
  * Real-Time SignalR    : 100% Match (10,000+ concurrent WebSockets, Redis backplane, 30-worker race 0 collisions)
  * SQL Server Indexing  : 100% Match (23 Filtered B-Trees, <0.5ms seeks, idempotent EF Core migrations)
  * Azure & DevSecOps    : 100% Match (Azure Bicep IaC, Container Apps, Blue/Green Rollback, CodeQL SAST & Trivy)`,

    vitalq: `<span class="text-emerald-400 font-bold">VitalQ v1.7.0 Architecture (100% SDLC Complete):</span>
  * Cloud & IaC: Azure Bicep (7 modules), Azure Container Apps (ACA), Serverless Azure SQL, Key Vault, App Insights
  * Containers & CD: Multi-stage Docker (.NET 8 Chiseled + Nginx Alpine), Blue/Green revisions with auto-rollback
  * DevSecOps & Hardening: CodeQL SAST, Gitleaks, Trivy CVE, IDOR & single-device session guards, Coverlet gate
  * Distributed Cache: L1 Memory + L2 Redis (ca-vitalq-redis) + SignalR Backplane + 4 Azure Monitor Metric Alerts
  * Stack: Angular 19 (Signals & OnPush), .NET 8 Web API, SignalR, EF Core 8 (Idempotent Migrations)
  * Testing & k6: 148 Automated Tests (102 xUnit + SQL Server 2022 + 39 Jasmine + 7 Playwright E2E) & k6 (500 VUs, 1,983.8 RPS, 0% 5xx)
  * Live URL: <a href="https://ca-vitalq-web.politeisland-88851c55.centralindia.azurecontainerapps.io" target="_blank" class="text-cyan-400 underline">ca-vitalq-web.azurecontainerapps.io</a>
  * Repo: <a href="https://github.com/muxdaslam-sys/VitalQ" target="_blank" class="text-cyan-400 underline">github.com/muxdaslam-sys/VitalQ</a>`,

    jobnest: `<span class="text-blue-400 font-bold">JobNest Recruitment Platform:</span>
  * Stack: ASP.NET MVC 5, C#, Entity Framework 6, SQL Server, Razor, Bootstrap, AJAX
  * Features: Split-role authentication, instant AJAX ATS pipeline, hardened 5MB resume pipeline
  * CI/CD: Automated GitHub Actions MSBuild pipeline
  * Repo: <a href="https://github.com/muxdaslam-sys/JobNest" target="_blank" class="text-cyan-400 underline">github.com/muxdaslam-sys/JobNest</a>`,

    cozastore: `<span class="text-purple-400 font-bold">CozaStore E-Commerce:</span>
  * Stack: ASP.NET Web Forms, C#, ADO.NET, Microsoft SQL Server, Bootstrap
  * Features: Storefront catalog, dynamic cart & checkout, live Admin analytics & low-stock triggers (&le;10 pcs)
  * CI: GitHub Actions Windows compilation checks
  * Repo: <a href="https://github.com/muxdaslam-sys/CozaStore" target="_blank" class="text-cyan-400 underline">github.com/muxdaslam-sys/CozaStore</a>`,

    skills: `<span class="text-cyan-400 font-bold">Technical Skills:</span>
  * Backend: C#, ASP.NET Core Web API (.NET 8), ASP.NET MVC 5, EF Core 8, ADO.NET, RESTful APIs
  * Frontend: Angular 19 (Signals & OnPush), TypeScript, RxJS Mutex, Tailwind CSS, Bootstrap 5
  * Real-Time: SignalR WebSockets, Redis Distributed Sync, Event-Driven Architecture
  * Database & NoSQL: Microsoft SQL Server, Azure SQL Serverless, Filtered B-Tree Indexes, MongoDB
  * Cloud & DevSecOps: Azure Bicep (IaC), Container Apps, Docker, CodeQL SAST, Trivy, Gitleaks, Key Vault, App Insights
  * Automated Testing: 148 Full-Stack Tests (xUnit, SQL Server 2022, Jasmine, Playwright E2E) + k6 Load/Stress`,

    mongodb: `<span class="text-emerald-400 font-bold">MongoDB Persistence:</span>
  * Driver: C# MongoDB.Driver & BSON Object Serialization
  * Capabilities: Document collections, compound indexing, aggregation pipelines, and polyglot persistence alongside SQL Server.`,

    experience: `<span class="text-amber-400 font-bold">Experience History:</span>
  1. Software Developer at Deccorlook (May 2025 - Present)
     - Architected inventory management (.NET Core, Angular, SQL Server) with transactional stock checks, composite indexes, and role-gated APIs.
     - Modernized corporate web apps with lazy loading, asset optimization, and Core Web Vitals (+35% engagement).
  2. BCA (Bachelor of Computer Applications) at Ilahia College of Arts & Science (2022 - 2025)`,

    resume: `<span class="text-green-400">Triggering resume download...</span> Check your browser downloads.`,

    contact: `Muhammed Aslam:
  * Email    : <a href="mailto:muxd.aslam@gmail.com" class="text-cyan-400">muxd.aslam@gmail.com</a>
  * Phone    : <a href="tel:+919061651957" class="text-cyan-400">+91 9061651957</a>
  * WhatsApp : <a href="https://wa.me/919061651957" target="_blank" class="text-cyan-400">+91 9061651957</a>
  * LinkedIn : <a href="https://linkedin.com/in/muxd-aslam" target="_blank" class="text-cyan-400">linkedin.com/in/muxd-aslam</a>
  * GitHub   : <a href="https://github.com/muxdaslam-sys" target="_blank" class="text-cyan-400">github.com/muxdaslam-sys</a>`
  };

  function appendOutput(cmd, res) {
    const entry = document.createElement('div');
    entry.className = "mb-3";
    entry.innerHTML = `
      <div class="flex items-center gap-2 text-slate-400 text-xs mb-1">
        <span class="text-cyan-400 font-mono">aslam@portfolio:~$</span> 
        <span class="text-white font-medium">${cmd}</span>
      </div>
      <div class="text-slate-300 text-xs leading-relaxed pl-3 border-l border-slate-700/60 whitespace-pre-wrap">${res}</div>
    `;
    terminalOutput.appendChild(entry);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const rawCmd = terminalInput.value.trim();
      const cmd = rawCmd.toLowerCase();
      terminalInput.value = '';

      if (!cmd) return;
      sounds.playClick();

      if (cmd === 'clear') {
        terminalOutput.innerHTML = '';
        return;
      }

      if (cmd === 'resume') {
        downloadResume();
      }

      if (commands[cmd]) {
        appendOutput(rawCmd, commands[cmd]);
      } else {
        appendOutput(rawCmd, `<span class="text-red-400">Command not recognized: '${rawCmd}'. Type <span class="text-cyan-400">'help'</span> for the command index.</span>`);
      }
    }
  });

  if (terminalToggleBtn && terminalDrawer) {
    terminalToggleBtn.addEventListener('click', () => {
      terminalDrawer.classList.toggle('hidden');
      sounds.playPop(700, 0.05);
      if (!terminalDrawer.classList.contains('hidden')) {
        terminalInput.focus();
      }
    });
  }

  if (terminalCloseBtn && terminalDrawer) {
    terminalCloseBtn.addEventListener('click', () => {
      terminalDrawer.classList.add('hidden');
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && terminalDrawer && !terminalDrawer.classList.contains('hidden')) {
      terminalDrawer.classList.add('hidden');
    }
  });
}

// ==========================================
// 9. COMMAND PALETTE (CTRL+K / CMD+K)
// ==========================================
function initCommandPalette() {
  const modal = document.getElementById('cmdPaletteModal');
  const input = document.getElementById('cmdPaletteInput');
  const list = document.getElementById('cmdPaletteList');
  const triggerBtn = document.getElementById('cmdPaletteTrigger');

  if (!modal || !input) return;

  const actions = [
    { title: "VitalQ Hospital Platform", cat: "Project", action: () => scrollToSection('vitalq') },
    { title: "JobNest Recruitment ATS", cat: "Project", action: () => scrollToSection('jobnest') },
    { title: "CozaStore E-Commerce ERP", cat: "Project", action: () => scrollToSection('cozastore') },
    { title: "View Technical Skills", cat: "Skills", action: () => scrollToSection('skills') },
    { title: "Work Experience & History", cat: "Experience", action: () => scrollToSection('experience') },
    { title: "Download PDF Resume", cat: "Resume", action: () => downloadResume() },
    { title: "Why Hire Me (Quick Pitch)", cat: "Recruiter", action: () => openRecruiterPitchModal() },
    { title: "Send Email (muxd.aslam@gmail.com)", cat: "Contact", action: () => window.location.href = 'mailto:muxd.aslam@gmail.com' },
    { title: "Open Terminal CLI", cat: "Tools", action: () => toggleTerminal() },
    { title: "GitHub Profile (muxdaslam-sys)", cat: "Link", action: () => window.open('https://github.com/muxdaslam-sys', '_blank') },
    { title: "LinkedIn Profile (muxd-aslam)", cat: "Link", action: () => window.open('https://linkedin.com/in/muxd-aslam', '_blank') }
  ];

  function renderList(query = '') {
    const filtered = actions.filter(a => a.title.toLowerCase().includes(query.toLowerCase()) || a.cat.toLowerCase().includes(query.toLowerCase()));
    list.innerHTML = '';

    if (filtered.length === 0) {
      list.innerHTML = `<div class="p-4 text-center text-xs text-slate-500">No matching commands found.</div>`;
      return;
    }

    filtered.forEach((item) => {
      const btn = document.createElement('button');
      btn.className = "w-full text-left flex items-center justify-between p-3 rounded-lg hover:bg-slate-800/80 transition-all text-sm group";
      btn.innerHTML = `
        <span class="text-slate-200 group-hover:text-cyan-400 font-medium">${item.title}</span>
        <span class="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 group-hover:bg-cyan-500/10 group-hover:text-cyan-400 border border-slate-700/50">${item.cat}</span>
      `;
      btn.addEventListener('click', () => {
        item.action();
        closeModal();
      });
      list.appendChild(btn);
    });
  }

  function openModal() {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    input.value = '';
    renderList();
    input.focus();
    sounds.playPop(800, 0.05);
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (triggerBtn) triggerBtn.addEventListener('click', openModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  input.addEventListener('input', (e) => {
    renderList(e.target.value);
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('hidden')) {
        openModal();
      } else {
        closeModal();
      }
    } else if (e.key === 'Escape') {
      closeModal();
    }
  });
}

// ==========================================
// 10. WHY HIRE ME PROFILE & ROLE MATCHER
// ==========================================
function initRecruiterPitch() {
  const triggerBtn = document.getElementById('recruiterPitchTrigger');
  const modal = document.getElementById('recruiterPitchModal');
  const closeBtn = document.getElementById('recruiterPitchClose');

  if (!modal) return;

  function open() {
    if (window.closeMobileMenu) window.closeMobileMenu();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (triggerBtn) triggerBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      close();
    }
  });

  // Interactive Match Score Calculation
  const matcherCheckboxes = document.querySelectorAll('.role-match-check');
  const matchScoreEl = document.getElementById('matchScoreDisplay');
  const matchBadgeEl = document.getElementById('matchStatusBadge');

  function updateMatch() {
    if (!matchScoreEl) return;
    let checkedCount = 0;
    matcherCheckboxes.forEach(cb => {
      if (cb.checked) checkedCount++;
    });

    const percent = Math.round((checkedCount / matcherCheckboxes.length) * 100);
    matchScoreEl.textContent = `${percent}% Match`;

    if (matchBadgeEl) {
      if (percent === 100) {
        matchBadgeEl.textContent = "Verified Direct Fit";
        matchBadgeEl.className = "text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold";
      } else {
        matchBadgeEl.textContent = `${checkedCount} / ${matcherCheckboxes.length} Requirements Verified`;
        matchBadgeEl.className = "text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 font-semibold";
      }
    }
  }

  matcherCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      sounds.playClick();
      updateMatch();
    });
  });

  updateMatch();
  window.openRecruiterPitchModal = open;
}

// ==========================================
// 11. MOBILE NAVIGATION DRAWER
// ==========================================
function initMobileNavigation() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!mobileMenuBtn || !mobileMenuDrawer) return;

  function openMenu() {
    mobileMenuDrawer.classList.remove('menu-closed', 'hidden');
    mobileMenuDrawer.classList.add('menu-open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenuDrawer.classList.remove('menu-open');
    mobileMenuDrawer.classList.add('menu-closed');
    document.body.style.overflow = '';
    setTimeout(() => {
      mobileMenuDrawer.classList.add('hidden');
    }, 200);
  }

  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (mobileMenuDrawer.classList.contains('menu-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  mobileMenuDrawer.addEventListener('click', (e) => {
    if (e.target === mobileMenuDrawer) closeMenu();
  });

  window.closeMobileMenu = closeMenu;
}

// ==========================================
// 12. UTILITY HELPERS (CLIPBOARD & TOAST)
// ==========================================
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = "toast-item";
  toast.innerHTML = `
    <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px) scale(0.95)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

function copyEmail() {
  const email = "muxd.aslam@gmail.com";
  navigator.clipboard.writeText(email).then(() => {
    sounds.playChime();
    showToast("Email copied to clipboard: muxd.aslam@gmail.com");
  }).catch(() => {
    showToast("Email: muxd.aslam@gmail.com");
  });
}

function copyPhone() {
  const phone = "+91 9061651957";
  navigator.clipboard.writeText(phone).then(() => {
    sounds.playChime();
    showToast("Phone copied to clipboard: +91 9061651957");
  }).catch(() => {
    showToast("Phone: +91 9061651957");
  });
}

function downloadResume() {
  sounds.playChime();
  showToast("Downloading Muhammed Aslam Resume...");
  const link = document.createElement('a');
  link.href = "assets/docs/Muhammed_Aslam_Resume.pdf";
  link.download = "Muhammed_Aslam_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
    sounds.playClick();
  }
}

function toggleTerminal() {
  if (window.closeMobileMenu) window.closeMobileMenu();
  const terminalDrawer = document.getElementById('terminalDrawer');
  const terminalInput = document.getElementById('terminalInput');
  if (terminalDrawer) {
    const isHidden = terminalDrawer.classList.toggle('hidden');
    if (!isHidden && terminalInput) {
      setTimeout(() => terminalInput.focus(), 80);
    }
  }
}

// ==========================================
// 13. SKILLS FILTERING TABS
// ==========================================
function initSkillsFilter() {
  const tabs = document.querySelectorAll('.skill-tab');
  const cards = document.querySelectorAll('.skill-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      tabs.forEach(t => {
        t.classList.remove('active-tab', 'bg-cyan-500', 'text-black', 'border-cyan-400');
        t.classList.add('bg-slate-900', 'text-slate-400', 'border-slate-800');
      });

      tab.classList.add('active-tab', 'bg-cyan-500', 'text-black', 'border-cyan-400');
      tab.classList.remove('bg-slate-900', 'text-slate-400', 'border-slate-800');

      cards.forEach(card => {
        if (filter === 'all' || (card.dataset.category && card.dataset.category.includes(filter))) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ==========================================
// BOOTSTRAP ON DOM LOADED
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initCyberCanvas();
  initSpotlightAndTilt();
  initDynamicTyping();
  initRecruiterTerminal();
  initCommandPalette();
  initRecruiterPitch();
  initMobileNavigation();
  initSkillsFilter();

  window.copyEmail = copyEmail;
  window.copyPhone = copyPhone;
  window.downloadResume = downloadResume;
  window.scrollToSection = scrollToSection;
  window.toggleTerminal = toggleTerminal;
});
