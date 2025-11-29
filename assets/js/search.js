/**
 * Puppertino Minimalist Theme - Search Functionality
 * Uses simple-jekyll-search library (https://github.com/christian-fei/Simple-Jekyll-Search)
 */

(function() {
  'use strict';

  // Wait for DOM to be ready
  document.addEventListener('DOMContentLoaded', function() {
    // Check if SimpleJekyllSearch is loaded
    if (typeof SimpleJekyllSearch === 'undefined') {
      console.warn('SimpleJekyllSearch library not loaded');
      return;
    }

    initSearch();
  });

  /**
   * Initialize search on all search inputs
   */
  function initSearch() {
    // Get the base URL from meta tag or default to empty
    const baseUrlMeta = document.querySelector('meta[name="baseurl"]');
    const baseUrl = baseUrlMeta ? baseUrlMeta.getAttribute('content') : '';
    
    // Search configurations for different search inputs
    const searchConfigs = [
      {
        inputId: 'search-input',
        resultsId: 'search-results',
        description: 'Header overlay search'
      },
      {
        inputId: 'sidebar-search-input',
        resultsId: 'sidebar-search-results',
        description: 'Sidebar search'
      },
      {
        inputId: 'mobile-search-input',
        resultsId: 'mobile-search-results',
        description: 'Mobile menu search'
      }
    ];

    // Initialize each search instance
    searchConfigs.forEach(function(config) {
      const inputEl = document.getElementById(config.inputId);
      const resultsEl = document.getElementById(config.resultsId);

      if (!inputEl || !resultsEl) {
        return; // Skip if elements don't exist
      }

      try {
        // Initialize SimpleJekyllSearch
        SimpleJekyllSearch({
          searchInput: inputEl,
          resultsContainer: resultsEl,
          json: baseUrl + '/search.json',
          searchResultTemplate: [
            '<div class="search-result-item">',
            '  <a href="{url}">',
            '    <span class="search-result-title">{title}</span>',
            '    <span class="search-result-type">{type}</span>',
            '    <span class="search-result-excerpt">{excerpt}</span>',
            '  </a>',
            '</div>'
          ].join(''),
          noResultsText: '<p class="search-no-results">No results found</p>',
          limit: 10,
          fuzzy: false,
          exclude: []
        });

        // Clear results when input is empty
        inputEl.addEventListener('input', function() {
          if (this.value.trim() === '') {
            resultsEl.innerHTML = '';
          }
        });

        // Clear on Escape key
        inputEl.addEventListener('keydown', function(e) {
          if (e.key === 'Escape') {
            this.value = '';
            resultsEl.innerHTML = '';
            this.blur();
          }
        });

        // Handle Enter key - go to first result
        inputEl.addEventListener('keydown', function(e) {
          if (e.key === 'Enter') {
            const firstResult = resultsEl.querySelector('.search-result-item a');
            if (firstResult) {
              e.preventDefault();
              window.location.href = firstResult.getAttribute('href');
            }
          }
        });

      } catch (error) {
        console.error('Error initializing search for ' + config.description + ':', error);
      }
    });
  }
})();
