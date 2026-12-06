# Dev Notes

## Run locally

```bash
bundle install          # first time only
bundle exec jekyll serve --livereload

# if port 35729 is already in use (livereload conflict):
lsof -ti :35729 | xargs kill -9 && bundle exec jekyll serve --livereload

# or just skip livereload (manual refresh):
bundle exec jekyll serve
```

Open **http://localhost:4000**. Changes reload automatically.

---

## Checks

Run the same checks used before commits:

```bash
./_scripts/check
```

Enable the tracked pre-commit and pre-push hooks once per clone:

```bash
git config core.hooksPath .githooks
```

Pre-commit checks staged whitespace, then both hooks check JavaScript syntax, UI translation-key parity, and a production Jekyll build.

---

## Structure

```
_config.yml             # site config, collections, nav
_cooking/               # one .md file per recipe → /cooking/:name/
_tech/                  # one .md file per tech post → /tech/:name/
_layouts/recipe.html    # layout for recipes
_layouts/article.html   # layout for tech articles (with optional disclaimer)
_includes/              # custom partials (if any)
assets/cooking/         # recipe images → /assets/cooking/slug.jpg
cooking.md              # auto-lists all recipes in _cooking/
tech.md                 # auto-lists all posts in _tech/
index.md                # main profile (EN)
ja.md                   # main profile (JA)
```

---

## Add a new tech post

1. Create `_tech/post-slug.md`
2. Use this frontmatter:

```yaml
---
layout: article
title: "Post Title"
tagline: One-line description.
date: YYYY-MM-DD
type: article        # article | tutorial | blog | note
field: AI            # optional subject for the field filter, e.g. Agriculture
tags: ["tag1", "tag2"]
version: "1.0"
```yaml
generated: false     # true if AI-generated content
author_note: false   # true if AI-generated but includes a human-written section
source_url: ""       # original chat/source link (if generated: true)
prompt: |            # multiline prompt (if generated: true)
  Your prompt here
```

**Content flags — what shows in the article header:**

| `generated` | `author_note` | Displayed as |
|---|---|---|
| `false` | — | *(no flag)* — fully human written |
| `true` | `false` | 🤖 AI-generated content |
| `true` | `true` | 🤖 AI-generated · includes a note from the author |

For a partly assisted article, set `ai_assisted: true` and label each assisted
passage in the Markdown. Wrap an authored or assisted note in an
`<aside class="article-author-note" markdown="1">` or
`<aside class="article-ai-passage" markdown="1">` when it needs to stand apart.
changelog:
  - date: YYYY-MM-DD
    note: Initial publish
references:
  - title: "Reference Title"
    url: "https://..."
    note: "Optional description"
---
```

3. Preview locally, then push

---

## Add a new recipe

1. Create `_cooking/recipe-slug.md`
2. Use this frontmatter:

```yaml
---
layout: recipe
title: Recipe Title
tagline: One-line description.
date: YYYY-MM-DD
tags: [tag1, tag2]
cuisine: "Asian-inspired"
image: /assets/cooking/recipe-slug.jpg
image_alt: "Photo description"
video_url: "https://www.youtube.com/watch?v=..."
prep_minutes: 10
cook_minutes: 35
heat: "Low heat, then a gentle simmer"
pan: "Frying pan with a lid"
---
```

3. Drop image in `assets/cooking/recipe-slug.jpg`
4. Preview locally, then push

Media, times, and stovetop details are optional. Add `{#recipe-method}` to
the method heading directly before its numbered list to enable step markers.
An optional Markdown `story: |` block appears at the top of the recipe slip
beside any photo or video link.
For side-by-side ingredients and method on desktop, wrap those sections in
`<section class="recipe-ingredients" markdown="1">` and
`<section class="recipe-method" markdown="1">`, respectively.

---

## Add a book or film review

Add one Markdown file per title in `_books/` or `_films/`. The filename
becomes the page slug. The Markdown body is your review.

