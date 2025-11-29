---
layout: note
title: "Getting Started with Jekyll"
topic: "Getting Started"
description: "A comprehensive guide to setting up and using Jekyll for your static site"
tags: [jekyll, static-sites, tutorial, ruby]
status: evergreen
date: 2024-01-15
---

Jekyll is a simple, blog-aware, static site generator perfect for personal, project, or organization sites. It transforms your plain text into static websites and blogs.

## What is Jekyll?

Jekyll takes content written in Markdown, passes it through templates, and outputs a complete static website. It's the engine behind GitHub Pages, making it easy to host your site for free.

## Prerequisites

Before installing Jekyll, ensure you have:

- **Ruby** version 2.5.0 or higher
- **RubyGems**
- **GCC and Make**

Check your Ruby version:

```bash
ruby -v
# ruby 3.1.2p20 (2022-04-12 revision 4491bb740a)
```

## Installation

### macOS

```bash
# Install Homebrew if not installed
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Ruby
brew install ruby

# Add to your shell profile
echo 'export PATH="/usr/local/opt/ruby/bin:$PATH"' >> ~/.zshrc

# Install Jekyll and Bundler
gem install jekyll bundler
```

### Ubuntu/Debian

```bash
sudo apt-get install ruby-full build-essential zlib1g-dev

# Avoid installing gems as root
echo '# Install Ruby Gems to ~/gems' >> ~/.bashrc
echo 'export GEM_HOME="$HOME/gems"' >> ~/.bashrc
echo 'export PATH="$HOME/gems/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc

gem install jekyll bundler
```

### Windows

Use [RubyInstaller for Windows](https://rubyinstaller.org/), then:

```bash
gem install jekyll bundler
```

## Creating a New Site

```bash
# Create a new Jekyll site
jekyll new my-awesome-site

# Navigate to the site directory
cd my-awesome-site

# Build and serve the site
bundle exec jekyll serve

# Open http://localhost:4000 in your browser
```

## Directory Structure

```
my-site/
├── _config.yml      # Site configuration
├── _data/           # Data files (YAML, JSON, CSV)
├── _drafts/         # Unpublished posts
├── _includes/       # Reusable components
├── _layouts/        # Page templates
├── _posts/          # Blog posts
├── _sass/           # Sass partials
├── _site/           # Generated site (don't edit)
├── assets/          # CSS, JS, images
└── index.html       # Homepage
```

## Configuration (_config.yml)

Key settings in your configuration file:

```yaml
title: My Site
description: A description of my site
url: "https://example.com"
baseurl: "" # Subpath, e.g., /blog

# Build settings
markdown: kramdown
theme: minima

# Plugins
plugins:
  - jekyll-feed
  - jekyll-seo-tag

# Collections
collections:
  projects:
    output: true
```

## Common Commands

| Command | Description |
|---------|-------------|
| `jekyll new PATH` | Create a new site |
| `jekyll build` | Build the site |
| `jekyll serve` | Build and serve locally |
| `jekyll serve --drafts` | Include drafts |
| `jekyll serve --livereload` | Auto-reload browser |
| `jekyll clean` | Remove generated files |

## Front Matter

Every content file starts with YAML front matter:

```yaml
---
layout: post
title: "My First Post"
date: 2024-01-15 10:00:00 +0000
categories: [tutorial]
tags: [jekyll, web]
author: Your Name
---
```

## Useful Resources

- [Official Jekyll Documentation](https://jekyllrb.com/docs/)
- [Jekyll Talk Forum](https://talk.jekyllrb.com/)
- [Awesome Jekyll](https://github.com/planetjekyll/awesome-jekyll) - Curated resources
- [Jekyll Themes](https://jekyllthemes.io/)
