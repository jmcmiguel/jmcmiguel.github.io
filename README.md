# johnmichaelmiguel.com

Personal site built with Astro and Tailwind CSS v4 via `@tailwindcss/vite`.
Fonts and artwork are served locally. `src/styles/global.css` defines the
theme and shared Markdown styles. Tailwind Preflight is omitted to preserve
the site's browser-default typography and spacing.

Use Node 24 and `npm ci`. Run `npm run dev` for development, `npm run check`
for type checks, and `npm run build` followed by `npm run preview` to review
the static output in `dist/`.

## Publishing

Add a Markdown or MDX file to `src/content/case-studies/`, `src/content/writing/`,
or `src/content/projects/`. Use a URL-friendly filename. All collections require
`title` and `description` in YAML frontmatter. Case studies and writing require
a `date` (`YYYY-MM-DD`); projects accept
an optional date and an optional `link` (HTTP or HTTPS).
For custom social previews, set `image` (a path such as `/project.png` in
`public/`, or an absolute URL) and `imageAlt` in frontmatter.

Set `draft: true` to exclude an entry from public pages and RSS. Draft files
are still visible in the repository. Keep confidential material outside Git.

The homepage lists up to four entries per collection. Empty collections
have no index page and may produce empty-collection warnings during builds.
The feed for case studies and writing is available at `/rss.xml`.

## Search and Lighthouse

Astro generates `/sitemap-index.xml` from the built pages. Keep the URL in
`public/robots.txt` aligned with `site` in `astro.config.mjs`. After deployment,
verify the public robots file and submit the sitemap index in Search Console.

Lighthouse audits are optional and run locally only. The configuration runs
three audits per page per device profile, with median thresholds of 95 for
performance and 100 for accessibility, best practices and SEO. After building,
use Chrome (or set `CHROME_PATH` to a compatible browser) and run:

```sh
npx --yes @lhci/cli@0.15.1 collect
npx --yes @lhci/cli@0.15.1 assert
npx --yes @lhci/cli@0.15.1 collect --settings.preset=desktop
npx --yes @lhci/cli@0.15.1 assert
```

Reports stay in `.lighthouseci/` until the next collection.

## Hosting

Select GitHub Actions under Settings → Pages. The workflow builds and deploys
pushes to `master` and supports manual runs. The custom domain is configured
in `public/CNAME` and `astro.config.mjs`.
