/**
 * MAIN APPLICATION LOGIC
 * Renders portfolio content from data.js and handles navigation,
 * the mobile menu, resume links, copy-to-clipboard and back-to-top.
 * Animations live in animations.js.
 */

const ICONS = {
  pin: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.5" r="2.5" fill="currentColor"/></svg>',
  chevron: '<svg class="chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  target: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  phone: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.6 3.5h2.6l1.5 4-2 1.3a11 11 0 0 0 6.5 6.5l1.3-2 4 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  location: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.5" r="2.5" fill="currentColor"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  degree: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  // pipeline step icons
  strategy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6M8 4h8a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM9 10h6M9 14h6M9 18h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  design: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16zM14 7l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  framework: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  api: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cicd: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  report: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  quality: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

class PortfolioApp {
  constructor() {
    this.data = portfolioData;
    this.init();
  }

  init() {
    this.applyLinks();
    this.renderHero();
    this.renderTerminal();
    this.renderAbout();
    this.renderExperience();
    this.renderAchievements();
    this.renderSkills();
    this.renderPipeline();
    this.renderProjects();
    this.renderLearning();
    this.renderEducation();
    this.renderContact();
    this.setupNavigation();
    this.setupScrollBehavior();
    this.setupCopy();
    this.setupDetails();

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    document.dispatchEvent(new CustomEvent('portfolio:rendered'));
  }

  // ===== LINKS (single source of truth in data.js) =====

  applyLinks() {
    const p = this.data.personal;
    document.querySelectorAll('[data-resume]').forEach(a => {
      a.setAttribute('href', p.resumeFile);
    });
    document.querySelectorAll('[data-link="linkedin"]').forEach(a => a.setAttribute('href', p.linkedin));
  }

  // ===== RENDER METHODS =====

  renderHero() {
    const statement = document.getElementById('heroStatement');
    if (statement) statement.textContent = this.data.heroStatement;

    const loc = document.getElementById('heroLocation');
    if (loc && this.data.personal.location) {
      loc.textContent = this.data.personal.location.split(',')[0] + ', India';
    }

    const typed = document.getElementById('typedText');
    if (typed && this.data.typedRoles && this.data.typedRoles.length) {
      typed.textContent = this.data.typedRoles[0];
    }
  }

  renderTerminal() {
    const body = document.getElementById('terminalBody');
    const t = this.data.heroTerminal;
    if (!body || !t) return;

    const tests = t.tests.map(test => `
      <span class="t-line t-test">
        <span class="t-check">✓</span>
        <span><span class="t-name">${this.escapeHtml(test.name)}</span> <span class="t-desc">${this.escapeHtml(test.desc)}</span></span>
        <span class="t-time">${this.escapeHtml(test.time)}</span>
      </span>`).join('');

    const summary = this.escapeHtml(t.summary).replace('Failures: 0', '<b>Failures: 0</b>');

    body.innerHTML = `
      <span class="t-line"><span class="t-prompt">$</span> <span class="t-cmd" data-type="${this.escapeHtml(t.command)}">${this.escapeHtml(t.command)}</span></span>
      <span class="t-line t-muted">[INFO] Running TestSuite</span>
      ${tests}
      <span class="t-line t-summary">${summary}</span>
      <span class="t-line"><span class="t-success">BUILD SUCCESS</span></span>`;
  }

  renderAbout() {
    const desc = document.getElementById('aboutDescription');
    if (desc) desc.textContent = this.data.about.description;

    const highlights = document.getElementById('aboutHighlights');
    if (highlights) {
      highlights.innerHTML = this.data.about.highlights
        .map(h => `<li>${this.escapeHtml(h)}</li>`)
        .join('');
    }

    const stats = document.getElementById('aboutStats');
    if (stats) {
      const s = this.data.statistics;
      const items = [
        { value: s.yearsExperience, label: 'Years of experience' },
        { value: s.projectsDelivered, label: 'Projects delivered' },
        { value: s.companiesWorked, label: 'Companies' },
        { value: s.testCasesCreated, label: 'Test cases written' }
      ];
      stats.innerHTML = items.map(item => {
        const match = String(item.value).match(/^(\d+)(.*)$/);
        const num = match ? match[1] : item.value;
        const suffix = match ? match[2] : '';
        return `
          <div class="stat-card card">
            <div class="stat-number"><span class="count" data-count="${num}">${num}</span><span class="suffix">${this.escapeHtml(suffix)}</span></div>
            <div class="stat-label">${this.escapeHtml(item.label)}</div>
          </div>`;
      }).join('');
    }
  }

  renderExperience() {
    const timeline = document.getElementById('experienceTimeline');
    if (!timeline) return;

    // On phones every role starts collapsed so the list stays short
    const openFirst = window.matchMedia('(min-width: 640px)').matches;

    timeline.innerHTML = '<span class="timeline-progress" id="timelineProgress" aria-hidden="true"></span>' +
      this.data.experience.map((exp, i) => `
        <li class="experience-item reveal">
          <article class="experience-card card">
            <div class="experience-top">
              <span class="experience-duration">${this.escapeHtml(exp.duration)}</span>
              <span class="tag ${exp.type === 'Internship' ? 'tag-warn' : 'tag-pass'}">${this.escapeHtml(exp.type)}</span>
            </div>
            <h3 class="experience-role">${this.escapeHtml(exp.role)}</h3>
            <p class="experience-company">${this.escapeHtml(exp.company)}</p>
            <p class="experience-location">${ICONS.pin}${this.escapeHtml(exp.location)}</p>
            <p class="experience-description">${this.escapeHtml(exp.description)}</p>

            <details class="experience-details"${i === 0 && openFirst ? ' open' : ''}>
              <summary>
                <span class="when-closed">Show responsibilities</span>
                <span class="when-open">Hide responsibilities</span>
                ${ICONS.chevron}
              </summary>
              <div class="details-body">
                <div>
                  <h4>Key responsibilities</h4>
                  <ul class="bullet-list">
                    ${exp.responsibilities.map(r => `<li>${this.escapeHtml(r)}</li>`).join('')}
                  </ul>
                </div>
                <div>
                  <h4>Achievements</h4>
                  <ul class="bullet-list pass">
                    ${exp.achievements.map(a => `<li>${this.escapeHtml(a)}</li>`).join('')}
                  </ul>
                </div>
              </div>
            </details>

            <div class="tags experience-tech">
              ${exp.technologies.map(tech => `<span class="tag">${this.escapeHtml(tech)}</span>`).join('')}
            </div>
          </article>
        </li>`).join('');
  }

  renderAchievements() {
    const list = document.getElementById('achievementsGrid');
    if (!list) return;

    list.innerHTML = this.data.achievements.map(a => `
      <li class="achievement card reveal">
        <div class="achievement-metric" aria-hidden="true">${a.metric ? this.escapeHtml(a.metric) : ICONS.target}</div>
        <div>
          <h3 class="achievement-title">${this.escapeHtml(a.title)}</h3>
          <p class="achievement-description">${this.escapeHtml(a.description)}</p>
          <span class="tag">${this.escapeHtml(a.category)}</span>
        </div>
      </li>`).join('');
  }

  renderSkills() {
    const tools = document.getElementById('toolsGrid');
    if (tools && this.data.tools) {
      tools.innerHTML = this.data.tools.map(tool => `
        <li class="tool card">
          <span class="tool-icon"><img src="./assets/icons/${tool.icon}.svg" alt="" width="32" height="32" loading="lazy" decoding="async"></span>
          <span class="tool-name">${this.escapeHtml(tool.name)}</span>
        </li>`).join('');
    }

    const grid = document.getElementById('skillsGrid');
    if (!grid) return;

    grid.innerHTML = Object.values(this.data.skills).map(skill => `
      <div class="skill-category card reveal">
        <div class="skill-head">
          <h4 class="skill-title">${this.escapeHtml(skill.title)}</h4>
          <span class="tag tag-pass">${this.escapeHtml(skill.level)}</span>
        </div>
        <div class="skill-meter" role="img" aria-label="${this.escapeHtml(skill.level)}"><span style="width:${skill.score || 70}%"></span></div>
        <div class="skill-items">
          ${skill.items.map(item => `<span class="skill-item">${this.escapeHtml(item)}</span>`).join('')}
        </div>
      </div>`).join('');
  }

  renderPipeline() {
    const steps = document.getElementById('pipelineSteps');
    if (!steps || !this.data.pipeline) return;

    steps.innerHTML = this.data.pipeline.map(step => `
      <li class="pipeline-step">
        <span class="step-node">${ICONS[step.icon] || ''}</span>
        <span>
          <span class="step-label">${this.escapeHtml(step.label)}</span><br>
          <span class="step-desc">${this.escapeHtml(step.desc)}</span>
        </span>
      </li>`).join('');
  }

  renderProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    grid.innerHTML = this.data.projects.map(project => `
      <article class="project-card card reveal">
        <div class="project-header">
          <h3 class="project-name">${this.escapeHtml(project.name)}</h3>
          <div class="project-meta">
            <span class="tag">${this.escapeHtml(project.domain)}</span>
            ${project.client ? `<span class="tag tag-warn">Client: ${this.escapeHtml(project.client)}</span>` : ''}
          </div>
        </div>

        <div class="project-body">
          <p class="project-description">${this.escapeHtml(project.description)}</p>

          <div>
            <span class="project-label">Testing approach</span>
            <div class="skill-items">
              ${project.testingApproach.map(t => `<span class="skill-item">${this.escapeHtml(t)}</span>`).join('')}
            </div>
          </div>

          <div>
            <span class="project-label">Automation</span>
            <ul class="bullet-list pass">
              ${project.automationApproach.map(a => `<li>${this.escapeHtml(a)}</li>`).join('')}
            </ul>
          </div>

          <div class="tags">
            ${project.technologies.map(tech => `<span class="tag">${this.escapeHtml(tech)}</span>`).join('')}
          </div>

          ${project.results ? `<p class="project-result">${ICONS.check}<span>${this.escapeHtml(project.results)}</span></p>` : ''}
        </div>
      </article>`).join('');
  }

  renderLearning() {
    const grid = document.getElementById('learningGrid');
    if (!grid) return;

    grid.innerHTML = this.data.learning.map(item => `
      <article class="learning-card card reveal">
        <div class="learning-head">
          <span class="learning-icon"><img src="./assets/icons/${item.icon}.svg" alt="" width="32" height="32" loading="lazy"></span>
          <div>
            <h3 class="learning-name">${this.escapeHtml(item.name)}</h3>
            <span class="learning-status">${this.escapeHtml(item.status)}</span>
          </div>
        </div>
        <p class="learning-description">${this.escapeHtml(item.description)}</p>
        ${item.technologies && item.technologies.length ? `
          <div class="tags">
            ${item.technologies.map(t => `<span class="tag">${this.escapeHtml(t)}</span>`).join('')}
          </div>` : ''}
      </article>`).join('');
  }

  renderEducation() {
    const grid = document.getElementById('educationGrid');
    if (!grid) return;

    grid.innerHTML = this.data.education.map(edu => `
      <article class="education-card card reveal">
        <span class="education-icon">${ICONS.degree}</span>
        <div>
          <h4 class="education-degree">${this.escapeHtml(edu.degree)}</h4>
          <p class="education-field">${this.escapeHtml(edu.field)}</p>
          <p class="education-institution">${this.escapeHtml(edu.institution)}, ${this.escapeHtml(edu.location)}</p>
          <p class="education-duration">${this.escapeHtml(edu.duration)}</p>
        </div>
      </article>`).join('');
  }

    renderContact() {
    const list = document.getElementById('contactInfo');
    if (!list) return;

    const p = this.data.personal;

    // Email and phone are NOT displayed. Tapping the card copies them.
    const copyItems = [
      { icon: ICONS.mail, label: 'Email', hint: 'Tap to copy email', key: 'email' },
      { icon: ICONS.phone, label: 'Phone', hint: 'Tap to copy number', key: 'phone' }
    ];

    const copyCards = copyItems.map(item => `
      <li class="reveal">
        <button type="button" class="contact-item contact-copy card" data-copy-key="${item.key}" aria-label="Copy ${item.key === 'phone' ? 'phone number' : 'email address'}">
          <span class="contact-icon">${item.icon}</span>
          <span class="contact-details">
            <span class="label">${this.escapeHtml(item.label)}</span>
            <span class="value" data-hint="${this.escapeHtml(item.hint)}">${this.escapeHtml(item.hint)}</span>
          </span>
          <span class="copy-btn" aria-hidden="true">${ICONS.copy}</span>
        </button>
      </li>`).join('');

    const infoCards = `
      <li class="contact-item card reveal">
        <span class="contact-icon">${ICONS.linkedin}</span>
        <div class="contact-details">
          <span class="label">LinkedIn</span>
          <a class="value" href="${p.linkedin}" target="_blank" rel="noopener">ankushdiwakar</a>
        </div>
        <span></span>
      </li>
      <li class="contact-item card reveal">
        <span class="contact-icon">${ICONS.location}</span>
        <div class="contact-details">
          <span class="label">Location</span>
          <span class="value">${this.escapeHtml(p.location)}</span>
        </div>
        <span></span>
      </li>`;

    list.innerHTML = copyCards + infoCards;
  }

  // ===== NAVIGATION =====

  setupNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    const setMenu = (open) => {
      navMenu.classList.toggle('active', open);
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
      hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
      document.dispatchEvent(new CustomEvent('portfolio:menu', { detail: { open } }));
    };
    this.closeMenu = () => setMenu(false);

    if (hamburger) {
      hamburger.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
    }

    // Close the menu whenever any link inside it is used (anchors AND resume links)
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        setMenu(false);
        hamburger.focus();
      }
    });

    // Reset if the screen grows to desktop while the menu is open
    window.matchMedia('(min-width: 1080px)').addEventListener('change', (e) => {
      if (e.matches) setMenu(false);
    });

    // Header border once the page scrolls
    const onScroll = () => navbar.classList.toggle('is-scrolled', window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Highlight the nav link of the section in view
    const links = document.querySelectorAll('.nav-link[data-section]');
    const byId = {};
    links.forEach(l => { byId[l.dataset.section] = l; });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          links.forEach(l => l.classList.remove('active'));
          const link = byId[entry.target.id];
          if (link) link.classList.add('active');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });

      document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));
    }
  }

  setupScrollBehavior() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;

    const toggle = () => backToTop.classList.toggle('show', window.scrollY > 600);
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.getElementById('navbar').querySelector('.nav-logo').focus({ preventScroll: true });
    });
  }

  // ===== COPY TO CLIPBOARD =====

   setupCopy() {
    const messages = {
      email: 'Email copied to clipboard',
      phone: 'Phone number copied to clipboard'
    };

    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy-key]');
      if (!btn) return;

      const key = btn.getAttribute('data-copy-key');
      const text = this.data.personal[key];
      if (!text) return;

      const ok = await this.copyText(text);
      this.toast(ok ? messages[key] || 'Copied to clipboard' : 'Could not copy. Please try again.', ok);

      // Brief "Copied" confirmation on the card itself
      const hint = btn.querySelector('.value[data-hint]');
      if (ok && hint) {
        btn.classList.add('is-copied');
        hint.textContent = 'Copied ✓';
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(() => {
          btn.classList.remove('is-copied');
          hint.textContent = hint.getAttribute('data-hint');
        }, 2000);
      }
    });
  }

  // Clipboard API with a fallback for older phones / browsers
  async copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) { /* fall through to the fallback */ }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    ta.remove();
    return ok;
  }

  toast(message, success = true) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.innerHTML = (success ? ICONS.check : '') + `<span>${this.escapeHtml(message)}</span>`;
    el.classList.toggle('is-error', !success);
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  // ===== EXPANDABLE EXPERIENCE DETAILS =====

  setupDetails() {
    document.querySelectorAll('.experience-details').forEach(d => {
      d.addEventListener('toggle', () => {
        document.dispatchEvent(new CustomEvent('portfolio:details', { detail: { el: d } }));
      });
    });
  }

  // ===== UTILITIES =====

  escapeHtml(text) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return String(text).replace(/[&<>"']/g, m => map[m]);
  }
}

// Scripts are loaded with "defer", so the DOM is ready here
window.portfolioApp = new PortfolioApp();
