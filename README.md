# johnmichaelmiguel.com

Personal site built with Astro and native CSS. Fonts and artwork are served locally.

Use Node 24 and `npm ci`. Run `npm run dev` for development, `npm run check`
for type checks, and `npm run build` followed by `npm run preview` to review
the static output in `dist/`.

## Publishing

Add a Markdown or MDX file to `src/content/case-studies/`, `src/content/writing/`,
or `src/content/projects/`. Use a URL-friendly filename. All collections require
`title` and `description` in YAML frontmatter. Case studies and writing require
a `date` (`YYYY-MM-DD`); projects accept
an optional date and an optional `link` (HTTP or HTTPS).

Set `draft: true` to exclude an entry from public pages and RSS. Draft files
are still visible in the repository. Keep confidential material outside Git.

The homepage lists up to four entries per collection. Empty collections
have no index page and may produce empty-collection warnings during builds.
The feed for case studies and writing is available at `/rss.xml`.

## Hosting

Select GitHub Actions under Settings → Pages. The workflow builds and deploys
pushes to `master` and supports manual runs. The custom domain is configured
in `public/CNAME` and `astro.config.mjs`.
