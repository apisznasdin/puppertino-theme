---
layout: note
title: "Getting Started with Puppertino"
topic: "Getting Started"
description: "Learn about Puppertino CSS framework and its Apple-inspired design"
tags: [css, puppertino, design, framework]
status: evergreen
date: 2024-01-15
---

Puppertino is a CSS framework inspired by Apple's Human Interface Guidelines. It provides a clean, minimal aesthetic that looks great on all devices.

## What is Puppertino?

Puppertino is a lightweight CSS library that brings Apple's design language to the web. It includes:

- Pre-styled UI components
- Apple-inspired typography
- Clean, minimal aesthetic
- Mobile-friendly design

## Installation

### CDN (Recommended)

Add to your HTML `<head>`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/puppertino@1.0.0/dist/css/puppertino.min.css">
```

### npm

```bash
npm install puppertino
```

### Download

Download from [GitHub](https://github.com/nickcoffey/puppertino) and include locally:

```html
<link rel="stylesheet" href="/path/to/puppertino.min.css">
```

## Core Components

### Buttons

```html
<button class="p-btn">Default Button</button>
<button class="p-btn p-btn-primary">Primary</button>
<button class="p-btn p-btn-secondary">Secondary</button>
<button class="p-btn p-btn-small">Small</button>
<button class="p-btn p-btn-large">Large</button>
```

### Form Elements

**Text Input:**

```html
<input type="text" class="p-input" placeholder="Enter text...">
```

**Select:**

```html
<select class="p-select">
  <option>Option 1</option>
  <option>Option 2</option>
</select>
```

**Checkbox:**

```html
<label class="p-checkbox">
  <input type="checkbox">
  <span class="p-checkbox-checkmark"></span>
  Label text
</label>
```

**Toggle Switch:**

```html
<label class="p-switch">
  <input type="checkbox">
  <span class="p-switch-toggle"></span>
</label>
```

### Cards

```html
<div class="p-card">
  <div class="p-card-header">
    <h3>Card Title</h3>
  </div>
  <div class="p-card-body">
    <p>Card content goes here.</p>
  </div>
  <div class="p-card-footer">
    <button class="p-btn p-btn-primary">Action</button>
  </div>
</div>
```

### Alerts

```html
<div class="p-alert p-alert-info">Info message</div>
<div class="p-alert p-alert-success">Success message</div>
<div class="p-alert p-alert-warning">Warning message</div>
<div class="p-alert p-alert-danger">Error message</div>
```

### Navigation

```html
<nav class="p-nav">
  <ul>
    <li><a href="/" class="active">Home</a></li>
    <li><a href="/about">About</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>
```

## Typography

Puppertino uses system fonts for a native feel:

```css
font-family: -apple-system, BlinkMacSystemFont, 
             "Segoe UI", Roboto, Oxygen, Ubuntu, 
             Cantarell, "Open Sans", "Helvetica Neue", 
             sans-serif;
```

### Headings

All heading styles follow Apple's typographic scale for clean, readable content.

### Body Text

Default body text is optimized for readability with appropriate line-height and letter-spacing.

## Color Palette

Puppertino uses colors inspired by macOS:

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | `#007aff` | Links, primary actions |
| Success Green | `#34c759` | Success states |
| Warning Orange | `#ff9500` | Warnings |
| Danger Red | `#ff3b30` | Errors, destructive |
| Gray 1 | `#8e8e93` | Secondary text |
| Gray 2 | `#aeaeb2` | Borders, dividers |
| Gray 3 | `#c7c7cc` | Backgrounds |

## Best Practices

1. **Keep it simple** - Don't overcrowd your UI
2. **Use whitespace** - Give elements room to breathe
3. **Consistent spacing** - Use the built-in spacing classes
4. **Mobile first** - Design for touch interfaces
5. **Accessibility** - Ensure proper contrast ratios

## Customization

Override Puppertino variables in your own CSS:

```css
:root {
  --p-color-primary: #5856d6; /* Purple instead of blue */
  --p-border-radius: 12px;    /* Rounder corners */
}
```

## Resources

- [Puppertino GitHub](https://github.com/nickcoffey/puppertino)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [CSS-Tricks: System Font Stack](https://css-tricks.com/snippets/css/system-font-stack/)
