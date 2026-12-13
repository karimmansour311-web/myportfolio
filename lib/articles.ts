export type Block = {
  h: string; // section heading (H2)
  p?: string[]; // paragraphs before the list
  ul?: string[]; // bullet list
  after?: string[]; // paragraphs after the list
};

export type Article = {
  date: string; // YYYY-MM-DD
  description: string; // SEO meta description, about 140–160 characters
  intro: string[];
  sections: Block[];
  conclusion: string;
};

// Keys match the post slugs in lib/data.ts. Add a new entry here to publish a full article.
export const ARTICLES: Record<string, Article> = {
  "technical-seo-checklist-real-estate-websites": {
    date: "2026-12-13",
    description:
      "A practical technical SEO checklist for real estate websites: listing indexation, faceted filters, sold properties, duplicates, schema, speed and hreflang.",
    intro: [
      "Property websites are some of the hardest sites to keep technically healthy. They have thousands of listing pages, filters that generate endless URLs, properties that sell and disappear, and the same unit often appears in several places.",
      "This checklist covers the technical issues I look at first on real estate portals and developer sites. Work through it in order, because indexation and duplication problems usually block everything that comes after.",
    ],
    sections: [
      {
        h: "1. Make sure listings can be crawled and indexed",
        p: ["If Google cannot reach your listing pages, nothing else matters. Check these basics first:"],
        ul: [
          "Every listing has its own unique, permanent URL.",
          "Listings are linked with normal HTML links (<a href>), not only with JavaScript click handlers.",
          "Your robots.txt does not block listing folders, images or the CSS and JS files needed to render the page.",
          "Content that loads through JavaScript is visible in the rendered HTML. Use server-side rendering or prerendering if it is not.",
          "The Pages report in Google Search Console shows your important URLs as indexed, and you understand the reasons for the ones that are not.",
        ],
      },
      {
        h: "2. Control crawl budget on filters and search results",
        p: [
          "Filters for price, bedrooms, sorting and map views can create millions of URL combinations. Googlebot can waste its time on them while new listings wait to be discovered.",
          "Decide which filtered pages deserve to rank. A page such as “2 bedroom apartments in Dubai Marina” has real search demand, so give it a clean URL, unique content and internal links. Pages built from sorting or pagination parameters usually do not.",
        ],
        ul: [
          "Keep low-value parameter URLs out of your internal links and XML sitemap.",
          "Use a canonical tag or noindex on combinations that should not appear in search.",
          "Remember that robots.txt stops crawling but does not remove a URL from the index, and Google must be able to crawl a page to see its noindex tag.",
        ],
      },
      {
        h: "3. Handle sold, expired and off-plan listings properly",
        p: ["Properties leave the market all the time. What you do with their URLs affects both users and crawl efficiency."],
        ul: [
          "If the page still has value (for example a sold-price record or a project page), keep it live and show the status clearly.",
          "If there is a close equivalent, such as the building, project or area page, 301 redirect to it.",
          "If there is nothing relevant, return a real 404 or 410. Redirecting everything to the homepage is treated as a soft 404.",
          "Update off-plan project pages as phases launch instead of creating a new URL for each phase.",
        ],
      },
      {
        h: "4. Remove duplicate content and set clean canonicals",
        p: ["Real estate sites duplicate content more than most. Look for:"],
        ul: [
          "The same property listed by several agents or under several categories.",
          "HTTP and HTTPS, www and non-www, and trailing-slash versions of the same URL.",
          "Printable, mobile or tracking-parameter versions of listing pages.",
        ],
        after: [
          "Redirect every variant to one preferred version, and give each indexable page a self-referencing canonical tag. When the same property appears several times, choose one primary page and canonicalize the others to it.",
        ],
      },
      {
        h: "5. Add structured data that matches the page",
        p: [
          "Structured data helps search engines understand what a page is about. Google does not offer a dedicated rich result for property listings, so treat schema as clarity rather than a guaranteed visual boost.",
        ],
        ul: [
          "Organization or RealEstateAgent schema with your name, logo, address and sameAs profiles.",
          "BreadcrumbList on category, area and listing pages.",
          "RealEstateListing or relevant Product or Offer details where they honestly describe the page.",
          "Always validate with Google’s Rich Results Test and make sure the markup matches what visitors can see.",
        ],
      },
      {
        h: "6. Keep pages fast with heavy image galleries",
        p: [
          "Listing pages are image heavy, which makes them slow by default. Serve images in modern formats such as WebP or AVIF, size them for the device, lazy-load galleries below the fold, and never lazy-load the main hero image. See my post on Core Web Vitals fixes that work for the detailed steps.",
        ],
      },
      {
        h: "7. Implement hreflang correctly for Arabic and English",
        p: ["If you publish in more than one language, hreflang tells Google which version to show to which user."],
        ul: [
          "Each language version must link to the others and to itself (reciprocal tags).",
          "Use correct language and region codes, such as en-ae and ar-ae.",
          "Add an x-default for users who match no version.",
          "Each version should canonicalize to itself, not to the English page.",
        ],
      },
      {
        h: "8. Build clean sitemaps and monitor monthly",
        ul: [
          "Split XML sitemaps by type (listings, areas, projects, pages) so you can see indexation per section.",
          "Include only indexable pages that return a 200 status.",
          "Run a full crawl with Screaming Frog or Sitebulb every month and compare it with Search Console.",
          "Watch for new 404s, redirect chains, accidental noindex tags and sudden drops in indexed pages.",
        ],
      },
    ],
    conclusion:
      "Start with crawling and indexation, then duplication, then speed and structured data. On a property site, fixing the first two usually produces the biggest gains because they decide which of your thousands of pages Google actually sees.",
  },

  "core-web-vitals-fixes-that-work": {
    date: "2026-12-13",
    description:
      "Core Web Vitals fixes that work: how to improve LCP, INP and CLS, remove render-blocking CSS and JS, and keep scores healthy after server migrations.",
    intro: [
      "Core Web Vitals are Google’s measures of how fast and stable a page feels to real users. They are a ranking signal, but a modest one, so relevance and content still come first. Even so, slow pages lose visitors and leads, which makes these fixes worth doing.",
      "The three metrics and their “good” thresholds are Largest Contentful Paint (LCP) at 2.5 seconds or less, Interaction to Next Paint (INP) at 200 milliseconds or less, and Cumulative Layout Shift (CLS) at 0.1 or less. Google judges them at the 75th percentile of real visits.",
    ],
    sections: [
      {
        h: "Start with field data, then debug with lab data",
        p: [
          "Field data comes from real users and is what Google uses. Check it in the Core Web Vitals report in Search Console and in PageSpeed Insights. Use lab tools such as Lighthouse and Chrome DevTools to find the cause, but do not treat a lab score as the final result.",
        ],
      },
      {
        h: "Fix Largest Contentful Paint (LCP)",
        p: ["LCP is usually a hero image or a large heading. Find out which element it is, then remove what delays it."],
        ul: [
          "Do not lazy-load the LCP image. Load it early and add fetchpriority=\"high\".",
          "Serve the right size in a modern format such as WebP or AVIF.",
          "Preload the image or font the LCP depends on.",
          "Reduce server response time with caching, a CDN and efficient database queries.",
          "Avoid chains of redirects before the page loads.",
        ],
      },
      {
        h: "Remove render-blocking CSS and JavaScript",
        p: ["The browser cannot show the page until it has downloaded and processed blocking resources in the head."],
        ul: [
          "Inline the small amount of critical CSS needed for the first screen and load the rest later.",
          "Add defer or async to scripts that are not needed for the first render.",
          "Remove unused CSS and JavaScript, which is common after installing page builders and plugins.",
          "Audit third-party tags in Google Tag Manager and remove anything you no longer use.",
        ],
      },
      {
        h: "Improve Interaction to Next Paint (INP)",
        p: ["INP measures how quickly the page responds when someone taps, clicks or types. Poor INP almost always comes from too much JavaScript running on the main thread."],
        ul: [
          "Break long tasks into smaller pieces so the browser can respond between them.",
          "Delay heavy third-party scripts, such as chat widgets and ad tags, until after interaction or load.",
          "Keep event handlers light and avoid forcing large layout recalculations.",
          "Test on a mid-range phone, not only on a fast laptop.",
        ],
      },
      {
        h: "Stop layout shift (CLS)",
        ul: [
          "Set width and height, or an aspect ratio, on every image, video and iframe.",
          "Reserve space for banners, cookie notices, embeds and ads before they load.",
          "Use font-display and preload your main fonts so text does not jump when they arrive.",
          "Never insert new content above content the user is already reading.",
        ],
      },
      {
        h: "Check the server and plan migrations carefully",
        p: [
          "Slow hosting caps every other improvement. Time to first byte should be low, caching should be on, and HTTP/2 or HTTP/3 should be enabled. When you migrate servers or change hosting, retest key templates afterwards, check for new redirect chains, and keep your redirects and canonical tags intact.",
        ],
      },
      {
        h: "Verify the fix and keep it fixed",
        ul: [
          "Field data takes about 28 days to fully reflect a change, so be patient before judging the result.",
          "Set a performance budget for image weight, JavaScript size and the number of third-party scripts.",
          "Re-test after every major release, new plugin or marketing tag.",
        ],
      },
    ],
    conclusion:
      "Focus on the single slowest or least stable template first, usually the one that earns the most traffic or leads, then repeat. Small, measured fixes beat a one-off rebuild that nobody maintains.",
  },

  "aeo-geo-getting-cited-by-ai-search": {
    date: "2026-12-13",
    description:
      "AEO and GEO explained: practical ways to structure content, build entity signals and earn mentions so AI search and answer engines can find and cite your pages.",
    intro: [
      "More searches now end with an answer instead of a click. Google’s AI features, ChatGPT, Perplexity, Gemini and Copilot all summarize information and sometimes cite the sources they used. Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) are the practices of making your content easy for those systems to find, understand and trust.",
      "One honest caveat: nobody can guarantee a citation, and the platforms change often. What follows are practices that make your content more useful to both people and machines, not a secret formula.",
    ],
    sections: [
      {
        h: "Write answer-first content",
        p: [
          "Answer engines look for clear passages that directly resolve a question. Put the question in a heading, then give a short, direct answer in the first one or two sentences before adding detail.",
        ],
        ul: [
          "Use one main question per section.",
          "Keep the opening answer short and self-contained, so it still makes sense when quoted alone.",
          "Follow with context, examples and exceptions for readers who want depth.",
        ],
      },
      {
        h: "Use a structure that machines can parse",
        ul: [
          "Descriptive headings that match how people phrase questions.",
          "Short paragraphs, bulleted lists for steps and tables for comparisons.",
          "Plain definitions of key terms the first time you use them.",
          "Important facts in the page text, not hidden inside images or scripts.",
        ],
      },
      {
        h: "Make your entity clear",
        p: [
          "AI systems try to understand who or what is behind a page. Make that unmistakable and consistent everywhere.",
        ],
        ul: [
          "Use the same business, author and brand names across your site and profiles.",
          "Publish a clear About page and author bios with real experience.",
          "Add Organization and Person schema, including sameAs links to your official profiles.",
          "Keep contact details and addresses consistent in directories and listings.",
        ],
      },
      {
        h: "Back claims with evidence",
        p: ["Generated answers favor sources that look reliable. Show your work."],
        ul: [
          "Name your sources and link to primary data where it exists.",
          "Include original examples, screenshots, case notes or numbers you can stand behind.",
          "Show publication and update dates, and update pages when facts change.",
        ],
      },
      {
        h: "Let the right crawlers in",
        ul: [
          "Check that your robots.txt does not block the search and AI crawlers you want to reach you. Blocking them is a legitimate choice, but make it on purpose.",
          "Make sure key content is available in the HTML, not only after heavy JavaScript runs.",
          "Keep pages fast and error-free so they can be fetched reliably.",
        ],
      },
      {
        h: "Earn mentions beyond your own site",
        p: [
          "Generated answers often draw on third-party sources, so what others say about you matters. Reviews, industry publications, directories, podcasts and genuine digital PR all help your brand appear in the sources these systems read.",
        ],
      },
      {
        h: "Measure what you can",
        p: ["There is no standard reporting for AI visibility yet, so keep your approach simple and consistent."],
        ul: [
          "Keep a list of the 20 to 50 questions your customers ask, and test them in the major AI tools each month.",
          "Record whether you are mentioned, which sources are cited and how your brand is described.",
          "Track referral traffic from AI tools in GA4 and watch branded search trends.",
          "Treat the results as directional rather than exact, because answers vary from one run to the next.",
        ],
      },
    ],
    conclusion:
      "Good AEO and GEO is mostly good SEO done carefully: clear answers, strong structure, a trustworthy entity and a presence on other reputable sites. Start by rewriting your five most important pages answer-first, then expand from there.",
  },

  "cro-audit-property-landing-pages": {
    date: "2026-12-13",
    description:
      "How to run a CRO audit on property landing pages: tracking, message match, forms, trust signals, mobile CTAs and how to prioritize your first tests.",
    intro: [
      "Property landing pages often receive plenty of paid or organic traffic and still produce few enquiries. A conversion rate optimization (CRO) audit finds out where visitors give up and what to test first, so you improve results without simply buying more traffic.",
      "Here is the order I follow when auditing a landing page for a development, project or listing.",
    ],
    sections: [
      {
        h: "1. Confirm your tracking before changing anything",
        p: ["You cannot improve what you cannot measure. Check that the page records the actions that matter."],
        ul: [
          "Form submissions, phone-call clicks and WhatsApp clicks are tracked as events in GA4 through Google Tag Manager.",
          "Each form ends on a thank-you page or fires a reliable success event.",
          "Duplicate and test submissions are excluded from your numbers.",
          "You have a baseline conversion rate, split by device and by traffic source.",
        ],
      },
      {
        h: "2. Check message match",
        p: [
          "Visitors should land on exactly what the ad or search result promised. If the ad says “2 bedroom apartments from AED X in Business Bay”, the headline and first screen should say the same thing, not a generic company slogan.",
        ],
      },
      {
        h: "3. Review the first screen",
        p: ["Within a few seconds a visitor should understand what is offered, where it is, roughly what it costs, and what to do next."],
        ul: [
          "One clear headline that states the offer and location.",
          "A strong, real image rather than a generic stock photo.",
          "A starting price or payment-plan hint when you are able to share one.",
          "One primary call to action, such as “Get the brochure and payment plan”.",
        ],
      },
      {
        h: "4. Reduce friction in the form",
        ul: [
          "Ask only for what you need to follow up: usually name, phone and email.",
          "Support international phone formats and show clear error messages.",
          "Tell people what happens next and how fast you will reply.",
          "Test the form yourself on a phone and on a slow connection.",
        ],
      },
      {
        h: "5. Add genuine trust signals",
        ul: [
          "Developer or agency name, company details and the licence or permit numbers your local rules require.",
          "Real photos, floor plans and location maps.",
          "Honest testimonials or project track record that you can document.",
          "Clear contact details, including a phone number and a business address.",
        ],
      },
      {
        h: "6. Make mobile effortless",
        p: [
          "Most property searches happen on phones, so test there first. Use a tap-to-call button and a WhatsApp button that stay visible while scrolling, keep text readable without zooming, and make sure the page loads quickly on mobile data.",
        ],
      },
      {
        h: "7. Watch real behavior",
        p: [
          "Heatmaps and session recordings from tools such as Hotjar or Microsoft Clarity show where people hesitate, rage-click or leave. Combine them with GA4 funnel reports to see the exact step where most visitors drop off.",
        ],
      },
      {
        h: "8. Prioritize and test one change at a time",
        ul: [
          "List your ideas and score each one for impact, confidence and effort.",
          "Start with fixes that are clearly broken, such as a failing form, before running A/B tests.",
          "Run tests with a tool such as VWO for at least two full weeks so weekday and weekend behavior are both included.",
          "Only call a winner once you have enough conversions to trust the result, and record what you learned.",
        ],
      },
    ],
    conclusion:
      "Fix tracking first, then message match and the first screen, then the form and trust signals. Most property pages improve noticeably from those basics before any advanced testing is needed.",
  },

  "internal-linking-framework-large-sites": {
    date: "2026-12-13",
    description:
      "A practical internal linking framework for large websites: hub and spoke structure, click depth, orphan pages, anchor text and a repeatable process.",
    intro: [
      "Internal links decide how search engines discover your pages and how authority flows between them. On a large site with thousands of URLs, linking by accident leaves important pages buried and weak pages over-promoted.",
      "This framework turns internal linking into a repeatable process rather than a one-time cleanup.",
    ],
    sections: [
      {
        h: "Why internal links matter",
        ul: [
          "They help crawlers discover new and updated pages.",
          "They pass authority from strong pages, often those with many backlinks, to pages you want to rank.",
          "Their anchor text gives search engines context about the target page.",
          "They guide visitors toward the next useful step.",
        ],
      },
      {
        h: "Step 1: Map your site into hubs and spokes",
        p: [
          "Group content by topic. Each topic has a hub page, such as a main service, category or area guide, and several spoke pages that go deeper. On a property site a hub might be “Apartments in Dubai Marina” and the spokes might be individual buildings, floor plans and buyer guides.",
        ],
        ul: [
          "Every spoke links up to its hub.",
          "Spokes link sideways to closely related spokes.",
          "The hub links down to all of its important spokes.",
        ],
      },
      {
        h: "Step 2: Keep important pages close to the homepage",
        p: [
          "Pages that take many clicks to reach tend to be crawled less often and treated as less important. Aim to keep your key pages within about three clicks of the homepage, and use a crawler such as Screaming Frog or Sitebulb to report click depth.",
        ],
      },
      {
        h: "Step 3: Find and fix orphan pages",
        p: ["Orphan pages have no internal links pointing to them. Find them by comparing three lists: a full site crawl, your XML sitemap and the URLs that receive impressions in Search Console."],
        ul: [
          "Link valuable orphan pages from relevant hubs and related content.",
          "Remove or redirect pages that have no purpose.",
        ],
      },
      {
        h: "Step 4: Write useful anchor text",
        ul: [
          "Use descriptive text that tells readers what they will find, not “click here” or “read more”.",
          "Vary the wording naturally instead of repeating one exact-match phrase everywhere.",
          "Place links inside the body of the content where they make sense, since contextual links are stronger than ones buried in footers.",
        ],
      },
      {
        h: "Step 5: Link from your strongest pages",
        p: [
          "Use Ahrefs or the Search Console links report to find which of your pages attract the most external links. Add relevant internal links from those pages to the pages that need a boost, such as new services or high-value category pages.",
        ],
      },
      {
        h: "Step 6: Clean up the technical side",
        ul: [
          "Fix internal links that lead to 404 pages or go through redirect chains.",
          "Link directly to the final canonical URL.",
          "Avoid putting nofollow on internal links without a clear reason.",
          "Make sure links are real HTML anchors that crawlers can follow.",
        ],
      },
      {
        h: "Step 7: Turn it into a routine",
        ul: [
          "Give every new page a minimum of three relevant inbound links before you publish it.",
          "Add outbound links from the new page to its hub and related pages.",
          "Re-crawl the site every quarter to catch orphan pages, broken links and increases in click depth.",
          "Track organic traffic and indexation for the sections you changed, so you can see what worked.",
        ],
      },
    ],
    conclusion:
      "A good internal linking structure is built on clear topic groups, short click paths and descriptive links. Map the hubs first, fix orphans second, and then keep the process running every time you publish.",
  },
};

export function readingMinutes(a: Article): number {
  const words = [
    ...a.intro,
    a.conclusion,
    ...a.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.ul ?? []), ...(s.after ?? [])]),
  ]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
