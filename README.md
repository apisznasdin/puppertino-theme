# Puppertino Theme

A feature-rich Jekyll theme featuring Puppertino CSS framework, perfect for blogs, portfolios, and digital gardens.

![Jekyll](https://img.shields.io/badge/jekyll-%3E%3D%204.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Puppertino CSS Framework** - Apple-inspired design system via CDN
- **Dark/Light Mode** - Toggle with system preference detection and persistence
- **Profile Avatar** - Customizable sidebar profile with avatar, bio, and location
- **PrismJS Syntax Highlighting** - Okaidia theme for beautiful code blocks
- **Simple Jekyll Search** - Fast client-side search functionality
- **Responsive Design** - Two-column CSS Grid layout (content-first for SEO)
- **Mobile-First** - Burger menu with full-screen overlay
- **Multiple Content Types**:
  - Blog posts with pagination
  - Projects portfolio from YAML data
  - Digital garden notes with accordion topics
- **Tags & Categories** - Organized content taxonomy
- **Google Analytics 4** - Production-only analytics
- **SCSS Architecture** - Modular, maintainable styles

## Installation

### As a Gem Theme

Add this line to your Jekyll site's `Gemfile`:

```ruby
gem "puppertino-theme"
```

And add this line to your Jekyll site's `_config.yml`:

```yaml
theme: puppertino-theme
```

Then execute:

```bash
bundle install
```

### As a Remote Theme (GitHub Pages)

Add to your `_config.yml`:

```yaml
remote_theme: yourusername/puppertino-theme
```

## Configuration

### Basic Site Settings

```yaml
# _config.yml
title: My Site
description: A minimalist Jekyll site
author: Your Name
url: "https://yoursite.com"
baseurl: ""

# Pagination
paginate: 10
paginate_path: "/blog/page:num/"

# Disable Rouge (we use PrismJS)
highlighter: none
kramdown:
  syntax_highlighter: none
```

### Theme Configuration

```yaml
puppertino_minimalist:
  # Profile/Avatar (shown in sidebar)
  profile:
    avatar: /assets/images/avatar.jpg
    name: Your Name
    bio: A short bio about yourself
    location: City, Country

  # Navigation
  navigation:
    - title: Home
      url: /
    - title: Blog
      url: /blog/
    - title: Projects
      url: /projects/
    - title: Notes
      url: /notes/
    - title: Tags
      url: /tags/

  # Social links
  social:
    github: yourusername
    twitter: yourhandle
    linkedin: yourprofile
    email: you@example.com

  # Google Analytics 4 (production only)
  google_analytics: G-XXXXXXXXXX

  # Search
  search:
    enabled: true
    placeholder: "Search..."

  # Sidebar
  sidebar:
    show_recent_posts: true
    recent_posts_count: 5
    show_tags: true
    show_categories: true
```

## Dark Mode

The theme includes automatic dark mode support:

- **Toggle button** - Click the sun/moon icon in the header
- **System preference** - Automatically matches your OS setting
- **Persistence** - Your preference is saved in localStorage
- **No flash** - Theme is applied before page renders

## Content Types

### Blog Posts

Create posts in `_posts/` directory:

```markdown
---
layout: post
title: "My First Post"
date: 2024-01-15
categories: [Tutorial]
tags: [jekyll, web]
---

Your content here...
```

### Projects

Add projects to `_data/projects.yml`:

```yaml
- title: "Project Name"
  description: "Project description"
  image: "/assets/images/project.jpg"
  url: "https://project-demo.com"
  github: "https://github.com/user/repo"
  technologies:
    - Ruby
    - Jekyll
```

### Notes (Digital Garden)

Create notes in `_notes/` collection:

```markdown
---
layout: note
title: "My Note"
topic: "Programming"
tags: [coding, tips]
status: seedling # seedling, growing, or evergreen
related_notes:
  - another-note-slug
---

Your note content...
```

## Layouts

- `default` - Base layout with header, footer, sidebar
- `home` - Homepage with recent posts
- `page` - Standard page layout
- `post` - Blog post with metadata
- `blog` - Paginated blog listing
- `projects` - Portfolio grid from YAML data
- `notes` - Digital garden with accordion topics
- `note` - Individual note page
- `tags` - Tags index page
- `categories` - Categories index page

## Customization

### Override Styles

Create `assets/css/custom.scss` in your site:

```scss
---
---

// Your custom styles
$color-primary: #ff6b6b;

@import "main";

// Additional overrides
.site-title {
  font-family: 'Your Custom Font', sans-serif;
}
```

### Override Layouts

Copy any layout from the theme's `_layouts/` directory to your site's `_layouts/` and modify as needed.

## Development

To set up your environment for development:

```bash
git clone https://github.com/apisznasdin/puppertino-theme.git
cd puppertino-theme
bundle install
```

To test locally:

```bash
bundle exec jekyll serve
```

## Contributing

Bug reports and pull requests are welcome on GitHub.

## License

This theme is available as open source under the terms of the [MIT License](LICENSE).

## Credits

- [Puppertino CSS](https://github.com/nickcoffey/puppertino) - Apple-inspired CSS framework
- [PrismJS](https://prismjs.com/) - Syntax highlighting
- [Simple Jekyll Search](https://github.com/christian-fei/Simple-Jekyll-Search) - Client-side search
