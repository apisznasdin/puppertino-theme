# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2024-01-16

### Added

- Dark/Light mode toggle with sun/moon icons
- Automatic theme detection from system preferences
- Theme preference persistence in localStorage
- Profile/avatar section in sidebar
- Profile bio and location display
- CSS custom properties for theming
- Getting Started notes collection (Jekyll, Markdown, Puppertino, PrismJS)
- Template notes collection (Project, Note, Blog Post)
- Smooth transitions between theme modes
- Meta theme-color for mobile browsers

### Changed

- Renamed theme from "Puppertino Minimalist" to "Puppertino Theme"
- Updated SCSS architecture with dark mode partial
- Improved color variables for both themes
- Fixed blog pagination (moved to blog/index.html)
- Fixed search.json generation for proper JSON output

## [1.0.0] - 2024-01-15

### Added

- Initial release
- Puppertino CSS framework integration via CDN
- PrismJS syntax highlighting with Okaidia theme
- Simple Jekyll Search integration
- Two-column CSS Grid layout (content-first DOM order)
- Mobile responsive design with burger menu overlay
- Blog posts with pagination support
- Projects portfolio from `_data/projects.yml`
- Digital garden notes with accordion grouped by topic
- Tags and categories pages
- Google Analytics 4 support (production only)
- SCSS modular architecture
- Sticky sidebar on desktop
- Post navigation (previous/next)
- Reading time estimation
- Social links in sidebar and footer
- Keyboard shortcuts (Cmd/Ctrl + K for search)
- Code copy buttons
- External link handling (target="_blank")
