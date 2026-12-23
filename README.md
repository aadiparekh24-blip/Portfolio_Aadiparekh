# Aadi Parekh: portfolio

A one-page résumé and portfolio, built with HTML and CSS.
Live at <https://aadiparekh24-blip.github.io/Portfolio_Aadiparekh/>

The opening screen is a table of nine 3D objects. Each one stands for something real: a message bubble for Mainsurge, a hundred spheres for the startups screened at Venture Catalysts, a running track for triathlon training, and so on.

## Files

| File | What it does |
|---|---|
| `index.html` | All the content |
| `css/style.css` | All the design, in 13 numbered sections |
| `js/main.js` | Optional extras. The site works without it |
| `assets/images/table/` | The table, day and night, from a range of angles |
| `assets/images/objects/` | Single objects, day and night |
| `assets/images/photos/` | Photographs |
| `assets/fonts/` | Instrument Sans, with its open licence |

## Where each CSS requirement is met

Section numbers refer to the headings in `css/style.css`.

| Requirement | Where | How |
|---|---|---|
| Typography | 1, 2, 3 | One variable font, Instrument Sans. Sizes are custom properties, and `clamp()` scales headings with the screen |
| Colour palette | 2 | Six named colours, such as `--ink` and `--blue`. Night mode only changes these values |
| Element selectors | 3 | `body`, `h1, h2`, `p`, `a`, `img` |
| Class selectors | 4, 7, 8 | `.section`, `.chapter`, `.card`, `.button` |
| ID selectors | 5, 6, 9 to 11 | `#site-header`, `#table`, `#pin-mainsurge`, `#contact` |
| Display | Throughout | `grid`, `flex`, `block`, `inline-block`, `none` |
| Positioning | 5, 6, 8 | `sticky` header, `relative` table, `absolute` dots and timeline markers, `fixed` phone menu |
| Navigation bar | 5, 12 | A row of links on desktop, a menu on phones |
| Sections and cards | 4, 7 | `.section` and `.card` |
| Alignment, spacing, text | 3, 4 | `gap`, `--gutter`, `--section`, `line-height`, `letter-spacing` |
| Flexbox | 5, 11 | `#site-header`, `#main-nav ul`, `.contact-links`, `#site-footer` |
| Grid | 4, 7, 9, 12 | `.chapter`, `.card-grid`, `.schools li`, `.skill-columns` |
| Responsive layout | 12 | Phone styles come first; `@media (min-width: 48rem)` adds columns and turns the menu into a row; `62rem` lays the timeline out from left to right |
| Clean code | All | Commented sections, custom properties, no frameworks |
| GitHub Pages | Below | Published from the `main` branch |

### Three ideas worth being able to explain

1. **Placing the dots.** `#table` is `position: relative`, so the `absolute` dots are measured from it. Each dot's ID sets `--x` and `--y` as percentages, so they stay on their objects at any size.
2. **Night mode without JavaScript.** The switch is a checkbox. `:root:has(#theme-toggle:checked)` matches when it is ticked and replaces the colour values.
3. **Stories on hover and focus.** `.pins button:hover + .story` uses the adjacent sibling selector `+` to show the card that follows the dot.

### What the JavaScript adds

It turns the table, remembers the night switch, closes the phone menu after a tap, and highlights the current section. Turning works like a flip book: the pointer picks one of 25 pictures, or 17 on a phone.

## Updating the site

You can edit any file on GitHub: open it, press the pencil icon, then **Commit changes**. The live site updates shortly afterwards.

**Résumé.** The site has no résumé download at the moment. To add one, create the folder `assets/documents/`, upload the PDF there as `Aadi-Parekh-Resume.pdf`, and paste this as the first item of `<ul class="contact-links">` in `index.html`:

```html
<li><a class="button" href="assets/documents/Aadi-Parekh-Resume.pdf" download>Download résumé (PDF)</a></li>
```

This repository is public, so check first that the PDF holds nothing you want to keep private.

**Mainsurge link.** Once that website is live, add this under the Mainsurge paragraphs in `index.html`, with the real address:

```html
<p><a class="button" href="https://WEBSITE-ADDRESS">Visit Mainsurge</a></p>
```

**A job.** In `index.html`, find `<ol class="timeline">`, copy one `<li>…</li>` block, paste it at the top and edit the text.

**A project.** Find `<div class="card-grid">`, copy an `<article class="card">` and edit it. For a photo, replace the whole `<div class="object">` with
`<img src="assets/images/photos/NAME.webp" width="960" height="720" loading="lazy" alt="What the picture shows">`.

**An article.** Find "Insights (for future use)", move the section out of the comment, and add its link to the navigation.

**Seeing your changes at once.** Browsers keep old copies for about ten minutes. After editing the CSS, raise the number in `css/style.css?v=3` near the top of `index.html`.

**Photos.** Save them as WebP, under about 300 KB, and always write an `alt` description.

**Colours.** Change the values at the top of section 2. Keep `--page` as it is, because the 3D pictures are rendered on exactly that colour.

## Publishing with GitHub Pages

1. In the repository, open **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose `main` and `/ (root)`, then **Save**.

## Previewing on your computer

Run this in the project folder, then open <http://localhost:8000>.

```bash
python3 -m http.server 8000
```
