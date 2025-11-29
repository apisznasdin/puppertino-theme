---
layout: note
title: "CSS Grid Basics"
topic: "Getting Started"
description: "Essential concepts for CSS Grid layout"
tags: [css, layout, grid]
status: evergreen
date: 2024-01-14
related_notes:
  - getting-started-with-jekyll
---

CSS Grid is a powerful layout system for creating two-dimensional layouts.

## Basic Setup

```css
.container {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 2rem;
}
```

## Key Properties

### Container Properties

- `grid-template-columns` - Defines column tracks
- `grid-template-rows` - Defines row tracks
- `gap` - Spacing between items
- `justify-items` - Horizontal alignment
- `align-items` - Vertical alignment

### Item Properties

- `grid-column` - Column placement
- `grid-row` - Row placement
- `justify-self` - Individual horizontal alignment
- `align-self` - Individual vertical alignment

## Common Patterns

### Holy Grail Layout

```css
.layout {
  display: grid;
  grid-template: 
    "header header header" auto
    "nav main aside" 1fr
    "footer footer footer" auto
    / 200px 1fr 200px;
}
```

## Resources

- [CSS-Tricks Complete Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [MDN Grid Documentation](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
