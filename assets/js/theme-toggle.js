/**
 * Puppertino Minimalist Theme - Dark/Light Mode Toggle
 * Supports: Manual toggle, System preference detection, Persistence
 */

(function() {
  'use strict';

  const THEME_KEY = 'theme';
  const DARK = 'dark';
  const LIGHT = 'light';

  /**
   * Get the current theme
   */
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || LIGHT;
  }

  /**
   * Set theme and save preference
   */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    updateToggleButtons(theme);
    updateMetaThemeColor(theme);
  }

  /**
   * Toggle between light and dark
   */
  function toggleTheme() {
    const current = getTheme();
    const next = current === DARK ? LIGHT : DARK;
    setTheme(next);
  }

  /**
   * Update all toggle button icons
   */
  function updateToggleButtons(theme) {
    const buttons = document.querySelectorAll('.theme-toggle');
    buttons.forEach(btn => {
      const sunIcon = btn.querySelector('.icon-sun');
      const moonIcon = btn.querySelector('.icon-moon');
      
      if (sunIcon && moonIcon) {
        if (theme === DARK) {
          sunIcon.style.display = 'block';
          moonIcon.style.display = 'none';
          btn.setAttribute('aria-label', 'Switch to light mode');
        } else {
          sunIcon.style.display = 'none';
          moonIcon.style.display = 'block';
          btn.setAttribute('aria-label', 'Switch to dark mode');
        }
      }
    });
  }

  /**
   * Update meta theme-color for mobile browsers
   */
  function updateMetaThemeColor(theme) {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.content = theme === DARK ? '#1d1d1f' : '#ffffff';
  }

  /**
   * Initialize theme system
   */
  function init() {
    // Get stored preference or use system preference
    const stored = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (prefersDark ? DARK : LIGHT);
    
    // Apply theme
    setTheme(theme);

    // Listen for system preference changes (only if no stored preference)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(THEME_KEY)) {
        setTheme(e.matches ? DARK : LIGHT);
      }
    });

    // Attach click handlers to all toggle buttons
    document.querySelectorAll('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', toggleTheme);
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose for external use
  window.themeToggle = {
    toggle: toggleTheme,
    set: setTheme,
    get: getTheme
  };
})();
