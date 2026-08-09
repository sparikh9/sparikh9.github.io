# Updating your website — content guide

Almost everything on this site is either **a data file you append to** or **a small
markdown file you drop into a folder**. After saving any file, the live preview at
http://localhost:4321/ refreshes automatically.

To start the preview (if it isn't already running):

```bash
cd sarthak-astro && corepack yarn dev
```

---

## 1. Add a publication

Edit **`src/data/papers.bib`** and paste a BibTeX entry at the top (newest first).
The site renders it automatically — no other file to touch.

```bibtex
@article{2026-my-new-paper,
  title    = {Title of the paper},
  author   = {Parikh, Sarthak and Coauthor, First},
  year     = {2026},
  abbr     = {JHEP},                       % small venue badge
  journal  = {Journal of High Energy Physics},
  doi      = {10.1007/...},                % optional
  html     = {https://doi.org/10.1007/...},% optional "HTML" link
  arxiv    = {2601.01234},                 % optional "arXiv" link
  selected = {true}                        % optional: also show on homepage
}
```

- **The citation key** (`2026-my-new-paper`) becomes the URL: `/publications/2026-my-new-paper/`.
- **`author`** uses `Last, First and Last, First` (the `and` separates authors). Your own
  name is auto-italicised.
- **`selected = {true}`** puts it in "Selected Publications" on the About page.
- Drop `selected` and the paper still appears in the full Publications list.

---

## 2. Add a news item

Create a file in **`src/content/announcements/`** named `YYYY-MM-DD-slug.md`:

```markdown
---
date: 2026-03-15
---

Text of the announcement. [Links](/publications/2026-my-new-paper/) work in markdown.
```

- Newest date shows first. The homepage shows the latest few; the rest live at `/news/`.
- `pinned: true` in the frontmatter keeps an item at the top; `hidden: true` hides it.

---

## 3. Add or update a person

Each person is one file in **`src/content/people/`**, e.g. `first-last.md`.

**Current student:**

```markdown
---
name: Jane Doe
role: PhD student          # or "MSc student", "BTech student"
group: current
level: phd                 # phd → "PhD students"; anything else → "Project students"
importance: 6              # sort order within the group (lower = higher up)
years: "2026–"             # start year, shown after the name
---
```

**Former student** (moves to the chronological "Former members" list):

```markdown
---
name: Jane Doe
role: MSc
group: alumni
level: masters             # phd / masters / bachelors
years: "2024–26"           # time in the group; shown after the name AND used to
                           #   sort the Former-members list (newest end-year first)
description: MSc, IIT Delhi          # degree/place only — no year here
website: https://janedoe.com         # optional — name becomes a link
next: "PhD, Some University"          # optional — shows after "Next:"
nextYear: "NSF Fellowship, 2026–"    # optional — year/fellowship, shown in ( )
---
```

Rendered: **Jane Doe** (2024–26) — MSc, IIT Delhi · Next: PhD, Some University (NSF Fellowship, 2026–)

- `years` and `nextYear` are the parts controlled by the alumni-years toggle (see below).
  Keep the year and any fellowship note in these two fields, not in `description`/`next`.

To move a current student to alumni: change `group: current` → `group: alumni`, set
`years` to a closed range (e.g. `"2022–25"`), and update `description`/`next` as needed.
The Former-members list is ordered by the **end year in `years`**, newest first — an
open-ended range like `"2024–"` counts as most recent. (You no longer need a separate
numeric `year` field; it's derived from `years`.)

**Hide all alumni years at once:** in `src/config/site.ts`, set
`people.showAlumniYears: false`. This hides the `years` and `nextYear` of every alumnus
(including any "NSF Fellowship" notes) in one switch. Current-member start years are
always shown.

---

## 4. Add or update a project (research theme)

One file per project in **`src/content/projects/`**:

```markdown
---
title: My Research Theme
description: One-line summary shown on the card.
category: holography       # controls which filter button it appears under
importance: 3              # sort order (lower = first)
---

Optional longer text (currently not shown, since project detail links are off).
```

- **`category`** is the theme filter. Reuse an existing one to group with it, or invent a
  new one and a new filter button appears automatically. Current categories:
  `quantum computing`, `holography`, `p-adic physics`, `field theory`, `string theory`.

---

## 5. Add or update a course

One file per course in **`src/content/teaching/`**. The frontmatter is the summary shown
in the list; the markdown **body** becomes the course's detail page.

```markdown
---
title: My New Course
code: PYL999
term: Spring 2026          # the year here is what sorts the list
institution: IIT Delhi
importance: 1              # order within the same year
category: past            # or "current"
description: One-line summary shown in the list.
---

## Overview
Full course description...

## Prerequisites
- ...

## Grading
- ...
```

Courses are grouped by the year in `term`, newest first. Use markdown headings (`##`) in
the body — they now render with proper spacing.

---

## 6. Update the CV

Edit **`src/data/cv.yml`**. It has sections: `education`, `experience`, `awards`,
`interests` (a `publications` section is also supported but currently omitted). Follow the
existing entries as templates — e.g. add an award:

```yaml
    awards:
      - name: Some Award
        date: '2026'
        issuer: Some Organisation
        highlights:
          - What it was for.
```

Empty sections are hidden automatically.

---

## 7. Edit the About page

Edit **`src/data/about.mdx`** — plain markdown (bio, Interests, Education). Math like
`$p$-adic` renders via KaTeX.

Your name, title, department address, and social links live in **`src/config/site.ts`**
under `author` and `socials`.

---

## 8. Site-wide settings

**`src/config/site.ts`** is the one config file. Common edits:

- **Navigation menu** — the `navbar.items` array.
- **Identity** — `title`, `author.name`, `author.subtitle`, `author.moreInfo`.
- **Social links** — `socials` (email, scholar, orcid, inspire, linkedin, …).
- **Profile photo** — replace `public/assets/img/prof_pic.jpg` with your own image
  (keep the same filename).
- **Features** — `features.search`, `features.darkmode`, etc.

---

## Publishing changes (when hosting is set up)

Editing files updates the **local preview** only. To produce the deployable site:

```bash
cd sarthak-astro && corepack yarn build
```

This writes the finished site to `dist/`. Once we connect a host (e.g. GitHub Pages,
Netlify, or Vercel), publishing becomes: commit your changes → push, and the host rebuilds
automatically. That hosting step isn't set up yet — ask me when you're ready.

---

### Quick reference

| To change…            | Edit…                                   |
| --------------------- | --------------------------------------- |
| Publications          | `src/data/papers.bib`                   |
| News                  | `src/content/announcements/*.md`        |
| People / students     | `src/content/people/*.md`               |
| Projects              | `src/content/projects/*.md`             |
| Courses               | `src/content/teaching/*.md`             |
| CV                    | `src/data/cv.yml`                        |
| About page            | `src/data/about.mdx`                     |
| Menu, name, socials   | `src/config/site.ts`                    |
| Profile photo         | `public/assets/img/prof_pic.jpg`        |
