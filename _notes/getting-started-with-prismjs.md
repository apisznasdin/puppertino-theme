---
layout: note
title: "Getting Started with PrismJS"
topic: "Getting Started"
description: "Syntax highlighting for code blocks using PrismJS"
tags: [prismjs, syntax-highlighting, code, tutorial]
status: evergreen
date: 2024-01-15
---

PrismJS is a lightweight, extensible syntax highlighter used in this theme to make code blocks beautiful and readable.

## What is PrismJS?

PrismJS is a syntax highlighting library that:

- Supports 300+ languages
- Offers multiple themes
- Is lightweight (~2KB minified)
- Works without dependencies
- Supports plugins for extra features

## How It Works in This Theme

This theme uses PrismJS with the **Okaidia** theme (dark background), loaded via CDN. Jekyll's built-in Rouge highlighter is disabled to prevent conflicts.

### Configuration

In `_config.yml`:

```yaml
# Disable Rouge highlighter
highlighter: none

kramdown:
  syntax_highlighter: none
  syntax_highlighter_opts:
    disable: true
```

### CDN Loading

In the layout:

```html
<!-- PrismJS Theme -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism-okaidia.min.css">

<!-- PrismJS Core -->
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js"></script>

<!-- Autoloader for languages -->
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/plugins/autoloader/prism-autoloader.min.js"></script>
```

## Writing Code Blocks

### Markdown Syntax

Use fenced code blocks with language identifier:

````markdown
```javascript
const greeting = "Hello, World!";
console.log(greeting);
```
````

### Result

```javascript
const greeting = "Hello, World!";
console.log(greeting);
```

## Supported Languages

Here are some commonly used language identifiers:

| Language | Identifier |
|----------|------------|
| JavaScript | `javascript` or `js` |
| TypeScript | `typescript` or `ts` |
| Python | `python` or `py` |
| Ruby | `ruby` or `rb` |
| HTML | `html` |
| CSS | `css` |
| SCSS/Sass | `scss` or `sass` |
| JSON | `json` |
| YAML | `yaml` or `yml` |
| Bash/Shell | `bash` or `shell` |
| SQL | `sql` |
| PHP | `php` |
| Java | `java` |
| C/C++ | `c` or `cpp` |
| Go | `go` |
| Rust | `rust` |
| Swift | `swift` |
| Kotlin | `kotlin` |
| Markdown | `markdown` or `md` |

## Code Examples

### Python

```python
def fibonacci(n):
    """Generate Fibonacci sequence up to n."""
    a, b = 0, 1
    while a < n:
        yield a
        a, b = b, a + b

# Print first 10 Fibonacci numbers
for num in fibonacci(100):
    print(num)
```

### Ruby

```ruby
class Person
  attr_accessor :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end

  def greet
    "Hello, I'm #{@name} and I'm #{@age} years old."
  end
end

person = Person.new("Alice", 30)
puts person.greet
```

### HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Page</title>
</head>
<body>
  <header>
    <h1>Welcome</h1>
  </header>
  <main>
    <p>Hello, World!</p>
  </main>
</body>
</html>
```

### CSS

```css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 1rem;
}

.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

.card:hover {
  transform: translateY(-4px);
}
```

### Bash

```bash
#!/bin/bash

# Deploy script
echo "Starting deployment..."

# Build the site
bundle exec jekyll build

# Deploy to server
rsync -avz --delete _site/ user@server:/var/www/html/

echo "Deployment complete!"
```

### JSON

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "scripts": {
    "build": "jekyll build",
    "serve": "jekyll serve --livereload"
  },
  "dependencies": {
    "prismjs": "^1.29.0"
  }
}
```

## Available Themes

PrismJS offers several themes:

| Theme | Description |
|-------|-------------|
| `prism` | Default light theme |
| `prism-dark` | Dark theme |
| `prism-okaidia` | Monokai-inspired (used here) |
| `prism-tomorrow` | Tomorrow Night |
| `prism-twilight` | Twilight |
| `prism-solarizedlight` | Solarized Light |
| `prism-coy` | Coy theme |
| `prism-funky` | Funky gradient |

To change themes, update the CDN link:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism-tomorrow.min.css">
```

## Useful Plugins

PrismJS has many plugins. Add via CDN:

### Line Numbers

```html
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/plugins/line-numbers/prism-line-numbers.min.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/plugins/line-numbers/prism-line-numbers.min.css">
```

### Copy to Clipboard

```html
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/plugins/copy-to-clipboard/prism-copy-to-clipboard.min.js"></script>
```

### Line Highlight

```html
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/plugins/line-highlight/prism-line-highlight.min.js"></script>
```

## Resources

- [PrismJS Website](https://prismjs.com/)
- [PrismJS GitHub](https://github.com/PrismJS/prism)
- [Supported Languages](https://prismjs.com/#supported-languages)
- [Available Plugins](https://prismjs.com/#plugins)
