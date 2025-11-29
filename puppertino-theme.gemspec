# frozen_string_literal: true

Gem::Specification.new do |spec|
  spec.name          = "puppertino-theme"
  spec.version       = "1.0.0"
  spec.authors       = ["Hafidz Nasruddin"]
  spec.email         = ["hafidz@gmail.com"]

  spec.summary       = "A feature-rich Jekyll theme using Puppertino CSS framework"
  spec.description   = "A clean, responsive Jekyll theme featuring Puppertino CSS, dark/light mode, PrismJS syntax highlighting, simple-jekyll-search, and support for blogs, projects, and digital garden notes."
  spec.homepage      = "https://github.com/apisznasdin/puppertino-theme"
  spec.license       = "MIT"

  spec.metadata["plugin_type"] = "theme"
  spec.metadata["homepage_uri"] = spec.homepage
  spec.metadata["source_code_uri"] = spec.homepage
  spec.metadata["changelog_uri"] = "#{spec.homepage}/blob/main/CHANGELOG.md"

  spec.files = `git ls-files -z`.split("\x0").select do |f|
    f.match(%r!^(assets|_data|_layouts|_includes|_sass|LICENSE|README|_config\.yml)!i)
  end

  spec.required_ruby_version = ">= 2.7.0"

  spec.add_runtime_dependency "jekyll", ">= 4.0", "< 5.0"
  spec.add_runtime_dependency "jekyll-paginate", "~> 1.1"
  spec.add_runtime_dependency "jekyll-seo-tag", "~> 2.8"
  spec.add_runtime_dependency "jekyll-feed", "~> 0.17"
  spec.add_runtime_dependency "jekyll-sitemap", "~> 1.4"

  spec.add_development_dependency "bundler", "~> 2.0"
  spec.add_development_dependency "rake", "~> 13.0"
end
