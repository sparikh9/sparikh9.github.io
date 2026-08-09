import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

// ─── Posts ─────────────────────────────────────────────────────────────────

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
    categories: z.array(z.string()).optional().default([]),
    /** Enable KaTeX math rendering. */
    math: z.boolean().optional().default(false),
    /** Show table of contents sidebar. */
    toc: z.boolean().optional().default(true),
    /** Show related posts section. */
    relatedPosts: z.boolean().optional().default(false),
    /** Pin to top of blog listing. */
    pinned: z.boolean().optional().default(false),
    /** Hide from blog listing (but accessible via direct URL). */
    hidden: z.boolean().optional().default(false),
    /** Draft post — hidden from all listings and the search index until published. */
    draft: z.boolean().optional().default(false),
    /** Override the robots meta tag (e.g. 'noindex, nofollow'). Useful for sensitive posts. */
    robots: z.string().optional(),
    /** Last modified date — displayed in the post header and used in JSON-LD dateModified. */
    lastmod: z.coerce.date().optional(),
    /** Redirect to external URL instead of rendering content. */
    redirect: z.string().url().optional(),
    /** Hero/thumbnail image path. */
    image: z.string().optional(),
    /** Distill layout — renders as a Distill article. */
    distill: z.boolean().optional().default(false),
    /** Authors for Distill-style posts. */
    distillAuthors: z
      .array(
        z.object({
          name: z.string(),
          url: z.string().url().optional(),
          affiliations: z.object({ name: z.string() }).optional(),
        }),
      )
      .optional(),
    /** BibTeX bibliography file reference for Distill posts. */
    bibliography: z.string().optional(),
    /** Citation key for this post (used in bibliography). */
    citation_key: z.string().optional(),
    /** Load Mermaid diagram rendering on this post. */
    mermaid: z.boolean().optional().default(false),
    /** Load Chart.js on this post. */
    chart_js: z.boolean().optional().default(false),
    /** Load Apache ECharts on this post. */
    echarts: z.boolean().optional().default(false),
    /** Load Vega/Vega-Lite on this post. */
    vega: z.boolean().optional().default(false),
    /** Load Plotly.js on this post. */
    plotly: z.boolean().optional().default(false),
    /** Load pseudocode.js on this post. */
    pseudocode: z.boolean().optional().default(false),
    /** Load Typograms on this post. */
    typograms: z.boolean().optional().default(false),
    /** Load TikzJax on this post. */
    tikzjax: z.boolean().optional().default(false),
    /** Load Leaflet maps on this post. */
    map: z.boolean().optional().default(false),
    /** Load img-comparison-slider on this post. */
    img_comparison: z.boolean().optional().default(false),
    /** Load Diff2Html on this post. */
    code_diff: z.boolean().optional().default(false),
    /** Load PhotoSwipe gallery on this post. */
    gallery: z.boolean().optional().default(false),
    /** Enable Disqus comments on this post. */
    disqus: z.boolean().optional().default(false),
  }),
});

// ─── Projects ──────────────────────────────────────────────────────────────

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    /** Thumbnail image path. */
    img: z.string().optional(),
    /** Alt text for image. */
    img_alt: z.string().optional(),
    /** External URL (e.g. GitHub repo). */
    url: z.string().url().optional(),
    /** GitHub repo in format owner/repo — auto-links to repo. */
    github: z.string().optional(),
    /** GitHub repo path (owner/repo) for fetching live star count. */
    github_stars: z.string().optional(),
    /** Sort order (lower = shown first). */
    importance: z.number().optional().default(999),
    /** Badge label shown on card (e.g. 'open source'). */
    category: z.string().optional(),
    /** Show redirect to external url instead of project page. */
    redirect: z.string().url().optional(),
    /** Citation keys from papers.bib to show as References at the bottom of the project page. */
    related_publications: z.array(z.string()).optional(),
    /** Enable Giscus comments on the project page. */
    giscus_comments: z.boolean().optional().default(false),
  }),
});

// ─── People ────────────────────────────────────────────────────────────────

const people = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    /** Photo path in public/assets/img/. */
    photo: z.string().optional(),
    /** Brief description shown on profile card. */
    description: z.string().optional(),
    /** Personal website. */
    website: z.string().url().optional(),
    /** GitHub username. */
    github: z.string().optional(),
    /** Google Scholar user ID. */
    scholar: z.string().optional(),
    /** ORCID ID. */
    orcid: z.string().optional(),
    /** Sort order. */
    importance: z.number().optional().default(999),
    /** 'current' | 'alumni' */
    group: z.enum(['current', 'alumni']).optional().default('current'),
    /**
     * For alumni: which degree they completed with the group.
     * Controls which sub-list they appear under on the People page.
     */
    level: z.enum(['phd', 'masters', 'bachelors', 'postdoc', 'other']).optional(),
    /** Year the degree/position ended — used to sort alumni (newest first). */
    year: z.number().optional(),
    /**
     * Time in the group, shown right after the name (e.g. "2019–20" for alumni,
     * "2022–" for current members). Hidden for alumni when the years toggle is off.
     */
    years: z.coerce.string().optional(),
    /** Where they are now / next position (shown after "Next:" in alumni lists). */
    next: z.string().optional(),
    /**
     * Year (and any fellowship note) of the next position, e.g. "NSF Fellowship, 2020–".
     * Shown in parentheses after `next`; hidden for alumni when the years toggle is off.
     */
    nextYear: z.coerce.string().optional(),
  }),
});

