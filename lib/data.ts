export const SITE = {
  name: "Kareem A. Mohamed",
  title: "Senior SEO Specialist & CRO",
  email: "kareemmansour311@hotmail.com",
  phone: "+20 100 096 5932",
  linkedin: "https://www.linkedin.com/in/kareem-elnaggar1",
  github: "https://github.com/kareemelnaggar1",
  alt: "Kareem A. Mohamed, Senior SEO Specialist and CRO",
};

export type Service = { slug: string; title: string; desc: string; bullets: string[] };

export const SERVICES: Service[] = [
  { slug: "technical-seo", title: "Technical SEO", desc: "Core Web Vitals, schema, crawl budget, log files and site architecture.", bullets: ["Technical audits with Screaming Frog and Sitebulb", "Fix render-blocking CSS and JS, redirect loops and 404s", "JSON-LD schema and XML sitemap optimization"] },
  { slug: "conversion-rate-optimization", title: "Conversion Rate Optimization", desc: "UX audits, landing pages and funnels that turn visits into leads.", bullets: ["UX and CRO audits on landing pages", "A/B testing with VWO and Hotjar", "GA4 and GTM event tracking for forms and clicks"] },
  { slug: "google-ads", title: "Google Ads", desc: "Lead-generation campaigns with clean conversion tracking.", bullets: ["Campaign setup and optimization", "Conversion tracking through GTM and GA4", "Dashboards in Looker Studio"] },
  { slug: "ai-search-optimization-aeo-geo", title: "AI Search (AEO/GEO)", desc: "Be found and cited in AI answers and assistants.", bullets: ["Structured, answer-ready content", "Entity and schema signals", "Audit of how AI search describes your brand"] },
  { slug: "local-seo", title: "Local SEO", desc: "Google Business Profile, citations and location pages.", bullets: ["Google Business Profile optimization", "Local citations with BrightLocal", "Local landing pages with clear CTAs"] },
  { slug: "ecommerce-seo", title: "E-commerce SEO", desc: "Category, product and taxonomy SEO for online stores.", bullets: ["Shopify SEO", "Taxonomy fixes for duplicate content", "Product and category schema"] },
  { slug: "link-building", title: "Link Building", desc: "Authority backlinks and spam cleanup.", bullets: ["Outreach and guest posts with Ahrefs and Pitchbox", "Targeting authoritative industry publications", "Disavow of spam domains"] },
  { slug: "multilingual-seo", title: "Multilingual SEO", desc: "Hreflang and clean markup for international reach.", bullets: ["Hreflang implementation", "International site structure", "Localized SEO for new markets"] },
];

export const INDUSTRIES: [string, string][] = [
  ["Real Estate", "GI Properties, Hikal Real Estate and DODEAL directory projects in Dubai and Cairo."],
  ["Government", "vision2030.gov.sa: Core Web Vitals, keywords, metadata and backlinks."],
  ["Accounting & Finance", "kafoocpa.com (Texas): local SEO, Google Business Profile and lead generation."],
  ["E-commerce", "Shopify SEO, taxonomy and duplicate-content fixes."],
  ["Local Business", "Google Business Profile, citations and local landing pages."],
];

export const MARKETS: [string, string][] = [
  ["UAE", "GI Properties, Hikal Real Estate, DODEAL"],
  ["UK", "fixio.co.uk: site speed and technical fixes"],
  ["USA", "kafoocpa.com (Texas): local SEO and CRO"],
  ["Saudi Arabia", "vision2030.gov.sa and Kisrat Teep"],
  ["Egypt", "Hikal Real Estate and DODEAL (Cairo)"],
];

export const PROJECTS: [string, string, string][] = [
  ["GI Properties", "Dubai · Sep 2025 – Present", "Internal linking framework, CRO audits, GTM tracking and Core Web Vitals work for property pages."],
  ["Hikal Real Estate", "Dubai / Cairo · Jan 2024 – Present", "Technical audits, API integration checks and off-plan landing page architecture."],
  ["DODEAL Marketing Agency", "Dubai / Cairo · Nov 2023 – Aug 2024", "Directory re-architecture, schema, hreflang and server migrations."],
  ["vision2030.gov.sa", "Riyadh · 2023", "Core Web Vitals, keyword research, metadata and backlinks."],
  ["fixio.co.uk", "London · 2023 – 2024", "Site speed, broken links, meta tags and mobile usability."],
  ["kafoocpa.com", "Texas · 2023", "Local SEO, Google Business Profile and lead capture."],
];

export const POSTS: [string, string][] = [
  ["Technical SEO checklist for real estate websites", "Crawl budget, listings, schema and speed fixes that matter for property portals."],
  ["Core Web Vitals fixes that work", "Render-blocking CSS and JS, server response and migrations."],
  ["AEO and GEO: getting cited by AI search", "How structured content helps answer engines trust your pages."],
  ["CRO audit for property landing pages", "Where leads drop off and what to test first."],
  ["An internal linking framework for large sites", "Distribute link equity and reduce crawl depth."],
  ["How to disavow spam backlinks safely", "When to use Search Console and Ahrefs, and when not to."],
];

export type Slide = { title: string; text: string; cta: string; href: string | "audit" };
export const SLIDES: Slide[] = [
  { title: "Struggling to rank on Google?", text: "I fix the technical issues holding your site back, then build the content and links that grow organic traffic.", cta: "Get a free SEO audit", href: "audit" },
  { title: "Traffic that doesn’t turn into leads?", text: "CRO audits, landing page architecture and GA4 and GTM tracking show where visitors drop off and what to change.", cta: "See CRO services", href: "/services/conversion-rate-optimization" },
  { title: "Missing from AI answers?", text: "AEO and GEO work gives AI search structured content and entity signals it can find and cite.", cta: "Explore AI search", href: "/services/ai-search-optimization-aeo-geo" },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };
export const NAV: NavItem[] = [
  { label: "Services", href: "/services", children: SERVICES.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
  { label: "Industries", href: "/industries", children: INDUSTRIES.map((i) => ({ label: i[0], href: "/industries" })) },
  { label: "Markets", href: "/markets", children: MARKETS.map((m) => ({ label: m[0], href: "/markets" })) },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Resources", href: "/blog", children: [{ label: "Blog", href: "/blog" }, { label: "Case studies", href: "/portfolio" }, { label: "Free SEO audit", href: "/contact" }] },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
