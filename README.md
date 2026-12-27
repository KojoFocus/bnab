# BNAB Website

Website for BNAB Ghana Ltd, built on the App Router.

The site is deliberately minimal: one typeface, one left edge, space and
hairlines instead of cards, and no icons beside text. Type scale, banner heights
and button sizes come from **[mi.com/global](https://www.mi.com/global/)**.
Before adding a section, a fifth service to a line, or a new control, check
whether something existing can carry it.

## Structure

```
app/
  layout.js          root layout — Nav, Footer, font, globals.css
  globals.css        design tokens + all component styles
  page.js            /                 homepage
  construction/      /construction     line page
  technology/        /technology       line page
  port-services/     /port-services    line page
  consulting/        /consulting       line page (project management, training)
  projects/          /projects         road contracts, photo record, upcoming (Odawna)
  about/             /about            about, mission, values, leadership
  contact/           /contact          office, post, email, phone, hours
  privacy/           /privacy          privacy note and photo credits
  fonts/             Inter, bundled
components/
  content.js      all copy, photo references and credits
  Nav.js          seven links; a drawer below 1025px
  Hero.js         four-slide carousel, one per service line
  Featured.js     the four service lines on the homepage
  ServiceGrid.js  a row of short entries (services, lines, values)
  LinePage.js     shared body for the four line pages
  Projects.js     a row of three projects
  PhotoStrip.js   a row of project photographs with a caption
  About.js        full version for /about, AboutSummary for the homepage
  Leadership.js   the five leaders, in the brochure's order
  PageHeader.js   interior page header
  Footer.js, Brand.js, icons.js
public/
  bnab_logo.png   the logo
  photos/         BNAB's photographs, plus stock- images for the gaps
```

## Design tokens

Metrics are lifted from mi.com's own stylesheets, not eyeballed — the banner,
info column, type steps and buttons match theirs at the same breakpoints.

| Token | ≤720 | 721–1024 | 1025–1440 | ≥1441 |
| --- | --- | --- | --- | --- |
| Header height | 72px | 72px | 72px | 80px |
| Logo, header | 46px | 46px | 46px | 54px |
| Logo, footer | 52px | 52px | 52px | 60px |
| Side padding | 16px | 32px | 32px | 32px |
| Content width | — | 1000px | 1180px | 1400px |
| Banner height | 480px | 360px | 476px | 600px |
| Hero info column | 100% | 360px | 400px | 520px |
| Hero title / subtitle | 28/16 | 32/16 | 36/18 | 48/24 |
| Buttons | 28px | 32px | 36px | 40px |
| Section titles | 21px | 24px | 28px | 32px |

## Typeface

mi.com runs **MiSans Latin**, a neo-grotesque with a tall x-height, open
apertures and an even rhythm. With no webfont of our own we were falling back
to Segoe UI on Windows — a humanist face with a calligraphic `a` and a
curved-tail `g`. At identical sizes it reads nothing like the reference, and
that difference is easy to mistake for a sizing problem.

We use **Inter**, the closest freely licensed stand-in. The Latin variable file
is bundled at `app/fonts/inter-latin.woff2` and loaded with `next/font/local`.
It used to come from `next/font/google`, which downloads at compile time. In
development the page and the stylesheet ended up with different generated names
for the font, and the whole site fell back to Times.

## Colour

A warm near-neutral base and one gold. Nothing is pure black or pure white.

| Token | Hex | Role |
| --- | --- | --- |
| `--gold` | `#f2c700` | Straight off the logo. The carousel bar only |
| `--ink` | `#1a1917` | Headings, buttons |
| `--charcoal` | `#2b2a28` | Footer |
| `--body` | `#6e6a63` | Body and secondary text |
| `--muted` | `#9a958c` | Small labels |
| `--surface` | `#faf9f7` | Page |
| `--card` | `#f2efea` | Alternate section ground |
| `--line` / `--track` | `#e6e3dd` / `#d8d4cc` | Hairlines, light and stronger |

Gold on the page colour is 1.6:1, so it can never be text or a button.

## The hero's photo column

mi.com's banner artwork is a single full-bleed image with its own graded
backdrop painted in, and roughly 40% of the frame deliberately left clear so
the copy has somewhere to land. Our photography is documentary and fills the
frame edge to edge, so we reserve that clear area instead: the photo sits in
its own box starting right of the copy, and `.hero__feather` softens its inner
edge into the page so it still reads as one bleed rather than two panels.

`--media-left` is `max(48%, 510px)`, not a flat percentage. The info column is
a fixed width (360/400/520px), so its right edge as a *fraction* of the
viewport moves as the content box hits its max-width. Around 1025px the box is
clamped by the viewport, the copy starts hard left, and the 400px column
reaches 47% — a flat 48% would leave a 12px gap. The 510px floor guarantees at
least **30px** of clearance at every width from 901px to 2560px (narrowest:
30px, at exactly 1025px).

Below 901px the photo goes full-bleed and the feather runs top-to-bottom
instead, with the copy at the top.

## Interior page headers

Same photo-column idea as the hero, but the header is short, so its bottom
edge is visible where the hero's never is. `.page-header__feather` therefore
layers two gradients: the inner-edge blend, and a **bottom dissolve** so the
photograph fades into the section below instead of stopping on a hard
horizon.

The inner blend is also tighter than the hero's — opaque to 8% and clear by
24%, against the hero's 14%/34%. The copy sits entirely left of the image box
on these pages, so a wide wash was fogging a fifth of the photo for no reason.

Below 901px there is no clear ground beside the copy, and the site photographs
are too dark to set grey text on, so the photo stacks beneath the text instead.

## Routing

Nav and Footer live in `app/layout.js`, so every route carries them. Each line
page is its own folder rather than one dynamic segment — a root-level `[slug]`
would swallow `/about` and `/contact` too.

The navigation collapses into the drawer at 1024px: seven links are too
tight beside the logo below that.

## Running it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Content

Everything in `components/content.js` comes from the **BNAB company brochure,
December 2026**: services, projects, clients, leadership, figures and
departmental emails. The wording is plainer than the brochure's, but it should
never claim more than the brochure does.

Three things are not in the brochure. BNAB supplied the Adjiringanor street
address in December 2026. The office hours and the +233 24 222 2231 number are
carried over from earlier versions of the site.

The old CMS (`bnab-tech-website.vercel.app`) is **no longer a source**. Its
leaders (Jane Doe, John Smith, Alice Johnson), its twelve projects and its
client and success-rate figures were filler.

BNAB confirmed in December 2026: **Mamford** and **Agona Abrema** are spelled
as the brochure prints them, Odawna is shown under **Upcoming projects**, and BNAB does every part of
the cell site and CRM/ERP work (building, supplying, installing, maintaining).

### Worth confirming with BNAB

- The brochure's "Ghana Highways Authority" was corrected to **Ghana Highway
  Authority**.
- The mission and vision on /about are plainer versions of the brochure's
  statements, not the official wording.
- The office hours and the +233 24 222 2231 number, carried over from the old
  site.

## Photography

`public/photos` holds BNAB's own photographs, extracted from the brochure PDF.
They are about 720px wide (the Odawna design visuals about 450px), which is
enough for the layout but soft on high-density screens. Replace them with the
originals under the same file names when available.

The brochure has no telecom, office or port photography, so the `stock-`
images fill those gaps: the cell site on Technology, the office meeting on
Consulting, and the container terminal and four Mombasa Port shots on Port
Services. They come from Wikimedia Commons and are credited on /privacy
under their own licences. Each has a `shot` brief in `content.js` for the BNAB
photograph that should replace it; drop the credit when it does.

## Still to do

- BNAB's own photographs of cell sites, their office and port crews, and the
  original files for the rest.
- Social accounts: add them to `SOCIAL` in `content.js` and the footer icons
  appear.
- BNAB should read /privacy before launch. It says the site has no forms,
  cookies or analytics, so it needs changing if any of those are added.