// ─── Teaching ──────────────────────────────────────────────────────────────

const teaching = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/teaching' }),
  schema: z.object({
    title: z.string(),
    /** Course code shared across offerings, e.g. 'PYL749'. Per-offering codes override this. */
    code: z.string().optional(),
    description: z.string().optional(),
    /** Institution, e.g. 'IIT Delhi'. Courses are grouped by this on the teaching page. */
    institution: z.string(),
    /**
     * Every semester this course was taught, most-recent-first order not required
     * (the page sorts them). Multiple levels of the same course (e.g. BTech + MSc
     * Quantum Mechanics 1) are clubbed here and distinguished via `level`.
     */
    offerings: z
      .array(
        z.object({
          /** Academic year span, e.g. '2025-26'. Used for sorting; the first year is the fall term. */
          year: z.coerce.string(),
          /** Term within the academic year: 'Odd' | 'Even' | 'Winter' | 'Spring'. */
          term: z.string(),
          /** Optional level tag shown in parentheses, e.g. 'BTech' | 'MSc'. */
          level: z.string().optional(),
          /** Per-offering course code, overrides the course-level `code` for this line. */
          code: z.string().optional(),
          /** Marks the currently-running offering (adds an 'ongoing' badge). */
          ongoing: z.boolean().optional().default(false),
          /**
           * Link for this specific offering. Either an internal path starting
           * with '/' (e.g. '/teaching/quantum-mechanics-1/msc-2022-23/', which
           * the page prefixes with `site.base`) or a full external URL.
           */
          url: z.string().optional(),
        }),
      )
      .min(1),
    /** Sort order tiebreaker within an institution when recency is equal. */
    importance: z.number().optional().default(999),
  }),
});

// ─── Teaching instances ──────────────────────────────────────────────────────
// One page per specific offering of a course (e.g. QM1 BTech vs MSc, or a given
// semester of Chaos). Nested folders map to nested URLs:
//   src/content/teaching-instances/quantum-mechanics-1/msc-2022-23.md
//     → /teaching/quantum-mechanics-1/msc-2022-23/
// Link an offering to its page by setting `url` on that offering in the parent
// `teaching` entry.
const teachingInstances = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/teaching-instances' }),
  schema: z.object({
    title: z.string(),
    /** id of the parent course in the `teaching` collection, e.g. 'quantum-mechanics-1'. */
    parent: z.string().optional(),
    /** Course code for this specific offering, e.g. 'PYL122'. */
    code: z.string().optional(),
    /** Human-readable term for this offering, e.g. 'Even 2022-23'. */
    term: z.string().optional(),
    /** Level tag, e.g. 'BTech' | 'MSc'. */
    level: z.string().optional(),
    institution: z.string().optional(),
    description: z.string().optional(),
  }),
});

// ─── Announcements ─────────────────────────────────────────────────────────

const announcements = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/announcements' }),
  schema: z.object({
    date: z.coerce.date(),
    /** Pin this announcement to the top. */
    pinned: z.boolean().optional().default(false),
    /** Hide from the announcements list. */
    hidden: z.boolean().optional().default(false),
  }),
});

// ─── Books ─────────────────────────────────────────────────────────────────

const books = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    /** Path to cover image in public/assets/img/book_covers/ */
    cover: z.string().optional(),
    /** Open Library ID for cover lookup (e.g. OL43499941M) */
    olid: z.coerce.string().optional(),
    /** ISBN for cover lookup (digits only, dashes optional) */
    isbn: z.coerce.string().optional(),
    /** Reading status */
    status: z
      .enum(['reading', 'finished', 'queued', 'paused', 'abandoned', 'interested', 'reread'])
      .optional(),
    /** Star rating 1-5 */
    stars: z.number().min(1).max(5).optional(),
    /** Date started reading */
    started: z.coerce.date().optional(),
    /** Date finished reading */
    finished: z.coerce.date().optional(),
    /** Original publication year */
    released: z.number().optional(),
    /** Link to buy the book */
    buy_link: z.string().url().optional(),
    /** Goodreads review ID */
    goodreads_review: z.string().optional(),
    /** Comma-separated categories/genres */
    categories: z.string().optional(),
    /** Sort order */
    importance: z.number().optional().default(999),
  }),
});

export const collections = {
  posts,
  projects,
  people,
  teaching,
  teachingInstances,
  announcements,
  books,
};
