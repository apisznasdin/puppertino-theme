---
layout: note
title: "Template: Project"
topic: "Templates"
description: "Template and guide for adding projects to your portfolio"
tags: [template, project, portfolio]
status: evergreen
date: 2024-01-15
---

This template shows you how to add projects to your portfolio. Projects are stored in `_data/projects.yml` and displayed on the Projects page.

## Project Data Structure

Each project in `_data/projects.yml` follows this structure:

```yaml
- title: "Project Name"
  description: "A brief description of your project (1-2 sentences)"
  image: "/assets/images/project-thumbnail.jpg"  # Optional
  url: "https://live-demo-url.com"               # Optional
  github: "https://github.com/user/repo"          # Optional
  technologies:
    - Technology 1
    - Technology 2
    - Technology 3
```

## Complete Example

Here's a complete `_data/projects.yml` file:

```yaml
# Featured Projects

- title: "E-Commerce Platform"
  description: "A full-stack e-commerce solution with payment processing, inventory management, and real-time analytics dashboard."
  image: "/assets/images/projects/ecommerce.jpg"
  url: "https://demo-ecommerce.example.com"
  github: "https://github.com/username/ecommerce-platform"
  technologies:
    - React
    - Node.js
    - PostgreSQL
    - Stripe
    - Docker

- title: "Weather Dashboard"
  description: "Real-time weather application with 7-day forecasts, interactive maps, and location-based alerts."
  image: "/assets/images/projects/weather.jpg"
  url: "https://weather.example.com"
  github: "https://github.com/username/weather-dashboard"
  technologies:
    - Vue.js
    - OpenWeather API
    - Mapbox
    - PWA

- title: "Task Management API"
  description: "RESTful API for task management with authentication, team collaboration, and webhook integrations."
  github: "https://github.com/username/task-api"
  technologies:
    - Ruby on Rails
    - PostgreSQL
    - Redis
    - JWT

- title: "Portfolio Website"
  description: "Personal portfolio website built with Jekyll and the Puppertino Theme theme."
  url: "https://yoursite.com"
  technologies:
    - Jekyll
    - SCSS
    - JavaScript
```

## Field Reference

| Field | Required | Description |
|-------|----------|-------------|
| `title` | Yes | Project name |
| `description` | Yes | Brief description (keep under 150 chars for best display) |
| `image` | No | Path to thumbnail image (recommended: 800x450px) |
| `url` | No | Link to live demo or project |
| `github` | No | Link to GitHub repository |
| `technologies` | No | List of technologies used |

## Image Guidelines

For best results:

- **Aspect ratio:** 16:9 (recommended)
- **Size:** 800x450px minimum
- **Format:** JPG or PNG
- **Location:** Store in `/assets/images/projects/`

Example image handling:

```yaml
- title: "My Project"
  image: "/assets/images/projects/my-project.jpg"
```

## Tips for Good Project Descriptions

1. **Be concise** - 1-2 sentences max
2. **Highlight key features** - What makes it special?
3. **Use action words** - "Built", "Created", "Developed"
4. **Mention the problem solved** - Why does it exist?

### Good Examples

> "A real-time collaboration tool that helps remote teams stay synchronized across time zones."

> "Machine learning model that predicts customer churn with 94% accuracy, reducing retention costs by 30%."

### Avoid

> "This is a project I made to learn React." (Too vague)

> "A very cool and amazing project with lots of features including..." (Too long)

## Minimal Project Entry

The minimum required fields:

```yaml
- title: "Quick Project"
  description: "A simple description of what this project does."
```

## Ordering Projects

Projects display in the order they appear in the YAML file. Put your best/most recent projects first:

```yaml
# Most impressive project first
- title: "Featured Project"
  # ...

# Then other projects in order of importance
- title: "Second Best"
  # ...
```

## Creating the Projects Page

If not already created, add `projects.html` to your root:

```html
---
layout: projects
title: Projects
description: A showcase of my work
permalink: /projects/
---

Optional introduction text above your projects grid.
```
