# aminabaktiyarova.com

Personal site. Jekyll on GitHub Pages.

## Publishing a blog post

1. Copy `POST-TEMPLATE.md` into `_posts/`.
2. Rename it `YYYY-MM-DD-short-title.md`.
3. Fill in the title, date, tags, description, and the text.
4. Commit and push. The post appears in a minute or two.

Tags are free: type whatever you want. The filter bar on `/blog/` builds itself
from the tags used across all posts.

## Editing a page

Each page is one file in the root: `index.html` (About), `research.html`,
`abc.html`, `abe.html`, `contact.html`, `blog.html`, `shop.html`. The lesson and
mentorship pages are in `shop/`. Edit the text between the tags and push.

## Shop

`/shop/` lists the handbooks and guides as covers, then three rows for lessons
and mentorship. Each handbook or guide has its own page at
`/shop/<name>/`, and each kind of lesson or mentorship has its own page:
`/shop/ielts/`, `/shop/admissions/` and `/shop/schools/`. The SAT page is off
(`published: false`), and its old address opens the Shop.

### Adding a handbook or guide

1. Copy any file in `_products/` and give it the new address as its file name,
   for example `_products/ielts-general-reading-handbook.md`. The page opens at
   `/shop/ielts-general-reading-handbook/`.
2. Fill in the fields: `title`, `description` (one sentence for search
   results), `area` (`IELTS` or `Admissions`, used by the filter), `stage`
   (`Aim`, `Build` or `Cross`), `order` (place on
   the Shop page), `cover_title`, `cover_sub`, `lead` (the first paragraph on
   the product page), `text` (the line under the cover on the Shop page),
   `pages`, `language`, `test` or `audience`, `cycle` (only for guides tied to
   an application year), `eur`, `kzt`, `tribute`, `youtube` (leave `""` until
   the video is out) and `inside` (one line per item).
3. Copy the matching file in `_ru_products/` under the same file name and
   translate `title`, `description`, `lead`, `text`, `language`, `test` or
   `audience`, and `inside`. Prices, pages, covers and links come from the
   English file. The Russian page opens at `/ru/shop/<name>/`.

The cover is a drawing in `_includes/cover-art.html` with `cover_title` over it.
A new product needs its own drawing there: one more `elsif` with a word from the
file name. Without one it gets the last drawing in the file. Long titles shrink
to fit.

### Changing prices and lessons

Lessons, mentorship, reviews and services for schools (names, descriptions,
prices in EUR and KZT, and Tribute links) live in `_data/shop.yml`. Handbook
and guide prices live in their own files in `_products/`. When an item has no
Tribute link, its button opens a Telegram chat instead.

### Instant checkout

`_data/buy.yml` holds one Payhip code per item. `live: true` shows the instant
buttons on every page. `live: false` brings back the Tribute buttons.

Telegram, YouTube and email live in `_config.yml`. Change them there and every
page updates.

## AB:E

`/abe/` lists the learning paths, and each path has its own page:
`/abe/english/` and `/abe/mathematics/`. Everything on a path page comes from
one file in `_data/abe/`, for example `_data/abe/english.yml`: the text in
English (`en`) and Russian (`ru`), every stage, every step with its links,
scope, exit test and hours, and the sources. `assets/abe.js` turns the steps
into the map, the dates and the progress, so changing one step updates every
number. Change `checked` to the date the links were last checked.

### Adding a path

1. Copy a file in `_data/abe/` under the new name, for example
   `_data/abe/biology.yml`, and replace its content. Set `slug` to the file name (`biology`) and
   `order` to the place on `/abe/`.
2. Copy `abe/english.html` to `abe/biology.html` and `ru/abe/english.html` to
   `ru/abe/biology.html`, and change `path`, `title`, `description`, `lead`,
   `codes` (the flag labels on the map, one per stage) and `permalink` in each.
   `start_by: step` lists single steps in the Start from menu.

## Illustrated pages

Every page has `skin: ab` in its front matter, which loads `assets/abc.css` after
`assets/style.css`. The bridge on `/` and `/abc/` is `assets/bridge.js`. The
planner on `/abc/` is `_includes/planner.html`: deadlines are in `ROUTES` and
tasks are in `ROWS`.

## Photos

`assets/photos/`. The row on the About page shows them in filename order.

## Russian version

The Russian pages are in `ru/` and open at `/ru/`. Each one has the address of
its English page with `/ru` in front, and the RU and EN link in the header
switches between the two. Russian text for lessons and mentorship is in the
`_ru` fields of `_data/shop.yml`, and Russian handbook pages are in
`_ru_products/`; names and prices are shared with the English Shop. A change to
an English page needs the same change in its `ru/` file.

A Russian blog post goes in `_ru_posts/` under the same file name as the English
post in `_posts/` (for example `2026-11-30-how-i-learned-english.md`). It opens
at the English address with `/ru` in front, and `/ru/blog/` links to it. An
English post with no Russian file is listed on `/ru/blog/` in English.
