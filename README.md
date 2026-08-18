# BNAB Website — Next.js prototype

Homepage prototype for BNAB Solutions, built on the App Router.

Layout and design follow **[mi.com/global](https://www.mi.com/global/)**: a slim
sticky header, a light hero carousel, an underlined tab section, a three-up
explore grid, four support links, and a dark footer. White page, near-monochrome
type, a lot of air.

## Structure

```
app/
  layout.js          root layout — Nav, Footer, font, globals.css
  globals.css        design tokens + all component styles
  page.js            /                 homepage
  technology/        /technology       line page
  construction/      /construction     line page
  port-services/     /port-services    line page
  projects/          /projects         all 12, grouped by line
  about/             /about            about, stats, values, leadership
  contact/           /contact          contact details, office, hours
components/
  Brand.js           the logo, header and footer sizes
  PageHeader.js      interior page header
  ServiceGrid.js     services as icon cards, deep-linkable
  ProjectGrid.js     project cards
  LinePage.js        shared body for the three line pages
  content.js      all copy, image references and photo briefs
  icons.js        inline SVG icon set (mi.com uses an icon font; we inline)
  Nav.js          sticky header, routed dropdown, mobile drawer
  Hero.js         3-slide carousel — photo column, copy on clear ground
  Featured.js     tabbed service lines — lead card + every service as icons
  Projects.js     all 12 projects, category / location / year
  About.js        about copy, four stats, four values
  Leadership.js   three leaders
  Contact.js      email, phone, address, office hours
  Footer.js       service columns, real contact block, social, region
public/
  bnab_logo.png   used in the header
```

## Design tokens

Metrics are lifted from mi.com's own stylesheets, not eyeballed — the banner,
content box, info column, card rows, type steps and buttons all match theirs at
the same breakpoints.

| Token | ≤720 | 721–1024 | 1025–1440 | ≥1441 |
| --- | --- | --- | --- | --- |
| Header height | 72px | 72px | 72px | 80px |
| Logo, header | 46px | 46px | 46px | 54px |
| Logo, footer | 52px | 52px | 52px | 60px |
| Side padding | 16px | 32px | 32px | 32px |
| Content width | — | 1000px | 1180px | 1400px |
| Banner height | 480px | 360px | 476px | 600px |
| Banner content box | 300×412 | 900×260 | 1080×360 | 1440×480 |
| Hero info column | 100% | 360px | 400px | 520px |
| Hero title / subtitle | 28/16 | 32/16 | 36/18 | 48/24 |
| Card row height | auto | 280px | 280px | 348px |
| Grid gap | 12px | 16px | 16px | 24px |
| Buttons | 28px | 32px | 36px | 40px |
| Section titles | 21px | 24px | 28px | 32px |

## Typeface

mi.com runs **MiSans Latin**, a neo-grotesque with a tall x-height, open
apertures and an even rhythm. With no webfont of our own we were falling back
to Segoe UI on Windows — a humanist face with a calligraphic `a` and a
curved-tail `g`. At identical sizes it reads nothing like the reference, and
that difference is easy to mistake for a sizing problem.

We use **Inter**, the closest freely licensed stand-in, self-hosted by
`next/font` — no external request, no layout shift. Swapping is a one-line
change in `app/layout.js`; Hanken Grotesk and Onest are both rounder and a
little closer to MiSans's warmth.

MiSans itself is published by Xiaomi rather than sold, so it may be usable
here — but that needs a licence check, and hotlinking their CDN isn't an option
for production either way.

## Colour

A warm near-neutral base with two golds. Nothing is pure black or pure white —
the warm undertone is what keeps the gold from reading as a warning colour.

| Token | Hex | Role |
| --- | --- | --- |
| `--gold` | `#f2c700` | Signature. Straight off the logo. Decorative marks only |
| `--gold-ui` | `#c9a227` | Muted brass. Fills beneath dark text, and rules |
| `--ink` | `#1a1917` | Primary text, buttons |
| `--charcoal` | `#2b2a28` | Footer surface |
| `--body` | `#6e6a63` | Body and secondary text |
| `--muted` | `#9a958c` | Icons, footer column headings |
| `--surface` | `#faf9f7` | Page (bone, not white) |
| `--card` | `#f2efea` | Card fill |
| `--line` | `#e6e3dd` | Rules |

### Why the golds are split, and what they may not do

Measured contrast, not opinion:

| Use | Ratio | |
| --- | --- | --- |
| `--gold` text on bone | 1.6:1 | unusable at any size |
| `--gold-ui` text on bone | 2.4:1 | fails AA (needs 4.5:1) |
| White text on `--gold-ui` | 2.4:1 | fails |
| Ink text on `--gold-ui` | 6.9:1 | passes |
| `--gold` on `--charcoal` | 12.9:1 | passes |

So neither gold may ever be link or button text on a light background, and
`--gold-ui` may not carry white text. It works as a **fill under ink**, as a
**rule**, and on dark surfaces. Buttons stay ink for this reason.

In practice gold currently appears in exactly three places: the logo, the
active tab underline (`--gold-ui`), and the running carousel indicator
(`--gold`) — which is the one hero moment the signature colour gets.

## The hero's four levels

mi.com's slide is `name → tagline → detail → action`, and the name is an SVG
wordmark. That is what makes their banner feel sparse — not brevity. Their
slides carry 11–18 words of live text; ours carries 14. The prose is confined
to the two smallest levels and everything above them reads as a mark.

We have no product names, so the service line takes that slot (`name` in
`content.js`). If BNAB ever commissions drawn service-line lockups, that field
is where they belong — swapping text for artwork there is the single biggest
step towards the reference's feel.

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

This is all a stand-in for art direction. The photo briefs in `content.js`
should be updated to require the negative space (subject in the right third,
clean sky / wall / tarmac across the left third) before the real shoot; once
that lands, `--media-left` can go back toward 0 and the feather can be dialled
right down.

## Interior page headers

Same photo-column idea as the hero, but the header is short, so its bottom
edge is visible where the hero's never is. `.page-header__feather` therefore
layers two gradients: the inner-edge blend, and a **bottom dissolve** so the
photograph fades into the section below instead of stopping on a hard
horizon.

The inner blend is also tighter than the hero's — opaque to 8% and clear by
24%, against the hero's 14%/34%. The copy sits entirely left of the image box
on these pages, so a wide wash was fogging a fifth of the photo for no reason.

Index pages group with `.section-head` — a left-aligned title, a hairline rule
and a count — rather than a centred `.section-title` per group. Three centred
headings stacked down a page compete with the page title instead of dividing
under it.

## Routing

Nav and Footer live in `app/layout.js`, so every route carries them. Each line
page is its own folder rather than one dynamic segment — a root-level `[slug]`
would swallow `/about` and `/contact` too.

The header dropdown deep-links to individual services: every service card
carries a slugged id, so `/technology#cloud-solutions` lands on the right one.

Three links still point nowhere, because there is nothing to point at yet:
the four social icons (no accounts in the CMS) and **Privacy** (no page). Every
other internal link on the site resolves — verified by crawling the rendered
homepage and requesting each `href`.

Project cards are `<article>`, not links. There are no project detail pages,
and a card that looks clickable but isn't is worse than one that doesn't.

## Brand presence

The client's note was that the brand wasn't present enough. Three changes:

- the header mark went 26px → 34px → **46px** (54px above 1441px), with the
  header grown from 48px to 72px to hold it
- the logo now leads the **footer** as well, at 52px, beside the legal name
- the footer carries a one-line positioning statement under the mark

## Running it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Content

Technology and Construction content in `components/content.js` — company facts,
service names *and* descriptions, projects, stats, values, leadership and
contact details — is **verbatim from BNAB's live CMS**
(`bnab-tech-website.vercel.app`, `/api/content/technology` and
`/api/content/construction`).

**Port Services has no CMS record.** It is carried over from the earlier
prototype in this repo and is flagged `fromCms: false` in `content.js`. Its
copy is directional and needs confirming — ideally by adding the line to the
CMS so all three have one source.

### Coverage

`scripts` aside, a check against the API confirms **81 of 82** distinct CMS
strings reach the page. The one exception is `contactTitle` for construction
("Start Your Construction Project") — there are two contact headings, one per
line, and a single homepage can only carry one. It uses the technology
heading, "Let's Start Your Project".

Note that tabs and the carousel render one line at a time, so most of that
copy lives in the client bundle rather than the initial HTML. It is on the
page; it just isn't all in view at once.

### Known problems in the source data

- The construction hero claims **500+ projects / 15+ years**; both about
  sections claim **300+ / 50+**. These conflict. `STATS` uses the about
  figures. Someone should decide which is true.
- One technology project has test data spliced into it at source:

  | field | stored value |
  | --- | --- |
  | title | `IoT Monitoring PlatforNew Test Projectm` |
  | description | `...and prediThis is a new test project description.ctive...` |
  | category | `IoT SolutionsTest Category` |

  The inserted substrings are removed in `content.js`, which restores the text
  unambiguously — but it still needs fixing in the CMS.
- Leadership is `Jane Doe`, `John Smith` and `Alice Johnson` — placeholders.
  They are rendered because the section is real, but **they must be replaced
  before this is published**. The `profileImage` paths (`/leaders/jane-doe.jpg`)
  also 404 on the source site, so initials stand in for portraits.
- `galleryImages` is empty for technology and holds one untitled, undescribed
  Cloudinary image for construction. Not used.
- `aboutDescription` exists **only on the construction payload** and reads
  "With over 15 years of experience in the construction industry...". It is
  not part of the company About: it is construction-only, and its "15 years"
  contradicts both the "over 50 years of combined managerial expertise" in the
  About paragraphs and the `50+ Years Experience` stat. It is kept as
  `LINES[].intro` for a future Construction page and is **not** rendered in
  the About section, which is the two `aboutParagraphs` and nothing else.
- **`/api/content/technology` publicly returns contact-form submissions**,
  including real names, email addresses and company names, with no
  authentication. That is a personal-data exposure on the live site and should
  be fixed regardless of this prototype.

## What's still placeholder

- **All photography** is hotlinked from Wikimedia Commons — real, freely
  licensed photos used as stand-ins, not BNAB's actual work. `content.js`
  carries a `shot` brief beside every image describing the photograph that
  replaces it (crop, light, subject, shot-list ref). Those briefs are data for
  the shoot; they are deliberately not rendered on the page.
  The stand-ins are mostly CC BY-SA, which would require attribution if any
  were ever kept — they are all meant to be replaced.
- **Every link** is a placeholder (`href="#"`) until the pages exist.
- Card sub-lines are written to fit the layout; the CMS descriptions are a
  sentence each and too long for the card at mi.com's row height.

## Next steps

- Build the Technology / Construction / Port Services overview pages.
- Build the project detail template behind the Explore grid.
- Wire search, the client area, and the newsletter.
- Replace placeholder photography once the real shoot is complete.
