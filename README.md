# Kareem A. Mohamed – Next.js site

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

Routes: `/`, `/services`, `/services/[slug]`, `/industries`, `/industries/[slug]`, `/markets`, `/markets/[slug]`, `/portfolio`, `/portfolio/[slug]`, `/blog`, `/blog/[slug]`, `/about`, `/contact`.
Content lives in `lib/data.ts`. Styles are in `app/globals.css`. The photo is `public/kareem.jpg`.

## SEO
Set `NEXT_PUBLIC_SITE_URL` (for example `https://kareemelnaggar.com`) in your hosting environment variables.
It drives canonical URLs, Open Graph URLs, `/sitemap.xml` and `/robots.txt`.
Page titles and descriptions: `lib/seo.ts` (services) and each `app/*/page.tsx`.
