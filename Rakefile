# frozen_string_literal: true

require "bundler/gem_tasks"

task default: :build

desc "Build the theme gem"
task :build do
  system "gem build puppertino-theme.gemspec"
end

desc "Install the theme gem locally"
task :install => :build do
  system "gem install puppertino-theme-*.gem"
end

desc "Clean up gem files"
task :clean do
  Dir.glob("puppertino-theme-*.gem").each { |f| File.delete(f) }
end
