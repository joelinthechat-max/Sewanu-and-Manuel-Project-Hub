# SEO and search indexing

This project includes a technical SEO baseline. SEO can improve discoverability, but it does not guarantee search rankings or indexing.

## Configure the production site URL

Set `VITE_SITE_URL` in the production build environment to the exact public HTTPS origin, with no trailing slash. The current default is `https://sewanuxmanuel.whatiwant.com`; change it if the final domain or subdomain is different.

Example:

```env
VITE_SITE_URL=https://sewanuxmanuel.whatiwant.com
```

The build's `prebuild` step generates:

- `public/sitemap.xml` with the homepage, about, contact, projects index and every project detail URL.
- `public/robots.txt` allowing public pages to be crawled and pointing crawlers to the sitemap.

Run `bun run build` (or `npm run build`) after changing the URL so the sitemap is regenerated.

## Included technical SEO

- Per-page titles and descriptions.
- Canonical URLs to reduce duplicate URL signals.
- Open Graph and Twitter summary metadata.
- Index/follow directives for public pages; unknown project pages are marked noindex.
- Automatically generated sitemap and robots file.
- Server-rendered page content through TanStack Start.
- Responsive page layout and semantic page headings.

## Google Search Console setup (after deployment)

1. Open [Google Search Console](https://search.google.com/search-console/about).
2. Add the exact deployed URL-prefix property, for example `https://sewanuxmanuel.whatiwant.com/`.
3. Complete ownership verification using the method Google provides (DNS TXT is usually suitable when you control the domain's DNS).
4. Submit `https://sewanuxmanuel.whatiwant.com/sitemap.xml` under Sitemaps.
5. Use URL Inspection to request indexing of the homepage and important project pages.
6. Review indexing, Core Web Vitals and search performance reports over time.

Do not publish a Google verification token in source control unless using Google's HTML-file verification method intentionally. DNS verification records belong in the domain's DNS settings.

## Before launch

- Confirm the final domain and set `VITE_SITE_URL` to it.
- Ensure the production site is publicly reachable over HTTPS.
- Keep public project pages crawlable; do not add private, preview or staging pages to the sitemap.
- Verify the generated sitemap URLs match the live domain.
- Add a genuine social preview image if a suitable project/brand image is approved.
- Review project copy for accuracy before asking Google to index it.

Search engines decide when and whether to crawl, index and rank pages. Search Console is a monitoring and submission tool, not a ranking guarantee.
