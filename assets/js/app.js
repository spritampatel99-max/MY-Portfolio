if (window.lucide) lucide.createIcons();

    const PRM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const store = {
      get(key, fallback) { try { const raw = localStorage.getItem(key); return raw === null ? fallback : JSON.parse(raw); } catch (_) { return fallback; } },
      set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {} }
    };
    const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

    const state = { warp: false, constellations: true, audioOn: false, theme: 'obsidian', scrollVel: 0, lastScrollY: window.scrollY, scrollPct: 0 };
    const themeColors = {
      obsidian: { c1: 0x38BDF8, c2: 0xC084FC, line: '56, 189, 248' },
      amethyst: { c1: 0xC084FC, c2: 0x22D3EE, line: '192, 132, 252' },
      gold: { c1: 0xF59E0B, c2: 0xFB7185, line: '245, 158, 11' },
      emerald: { c1: 0x34D399, c2: 0x06B6D4, line: '52, 211, 153' },
      crimson: { c1: 0xF43F5E, c2: 0xA855F7, line: '244, 63, 94' },
      titanium: { c1: 0xCBD5E1, c2: 0x64748B, line: '203, 213, 225' }
    };

    function showToast(msg) {
      const t = document.getElementById('toast');
      if (!t) return;
      t.textContent = msg; t.classList.remove('opacity-0'); t.classList.add('opacity-100');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => { t.classList.remove('opacity-100'); t.classList.add('opacity-0'); }, 2600);
    }

    // Marvel Intro
    const marvelFrames = [
      { tag: 'CHAPTER 01 // DELHI', title: 'PRITAM PATEL', sub: 'BCA STUDENT • MANIPAL UNIVERSITY JAIPUR' },
      { tag: 'SPECIALIZATION // ICSS', title: 'CYBERSECURITY', sub: 'NETWORKING • ETHICAL HACKING • OSINT' },
      { tag: 'FORENSICS // ANALYSIS', title: 'DIGITAL FORENSICS', sub: 'EVIDENCE • LINUX • MALWARE BASICS' },
      { tag: 'PROJECT 01 // PYTHON', title: 'J.A.R.V.I.S. AI', sub: 'LOCAL-FIRST VOICE ASSISTANT' },
      { tag: 'PROJECT 02 // LIVE', title: 'UNO ARENA', sub: 'MULTIPLAYER SSE • QR INVITES' },
      { tag: 'PROJECT 05 // VISION', title: 'NOKIA HAND ARCADE', sub: '11 CLASSIC GAMES • MEDIAPIPE' }
    ];
    let _introTimers = [];
    let _introWarpAnim = null;
    function startIntroWarp() {
      const c = document.getElementById('intro-warp-canvas');
      if (!c) return;
      c.width = window.innerWidth; c.height = window.innerHeight;
      const ctx = c.getContext('2d');
      const stars = Array.from({ length: 240 }, () => ({
        x: (Math.random() - 0.5) * c.width,
        y: (Math.random() - 0.5) * c.height,
        z: Math.random() * c.width
      }));
      cancelAnimationFrame(_introWarpAnim);
      function draw() {
        const pre = document.getElementById('boot-preloader');
        if (!pre || pre.classList.contains('is-done')) return;
        _introWarpAnim = requestAnimationFrame(draw);
        ctx.fillStyle = 'rgba(2, 2, 5, 0.35)';
        ctx.fillRect(0, 0, c.width, c.height);
        const cx = c.width / 2, cy = c.height / 2;
        stars.forEach((st) => {
          st.z -= 18;
          if (st.z <= 1) { st.x = (Math.random() - 0.5) * c.width; st.y = (Math.random() - 0.5) * c.height; st.z = c.width; }
          const k = 280 / st.z;
          const px = cx + st.x * k, py = cy + st.y * k;
          const pk = 280 / (st.z + 28);
          const ox = cx + st.x * pk, oy = cy + st.y * pk;
          ctx.strokeStyle = st.z < c.width * 0.4 ? 'rgba(56, 189, 248, 0.85)' : 'rgba(192, 132, 252, 0.55)';
          ctx.lineWidth = Math.max(0.8, (1 - st.z / c.width) * 2.5);
          ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(px, py); ctx.stroke();
        });
      }
      draw();
    }

    function finishBoot() {
      const pre = document.getElementById('boot-preloader');
      if (pre) {
        pre.classList.add('is-done');
        setTimeout(() => {
          if (pre.classList.contains('is-done')) pre.style.display = 'none';
        }, 500);
        scrambleText(document.getElementById('scramble-role'), 'Aspiring Cybersecurity & Digital Forensics Professional.');
      }
    }
    function runMarvelIntro() {
      const pre = document.getElementById('boot-preloader');
      const counterEl = document.getElementById('intro-counter');
      const bar = document.getElementById('boot-bar');
      if (!pre) return;
      _introTimers.forEach(clearTimeout); _introTimers = [];

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap) {
        finishBoot();
        return;
      }

      pre.style.display = 'flex';
      pre.classList.remove('is-done');
      gsap.set('.gsap-blind', { scaleY: 1 });
      gsap.set('.intro-content-layer', { opacity: 1, y: 0 });
      gsap.set('#svg-emblem-path', { strokeDashoffset: 420 });
      gsap.set('.mask-inner', { y: '115%' });
      if (bar) bar.style.width = '0%';
      startIntroWarp();

      const obj = { val: 0 };
      const tl = gsap.timeline();
      tl.to('#svg-emblem-path', { strokeDashoffset: 0, duration: 0.7, ease: 'power3.inOut' }, 0)
        .to(obj, {
          val: 100, duration: 1.25, ease: 'power2.inOut',
          onUpdate: () => {
            const v = Math.round(obj.val);
            if (counterEl) counterEl.textContent = String(v).padStart(3, '0');
            if (bar) bar.style.width = `${v}%`;
          }
        }, 0)
        .to('.mask-inner', { y: '0%', duration: 0.55, stagger: 0.08, ease: 'expo.out' }, 0.2)
        .to('.intro-content-layer', { opacity: 0, y: -20, duration: 0.3, ease: 'power2.in' }, 1.45)
        .to('.gsap-blind', {
          scaleY: 0, duration: 0.55, stagger: 0.06, ease: 'expo.inOut',
          onComplete: finishBoot
        }, 1.65);

      // Guaranteed fail-safe so screen can never stay stuck
      _introTimers.push(setTimeout(finishBoot, 2500));
    }
    document.getElementById('skip-boot-btn')?.addEventListener('click', finishBoot);
    document.getElementById('replay-intro-btn')?.addEventListener('click', runMarvelIntro);

    function scrambleText(el, finalStr) {
      if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';
      let iter = 0;
      const timer = setInterval(() => {
        el.textContent = finalStr.split('').map((ch, idx) => (ch === ' ' || idx < iter) ? finalStr[idx] : chars[Math.floor(Math.random() * chars.length)]).join('');
        iter += 1.6;
        if (iter >= finalStr.length) { el.textContent = finalStr; clearInterval(timer); }
      }, 26);
    }

    // ICSS Cyber Range: authorised, isolated learning labs
    const icssLabs = [
      { id: '01', cat: 'NETWORK', level: 'Beginner • 25m', title: 'Hydra Online Brute Force', tags: 'FTP • SSH • Basic Auth • POST', grad: 'from-cyan-950/90 via-slate-900 to-black', accent: 'text-cyan-400', desc: 'Practiced online password-guessing workflows with THC-Hydra against authorized lab targets, scanning active services, building targeted wordlists, and testing credential strength across FTP, SSH, HTTP Basic Authentication, and HTTP POST login forms.' },
      { id: '02', cat: 'LINUX', level: 'Intermediate • 45m', title: 'Linux Privilege Escalation', tags: 'Sudo • SUID • Cron • Capabilities', grad: 'from-rose-950/80 via-slate-900 to-black', accent: 'text-rose-400', desc: 'Explored post-access enumeration on a simulated Linux web server by checking user permissions, sudo configurations, SUID binaries, scheduled cron jobs, and Linux capabilities to understand common privilege escalation paths.' },
      { id: '03', cat: 'EXPLOITATION', level: 'Intermediate • 260m', title: 'Metasploitable 2: Ports to Root', tags: 'Port Scan • Enum • Exploitation', grad: 'from-red-950/80 via-slate-900 to-black', accent: 'text-red-400', desc: 'Conducted a full authorized network assessment of Metasploitable 2 by scanning open ports, enumerating running services and versions, and practicing controlled exploitation techniques across misconfigured services in a dedicated cyber range.' },
      { id: '04', cat: 'DATABASE', level: 'Beginner • 75m', title: 'MySQL Enumeration', tags: 'Banner • Login • Tables • Grants', grad: 'from-indigo-950/90 via-slate-900 to-black', accent: 'text-indigo-400', desc: 'Enumerated a simulated MySQL database service during an authorized lab assessment by grabbing service banners, testing access controls, listing database schemas and tables, and inspecting user privileges and configuration weaknesses.' },
      { id: '05', cat: 'WEB SECURITY', level: 'Beginner • 75m', title: 'WordPress Pentesting', tags: 'Version • Users • Plugins • Login', grad: 'from-sky-950/90 via-slate-900 to-black', accent: 'text-sky-400', desc: 'Assessed a simulated WordPress site by identifying core versions, enumerating users via REST APIs, inspecting installed plugins and themes, checking exposed backup files, and reviewing login security controls in a lab environment.' },
      { id: '06', cat: 'NETWORK', level: 'Beginner • 75m', title: 'SMTP Enumeration', tags: 'Banner • VRFY • EXPN • Relay', grad: 'from-violet-950/90 via-slate-900 to-black', accent: 'text-violet-400', desc: 'Investigated a simulated mail server by inspecting SMTP banners and EHLO capabilities, testing user enumeration techniques with VRFY and EXPN, and analyzing mail relay configurations in an authorized cyber range exercise.' },
      { id: '07', cat: 'WEB SECURITY', level: 'Beginner • 75m', title: 'Web Enumeration', tags: 'robots.txt • Backups • vhost', grad: 'from-teal-950/90 via-slate-900 to-black', accent: 'text-teal-400', desc: 'Performed structured reconnaissance on a simulated company website by reading server headers and technology banners, checking robots.txt and source files, discovering hidden directories and backups, and inspecting TLS certificate details.' },
      { id: '08', cat: 'NETWORK', level: 'Beginner • 75m', title: 'SMB Enumeration', tags: 'Null Session • Shares • RIDs', grad: 'from-purple-950/90 via-slate-900 to-black', accent: 'text-purple-400', desc: 'Enumerated a misconfigured Samba file server in an authorized lab by fingerprinting the host, testing null-session access, listing network shares, users, and groups, and reviewing password policy settings.' },
      { id: '09', cat: 'NETWORK', level: 'Beginner • 60m', title: 'FTP Enumeration', tags: 'Anon FTP • FTPS • Brute • RCE', grad: 'from-blue-950/90 via-slate-900 to-black', accent: 'text-blue-400', desc: 'Analyzed misconfigured FTP services on an isolated lab host by grabbing service banners, checking anonymous FTP access, testing encrypted FTPS connections, and understanding file-upload risks and credential hygiene.' },
      { id: '10', cat: 'LINUX', level: 'Intermediate • 120m', title: 'Linux Foundations: Permissions', tags: 'Modes • SUID • ACLs • Privesc', grad: 'from-emerald-950/85 via-slate-900 to-black', accent: 'text-emerald-400', desc: 'Mastered core Linux access-control concepts in an authorized lab by modifying file modes and ownership, analyzing SUID/SGID and sticky bits, configuring Access Control Lists (ACLs), and identifying insecure permission setups.' },
      { id: '11', cat: 'LINUX', level: 'Beginner • 120m', title: 'Linux Foundations: Command Line', tags: 'Navigate • Search • Parse • Pipe', grad: 'from-emerald-950/80 via-slate-900 to-black', accent: 'text-emerald-400', desc: 'Built essential Linux terminal fluency through hands-on navigation, file and text searching, output parsing with pipes and filters, permission inspection, and process monitoring inside the ICSS Cyber Range environment.' },
      { id: '12', cat: 'WEB & SYSTEM', level: 'Intermediate • 120m', title: 'Storefront Takeover', tags: 'Recon • DB Panel • LFI • Sudo', grad: 'from-fuchsia-950/85 via-slate-900 to-black', accent: 'text-fuchsia-400', desc: 'Completed a multi-step authorized lab challenge involving web reconnaissance, discovering an exposed database administration panel, analyzing file-inclusion behavior, and examining sudo permissions in a simulated storefront environment.' }
    ];

    const LAB_DOMAINS = { network: ['NETWORK'], linux: ['LINUX'], web: ['WEB SECURITY', 'WEB & SYSTEM'], database: ['DATABASE'], exploitation: ['EXPLOITATION'] };
    const labRoadmap = {
      'Networking Analysis Lab': { cat: 'NETWORK', desc: 'Planned lab: capture and read live traffic to understand how addressing, routing and common protocols behave on a small network.' },
      'Nmap Scanning Practice': { cat: 'NETWORK', desc: 'Planned lab: host discovery, service and version detection, and turning scan output into an accurate picture of an authorized target.' },
      'Wireshark Traffic Analysis': { cat: 'NETWORK', desc: 'Planned lab: filter and follow streams in packet captures to identify protocols, credentials in cleartext, and suspicious flows.' },
      'Web Security Testing': { cat: 'WEB SECURITY', desc: 'Planned lab: test an authorized web app for common OWASP-class issues such as injection, broken access control and misconfiguration.' },
      'Burp Suite Practice': { cat: 'WEB SECURITY', desc: 'Planned lab: intercept and replay requests with Burp Suite to map an application and validate input-handling weaknesses.' },
      'Linux Security Exercises': { cat: 'LINUX', desc: 'Planned lab: harden a Linux host by reviewing users, permissions, services and logs, then verify the changes.' },
      'OSINT Research Exercises': { cat: 'OSINT', desc: 'Planned lab: collect and corroborate publicly available information ethically, then document sources and confidence.' },
      'Digital Forensics Practice': { cat: 'FORENSICS', desc: 'Planned lab: preserve, examine and report on a disk or memory image while maintaining a defensible chain of custody.' },
      'Malware Analysis Basics': { cat: 'FORENSICS', desc: 'Planned lab: perform static and safe dynamic triage of a sample in an isolated VM, recording indicators and behaviour.' }
    };
    let activeLabFilter = 'all';

    function labDomainKey(cat) {
      return Object.keys(LAB_DOMAINS).find((key) => LAB_DOMAINS[key].includes(cat)) || 'other';
    }

    function renderIcssLabs(filter = activeLabFilter) {
      activeLabFilter = filter;
      const grid = document.getElementById('icss-labs-grid');
      if (!grid) return;
      const empty = document.getElementById('lab-empty');
      const list = filter === 'all' ? icssLabs : icssLabs.filter((l) => labDomainKey(l.cat) === filter);
      empty?.classList.toggle('hidden', list.length > 0);
      grid.innerHTML = list.map((l) => `
        <article class="lab-card bento-card rounded-2xl overflow-hidden flex flex-col cursor-pointer" data-lab-id="${l.id}" data-cursor-text="LAB ${l.id}" tabindex="0" role="button" aria-label="Open details for ${l.title}">
          <div class="card-sheen"></div>
          <div class="h-32 bg-gradient-to-br ${l.grad} p-4 flex flex-col justify-between border-b border-white/10">
            <div class="flex items-center justify-between text-[10px] font-mono-tech gap-2">
              <span class="${l.accent} uppercase tracking-wider">${l.cat}</span>
              <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 whitespace-nowrap">Completed ✓</span>
            </div>
            <div>
              <div class="font-display text-lg font-bold text-white leading-tight">${l.title}</div>
              <div class="font-mono-tech text-[10px] text-zinc-400 mt-1">${l.tags}</div>
            </div>
          </div>
          <div class="p-4 flex-1 flex flex-col justify-between">
            <p class="text-xs text-zinc-400 leading-relaxed">${l.desc}</p>
            <div class="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono-tech text-zinc-500">
              <span>ICSS CYBER RANGE</span>
              <span>${l.level}</span>
            </div>
          </div>
        </article>
      `).join('');
      grid.querySelectorAll('.lab-card').forEach((card) => {
        const open = () => openLab(card.getAttribute('data-lab-id'));
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      });
      bindInteractiveEffects();
    }

    function openLab(id) {
      const modal = document.getElementById('lab-modal');
      if (!modal) return;
      const lab = icssLabs.find((l) => l.id === id);
      const set = (elId, value) => { const el = document.getElementById(elId); if (el) el.textContent = value; };
      if (lab) {
        set('lm-cat', 'ICSS Cyber Range • Lab ' + lab.id);
        set('lm-title', lab.title);
        set('lm-level', lab.level);
        set('lm-desc', lab.desc);
        const status = document.getElementById('lm-status');
        if (status) { status.textContent = 'Completed ✓'; status.className = 'px-2.5 py-1 rounded-full text-[10px] font-mono-tech bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'; }
        const tags = document.getElementById('lm-tags');
        if (tags) tags.innerHTML = lab.tags.split('•').map((t) => `<span class="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech bg-white/[0.04] border border-white/10 text-zinc-300">${t.trim()}</span>`).join('');
      } else {
        const name = id;
        const info = labRoadmap[name] || { cat: 'ROADMAP', desc: 'Planned documentation module under the ICSS Cybersecurity & Digital Forensics coursework.' };
        set('lm-cat', 'ICSS Lab Roadmap • Planned');
        set('lm-title', name);
        set('lm-level', 'Upcoming • Self-paced');
        set('lm-desc', info.desc);
        const status = document.getElementById('lm-status');
        if (status) { status.textContent = 'Planned'; status.className = 'px-2.5 py-1 rounded-full text-[10px] font-mono-tech bg-amber-500/15 text-amber-300 border border-amber-500/30'; }
        const tags = document.getElementById('lm-tags');
        if (tags) tags.innerHTML = [info.cat, 'Documentation', 'Authorized Lab'].map((t) => `<span class="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech bg-white/[0.04] border border-white/10 text-zinc-300">${t}</span>`).join('');
      }
      modal.classList.remove('hidden'); modal.classList.add('flex');
      document.getElementById('lm-close')?.focus();
    }

    function closeLab() {
      const modal = document.getElementById('lab-modal');
      modal?.classList.add('hidden'); modal?.classList.remove('flex');
    }

    const repositories = [
      { id: 'CityPulse', name: 'CITYPULSE', category: 'web', categoryLabel: 'Full-Stack | Smart City', status: 'Active', desc: 'Smart-city information and management platform: multi-city Django REST backend paired with a Next.js dashboard and an honest data-freshness policy.', tech: ['Django', 'Next.js', 'TypeScript', 'REST'], repo: 'https://github.com/spritampatel99-max/CityPulse', live: null, stars: null },
      { id: 'argus', name: 'ARGUS', category: 'cybersecurity', categoryLabel: 'Security | AI Agents', status: 'Active', desc: 'Pentesting toolkit for AI agents: runs security tooling, drives a browser, and keeps evidence and notes in one place. For authorized testing only.', tech: ['Python', 'AI Agents', 'Security'], repo: 'https://github.com/spritampatel99-max/argus', live: null, stars: null },
      { id: 'dev-suite', name: 'DEV SUITE', category: 'web', categoryLabel: 'Web | Developer Tools', status: 'Active', desc: 'One Next.js app, three tools: an internship tracker, OSS Pulse (GitHub contribution dashboard) and a zero-config mock API server with an admin UI.', tech: ['Next.js', 'JavaScript', 'Node.js'], repo: 'https://github.com/spritampatel99-max/dev-suite', live: null, stars: null },
      { id: 'MY-Portfolio', name: 'PORTFOLIO', category: 'frontend', categoryLabel: 'Frontend | This Site', status: 'Live', desc: 'This site: a single-page portfolio with a themes engine, an interactive terminal, a command palette, a live hash lab and a zero-runtime Tailwind build.', tech: ['HTML', 'CSS', 'JavaScript'], repo: 'https://github.com/spritampatel99-max/MY-Portfolio', live: 'https://pritam-patel-portfolio.vercel.app/', stars: null },
      { id: 'J.A.R.V.I.S-AI', name: 'J.A.R.V.I.S. AI', category: 'ai', categoryLabel: 'AI | Python', status: 'Active Dev', desc: 'Local-first, voice-enabled personal AI assistant combining AI providers, persistent memory, browser automation, and permission-based desktop controls.', tech: ['Python', 'AI Providers', 'Automation'], repo: 'https://github.com/spritampatel99-max/J.A.R.V.I.S-AI', live: null, stars: null },
      { id: 'uno-arena', name: 'UNO ARENA', category: 'frontend', categoryLabel: 'Frontend | Multiplayer', status: 'Live Demo', desc: 'Browser-based multiplayer UNO-style card game featuring private rooms, QR code invites, AI bot opponents, live chat, and custom themes.', tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'SSE'], repo: 'https://github.com/spritampatel99-max/uno-arena', live: 'https://uno-arena-g0gj.onrender.com/', stars: null },
      { id: 'Bhale_Bhale', name: 'NovaMart', category: 'web', categoryLabel: 'Web | Django', status: 'Prototype', desc: 'Django e-commerce web application featuring product search, shopping cart, simulated checkout, order tracking, and an admin sales analytics dashboard.', tech: ['Python', 'Django', 'SQLite', 'HTML/CSS/JS'], repo: 'https://github.com/spritampatel99-max/Bhale_Bhale', live: null, stars: null },
      { id: 'JARVIS-AI-MOBILE', name: 'J.A.R.V.I.S. Mobile', category: 'android', categoryLabel: 'Android | AI', status: 'Early Dev', desc: 'Standalone Android personal assistant prototype combining AI conversations, voice commands, wake-word detection, reminders, and phone automations.', tech: ['Kotlin', 'Jetpack Compose', 'Android SDK'], repo: 'https://github.com/spritampatel99-max/JARVIS-AI-MOBILE', live: null, stars: null },
      { id: 'nokia-hand-arcade', name: 'Nokia Hand Arcade', category: 'frontend', categoryLabel: 'Frontend | Vision', status: 'Completed', desc: 'Browser-based collection of eleven classic arcade games controlled via webcam hand gestures using MediaPipe, HTML5 Canvas, and retro Nokia UI.', tech: ['HTML5 Canvas', 'JavaScript', 'MediaPipe'], repo: 'https://github.com/spritampatel99-max/nokia-hand-arcade', live: null, stars: null },
      { id: 'keshav-AI', name: 'Keshav AI', category: 'ai', categoryLabel: 'AI | Desktop', status: 'Prototype', desc: 'Desktop AI assistant prototype featuring voice activation, clap detection, persistent SQLite memory, WebSocket backend, and offline Wikipedia ZIM support.', tech: ['Python', 'SQLite', 'Ollama', 'WebSockets'], repo: 'https://github.com/spritampatel99-max/keshav-AI', live: null, stars: null },
      { id: 'WAPI', name: 'SkyCast (WAPI)', category: 'web', categoryLabel: 'Web | Flask API', status: 'Completed', desc: 'Responsive weather-search application built with Flask and OpenWeatherMap API, displaying Delhi weather by default with global city search.', tech: ['Python', 'Flask', 'HTML', 'CSS', 'API'], repo: 'https://github.com/spritampatel99-max/WAPI', live: null, stars: null },
      { id: 'hand-flappy-bird', name: 'Hand Flappy Bird', category: 'other', categoryLabel: 'Gaming | Gestures', status: 'Experimental', desc: 'Lightweight browser-based Flappy Bird demonstration exploring alternative hand-gesture interaction methods in a simple HTML gaming experience.', tech: ['HTML5', 'Browser Interaction'], repo: 'https://github.com/spritampatel99-max/hand-flappy-bird', live: null, stars: null },
      { id: 'todo-app', name: 'To-Do App', category: 'frontend', categoryLabel: 'Frontend | JS', status: 'Completed', desc: 'Lightweight task management app with add, complete, and delete actions, progress statistics, local storage persistence, dark mode, and CSS animations.', tech: ['HTML5', 'CSS3', 'Vanilla JS'], repo: 'https://github.com/spritampatel99-max/todo-app', live: null, stars: null }
    ];
    let activeFilter = 'all';

    async function syncGitHubStats() {
      const statusEl = document.getElementById('github-sync-status');
      const CACHE_KEY = 'pp-gh-repos-v1';
      const TTL = 6 * 60 * 60 * 1000;
      const apply = (data) => {
        data.forEach((r) => { const m = repositories.find((i) => i.id.toLowerCase() === r.name.toLowerCase()); if (m) m.stars = r.stargazers_count; });
        const projectCount = data.filter((r) => r.name !== 'spritampatel99-max').length;
        if (statusEl) statusEl.textContent = `Live GitHub sync • ${projectCount} project repositories`;
        renderProjects(activeFilter);
      };
      const cached = store.get(CACHE_KEY, null);
      if (cached && Array.isArray(cached.data) && Date.now() - cached.at < TTL) { apply(cached.data); return; }
      try {
        const res = await fetch('https://api.github.com/users/spritampatel99-max/repos?per_page=100', { headers: { Accept: 'application/vnd.github+json' } });
        if (!res.ok) throw new Error('GitHub API ' + res.status);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error('Unexpected payload');
        store.set(CACHE_KEY, { at: Date.now(), data });
        apply(data);
      } catch (_) {
        if (statusEl) statusEl.textContent = '13 verified project repositories • github.com/spritampatel99-max';
      }
    }

        function renderProjects(filter = 'all') {
      activeFilter = filter;
      const grid = document.getElementById('repos-grid'), emptyCyber = document.getElementById('cyber-empty-state');
      if (!grid) return;
      const filtered = filter === 'all' ? repositories : repositories.filter((r) => r.category === filter);
      emptyCyber?.classList.toggle('hidden', filtered.length > 0);
      grid.innerHTML = filtered.map((p) => `
        <article class="bento-card rounded-3xl p-6 flex flex-col justify-between" data-cursor-text="INSPECT">
          <div class="card-sheen"></div>
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="font-mono-tech text-[10px] uppercase tracking-wider text-sky-400">${p.categoryLabel}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono-tech bg-white/[0.04] border border-white/10 text-zinc-400">${p.stars !== null ? '★ ' + p.stars + ' • ' : ''}${p.status}</span>
            </div>
            <h3 class="text-lg font-bold text-white">${p.name}</h3>
            <p class="text-xs text-zinc-400 mt-2 leading-relaxed">${p.desc}</p>
            <div class="flex flex-wrap gap-1.5 mt-4">${p.tech.map((t) => `<span class="px-2 py-0.5 rounded bg-black/40 border border-white/10 text-[10px] font-mono-tech text-zinc-300">${t}</span>`).join('')}</div>
          </div>
          <div class="flex items-center gap-2 mt-6 pt-4 border-t border-white/[0.07] relative z-10">
            <button type="button" class="open-case-btn px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-medium text-white" data-id="${p.id}" data-cursor-text="DETAILS">Details</button>
            <a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="flex-1 py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-center text-xs font-semibold text-white" data-cursor-text="REPO ↗">GitHub</a>
            ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="py-2 px-3 rounded-xl pro-cta text-center text-xs font-semibold" data-cursor-text="LIVE ↗">Live</a>` : ''}
          </div>
        </article>
      `).join('');
      document.querySelectorAll('.open-case-btn').forEach((b) => b.addEventListener('click', () => openCaseDrawer(b.getAttribute('data-id'))));
      bindInteractiveEffects();
    }

    function syncFilterCounts() {
      const labels = { all: 'All', cybersecurity: 'Cybersecurity', frontend: 'Frontend', web: 'Web Dev', ai: 'AI', android: 'Android', other: 'Other' };
      document.querySelectorAll('.proj-filter').forEach((btn) => {
        const key = btn.getAttribute('data-filter');
        const count = key === 'all' ? repositories.length : repositories.filter((r) => r.category === key).length;
        btn.textContent = `${labels[key] || key} (${count})`;
      });
    }
    syncFilterCounts();

    document.querySelectorAll('.proj-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.proj-filter').forEach((b) => { b.className = 'proj-filter px-3.5 py-1.5 rounded-xl text-xs font-medium text-zinc-400 hover:text-white transition'; });
        btn.className = 'proj-filter px-3.5 py-1.5 rounded-xl text-xs font-semibold pro-cta transition';
        renderProjects(btn.getAttribute('data-filter'));
      });
    });

    // Modals & Tool Radar
    const caseModal = document.getElementById('case-modal');
    function openCaseDrawer(id) {
      const p = repositories.find((r) => r.id === id);
      if (!p || !caseModal) return;
      document.getElementById('cm-cat').textContent = p.categoryLabel;
      document.getElementById('cm-title').textContent = p.name;
      document.getElementById('cm-desc').textContent = p.desc;
      document.getElementById('cm-repo-link').href = p.repo;
      document.getElementById('cm-tech').innerHTML = p.tech.map((t) => `<span class="px-3 py-1 rounded-full bg-white/10 text-xs font-mono-tech text-white">${t}</span>`).join('');
      const wrap = document.getElementById('cm-live-frame-wrap'), toggle = document.getElementById('cm-preview-toggle'), iframe = document.getElementById('cm-iframe');
      wrap.classList.add('hidden'); iframe.src = '';
      if (p.live) { toggle.classList.remove('hidden'); toggle.onclick = () => { const isH = wrap.classList.contains('hidden'); wrap.classList.toggle('hidden'); iframe.src = isH ? p.live : ''; }; }
      else toggle.classList.add('hidden');
      caseModal.classList.remove('hidden'); caseModal.classList.add('flex');
    }
    document.getElementById('cm-close')?.addEventListener('click', () => { document.getElementById('cm-iframe').src = ''; caseModal?.classList.add('hidden'); caseModal?.classList.remove('flex'); });

    document.querySelectorAll('.tool-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.tool-pill').forEach((p) => { p.className = 'tool-pill px-3 py-1.5 rounded-full text-xs font-mono-tech bg-white/[0.04] border border-white/10 text-zinc-400 hover:text-white transition'; });
        pill.className = 'tool-pill px-3 py-1.5 rounded-full text-xs font-mono-tech bg-white text-black font-semibold transition';
        document.getElementById('tool-radar-title').textContent = pill.getAttribute('data-tool');
        document.getElementById('tool-radar-desc').textContent = pill.getAttribute('data-desc');
      });
    });

    document.querySelectorAll('.lab-btn').forEach((btn) => btn.addEventListener('click', () => openLab(btn.getAttribute('data-lab'))));
    document.getElementById('lm-close')?.addEventListener('click', closeLab);
    document.getElementById('lm-contact')?.addEventListener('click', closeLab);
    const labFilters = document.getElementById('lab-filters');
    labFilters?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lab-filter]');
      if (!btn) return;
      labFilters.querySelectorAll('[data-lab-filter]').forEach((b) => {
        const on = b === btn;
        b.setAttribute('aria-pressed', String(on));
        b.className = on
          ? 'lab-filter px-3.5 py-1.5 rounded-xl text-xs font-semibold pro-cta transition'
          : 'lab-filter px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/[0.04] border border-white/10 text-zinc-400 hover:text-white transition';
      });
      renderIcssLabs(btn.getAttribute('data-lab-filter'));
    });
    // Lab stats are derived from the data so they can never drift out of sync
    (() => {
      const minutes = icssLabs.reduce((sum, l) => sum + (parseInt((l.level.match(/(\d+)m/) || [0, '0'])[1], 10) || 0), 0);
      const domains = new Set(icssLabs.map((l) => labDomainKey(l.cat))).size;
      const countEl = document.getElementById('lab-count'), hoursEl = document.getElementById('lab-hours'), domEl = document.getElementById('lab-domains');
      if (countEl) countEl.textContent = String(icssLabs.length);
      if (hoursEl) hoursEl.textContent = String(Math.round(minutes / 60));
      if (domEl) domEl.textContent = String(domains);
      const allBtn = document.querySelector('[data-lab-filter="all"]');
      if (allBtn) allBtn.textContent = `All (${icssLabs.length})`;
    })();

    // ---------------------------------------------------------
    // SCULPTED 3D WAVE MESH + ROTATING TORUS-KNOT + STARFIELD
    // ---------------------------------------------------------
    let threeScene, threeCamera, threeRenderer, starPoints, waveMesh, torusKnot;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, nx: 0, ny: 0 };

    function initSpace() {
      const canvas = document.getElementById('space-canvas');
      if (!window.THREE || !canvas) return;
      threeScene = new THREE.Scene();
      threeCamera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 2500);
      threeCamera.position.z = 460;
      threeRenderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
      threeRenderer.setSize(window.innerWidth, window.innerHeight);
      threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const starGeo = new THREE.BufferGeometry();
      const starCount = 4500;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        starPos[i * 3] = (Math.random() - 0.5) * 1800;
        starPos[i * 3 + 1] = (Math.random() - 0.5) * 1400;
        starPos[i * 3 + 2] = (Math.random() - 0.5) * 2000;
      }
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      starPoints = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 1.6, transparent: true, opacity: 0.55, color: 0xE2E8F0 }));
      threeScene.add(starPoints);

      const planeGeo = new THREE.PlaneGeometry(1400, 900, 44, 28);
      waveMesh = new THREE.Mesh(planeGeo, new THREE.MeshBasicMaterial({ color: themeColors[state.theme].c1, wireframe: true, transparent: true, opacity: 0.08 }));
      waveMesh.rotation.x = -Math.PI / 2.6;
      waveMesh.position.y = -180;
      threeScene.add(waveMesh);

      const knotGeo = new THREE.TorusKnotGeometry(115, 32, 96, 14);
      torusKnot = new THREE.Mesh(knotGeo, new THREE.MeshBasicMaterial({ color: themeColors[state.theme].c2, wireframe: true, transparent: true, opacity: 0.11 }));
      torusKnot.position.set(140, 20, -60);
      threeScene.add(torusKnot);

      window.addEventListener('resize', () => {
        if (!threeCamera || !threeRenderer) return;
        threeCamera.aspect = window.innerWidth / window.innerHeight;
        threeCamera.updateProjectionMatrix();
        threeRenderer.setSize(window.innerWidth, window.innerHeight);
      });
    }

    // Axevia 4-Mode Portrait
    let axeviaMode = 'photo';
    const axCanvas = document.getElementById('axevia-portrait-canvas'), axCtx = axCanvas ? axCanvas.getContext('2d') : null;
    const axParticles = [], axMouse = { x: -999, y: -999, active: false };
    const globeWords = ['CYBERSECURITY', 'FORENSICS', 'KALI LINUX', 'NMAP', 'WIRESHARK', 'BURP SUITE', 'OSINT', 'HTML5', 'CSS3', 'JAVASCRIPT', 'PYTHON', 'LINUX', 'TRYHACKME', 'METASPLOIT'];
    let globeAngle = 0;

    function initAxeviaPortrait() {
      const img = document.getElementById('pritam-source-img');
      if (!img || !axCanvas || !axCtx) return;
      const sample = () => {
        const off = document.createElement('canvas'), size = 320;
        off.width = size; off.height = size;
        const octx = off.getContext('2d'); octx.drawImage(img, 0, 0, size, size);
        const data = octx.getImageData(0, 0, size, size).data;
        axParticles.length = 0;
        for (let y = 0; y < size; y += 3) {
          for (let x = 0; x < size; x += 3) {
            const dx = x - size / 2, dy = y - size / 2;
            if (dx * dx + dy * dy > (size * 0.46) ** 2) continue;
            const i = (y * size + x) * 4, r = data[i], g = data[i + 1], b = data[i + 2];
            if ((r + g + b) / 3 > 228) continue;
            axParticles.push({ ox: x, oy: y, x: x + (Math.random() - 0.5) * 120, y: y + (Math.random() - 0.5) * 120, vx: 0, vy: 0, color: `rgb(${Math.min(255, r + 15)}, ${Math.min(255, g + 25)}, ${Math.min(255, b + 40)})` });
          }
        }
      };
      if (img.complete && img.naturalWidth > 0) sample(); else img.addEventListener('load', sample);
      axCanvas.addEventListener('mousemove', (e) => { const r = axCanvas.getBoundingClientRect(); axMouse.x = ((e.clientX - r.left) / r.width) * axCanvas.width; axMouse.y = ((e.clientY - r.top) / r.height) * axCanvas.height; axMouse.active = true; });
      axCanvas.addEventListener('mouseleave', () => { axMouse.active = false; });
    }

    function renderAxeviaPortrait(time) {
      if (!axCtx || !axCanvas || axeviaMode === 'photo' || axeviaMode === 'crt') return;
      const w = axCanvas.width, h = axCanvas.height;
      axCtx.clearRect(0, 0, w, h);
      if (axeviaMode === 'globe') {
        globeAngle += 0.012; const cx = w / 2, cy = h / 2, rad = 112;
        globeWords.forEach((word, idx) => {
          const phi = Math.acos(-1 + (2 * idx) / globeWords.length), theta = Math.sqrt(globeWords.length * Math.PI) * phi + globeAngle;
          const x3d = rad * Math.cos(theta) * Math.sin(phi), y3d = rad * Math.cos(phi), z3d = rad * Math.sin(theta) * Math.sin(phi);
          const scale = (z3d + rad * 1.8) / (rad * 2.8);
          axCtx.font = `${Math.round(9 + scale * 6)}px "JetBrains Mono", monospace`;
          axCtx.fillStyle = z3d > 0 ? `rgba(255,255,255,${0.4 + scale * 0.6})` : `rgba(56,189,248,${0.2 + scale * 0.35})`;
          axCtx.textAlign = 'center'; axCtx.fillText(word, cx + x3d, cy + y3d);
        });
        return;
      }
      const breathe = axeviaMode === 'orbit' ? (Math.sin(time * 0.0018) * 0.5 + 0.5) * 30 : 0;
      for (let i = 0; i < axParticles.length; i++) {
        const p = axParticles[i];
        let tx = p.ox, ty = p.oy;
        if (breathe > 0) { const a = Math.atan2(p.oy - h / 2, p.ox - w / 2); tx += Math.cos(a + time * 0.001) * breathe; ty += Math.sin(a + time * 0.001) * breathe; }
        if (axMouse.active) {
          const dx = p.x - axMouse.x, dy = p.y - axMouse.y, dist = Math.hypot(dx, dy);
          if (dist < 58 && dist > 0.1) { const f = (58 - dist) / 58; p.vx += (dx / dist) * f * 4.5; p.vy += (dy / dist) * f * 4.5; }
        }
        p.vx += (tx - p.x) * 0.085; p.vy += (ty - p.y) * 0.085; p.vx *= 0.82; p.vy *= 0.82; p.x += p.vx; p.y += p.vy;
        axCtx.fillStyle = p.color; axCtx.fillRect(p.x, p.y, 1.9, 1.9);
      }
    }

    document.querySelectorAll('.hero-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        axeviaMode = btn.getAttribute('data-mode');
        document.querySelectorAll('.hero-mode-btn').forEach((b) => { b.className = 'hero-mode-btn px-3 py-1 rounded-full text-[10px] font-mono-tech uppercase text-zinc-400 hover:text-white transition'; });
        btn.className = 'hero-mode-btn px-3 py-1 rounded-full text-[10px] font-mono-tech uppercase pro-cta font-semibold transition';
        const crt = document.getElementById('axevia-crt-wrap');
        const scan = document.getElementById('crt-scan-overlay');
        const imgEl = document.getElementById('pritam-source-img');
        if (axeviaMode === 'photo') {
          axCanvas?.classList.add('hidden'); crt?.classList.remove('hidden'); scan?.classList.add('hidden'); imgEl?.classList.remove('crt-glitch-img');
        } else if (axeviaMode === 'crt') {
          axCanvas?.classList.add('hidden'); crt?.classList.remove('hidden'); scan?.classList.remove('hidden'); imgEl?.classList.add('crt-glitch-img');
        } else {
          axCanvas?.classList.remove('hidden'); crt?.classList.add('hidden');
        }
      });
    });

    // Constellations & Cursor
    const cCanvas = document.getElementById('constellation-canvas'), cCtx = cCanvas ? cCanvas.getContext('2d') : null, nodes = [];
    function initConstellations() {
      if (!cCanvas) return;
      cCanvas.width = window.innerWidth; cCanvas.height = window.innerHeight; nodes.length = 0;
      const count = Math.min(55, Math.floor((window.innerWidth * window.innerHeight) / 26000));
      for (let i = 0; i < count; i++) nodes.push({ x: Math.random() * cCanvas.width, y: Math.random() * cCanvas.height, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 });
    }
    window.addEventListener('resize', initConstellations);

    const cursorDot = document.getElementById('cursor-dot'), cursorHalo = document.getElementById('cursor-halo'), cursorLabel = document.getElementById('cursor-label'), cursorSpotlight = document.getElementById('cursor-spotlight');
    let haloX = mouse.x, haloY = mouse.y;
    if (window.matchMedia('(pointer: fine)').matches) document.body.classList.add('custom-cursor-active');

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.nx = (e.clientX / window.innerWidth) * 2 - 1; mouse.ny = -(e.clientY / window.innerHeight) * 2 + 1;
      if (cursorDot) { cursorDot.style.opacity = '1'; cursorDot.style.left = e.clientX + 'px'; cursorDot.style.top = e.clientY + 'px'; }
      spawnCursorSpark(e.clientX, e.clientY);
      if (cursorHalo) cursorHalo.style.opacity = '1';
      if (cursorSpotlight) { cursorSpotlight.style.opacity = '0.45'; cursorSpotlight.style.left = e.clientX + 'px'; cursorSpotlight.style.top = e.clientY + 'px'; }
    });

    function bindInteractiveEffects() {
      document.querySelectorAll('[data-cursor-text]').forEach((el) => {
        if (el.dataset.cursorBound) return; el.dataset.cursorBound = '1';
        el.addEventListener('mouseenter', () => {
          const text = el.getAttribute('data-cursor-text');
          if (cursorHalo && cursorLabel && text) { cursorLabel.textContent = text; cursorHalo.classList.add('is-growing'); if (cursorDot) cursorDot.style.transform = 'translate(-50%, -50%) scale(0)'; }
        });
        el.addEventListener('mouseleave', () => { if (cursorHalo) cursorHalo.classList.remove('is-growing'); if (cursorDot) cursorDot.style.transform = 'translate(-50%, -50%) scale(1)'; });
      });
      document.querySelectorAll('.bento-card').forEach((card) => {
        if (card.dataset.tiltBound) return; card.dataset.tiltBound = '1';
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
          card.style.setProperty('--mx', `${x}px`); card.style.setProperty('--my', `${y}px`);
          card.style.transform = `perspective(1000px) rotateX(${((y / r.height) - 0.5) * -5}deg) rotateY(${((x / r.width) - 0.5) * 5}deg)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'; });
      });
    }

    // Audio
    let audioCtx = null, droneGain = null;
    document.getElementById('audio-toggle-top')?.addEventListener('click', () => {
      state.audioOn = !state.audioOn;
      if (state.audioOn) {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext; audioCtx = new AC();
          droneGain = audioCtx.createGain(); droneGain.gain.value = 0.001; droneGain.connect(audioCtx.destination);
          [55, 82.41, 110].forEach((freq, idx) => { const o = audioCtx.createOscillator(); o.type = 'sine'; o.frequency.value = freq; const g = audioCtx.createGain(); g.gain.value = 0.03 / (idx + 1); o.connect(g); g.connect(droneGain); o.start(); });
        }
        if (audioCtx.state === 'suspended') audioCtx.resume();
        droneGain.gain.setTargetAtTime(0.5, audioCtx.currentTime, 0.4);
        showToast('Ambient Sound: ON');
      } else { if (droneGain && audioCtx) droneGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.35); showToast('Ambient Sound: OFF'); }
      const icon = document.getElementById('audio-icon-top');
      if (icon) icon.setAttribute('data-lucide', state.audioOn ? 'volume-2' : 'volume-x');
      if (window.lucide) lucide.createIcons();
    });

    // Themes & HUD
    function setTheme(theme) {
      if (!themeColors[theme]) return;
      state.theme = theme; document.body.setAttribute('data-theme', theme); store.set('pp-theme', theme);
      if (waveMesh) waveMesh.material.color.setHex(themeColors[theme].c1);
      if (torusKnot) torusKnot.material.color.setHex(themeColors[theme].c2);
      document.querySelectorAll('.theme-pill').forEach((p) => { const a = p.getAttribute('data-theme-set') === theme; p.classList.toggle('ring-2', a); p.classList.toggle('ring-white', a); p.classList.toggle('opacity-60', !a); });
    }
    document.querySelectorAll('.theme-pill').forEach((p) => p.addEventListener('click', () => setTheme(p.getAttribute('data-theme-set'))));
    document.getElementById('hud-warp-btn')?.addEventListener('click', () => { state.warp = !state.warp; showToast(state.warp ? 'Warp Speed: ON' : 'Normal Speed'); });
    document.getElementById('hud-constellation-btn')?.addEventListener('click', () => { state.constellations = !state.constellations; });

    // Comet-Ribbon + Spark Particle Cursor Trail
    const ctCanvas = document.getElementById('cursor-trail-canvas');
    const ctCtx = ctCanvas ? ctCanvas.getContext('2d') : null;
    const trailPts = [], cursorSparks = [];
    function resizeTrail() { if (ctCanvas) { ctCanvas.width = window.innerWidth; ctCanvas.height = window.innerHeight; } }
    window.addEventListener('resize', resizeTrail); resizeTrail();

    function spawnCursorSpark(x, y) {
      trailPts.push({ x, y, life: 1 });
      if (trailPts.length > 22) trailPts.shift();
      if (Math.random() < 0.45) {
        cursorSparks.push({ x, y, vx: (Math.random() - 0.5) * 1.8, vy: (Math.random() - 0.5) * 1.8, life: 1, r: Math.random() * 1.8 + 0.6 });
        if (cursorSparks.length > 35) cursorSparks.shift();
      }
    }

    function renderCursorTrail() {
      if (!ctCtx || !ctCanvas) return;
      ctCtx.clearRect(0, 0, ctCanvas.width, ctCanvas.height);
      const rgb = themeColors[state.theme].line;
      if (trailPts.length > 2) {
        for (let i = 1; i < trailPts.length; i++) {
          const p0 = trailPts[i - 1], p1 = trailPts[i];
          p0.life -= 0.045;
          if (p0.life <= 0) continue;
          ctCtx.strokeStyle = `rgba(${rgb}, ${p0.life * 0.55})`;
          ctCtx.lineWidth = p0.life * 3.5;
          ctCtx.lineCap = 'round';
          ctCtx.beginPath(); ctCtx.moveTo(p0.x, p0.y); ctCtx.lineTo(p1.x, p1.y); ctCtx.stroke();
        }
      }
      for (let i = cursorSparks.length - 1; i >= 0; i--) {
        const sp = cursorSparks[i];
        sp.x += sp.vx; sp.y += sp.vy; sp.life -= 0.035;
        if (sp.life <= 0) { cursorSparks.splice(i, 1); continue; }
        ctCtx.fillStyle = `rgba(255, 255, 255, ${sp.life * 0.75})`;
        ctCtx.beginPath(); ctCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2); ctCtx.fill();
      }
    }

    function animate(now) {
      renderCursorTrail();
      requestAnimationFrame(animate);
      const t = (now || performance.now()) * 0.001;
      renderAxeviaPortrait(now || performance.now());

      haloX += (mouse.x - haloX) * 0.16; haloY += (mouse.y - haloY) * 0.16;
      if (cursorHalo) { cursorHalo.style.left = haloX + 'px'; cursorHalo.style.top = haloY + 'px'; }

      state.scrollVel *= 0.9;
      if (threeRenderer && threeScene && threeCamera) {
        if (starPoints) starPoints.rotation.y += state.warp ? 0.008 : 0.00025;
        if (torusKnot) { torusKnot.rotation.x += 0.0018; torusKnot.rotation.y += 0.0025 + Math.abs(state.scrollVel) * 0.0002; }
        if (waveMesh && waveMesh.geometry.attributes.position) {
          const pos = waveMesh.geometry.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i), y = pos.getY(i);
            pos.setZ(i, Math.sin(x * 0.008 + t) * 28 + Math.cos(y * 0.01 + t * 0.8) * 24);
          }
          pos.needsUpdate = true;
        }
        threeCamera.position.z += ((460 - state.scrollPct * 520) - threeCamera.position.z) * 0.06;
        threeCamera.position.x += (mouse.nx * 28 - threeCamera.position.x) * 0.04;
        threeCamera.position.y += (mouse.ny * 18 - threeCamera.position.y) * 0.04;
        threeCamera.lookAt(0, 0, threeCamera.position.z - 460);
        threeRenderer.render(threeScene, threeCamera);
      }

      if (cCtx && cCanvas) {
        cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
        if (state.constellations) {
          const rgb = themeColors[state.theme].line;
          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i]; n.x += n.vx; n.y += n.vy;
            if (n.x < 0) n.x = cCanvas.width; if (n.x > cCanvas.width) n.x = 0;
            if (n.y < 0) n.y = cCanvas.height; if (n.y > cCanvas.height) n.y = 0;
            const d = Math.hypot(mouse.x - n.x, mouse.y - n.y);
            if (d < 165) { cCtx.strokeStyle = `rgba(${rgb}, ${(1 - d / 165) * 0.35})`; cCtx.lineWidth = 1; cCtx.beginPath(); cCtx.moveTo(n.x, n.y); cCtx.lineTo(mouse.x, mouse.y); cCtx.stroke(); }
          }
        }
      }
    }

    const chapterObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id, label = entry.target.getAttribute('data-chapter'), badge = document.getElementById('nav-chapter-badge');
          if (badge && label) badge.textContent = label;
          document.querySelectorAll('.waypoint-item').forEach((w) => w.classList.toggle('is-active', w.getAttribute('data-section') === id));
        }
      });
    }, { threshold: 0.35 });
    document.querySelectorAll('.journey-section').forEach((sec) => chapterObs.observe(sec));

    window.addEventListener('scroll', () => {
      const sy = window.scrollY; state.scrollVel = sy - state.lastScrollY; state.lastScrollY = sy;
      const h = document.documentElement.scrollHeight - window.innerHeight; state.scrollPct = h > 0 ? sy / h : 0;
      const bar = document.getElementById('scroll-progress'); if (bar) bar.style.width = `${state.scrollPct * 100}%`;
      const tl = document.getElementById('timeline-wrap'), beam = document.getElementById('timeline-beam');
      if (tl && beam) { const r = tl.getBoundingClientRect(); beam.style.height = `${Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height)) * 100}%`; }
    }, { passive: true });

    const obs = new IntersectionObserver((entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-visible'); }); }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      const menu = document.getElementById('mobile-menu');
      const isHidden = menu?.classList.toggle('hidden');
      document.getElementById('mobile-menu-btn')?.setAttribute('aria-expanded', String(!isHidden));
    });
    document.querySelectorAll('.mobile-link').forEach((l) => l.addEventListener('click', () => document.getElementById('mobile-menu')?.classList.add('hidden')));

    // Dual-OS Interactive Terminal (Kali Linux <-> Windows CMD, 26+ commands each)
    const termModal = document.getElementById('terminal-modal');
    const termWin = document.getElementById('terminal-window');
    const termOut = document.getElementById('terminal-output');
    const termIn = document.getElementById('terminal-input');
    const termPrompt = document.getElementById('term-prompt');
    const termTitle = document.getElementById('term-title');
    let termOS = 'kali';
    const cmdHistory = [];
    let histIdx = -1;

    const kaliCmdList = ['help', 'whoami', 'id', 'uname -a', 'pwd', 'ls', 'ls -la', 'cat resume.txt', 'cat flag.txt', 'cat about.txt', 'cat education.txt', 'cat labs.txt', 'labs', 'skills', 'tools', 'projects', 'nmap --info', 'wireshark --info', 'hydra --info', 'burpsuite --info', 'hash', 'open', 'matrix', 'theme', 'date', 'neofetch', 'history', 'clear', 'exit'];
    const winCmdList = ['help', 'whoami', 'ver', 'systeminfo', 'cd', 'dir', 'type resume.txt', 'type flag.txt', 'type about.txt', 'type education.txt', 'type labs.txt', 'labs', 'skills', 'tools', 'projects', 'ipconfig', 'netstat', 'ping localhost', 'tasklist', 'hash', 'start', 'matrix', 'color', 'date', 'time', 'cls', 'exit'];

    function printTerm(html) {
      if (!termOut) return;
      const d = document.createElement('div');
      d.innerHTML = html;
      termOut.appendChild(d);
      termOut.scrollTop = termOut.scrollHeight;
    }

    function setTermOS(os) {
      termOS = os;
      const kBtn = document.getElementById('os-kali-btn');
      const wBtn = document.getElementById('os-cmd-btn');
      const chipSys = document.getElementById('chip-sys');
      if (os === 'kali') {
        if (termTitle) { termTitle.textContent = 'Kali Linux // pritam@kali'; termTitle.className = 'ml-2 text-xs text-sky-400 font-semibold'; }
        if (termPrompt) { termPrompt.textContent = 'pritam@kali:~$'; termPrompt.className = 'text-sky-400 text-xs shrink-0'; }
        if (kBtn) kBtn.className = 'px-2.5 py-0.5 rounded-full text-[10px] pro-cta font-semibold transition';
        if (wBtn) wBtn.className = 'px-2.5 py-0.5 rounded-full text-[10px] text-zinc-400 hover:text-white transition';
        if (chipSys) { chipSys.textContent = 'neofetch'; chipSys.setAttribute('data-cmd', 'neofetch'); }
        termOut.innerHTML = '<div class="text-sky-400">Kali GNU/Linux Rolling — Pritam Patel Cyber Shell</div><div class="text-zinc-500">29 commands ready. Type <span class="text-white">help</span> or press <span class="text-white">Tab</span> to autocomplete.</div>';
      } else {
        if (termTitle) { termTitle.textContent = 'Windows Command Prompt // cmd.exe'; termTitle.className = 'ml-2 text-xs text-zinc-200 font-semibold'; }
        if (termPrompt) { termPrompt.textContent = 'C:\\Users\\Pritam>'; termPrompt.className = 'text-zinc-300 text-xs shrink-0'; }
        if (wBtn) wBtn.className = 'px-2.5 py-0.5 rounded-full text-[10px] pro-cta font-semibold transition';
        if (kBtn) kBtn.className = 'px-2.5 py-0.5 rounded-full text-[10px] text-zinc-400 hover:text-white transition';
        if (chipSys) { chipSys.textContent = 'systeminfo'; chipSys.setAttribute('data-cmd', 'systeminfo'); }
        termOut.innerHTML = '<div class="text-zinc-200">Microsoft Windows [Version 10.0.22631.4460]</div><div class="text-zinc-500">27 commands ready. Type <span class="text-white">help</span> or click a Quick chip above.</div>';
      }
      termIn?.focus();
    }

    document.getElementById('os-kali-btn')?.addEventListener('click', () => setTermOS('kali'));
    document.getElementById('os-cmd-btn')?.addEventListener('click', () => setTermOS('cmd'));

    document.getElementById('terminal-toggle-btn')?.addEventListener('click', () => {
      termModal?.classList.remove('hidden'); termModal?.classList.add('flex');
      if (!termOut.innerHTML.trim()) setTermOS(termOS);
      termIn?.focus();
    });
    document.getElementById('terminal-close')?.addEventListener('click', () => {
      termModal?.classList.add('hidden'); termModal?.classList.remove('flex');
    });
    document.getElementById('terminal-max')?.addEventListener('click', () => {
      termWin?.classList.toggle('max-w-3xl');
      termWin?.classList.toggle('max-w-6xl');
      termOut?.classList.toggle('h-72');
      termOut?.classList.toggle('h-[65vh]');
    });

    // Draggable Terminal Window
    (function makeDraggable() {
      const bar = document.getElementById('terminal-drag-bar');
      if (!bar || !termWin) return;
      let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
      bar.addEventListener('mousedown', (e) => {
        if (e.target.tagName === 'BUTTON') return;
        dragging = true; sx = e.clientX - ox; sy = e.clientY - oy;
      });
      window.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        ox = e.clientX - sx; oy = e.clientY - sy;
        termWin.style.transform = `translate3d(${ox}px, ${oy}px, 0)`;
      });
      window.addEventListener('mouseup', () => { dragging = false; });
    })();

    async function runShellCommand(raw) {
      const cmdLine = raw.trim();
      if (!cmdLine) return;
      cmdHistory.unshift(cmdLine); histIdx = -1;
      const parts = cmdLine.split(/\s+/);
      const base = parts[0].toLowerCase();
      const full = cmdLine.toLowerCase();
      const arg = parts.slice(1).join(' ');
      const promptStr = termOS === 'kali' ? 'pritam@kali:~$' : 'C:\\Users\\Pritam>';
      printTerm(`<span class="${termOS === 'kali' ? 'text-sky-400' : 'text-zinc-300'}">${promptStr}</span> <span class="text-white">${escapeHtml(cmdLine)}</span>`);

      if (full === 'clear' || full === 'cls') { termOut.innerHTML = ''; return; }
      if (full === 'exit') { termModal?.classList.add('hidden'); termModal?.classList.remove('flex'); return; }
      if (full === 'matrix') { toggleMatrixRain(); printTerm('<span class="text-emerald-400">4-Way Matrix overlay toggled.</span>'); return; }

      if (base === 'hash') {
        const text = arg || 'PritamPatel';
        try {
          const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
          const hex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
          printTerm(`<span class="text-sky-300">SHA-256("${escapeHtml(text)}") = ${hex}</span>`);
        } catch (_) { printTerm('<span class="text-zinc-400">Web Crypto unavailable.</span>'); }
        return;
      }

      if (base === 'theme' || base === 'color') {
        const tName = arg.toLowerCase();
        if (themeColors[tName]) { setTheme(tName); printTerm(`<span class="text-emerald-400">Theme switched to ${tName}.</span>`); }
        else printTerm('<span class="text-zinc-400">Themes: obsidian | amethyst | gold | emerald | crimson | titanium</span>');
        return;
      }

      if (base === 'open' || base === 'start') {
        const match = repositories.find((r) => r.name.toLowerCase().includes(arg.toLowerCase()) || r.id.toLowerCase().includes(arg.toLowerCase()));
        if (match) { window.open(match.repo, '_blank', 'noopener'); printTerm(`<span class="text-emerald-400">Opening ${match.repo}...</span>`); }
        else printTerm('<span class="text-zinc-400">Usage: open &lt;repo&gt; (e.g. open uno, open jarvis, open nokia)</span>');
        return;
      }

      const shared = {
        labs: '<span class="text-emerald-400">12 Completed ICSS Labs:</span> Hydra Brute Force, Linux PrivEsc, Metasploitable 2, MySQL Enum, WordPress Pentesting, SMTP Enum, Web Enum, SMB Enum, FTP Enum, Linux Permissions, Linux CLI, Storefront Takeover.',
        skills: 'Cybersecurity (Beginner): Networking, Ethical Hacking, Pentesting, Digital Forensics, OSINT, Web Security, Linux, Malware Basics | Frontend: HTML5, CSS3, JavaScript | Dev: Python, Kotlin (learning).',
        tools: 'Kali Linux • Nmap • Wireshark • Burp Suite • Metasploit • TryHackMe • Hydra • Linux Terminal',
        projects: repositories.map((r, i) => `${String(i+1).padStart(2,'0')}. <span class="text-white">${r.name}</span> (${r.categoryLabel})`).join('<br/>'),
        date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'
      };

      const kaliMap = {
        help: `<span class="text-sky-400">Kali Linux Commands (29):</span><br/>${kaliCmdList.join(' • ')}`,
        whoami: 'pritam (BCA Student @ Manipal University Jaipur | Cybersecurity @ ICSS, Beginner)',
        id: 'uid=1000(pritam) gid=1000(cyber-learner) groups=1000(delhi),27(icss-labs)',
        'uname -a': 'Linux kali-pritam 6.8.11-amd64 #1 SMP PREEMPT_DYNAMIC Kali x86_64 GNU/Linux',
        pwd: '/home/pritam/portfolio',
        ls: 'about.txt  education.txt  flag.txt  labs.txt  projects/  resume.txt',
        'ls -la': 'drwxr-xr-x pritam projects/<br/>-rw-r--r-- pritam resume.txt<br/>-rw-r--r-- pritam labs.txt<br/>-r-------- pritam flag.txt',
        'cat about.txt': 'Pritam Patel — Delhi, India. Open to Cybersecurity, Digital Forensics, Frontend & Software internships.',
        'cat education.txt': 'BCA 1st Sem (Manipal Univ Jaipur, Pursuing) | Cybersecurity (ICSS, Pursuing) | Junior Software Dev (Pursuing) | 12th CBSE 78% (2026) | FEA (Nov 2025) | 10th CBSE 64% (2024).',
        'cat resume.txt': 'Email: infopritamable@gmail.com | GitHub: github.com/spritampatel99-max | LinkedIn: linkedin.com/in/pritam-patel-866274440',
        'cat labs.txt': shared.labs,
        'cat flag.txt': '<span class="text-emerald-400">CTF{pritam_aurora_2026_inspector}</span> — Nice recon!',
        'nmap --info': 'Nmap (Network Mapper) — Explored in ICSS labs for host discovery & port/service enumeration (-sV, -sC).',
        'wireshark --info': 'Wireshark — Explored for packet capture analysis, TCP handshakes, DNS, and HTTP traffic inspection.',
        'hydra --info': 'THC-Hydra — Completed ICSS lab on FTP, SSH, HTTP Basic Auth & POST form credential testing.',
        'burpsuite --info': 'Burp Suite — Explored for HTTP request/response interception and web security basics.',
        neofetch: `<span class="text-sky-400">pritam@kali</span><br/>OS: Kali GNU/Linux Rolling<br/>Host: Delhi, India<br/>Education: BCA 1st Sem (MUJ) + ICSS<br/>Completed Labs: 12 / 12 Cyber Range<br/>GitHub Repos: 9 Public`,
        history: cmdHistory.slice(0, 10).map((c, i) => `${i+1}  ${c}`).join('<br/>')
      };

      const cmdMap = {
        help: `<span class="text-sky-300">Windows CMD Commands (27):</span><br/>${winCmdList.join(' • ')}`,
        whoami: 'desktop-pritam\\pritam_patel (Aspiring Cybersecurity & Digital Forensics Professional)',
        ver: 'Microsoft Windows [Version 10.0.22631.4460]',
        systeminfo: 'Host Name: PRITAM-WORKSTATION<br/>Location: Delhi, India<br/>Role: BCA Student (MUJ) | ICSS Cyber Learner<br/>Completed Labs: 12<br/>Public Repos: 9',
        cd: 'C:\\Users\\Pritam\\Portfolio',
        dir: 'Directory of C:\\Users\\Pritam\\Portfolio<br/>&lt;DIR&gt; projects<br/>resume.txt<br/>labs.txt<br/>education.txt<br/>about.txt<br/>flag.txt',
        'type about.txt': kaliMap['cat about.txt'],
        'type education.txt': kaliMap['cat education.txt'],
        'type resume.txt': kaliMap['cat resume.txt'],
        'type labs.txt': shared.labs,
        'type flag.txt': kaliMap['cat flag.txt'],
        ipconfig: 'Ethernet adapter Portfolio-Net:<br/>   IPv4 Address. . . : 127.0.0.1 (Local Showcase)<br/>   Location . . . . . : Delhi, India',
        netstat: 'Active Connections:<br/>  TCP  127.0.0.1:443   github.com/spritampatel99-max   ESTABLISHED<br/>  TCP  127.0.0.1:443   uno-arena-g0gj.onrender.com   ESTABLISHED',
        'ping localhost': 'Pinging pritam-portfolio [127.0.0.1] with 32 bytes of data: Reply time&lt;1ms TTL=128',
        tasklist: 'three.min.js (60 FPS) | gsap.min.js | matrix-4way.exe | axevia-portrait.dll',
        time: new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'
      };

      const out = shared[full] || (termOS === 'kali' ? kaliMap[full] : cmdMap[full]);
      printTerm(`<div class="text-zinc-400 pl-2">${out || `Command not recognized: "${escapeHtml(cmdLine)}". Type <span class="text-white">help</span>.`}</div>`);
    }

    document.querySelectorAll('.term-chip').forEach((chip) => {
      chip.addEventListener('click', () => runShellCommand(chip.getAttribute('data-cmd')));
    });

    termIn?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (histIdx < cmdHistory.length - 1) { histIdx++; termIn.value = cmdHistory[histIdx]; }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (histIdx > 0) { histIdx--; termIn.value = cmdHistory[histIdx]; } else { histIdx = -1; termIn.value = ''; }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        const val = termIn.value.trim().toLowerCase();
        if (!val) return;
        const list = termOS === 'kali' ? kaliCmdList : winCmdList;
        const match = list.find((c) => c.startsWith(val));
        if (match) termIn.value = match;
      }
    });

    document.getElementById('terminal-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = termIn?.value || '';
      termIn.value = '';
      runShellCommand(val);
    });

    // PDF Resume
    document.getElementById('download-pdf-btn')?.addEventListener('click', () => {
      if (!window.jspdf || !window.jspdf.jsPDF) { window.print(); return; }
      const { jsPDF } = window.jspdf; const doc = new jsPDF({ unit: 'pt', format: 'a4' });
      let y = 48; const left = 48, width = 500;
      const addH = (t) => { y += 14; doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.text(t, left, y); y += 6; doc.line(left, y, left + width, y); y += 14; };
      const addB = (t) => { doc.setFont('helvetica', 'normal'); doc.setFontSize(10); const l = doc.splitTextToSize(t, width); doc.text(l, left, y); y += l.length * 13 + 4; };
      doc.setFont('helvetica', 'bold'); doc.setFontSize(18); doc.text('PRITAM PATEL', left, y); y += 16;
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text('Aspiring Cybersecurity & Digital Forensics Professional | BCA Student | Frontend Developer', left, y); y += 14;
      doc.text('Delhi, India | infopritamable@gmail.com | github.com/spritampatel99-max', left, y);
      addH('CAREER OBJECTIVE'); addB('First-semester BCA student at Manipal University Jaipur and Cybersecurity & Digital Forensics learner at ICSS. Developing foundational skills in networking, ethical hacking, digital forensics, and frontend development (HTML5, CSS3, JavaScript).');
      addH('EDUCATION & CERTIFICATIONS'); addB('• Cybersecurity & Digital Forensics — ICSS (Currently Pursuing)'); addB('• BCA (1st Semester) — Manipal University Jaipur (Currently Pursuing)'); addB('• Junior Software Developer — World Class Skill Center, Sun Foundation (Currently Pursuing)'); addB('• Class 12 CBSE (78%, 2026) | FEA Certification (Nov 2025) | Class 10 CBSE (64%, 2024)');
      addH('TECHNICAL LEARNING & TOOLS'); addB('Cybersecurity (Beginner): Networking, Ethical Hacking, Pentesting, Digital Forensics, OSINT, Web Security, Linux, Malware Analysis. Tools: Kali Linux, Nmap, Wireshark, Burp Suite, Metasploit, TryHackMe.'); addB('Frontend & Dev: HTML5, CSS3, JavaScript, Python (Flask/Django prototypes), Kotlin (early learning).');
      addH('ICSS CYBER RANGE — 12 COMPLETED LABS');
      addB('Hydra Online Brute Force, Linux Privilege Escalation, Metasploitable 2 (Ports to Root), MySQL/WordPress/SMTP/Web/SMB/FTP Enumeration, Linux Foundations (Command Line & Permissions), Storefront Takeover.');
      doc.save('Pritam_Patel_Resume.pdf'); showToast('Downloaded Pritam_Patel_Resume.pdf');
    });

    document.getElementById('copy-email-btn')?.addEventListener('click', async () => {
      const email = 'infopritamable@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(email);
        else {
          const tmp = document.createElement('textarea');
          tmp.value = email; tmp.setAttribute('readonly', ''); tmp.style.position = 'fixed'; tmp.style.opacity = '0';
          document.body.appendChild(tmp); tmp.select(); document.execCommand('copy'); tmp.remove();
        }
        showToast('Copied ' + email);
      } catch (_) { showToast('Copy failed — email: ' + email); }
    });
    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('cf-status');
      const say = (msg, ok = false) => { if (status) { status.textContent = msg; status.className = 'text-[11px] font-mono-tech ' + (ok ? 'text-emerald-400' : 'text-rose-400'); } showToast(msg); };
      const name = (document.getElementById('cf-name')?.value || '').trim();
      const email = (document.getElementById('cf-email')?.value || '').trim();
      const msg = (document.getElementById('cf-msg')?.value || '').trim();
      const captcha = (document.getElementById('cf-captcha')?.value || '').trim();
      if (document.querySelector('#contact-form input[name="_gotcha"]')?.value) { say('Spam detected — message blocked.'); return; }
      if (name.length < 2) { say('Please enter your name.'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('Please enter a valid email address.'); return; }
      if (msg.length < 10) { say('Please write at least 10 characters.'); return; }
      if (captcha !== '7') { say('Spam check failed — the answer is 7.'); return; }
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${msg}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:infopritamable@gmail.com?subject=${subject}&body=${body}`;
      say('Opening your email app — message ready to send.', true);
    });

    const yearEl = document.getElementById('copyright-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // #99 Console Art Signature for Recruiters
    console.log('%c PRITAM PATEL // CYBERSECURITY & FRONTEND ', 'background:#030305;color:#38bdf8;font-size:14px;font-weight:bold;padding:6px 12px;border:1px solid #38bdf8;');
    console.log('%c Inspecting the DOM? Flag: CTF{pritam_aurora_2026_inspector} | Contact: infopritamable@gmail.com ', 'color:#a1a1aa;font-size:11px;');

    // #92 Dynamic Tab Title & #90/#97 Visibility Auto-Pause
    const origTitle = document.title;
    document.addEventListener('visibilitychange', () => {
      document.title = document.hidden ? "Pritam Patel — Portfolio" : origTitle;
      if (document.hidden && state.audioOn && droneGain && audioCtx) droneGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.1);
      else if (!document.hidden && state.audioOn && droneGain && audioCtx) droneGain.gain.setTargetAtTime(0.5, audioCtx.currentTime, 0.3);
    });

    // #62 Live Delhi IST Clock & #78 Client Telemetry
    function updateClock() {
      const el = document.getElementById('delhi-clock');
      if (el) el.textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date()) + ' IST';
    }
    setInterval(updateClock, 15000); updateClock();

    let fpsFrames = 0, fpsLast = performance.now();
    function tickTelemetry(now) {
      fpsFrames++;
      if (now - fpsLast >= 1000) {
        const tel = document.getElementById('client-telemetry');
        if (tel) tel.textContent = `${fpsFrames} FPS • ${window.innerWidth}×${window.innerHeight}`;
        fpsFrames = 0; fpsLast = now;
      }
    }
    const _origAnim = animate;
    animate = function(now) { tickTelemetry(now || performance.now()); _origAnim(now); };

    // #73 Live SHA-256 Hash Visualizer
    async function computeSha(text) {
      const out = document.getElementById('sha-output');
      if (!out) return;
      try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        out.textContent = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
      } catch (_) { out.textContent = 'Web Crypto SHA-256 available over HTTPS.'; }
    }
    document.getElementById('sha-input')?.addEventListener('input', (e) => computeSha(e.target.value));

    // Code vs Live UI Split Slider
    document.getElementById('split-range')?.addEventListener('input', (e) => {
      const val = e.target.value;
      const codeLayer = document.getElementById('split-code-layer');
      const handle = document.getElementById('split-handle');
      if (codeLayer) codeLayer.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
      if (handle) handle.style.left = `${val}%`;
    });

    // #53 Grid vs Horizontal Snap Carousel vs List View (Always 100% Visible!)
    let projViewMode = 'grid';
    function applyProjViewMode() {
      const outer = document.getElementById('h-gallery-outer');
      const sticky = document.getElementById('h-gallery-sticky');
      const g = document.getElementById('repos-grid');
      const btn = document.getElementById('view-toggle-btn');
      if (!outer || !sticky || !g) return;

      outer.style.height = 'auto';
      g.style.transform = 'none';

      if (projViewMode === 'horizontal') {
        sticky.className = 'overflow-x-auto py-2 pb-4';
        g.className = 'flex gap-5 snap-x snap-mandatory';
        g.querySelectorAll('article').forEach((c) => {
          c.classList.add('h-gallery-card', 'snap-start');
        });
        if (btn) btn.textContent = '3D Carousel';
      } else if (projViewMode === 'list') {
        sticky.className = 'overflow-visible py-2';
        g.className = 'grid grid-cols-1 gap-3';
        g.querySelectorAll('article').forEach((c) => c.classList.remove('h-gallery-card', 'snap-start'));
        if (btn) btn.textContent = 'List View';
      } else {
        sticky.className = 'overflow-visible py-2';
        g.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5';
        g.querySelectorAll('article').forEach((c) => c.classList.remove('h-gallery-card', 'snap-start'));
        if (btn) btn.textContent = 'Grid View';
      }
    }

    document.getElementById('view-toggle-btn')?.addEventListener('click', () => {
      const order = ['grid', 'horizontal', 'list'];
      projViewMode = order[(order.indexOf(projViewMode) + 1) % order.length];
      applyProjViewMode();
    });

    const _origRenderProjects = renderProjects;
    renderProjects = function(filter = 'all') {
      _origRenderProjects(filter);
      applyProjViewMode();
    };

    // #86 Voice Intro Greeting + #87 Equalizer Sync + #85 Mobile Haptics
    document.getElementById('voice-intro-btn')?.addEventListener('click', () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance("Hello, I am Pritam Patel, an aspiring Cybersecurity and Digital Forensics professional and B C A student based in Delhi.");
        u.rate = 1.02; window.speechSynthesis.speak(u);
        showToast('Playing Voice Intro');
      } else showToast('Speech synthesis unavailable.');
    });

    document.getElementById('audio-toggle-top')?.addEventListener('click', () => {
      document.getElementById('eq-bars')?.classList.toggle('eq-active', state.audioOn);
    });

    // #37 Click Ripple Shockwave + #85 Mobile Vibrate
    window.addEventListener('click', (e) => {
      if (navigator.vibrate) try { navigator.vibrate(6); } catch (_) {}
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const rip = document.createElement('div'); rip.className = 'click-ripple';
        rip.style.left = e.clientX + 'px'; rip.style.top = e.clientY + 'px';
        document.body.appendChild(rip); setTimeout(() => rip.remove(), 620);
      }
    });

    // #68 Cmd/Ctrl + K Command Palette
    const cmdModal = document.getElementById('cmd-modal'), cmdInput = document.getElementById('cmd-input'), cmdRes = document.getElementById('cmd-results');
    const cmdItems = [
      { label: 'Go to Hero / Origin', act: () => location.hash = '#home' },
      { label: 'Go to Cybersecurity & SHA-256 Lab', act: () => location.hash = '#cybersecurity' },
      { label: 'Go to Frontend Design Showcase', act: () => location.hash = '#frontend' },
      { label: 'Go to 9 GitHub Repositories', act: () => location.hash = '#projects' },
      { label: 'Go to Education Timeline', act: () => location.hash = '#education' },
      { label: 'Download ATS PDF Resume', act: () => document.getElementById('download-pdf-btn')?.click() },
      { label: 'Open Cyber Shell Terminal', act: () => document.getElementById('terminal-toggle-btn')?.click() },
      { label: 'Toggle Matrix Easter Egg', act: () => toggleMatrixRain() }
    ];
    function renderCmd(q = '') {
      if (!cmdRes) return;
      const list = cmdItems.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));
      cmdRes.innerHTML = list.map((i, idx) => `<button type="button" class="cmd-opt w-full text-left px-3 py-2 rounded-xl hover:bg-white/10 text-zinc-200 flex justify-between" data-idx="${idx}"><span>${i.label}</span><span class="font-mono-tech text-[10px] text-zinc-500">↵</span></button>`).join('');
      cmdRes.querySelectorAll('.cmd-opt').forEach((b) => b.addEventListener('click', () => {
        list[parseInt(b.dataset.idx, 10)].act(); cmdModal?.classList.add('hidden'); cmdModal?.classList.remove('flex');
      }));
    }
    function openCmd() { cmdModal?.classList.remove('hidden'); cmdModal?.classList.add('flex'); renderCmd(''); cmdInput?.focus(); }
    document.getElementById('cmd-k-btn')?.addEventListener('click', openCmd);
    document.getElementById('cmd-close')?.addEventListener('click', () => { cmdModal?.classList.add('hidden'); cmdModal?.classList.remove('flex'); });
    cmdInput?.addEventListener('input', (e) => renderCmd(e.target.value));
    function activeDialog() {
      return Array.from(document.querySelectorAll('[role="dialog"]')).find((m) => !m.classList.contains('hidden'));
    }
    function closeDialog(modal) {
      if (!modal) return;
      modal.classList.add('hidden'); modal.classList.remove('flex');
      const frame = modal.querySelector('iframe'); if (frame) frame.src = '';
      if (window._lastModalTrigger && document.contains(window._lastModalTrigger)) window._lastModalTrigger.focus();
      window._lastModalTrigger = null;
    }
    document.addEventListener('click', (e) => {
      const opener = e.target.closest('#terminal-toggle-btn, #cmd-k-btn, .open-case-btn, .lab-btn');
      if (opener) window._lastModalTrigger = opener;
    }, true);
    document.querySelectorAll('[role="dialog"]').forEach((modal) => {
      modal.addEventListener('click', (e) => { if (e.target === modal) closeDialog(modal); });
    });
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
      if (e.key === 'Escape') {
        const modal = activeDialog();
        if (modal) closeDialog(modal);
        const menu = document.getElementById('mobile-menu');
        if (menu && !menu.classList.contains('hidden')) { menu.classList.add('hidden'); document.getElementById('mobile-menu-btn')?.setAttribute('aria-expanded', 'false'); }
      }
      if (e.key === 'Tab') {
        const modal = activeDialog(); if (!modal) return;
        const focusables = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // #96 Secret Matrix Rain Mode
    let matrixTimer = null;
    function startMatrixRain() {
      const mc = document.getElementById('matrix-canvas');
      if (!mc) return;
      mc.classList.remove('hidden');
      mc.width = window.innerWidth; mc.height = window.innerHeight;
      const mctx = mc.getContext('2d');
      const step = 15;
      const cols = Math.floor(mc.width / step);
      const rows = Math.floor(mc.height / step);
      const topDrops = Array.from({ length: cols }, () => Math.random() * rows);
      const botDrops = Array.from({ length: cols }, () => Math.random() * rows);
      const leftDrops = Array.from({ length: rows }, () => Math.random() * cols);
      const rightDrops = Array.from({ length: rows }, () => Math.random() * cols);
      const rndChar = () => String.fromCharCode(0x30A0 + Math.random() * 96);

      clearInterval(matrixTimer);
      matrixTimer = setInterval(() => {
        if (document.hidden) return;
        mctx.fillStyle = 'rgba(3,3,5,0.08)';
        mctx.fillRect(0, 0, mc.width, mc.height);
        mctx.font = '13px "JetBrains Mono", monospace';
        const rgb = themeColors[state.theme].line;
        mctx.fillStyle = `rgb(${rgb})`;

        topDrops.forEach((y, i) => {
          mctx.fillText(rndChar(), i * step, y * step);
          topDrops[i] = (y * step > mc.height && Math.random() > 0.95) ? 0 : y + 1;
        });
        botDrops.forEach((y, i) => {
          mctx.fillText(rndChar(), i * step, y * step);
          botDrops[i] = (y < 0 && Math.random() > 0.95) ? rows : y - 1;
        });
        leftDrops.forEach((x, j) => {
          mctx.fillText(rndChar(), x * step, j * step);
          leftDrops[j] = (x * step > mc.width && Math.random() > 0.95) ? 0 : x + 1;
        });
        rightDrops.forEach((x, j) => {
          mctx.fillText(rndChar(), x * step, j * step);
          rightDrops[j] = (x < 0 && Math.random() > 0.95) ? cols : x - 1;
        });
      }, 40);
    }

    document.getElementById('hud-matrix-btn')?.addEventListener('click', toggleMatrixRain);
    function toggleMatrixRain() {
      const mc = document.getElementById('matrix-canvas');
      const btn = document.getElementById('hud-matrix-btn');
      if (!mc) return;
      const isHidden = mc.classList.toggle('hidden');
      if (!isHidden) {
        startMatrixRain();
        if (btn) btn.className = 'px-2.5 py-1 rounded-full text-[10px] font-mono-tech uppercase pro-cta font-semibold transition';
        showToast('4-Way Matrix (30%): ON');
      } else {
        clearInterval(matrixTimer);
        if (btn) btn.className = 'px-2.5 py-1 rounded-full text-[10px] font-mono-tech uppercase bg-white/5 hover:bg-white/15 text-zinc-300 transition';
        showToast('Matrix Mode: OFF');
      }
    }

    window.addEventListener('load', () => {
      const savedTheme = store.get('pp-theme', null);
      if (savedTheme && themeColors[savedTheme]) setTheme(savedTheme);
      runMarvelIntro(); initAxeviaPortrait(); renderProjects('all'); syncGitHubStats(); bindInteractiveEffects(); renderIcssLabs(); computeSha('Pritam Patel — Digital Forensics');
      if (!PRM) { initSpace(); initConstellations(); requestAnimationFrame(animate); }
    });
