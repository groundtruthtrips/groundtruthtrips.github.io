# Adding your project to the website

Every trip page (for example `/trips/bintan-2026/`) has a **Projects** section
with one card per student project: a title, an image and a short description.
The card links either to a page on this website or to a website you host
elsewhere.

Each project is one folder:

```
projects/<trip>/<your-project>/index.md
```

- `<trip>` is the trip's file name in `_editions/`, without `.md`
  (e.g. `bintan-2026`).
- `<your-project>` is a short name in lowercase with dashes
  (e.g. `mangrove-monitor`). It becomes the address of your page:
  `/projects/bintan-2026/mangrove-monitor/`.

**Bintan 2026 teams:** your project already has a placeholder page, so you
don't need to create one. Edit the `index.md` in your team's folder:

| Project | Folder |
|---|---|
| Rumah Batik Bintan | `projects/bintan-2026/rumah-batik-bintan/` |
| Bintan Tourism Village | `projects/bintan-2026/bintan-tourism-village/` |
| Gudem Bee Farm | `projects/bintan-2026/gudem-bee-farm/` |
| Kopi Sangit Bawah Langit | `projects/bintan-2026/kopi-sangit-bawah-langit/` |
| D'Bamboo Kamp | `projects/bintan-2026/dbamboo-kamp/` |

You can change everything on it: the title, the card's description and image,
and the suggested sections, which you can rewrite, rename or delete. Until
your project is uploaded, its card photo is greyed out on the trip page:
delete the `placeholder: true` line from the front matter when it is. You can
also turn it into one of the other two kinds below.

You never need to edit any other file: the card appears on the trip page
automatically. Please don't change `_editions/`, `_layouts/`, `_includes/` or
`assets/css/` for your project; ask the organizer if you need something there.

## Choose one of three kinds

### 1. A page on this website (easiest)

Write your page in Markdown; it gets the site's header, footer and style.
Bintan 2026 teams already have such a page. For a new project, copy an
existing one and replace its content:

```bash
cp -r projects/bintan-2026/gudem-bee-farm projects/bintan-2026/my-project
```

Then edit `index.md`. The part between the `---` lines (the "front matter")
fills your card:

```yaml
---
title: "Mangrove Monitor"
description: "One or two sentences that appear on the card."
image: cover.jpg            # an image in your folder (see Images below)
trip: bintan-2026
team: ["Name A", "Name B"]  # optional
---

## The challenge

Write your page here in Markdown: headings, lists, links, images...
```

### 2. Your own website, inside this repository

If you want full control over the look (your own HTML, CSS and JavaScript),
put your site in your folder with an `index.html` that starts with front
matter, plus `layout: null` so the site's template is not applied:

```html
---
title: "Mangrove Monitor"
description: "One or two sentences that appear on the card."
image: cover.jpg
trip: bintan-2026
team: ["Name A", "Name B"]
layout: null
render_with_liquid: false
---
<!DOCTYPE html>
<html lang="en">
  ...your site...
</html>
```

- `render_with_liquid: false` keeps the site generator from touching text such
  as `{{ name }}` in your HTML or JavaScript. Keep it unless you know you need
  it off.
- All other files in your folder (CSS, JS, images, data) are published as they
  are. Link to them with relative paths (`style.css`, `img/map.png`), not paths
  starting with `/`, so they keep working wherever the site is hosted.
- Only `index.html` needs front matter. Other HTML pages in your folder can be
  plain HTML.
- Built a site with a framework (React, Vite, ...)? Commit the **built** output
  (e.g. the contents of `dist/`), with relative asset paths (in Vite:
  `base: "./"`). Add the front matter to the built `index.html`.

### 3. A website hosted elsewhere

If your project lives somewhere else (GitHub Pages, an app store, a
dashboard, an iNaturalist project...), add `external_url`. The card then links
straight there and opens it in a new tab:

```yaml
---
title: "Bintan 2026 Bioblitz"
description: "One or two sentences that appear on the card."
image: cover.jpg
trip: bintan-2026
external_url: "https://www.inaturalist.org/projects/groundtruth-trip-bintan-2026-bioblitz"
---

A sentence or two for anyone who opens this page directly.
```

## Images

- `image` can be a file in your folder (`cover.jpg`), an image already on the
  site (`/assets/images/...`), or a full URL (`https://...`). Without an image
  the card shows a coloured placeholder.
- The card shows the image in a wide 16:9 frame, cropped from the centre.
- Inside your page, show images from your folder with a relative path:
  `![What the photo shows](photo.jpg)`. For images elsewhere on the site, use
  `{{ "/assets/images/..." | relative_url }}`.
- Use photos you took yourself, or that you have permission to use, and check
  with the people in them before publishing.
- Make images small and remove their metadata (which can include GPS
  location) before committing, e.g. with ImageMagick:

  ```bash
  convert original.jpg -auto-orient -resize 1600x -strip -quality 80 cover.jpg
  ```

## Check it locally

You need Ruby and Bundler (see the main `README.md`):

```bash
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000, go to the trip page and check that your card
appears and links to the right place.

## Submit it

1. Create a branch, e.g. `git switch -c project-mangrove-monitor`.
2. Commit only your project folder.
3. Push and open a pull request. The organizer reviews it, and the site is
   updated once it is merged.
