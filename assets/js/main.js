/**
 * Puppertino Minimalist Theme - Main JavaScript
 */

(function() {
  'use strict';

  // DOM Ready
  document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSearchOverlay();
    initSmoothScroll();
    initExternalLinks();
    initCodeHighlighting();
  });

  /**
   * Mobile Menu
   */
  function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');

    if (!menuToggle || !mobileMenu) return;

    function openMenu() {
      mobileMenu.hidden = false;
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('mobile-menu-open');
      
      // Focus the close button
      setTimeout(() => {
        mobileMenuClose?.focus();
      }, 100);
    }

    function closeMenu() {
      mobileMenu.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('mobile-menu-open');
      menuToggle.focus();
    }

    menuToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileMenuClose?.addEventListener('click', closeMenu);

    // Close on escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu();
      }
    });

    // Close when clicking nav links
    mobileMenu.querySelectorAll('.mobile-nav-item a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  /**
   * Search Overlay (Desktop)
   */
  function initSearchOverlay() {
    const searchToggle = document.querySelector('.search-toggle');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = searchOverlay?.querySelector('.search-close');
    const searchInput = searchOverlay?.querySelector('.search-input');

    if (!searchToggle || !searchOverlay) return;

    function openSearch() {
      searchOverlay.hidden = false;
      searchToggle.setAttribute('aria-expanded', 'true');
      setTimeout(() => {
        searchInput?.focus();
      }, 100);
    }

    function closeSearch() {
      searchOverlay.hidden = true;
      searchToggle.setAttribute('aria-expanded', 'false');
      searchToggle.focus();
    }

    searchToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeSearch();
      } else {
        openSearch();
      }
    });

    searchClose?.addEventListener('click', closeSearch);

    // Close on escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && !searchOverlay.hidden) {
        closeSearch();
      }
    });

    // Keyboard shortcut to open search (Cmd/Ctrl + K)
    document.addEventListener('keydown', function(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (searchOverlay.hidden) {
          openSearch();
        } else {
          closeSearch();
        }
      }
    });
  }

  /**
   * Smooth Scroll for Anchor Links
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });

          // Update URL
          history.pushState(null, null, targetId);
        }
      });
    });
  }

  /**
   * External Links - Add rel and target attributes
   */
  function initExternalLinks() {
    document.querySelectorAll('a[href^="http"]').forEach(link => {
      if (link.hostname !== window.location.hostname) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  /**
   * Code Highlighting - Add language labels and copy buttons
   */
  function initCodeHighlighting() {
    document.querySelectorAll('pre > code').forEach(codeBlock => {
      const pre = codeBlock.parentElement;
      
      // Get language from class
      const classes = codeBlock.className.split(' ');
      const langClass = classes.find(c => c.startsWith('language-'));
      const language = langClass ? langClass.replace('language-', '') : '';

      // Add language label
      if (language) {
        const label = document.createElement('span');
        label.className = 'code-language';
        label.textContent = language;
        pre.style.position = 'relative';
        label.style.cssText = 'position: absolute; top: 0.5rem; right: 0.5rem; font-size: 0.75rem; color: #999; text-transform: uppercase;';
        pre.appendChild(label);
      }

      // Add copy button
      const copyButton = document.createElement('button');
      copyButton.className = 'code-copy-btn';
      copyButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
      copyButton.title = 'Copy code';
      copyButton.style.cssText = 'position: absolute; top: 0.5rem; right: ' + (language ? '4rem' : '0.5rem') + '; padding: 0.25rem; background: transparent; border: none; color: #999; cursor: pointer; opacity: 0; transition: opacity 0.2s;';
      
      pre.appendChild(copyButton);

      // Show on hover
      pre.addEventListener('mouseenter', () => copyButton.style.opacity = '1');
      pre.addEventListener('mouseleave', () => copyButton.style.opacity = '0');

      // Copy functionality
      copyButton.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(codeBlock.textContent);
          copyButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
          setTimeout(() => {
            copyButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
          }, 2000);
        } catch (err) {
          console.error('Failed to copy code:', err);
        }
      });
    });
  }
})();
