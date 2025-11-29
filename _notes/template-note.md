---
layout: note
title: "Template: Note"
topic: "Templates"
description: "Template and guide for creating digital garden notes"
tags: [template, note, digital-garden]
status: evergreen
date: 2024-01-15
---

This template shows you how to create notes for your digital garden. Notes are stored in the `_notes` collection and grouped by topic.

## Note Front Matter

Every note requires YAML front matter:

```yaml
---
layout: note
title: "Your Note Title"
topic: "Topic Name"
description: "Brief description for previews"
tags: [tag1, tag2, tag3]
status: seedling  # seedling, growing, or evergreen
date: 2024-01-15
related_notes:
  - other-note-slug
  - another-note-slug
---

Your note content here...
```

## Front Matter Reference

| Field | Required | Description |
|-------|----------|-------------|
| `layout` | Yes | Always `note` |
| `title` | Yes | Note title |
| `topic` | Yes | Topic for accordion grouping |
| `description` | No | Brief description (shown in lists) |
| `tags` | No | List of tags for categorization |
| `status` | No | Growth stage indicator |
| `date` | No | Last updated date |
| `related_notes` | No | List of related note slugs |

## Growth Status

Notes can have a status indicating their maturity:

| Status | Emoji | Description |
|--------|-------|-------------|
| `seedling` | 🌱 | New, rough ideas |
| `growing` | 🌿 | Developing, needs more work |
| `evergreen` | 🌲 | Mature, well-developed |

## Complete Example

Save this as `_notes/my-new-note.md`:

```yaml
---
layout: note
title: "Understanding CSS Flexbox"
topic: "Web Development"
description: "A practical guide to CSS Flexbox layout"
tags: [css, flexbox, layout, tutorial]
status: growing
date: 2024-01-15
related_notes:
  - css-grid-basics
---

# Understanding CSS Flexbox

Flexbox is a one-dimensional layout method for arranging items in rows or columns.

## Basic Setup

```css
.container {
  display: flex;
}
```

## Main Concepts

- **Main axis** - Primary direction (row or column)
- **Cross axis** - Perpendicular to main axis
- **Flex container** - Parent element with `display: flex`
- **Flex items** - Direct children of container

## Common Properties

### Container Properties

| Property | Description |
|----------|-------------|
| `flex-direction` | Sets the main axis |
| `justify-content` | Aligns items on main axis |
| `align-items` | Aligns items on cross axis |
| `flex-wrap` | Controls wrapping |

### Item Properties

| Property | Description |
|----------|-------------|
| `flex-grow` | How much item grows |
| `flex-shrink` | How much item shrinks |
| `flex-basis` | Initial size |
| `align-self` | Override alignment |

## Resources

- [CSS-Tricks Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [MDN Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)
```

## Topic Organization

Notes are grouped by topic in the accordion. Choose topics that make sense for your content:

**Example Topics:**
- Web Development
- Programming
- Design
- Tools & Workflow
- Learning
- Personal
- Book Notes
- Ideas

## File Naming

Use kebab-case for note filenames:

```
_notes/
├── css-grid-basics.md
├── getting-started-with-jekyll.md
├── my-favorite-tools.md
└── book-notes-atomic-habits.md
```

The filename (without `.md`) becomes the slug used for:
- URLs: `/notes/css-grid-basics/`
- Related notes: `related_notes: [css-grid-basics]`

## Linking Between Notes

### Internal Links

Link to other notes using relative URLs:

```markdown
See also: [CSS Grid Basics](/notes/css-grid-basics/)
```

### Related Notes

Use the `related_notes` front matter to show connections:

```yaml
related_notes:
  - css-grid-basics
  - responsive-design-principles
```

These appear in the note footer automatically.

## Writing Tips

1. **Start small** - Notes can be brief initially
2. **Update often** - Digital gardens are meant to grow
3. **Link liberally** - Connect related ideas
4. **Use the status** - It's okay to publish "seedlings"
5. **Be specific** - Focused notes are more useful

## Creating the Notes Index

If not already created, add `notes.html`:

```html
---
layout: notes
title: Notes
description: A digital garden of interconnected thoughts
permalink: /notes/
---

Welcome to my digital garden. These notes are works in progress.
```
