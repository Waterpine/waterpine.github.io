# waterpine.github.io
homepage

## Local preview (macOS)

With Homebrew Ruby 3.3 installed, run:

```sh
export PATH="$(brew --prefix ruby@3.3)/bin:$PATH"
cd ~/Desktop/waterpine.github.io
bundle install
bundle exec jekyll serve
```

Open `http://localhost:4000/blogs/` in your browser. Save a Markdown file,
wait for Jekyll to regenerate the site, then refresh the browser. Stop the server
with Control-C. Generated pages, caches, and local dependency directories are ignored
by Git.

## Blogs

The homepage links to `/blogs/`, which automatically lists published posts newest first.
Each title opens its own article page. GitHub Pages builds the directory and articles
with Jekyll; opening the source HTML directly does not render the templates.

To publish a post:

1. Copy `_drafts/first-post.md` to `_posts/YYYY-MM-DD-your-post-slug.md`
   (create `_posts/` for the first article).
2. Replace the title, description, tags, and body with your content. Use the publication
   date in the filename. Future-dated posts stay hidden until that date.
3. Commit and push through the repository's normal GitHub Pages workflow.

The article URL will be `/blogs/your-post-slug/`. Drafts in `_drafts/` do not appear
on the public site. Shared article layouts live in `_layouts/` and blog styles in
`blogs/blog.css`.

Set `authors` in each post's front matter to list one or more authors:

```yaml
authors: [Song Bian, Author A, BC]
```

Authors appear below the article title in the supplied order. If the list is empty
or omitted, the article defaults to Song Bian.

For images in posts, use paths relative to the Markdown file, such as
`![Workflow](../pic/blogs/formal/agent_fm.png)`. This works in VS Code's Markdown
preview. The post layout converts `../pic/` image paths to the site's `/pic/`
asset path during rendering, including any configured Jekyll base URL.

The first post is `_posts/2026-12-01-formal.md`, available at `/blogs/formal/`.
It contains a short summary and editable reading-note sections with a link to
Lilian Weng's original article. Edit its front matter and Markdown body directly;
keep source attribution for any material you retain from the reference.
