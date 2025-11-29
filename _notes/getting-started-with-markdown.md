---
layout: note
title: "Getting Started with Markdown"
topic: "Getting Started"
description: "Learn Markdown syntax for writing content in Jekyll"
tags: [markdown, writing, syntax, tutorial]
status: evergreen
date: 2024-01-15
related_notes:
  - getting-started-with-jekyll
---

Markdown is a lightweight markup language that you can use to add formatting elements to plain text. It's the primary way to write content in Jekyll.

## Why Markdown?

- **Easy to learn** - Simple, intuitive syntax
- **Readable** - Plain text is readable even without rendering
- **Portable** - Works everywhere, no special software needed
- **Flexible** - Converts to HTML, PDF, and more

## Basic Syntax

### Headings

```markdown
# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6
```

### Text Formatting

```markdown
**Bold text**
*Italic text*
***Bold and italic***
~~Strikethrough~~
`Inline code`
```

Result: **Bold text**, *Italic text*, ***Bold and italic***, ~~Strikethrough~~, `Inline code`

### Links and Images

```markdown
[Link text](https://example.com)
[Link with title](https://example.com "Title")

![Alt text](image.jpg)
![Alt text](image.jpg "Image title")
```

### Lists

**Unordered list:**

```markdown
- Item 1
- Item 2
  - Nested item
  - Another nested
- Item 3
```

**Ordered list:**

```markdown
1. First item
2. Second item
3. Third item
```

**Task list:**

```markdown
- [x] Completed task
- [ ] Incomplete task
- [ ] Another task
```

### Blockquotes

```markdown
> This is a blockquote.
> It can span multiple lines.
>
> — Author Name
```

> This is a blockquote.
> It can span multiple lines.
>
> — Author Name

### Code Blocks

**Inline code:** Use single backticks: \`code\`

**Fenced code blocks:** Use triple backticks with language:

````markdown
```javascript
function hello() {
  console.log("Hello, World!");
}
```
````

### Tables

```markdown
| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |
```

| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

### Horizontal Rule

```markdown
---
```

---

## Extended Syntax

### Footnotes

```markdown
Here's a sentence with a footnote.[^1]

[^1]: This is the footnote content.
```

### Definition Lists

```markdown
Term
: Definition of the term
```

### Abbreviations

```markdown
The HTML specification is maintained by the W3C.

*[HTML]: Hyper Text Markup Language
*[W3C]: World Wide Web Consortium
```

## Jekyll-Specific Features

### Front Matter Variables

Use variables in your content:

```markdown
---
title: My Post
author: John Doe
---

This post was written by {{ page.author }}.
```

### Linking to Posts

```markdown
{% raw %}{% post_url 2024-01-15-my-post %}{% endraw %}
```

### Including Files

```markdown
{% raw %}{% include footer.html %}{% endraw %}
```

## Best Practices

1. **Use descriptive link text** - Avoid "click here"
2. **Add alt text to images** - For accessibility
3. **Keep paragraphs short** - Easier to read
4. **Use headings for structure** - Helps navigation
5. **Preview before publishing** - Check rendering

## Tools and Resources

- [Markdown Guide](https://www.markdownguide.org/)
- [Dillinger](https://dillinger.io/) - Online Markdown editor
- [StackEdit](https://stackedit.io/) - In-browser Markdown editor
- [Typora](https://typora.io/) - Desktop Markdown editor
