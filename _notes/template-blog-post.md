---
layout: note
title: "Template: Blog Post"
topic: "Templates"
description: "Template and guide for writing blog posts"
tags: [template, blog, post, writing]
status: evergreen
date: 2024-01-15
---

This template shows you how to create blog posts. Posts are stored in the `_posts` folder and appear on your blog page.

## Post File Naming

Posts must follow this naming convention:

```
YEAR-MONTH-DAY-title.md
```

Examples:
```
_posts/
├── 2024-01-15-my-first-post.md
├── 2024-01-20-learning-jekyll.md
└── 2024-02-01-web-development-tips.md
```

The date in the filename determines the post's publish date.

## Post Front Matter

Every post requires YAML front matter:

```yaml
---
layout: post
title: "Your Post Title"
date: 2024-01-15 10:00:00 +0000
categories: [Category1, Category2]
tags: [tag1, tag2, tag3]
author: Your Name
excerpt: "Custom excerpt for previews (optional)"
---

Your post content here...
```

## Front Matter Reference

| Field | Required | Description |
|-------|----------|-------------|
| `layout` | Yes | Always `post` |
| `title` | Yes | Post title (in quotes if special chars) |
| `date` | Yes | Publish date and time |
| `categories` | No | List of categories |
| `tags` | No | List of tags |
| `author` | No | Author name |
| `excerpt` | No | Custom excerpt for previews |
| `reading_time` | No | Set to `false` to hide |

## Complete Example

Save as `_posts/2024-01-15-complete-guide-to-jekyll.md`:

```yaml
---
layout: post
title: "A Complete Guide to Jekyll"
date: 2024-01-15 09:00:00 +0000
categories: [Tutorial, Web Development]
tags: [jekyll, static-sites, ruby, tutorial]
author: Your Name
---

Jekyll is a powerful static site generator that transforms your plain text into beautiful websites.

## Introduction

In this guide, we'll cover everything you need to know to get started with Jekyll.

## Prerequisites

Before we begin, make sure you have:

- Ruby installed (version 2.5+)
- Basic command line knowledge
- A text editor

## Installation

First, install Jekyll and Bundler:

```bash
gem install jekyll bundler
```

## Creating Your First Site

Run the following command:

```bash
jekyll new my-site
cd my-site
bundle exec jekyll serve
```

## Configuration

Edit `_config.yml` to customize your site:

```yaml
title: My Awesome Site
description: A blog about web development
author: Your Name
```

## Writing Posts

Create a new file in `_posts`:

```markdown
---
layout: post
title: "Hello World"
date: 2024-01-15
---

This is my first post!
```

## Conclusion

Jekyll is a fantastic tool for creating static sites. Happy blogging!

## Further Reading

- [Jekyll Documentation](https://jekyllrb.com/docs/)
- [Liquid Template Language](https://shopify.github.io/liquid/)
```

## Categories vs Tags

Use both to organize content:

**Categories:**
- Broad groupings
- Usually 1-2 per post
- Used for site structure
- Examples: Tutorial, Review, Personal, News

**Tags:**
- Specific descriptors
- Can have many per post
- Used for detailed filtering
- Examples: javascript, productivity, book-review

## Writing Tips

### Good Post Structure

1. **Hook** - Grab attention in the first paragraph
2. **Problem** - What issue are you addressing?
3. **Solution** - Your main content
4. **Conclusion** - Summarize key points
5. **Call to Action** - What should readers do next?

### Formatting Best Practices

- Use **headings** to break up content (H2, H3)
- Keep **paragraphs short** (3-4 sentences)
- Include **code examples** when relevant
- Add **images** to illustrate points
- Use **lists** for scannable information

### SEO Tips

1. **Descriptive title** - Include keywords naturally
2. **Meta description** - Use `excerpt` front matter
3. **Headings** - Use logical H2/H3 hierarchy
4. **Internal links** - Link to other posts
5. **Alt text** - Describe images for accessibility

## Adding Images

Store images in `/assets/images/posts/`:

```markdown
![Description of image](/assets/images/posts/my-image.jpg)
```

With caption:

```markdown
![Description](/assets/images/posts/my-image.jpg)
*Caption text here*
```

## Drafts

For work-in-progress posts, use the `_drafts` folder:

```
_drafts/
└── upcoming-post.md
```

Drafts don't need dates in filenames. Preview with:

```bash
bundle exec jekyll serve --drafts
```

## Scheduling Posts

Posts with future dates won't appear until that date. To preview:

```bash
bundle exec jekyll serve --future
```

## Code in Posts

Use fenced code blocks:

````markdown
```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```
````

Inline code uses backticks: \`const x = 1\`

## Creating the Blog Index

If not already created, add `blog.html`:

```html
---
layout: blog
title: Blog
description: Latest posts and articles
permalink: /blog/
---
```

This uses pagination configured in `_config.yml`:

```yaml
paginate: 10
paginate_path: "/blog/page:num/"
```
