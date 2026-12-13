import type { Metadata } from "next";
import { SERVICES, SITE } from "./data";

// The one preferred address of the site. Every canonical, Open Graph URL, sitemap entry
// and schema URL is built from it. Your domain redirects non-www to www, so use the www form.
// Override with the NEXT_PUBLIC_SITE_URL environment variable in Vercel if it ever changes.
const FALLBACK_URL = "https://www.atlascarex.com";

function cleanSiteUrl(raw?: string): string {
  let u = (raw || "").trim();
  if (!u) return FALLBACK_URL;
  if (!/^https?:\/\//i.test(u)) u = `https://${u}`; // add https:// if it was left out
  return u.replace(/\/+$/, ""); // remove trailing slash
}

export const SITE_URL = cleanSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const DEFAULT_DESC =
  "Senior SEO and CRO specialist in Dubai and Cairo. Technical SEO, conversion optimization, Google Ads and AI search (AEO/GEO) for real estate and growing businesses.";

/** Builds title, description, canonical, Open Graph and Twitter tags for one page. */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string; // e.g. "/services/technical-seo" ("/" for home)
  absoluteTitle?: boolean; // true = skip the "| Kareem A. Mohamed" suffix
}): Metadata {
  const canonical = path === "/" ? "/" : path.replace(/\/$/, "");
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: fullTitle,
      description,
      url: canonical,
      images: [{ url: "/kareem.jpg", width: 1280, height: 1280, alt: SITE.alt }],
    },
    twitter: { card: "summary", title: fullTitle, description, images: ["/kareem.jpg"] },
  };
}

/** Hand-written SEO titles and descriptions per service (aim: title under ~45 chars, description 140–160). */
export const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  "technical-seo": {
    title: "Technical SEO Services in Dubai & Cairo",
    description: "Technical SEO audits and fixes: Core Web Vitals, crawl budget, schema, redirects and site architecture to help your pages rank and get indexed faster.",
  },
  "conversion-rate-optimization": {
    title: "CRO and Conversion Optimization Services",
    description: "CRO audits, landing page testing and GA4/GTM tracking that show where visitors drop off and turn more traffic into leads for your business.",
  },
  "google-ads": {
    title: "Google Ads Management for Leads",
    description: "Google Ads campaigns built for qualified leads, with clean conversion tracking through GTM and GA4 and clear Looker Studio reporting.",
  },
  "ai-search-optimization-aeo-geo": {
    title: "AI Search Optimization (AEO & GEO)",
    description: "Get found and cited in AI answers. Structured content, entity and schema signals, and an audit of how AI search describes your brand.",
  },
  "local-seo": {
    title: "Local SEO and Google Business Profile",
    description: "Local SEO that puts you on the map: Google Business Profile optimization, citations and location landing pages with clear calls to action.",
  },
  "ecommerce-seo": {
    title: "E-commerce SEO for Shopify Stores",
    description: "E-commerce SEO covering category and product pages, taxonomy fixes for duplicate content and product schema to grow organic sales.",
  },
  "link-building": {
    title: "Link Building and Backlink Cleanup",
    description: "Authority link building through outreach and guest posts on relevant publications, plus safe disavow of spam backlinks.",
  },
  "multilingual-seo": {
    title: "Multilingual SEO and Hreflang",
    description: "Multilingual SEO with correct hreflang, international site structure and localized optimization to reach new markets without duplicate content.",
  },
};

export function serviceSeo(slug: string) {
  const s = SERVICES.find((x) => x.slug === slug);
  return SERVICE_SEO[slug] ?? (s ? { title: s.title, description: s.desc } : null);
}