- Books require `title` and `book_author`. Optional fields include `subtitle`,
  `read_on`, `preview_url`, `height_mm`, `thickness_mm`, and `pages`.
  The bookshelf estimates thickness from page count when needed. Set
  `spine_width` and `spine_height` to override the estimated SVG dimensions.
  Use quoted hex values for `spine_color` and `spine_ink` (background and
  text). An optional `spine_author_ink` overrides the author text color.
- Films require `title` and `year`. Optional fields include `director`,
  `runtime_minutes`, `watched_on`, `imdb_url`, `trailer_url`, and `watch_url`
  for an official full-film link.
  Set `original_language` to the work's primary spoken language for its tag and filter.
  For a TV series, set `format: series` to list it on the separate Series shelf.
  Use `episodes` and `network` for its TV metadata.
- Both accept `genres` (a list of existing genre labels), `summary`,
  `image_url` (a direct public HTTPS image URL), and `source_url`.
  Write optional dates as quoted `"YYYY-MM-DD"` strings.

See `_books/team-geek.md` and `_films/interstellar.md` for examples. Entries
appear on the shelves automatically. YouTube trailer links open in the TV
when its screen is large enough for the player.
Prefer trailer uploads from the production company or original distributor
when available.

Bookshelf TODO: When the collection grows, arrange the books in multiple
compartments like a physical bookcase. Each compartment should hold several
books and let readers select a title directly from its spine.

---

## Add a song

- Add a Markdown file in `_songs/` with `title`, `lang`, `track` (release order), and
  optionally `title_lang` and `format`. Put the story of how the song came to be
  in the Markdown body. It appears at `/music/<slug>/` and on the artist page.
- Add `cover` and `cover_alt` when the original artwork is available; `cover`
  accepts a site-relative path or a remote image URL.
- Set `youtube_url` to a YouTube watch or share URL when the lyric video is ready.
  With embedding enabled, the tape deck opens the player and keeps a YouTube link.
  Without a URL, the transport is disabled.
- Set `duration` to the song length in `M:SS` format, for example `"3:14"`.
- Add `genre` and a `credits` list of `role` / `credit` pairs for the release details.
- Edit the artist name and bio in `_data/music.yml`.

## Deploy

```bash
git add .
git commit -m "your message"
git push
```

GitHub Pages builds automatically. Live in ~30s at **https://ashok314.github.io**.

---

## Updating existing content

### Edit any page or article

1. Open the file, make changes
2. Preview locally
3. Push — done

### Get word count and read time for an article

```bash
# body word count (excludes front matter)
awk 'BEGIN{fm=0} /^---/{fm++; next} fm>=2{print}' _tech/your-article.md | wc -w

# total file word count (includes front matter)
wc -w _tech/your-article.md
```

Read time = word count ÷ 200 (average reading speed in wpm). Add to frontmatter:

```yaml
word_count: 1298
read_time: 7
```

---

### Update a tech article (versioned)

1. Edit `_tech/your-article.md`
2. Bump `version` (e.g. `"1.0"` → `"1.1"`)
3. Add `updated` date:
   ```yaml
   updated: YYYY-MM-DD
   ```
4. Add a `changelog` entry:
   ```yaml
   changelog:
     - date: YYYY-MM-DD
       note: What changed
     - date: YYYY-MM-DD
       note: Initial publish
   ```
5. Preview, push

### Add/fix a reference

Edit the `references` list in the frontmatter:
```yaml
references:
  - title: "Title"
    url: "https://..."
    note: "Optional context"
```
No layout changes needed — renders automatically.

### Update the profile

Edit `_data/profile.yml`. Both homepages render that file. `index.md` and `ja.md` only choose the language. English and Japanese for the same sentence sit on the same item (`en` / `ja`), the same idea as `_data/ui.yml`, paired instead of split into two files. URLs live under `urls`. Counts live under `facts`, and a sentence that uses one is split around that number (`before`, `fact`, `after`) so the template prints it. No token replacement.

### Update nav order

Edit `header_pages` in `_config.yml`. Restart Jekyll locally after config changes.
