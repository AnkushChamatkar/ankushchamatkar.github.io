/**
 * THEME MANAGEMENT
 * Day / night mode. The first visit follows the phone or computer
 * setting; once the visitor taps the toggle, their choice is saved.
 * (The initial theme is applied by a tiny script in <head> so the
 * page never flashes in the wrong colours.)
 */

class ThemeManager {
  constructor() {
    this.storageKey = 'portfolio-theme';
    this.root = document.documentElement;
    this.toggleBtn = document.getElementById('themeToggle');
    this.metaTheme = document.querySelector('meta[name="theme-color"]');
    this.colors = { dark: '#0E1726', light: '#F3F6FA' };
    this.init();
  }

  init() {
    this.apply(this.current(), false);

    if (this.toggleBtn) {
      this.toggleBtn.addEventListener('click', () => this.toggle());
    }

    // Follow the system setting live, unless the visitor picked a theme
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e) => {
      if (!this.saved()) this.apply(e.matches ? 'light' : 'dark', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
  }

  current() {
    return this.root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  saved() {
    try { return localStorage.getItem(this.storageKey); } catch (e) { return null; }
  }

  apply(theme, persist) {
    this.root.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem(this.storageKey, theme); } catch (e) { /* private mode */ }
    }
    if (this.metaTheme) this.metaTheme.setAttribute('content', this.colors[theme]);
    if (this.toggleBtn) {
      this.toggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  toggle() {
    const next = this.current() === 'dark' ? 'light' : 'dark';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Circular "reveal" from the toggle button where the browser supports it
    if (!document.startViewTransition || reduce || !this.toggleBtn) {
      this.apply(next, true);
      return;
    }

    const rect = this.toggleBtn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => this.apply(next, true));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(.2,.7,.2,1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
  }
}

window.themeManager = new ThemeManager();
