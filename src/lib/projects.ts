type Step = { title: string; text: string };
/** A measured result, e.g. { label: "Mobile load time", value: "1.8s", note: "down from 5.2s" }. Empty entries are hidden. */
export type Result = { label: string; value: string; note: string };
/** A screenshot shown in the case study gallery. Empty entries are hidden. */
export type Screenshot = { image: string; caption: string };
export type Project = {
  slug: string; name: string; domain: string; category: "WordPress" | "Wix" | "Custom"; type: string;
  summary: string; stack: string[]; scope: string; challenge: string; approach: string;
  implementation: Step[]; validation: string; takeaway: string;
  results?: Result[]; screenshots?: Screenshot[];
};

const qa = "I checked the pages on desktop and mobile, tested internal links and forms, and reviewed Google Search Console for crawling or indexing issues after making changes.";

const baseProjects: Project[] = [
  {
    slug: "gogifte", name: "GoGifte", domain: "GoGifte.com", category: "Custom", type: "AI-built affiliate e-commerce platform",
    summary: "I built an AI gift-discovery platform with affiliate product recommendations, using React and Claude-assisted development rather than WordPress or Wix.",
    stack: ["React", "Claude (AI-assisted build)", "Affiliate integrations", "Tailwind CSS"], scope: "Full custom build · AI gifting assistant · Affiliate product catalogue",
    challenge: "Gift shopping is overwhelming — buyers know the person, not the product. The goal was a platform that turns a few details about the recipient into useful gift suggestions, while earning through affiliate product recommendations. It also had to be built fast, without a traditional CMS or a large development team.",
    approach: "I used Claude-assisted development to build a custom React front end with an AI gifting assistant. The assistant asks about the recipient and occasion, then recommends products from an affiliate catalogue. I kept the experience conversational and mobile-first, with a clear path from suggestion to purchase.",
    implementation: [
      { title: "AI gifting assistant", text: "I built a conversational flow that collects details about the recipient, occasion, and budget, then suggests matching gift ideas." },
      { title: "Affiliate product catalogue", text: "I structured product recommendations with affiliate links so each suggestion can lead directly to a purchase on the partner store." },
      { title: "Custom React build", text: "I developed the whole site as a modern React application through AI-assisted coding with Claude — no WordPress, no page builder, full control over design and performance." },
    ],
    validation: "I tested the assistant flow, recommendation pages, and affiliate links on desktop and mobile, then reviewed loading speed and crawling and indexing after launch.",
    takeaway: "This project showed me how AI-assisted development can support a complete affiliate e-commerce platform, from a conversational gift-finding experience to product recommendations.",
    // Blank slots so the admin editor shows these fields; fill in real figures and image links there.
    results: [{ label: "", value: "", note: "" }],
  },
  {
    slug: "nittodokan", name: "NittoDokan — নিত্যদোকান", domain: "NittoDokan.com", category: "WordPress", type: "WooCommerce online grocery store",
    summary: "I set up a Bangla-language grocery and daily-essentials store for Bashurhat, Noakhali, with online ordering for groceries, vegetables, fruit, fish, frozen food, and everyday products.",
    stack: ["WordPress", "WooCommerce", "Elementor", "PHP", "CSS"], scope: "Store build · Product catalogue · Checkout & delivery flow · Bangla UX",
    challenge: "A local grocery store serves everyday shoppers, many on low-end phones and slow connections, ordering in Bangla. The store had to handle a large product catalogue across many categories, stay fast, and make ordering simple enough for first-time online shoppers — including cash-on-delivery, which local customers expect.",
    approach: "I used WordPress and WooCommerce and customised the storefront with Elementor. I organised products into clear categories, kept labels in Bangla, and simplified checkout with cash-on-delivery support.",
    implementation: [
      { title: "Storefront & catalogue", text: "I set up the WooCommerce store with product categories for groceries, vegetables, fruits, fish, frozen food, and daily essentials, with Elementor-designed home and shop pages in Bangla." },
      { title: "Ordering & checkout flow", text: "I configured the cart and checkout with cash-on-delivery and local delivery details, keeping the steps minimal so new online shoppers can complete an order." },
      { title: "Mobile-first performance", text: "I optimised layouts and images so category and product pages load quickly on the phones most local customers use." },
    ],
    validation: "I tested product, category, cart, and checkout pages on desktop and mobile, placed test orders using cash on delivery, and reviewed Google Search Console for crawling or indexing issues after launch.",
    takeaway: "I helped a local grocery shop in Bashurhat accept online orders in Bangla, making it easier for customers to shop in their own language.",
  },
  {
    slug: "growthscribe", name: "GrowthScribe", domain: "GrowthScribe.com", category: "WordPress", type: "Agency website",
    summary: "I built and maintained service pages, blog content, and inquiry paths for GrowthScribe, a content and SEO agency.",
    stack: ["WordPress", "Elementor", "PHP", "CSS"], scope: "Site management · Page builds · Technical SEO",
    challenge: "An agency site needs to present many services clearly, publish content regularly, and stay fast and technically healthy as it grows.",
    approach: "I maintained a consistent system for service pages and posts so the team could add content without disrupting the design or SEO structure.",
    implementation: [
      { title: "Service and landing pages", text: "I customised and maintained responsive service pages with clear calls to action." },
      { title: "Blog publishing workflow", text: "I supported regular content publishing with consistent templates, categories, and internal linking." },
      { title: "Technical upkeep", text: "I handled plugin updates, fixes, and performance checks as part of ongoing CMS management." },
    ],
    validation: qa, takeaway: "I helped the team maintain a consistent agency website that can accommodate new services and content.",
  },
  {
    slug: "startupbooted", name: "StartupBooted", domain: "StartupBooted.com", category: "Wix", type: "Startup content platform",
    summary: "I worked on a Wix-based publication that shares articles and resources for startup founders.",
    stack: ["Wix Studio", "Wix CMS", "Velo"], scope: "Wix build · CMS collections · SEO setup",
    challenge: "The challenge was to publish a growing library of startup articles on Wix while keeping navigation clear and SEO settings consistent.",
    approach: "I used Wix CMS collections and dynamic pages so articles could share a template and editors could add content without rebuilding layouts.",
    implementation: [
      { title: "Dynamic pages", text: "I connected CMS collections to reusable article and category templates." },
      { title: "SEO settings", text: "I configured page titles, descriptions, and URL structure for content pages." },
      { title: "Mobile layouts", text: "I adjusted Wix mobile views so articles read comfortably on phones." },
    ],
    validation: qa, takeaway: "I created a consistent publishing structure that makes the Wix site easier for editors to update as it grows.",
  },
  {
    slug: "growthnavigate", name: "GrowthNavigate", domain: "GrowthNavigate.com", category: "Wix", type: "Business growth blog",
    summary: "I worked on a Wix website that publishes business and marketing growth guides.",
    stack: ["Wix Studio", "Wix CMS"], scope: "Wix build · Content templates · Site maintenance",
    challenge: "The challenge was to keep a content-heavy Wix site consistent and easy to browse as its article library grew.",
    approach: "I standardised article templates and categories to help readers move between related topics.",
    implementation: [
      { title: "Content templates", text: "I created consistent blog layouts with clear headings and readable typography." },
      { title: "Category navigation", text: "I organised posts into topics to help visitors find related guides." },
      { title: "Ongoing fixes", text: "I maintained pages and resolved layout issues as content grew." },
    ],
    validation: qa, takeaway: "I helped create a well-organised Wix blog with a consistent reading experience.",
  },
  {
    slug: "pedro-vaz-paulo-business-consultant", name: "Pedro Vaz Paulo Business Consultant", domain: "PedroVazPauloBusinessConsultant.org", category: "Wix", type: "Consultant personal brand",
    summary: "I designed a Wix website that presents a business consultant’s services, experience, and contact options.",
    stack: ["Wix Studio", "Wix Forms"], scope: "Website design · Personal branding · Enquiries",
    challenge: "A consultant needs a polished online presence that builds trust and makes it easy to get in touch.",
    approach: "I designed a clear, professional layout that highlights the consultant’s expertise and services, with contact options on every page.",
    implementation: [
      { title: "Personal brand pages", text: "I created about and services pages that present experience clearly." },
      { title: "Trust elements", text: "I structured sections for background and areas of expertise." },
      { title: "Contact journey", text: "I added visible contact calls to action and a simple enquiry form." },
    ],
    validation: qa, takeaway: "I created a professional consultant website that makes the services easy to understand and inquiries easy to send.",
  },
  {
    slug: "kartik-ahuja", name: "Kartik Ahuja", domain: "KartikAhuja.com", category: "WordPress", type: "Personal portfolio & blog",
    summary: "I worked on a personal website and blog for an entrepreneur and writer.",
    stack: ["WordPress", "Gutenberg", "CSS"], scope: "Portfolio site · Blog · Performance",
    challenge: "The challenge was to bring the owner’s personal brand, writing, and achievements together in a fast, readable website.",
    approach: "I kept the WordPress setup lightweight and customised Gutenberg layouts and block patterns with a focus on readability.",
    implementation: [
      { title: "Personal brand homepage", text: "I introduced the owner, key highlights, and latest writing in one view." },
      { title: "Block-based content", text: "I customised Gutenberg blocks and patterns so posts stay consistent." },
      { title: "Speed and SEO", text: "I kept plugins lean and checked page speed and metadata." },
    ],
    validation: qa, takeaway: "I helped create a fast, readable personal website that is straightforward to update.",
  },
  {
    slug: "parentzia", name: "Parentzia", domain: "Parentzia.com", category: "WordPress", type: "Parenting blog — indexing fix",
    summary: "I investigated indexing issues on a parenting website whose published pages were not appearing in Google.",
    stack: ["WordPress", "Yoast / Rank Math", "Search Console"], scope: "Technical SEO · Indexing · Site health",
    challenge: "Many published pages were not appearing in Google, limiting the site's reach.",
    approach: "I audited crawling and indexing settings, addressed technical blockers, and resubmitted affected pages.",
    implementation: [
      { title: "Indexing audit", text: "I reviewed Search Console coverage reports, robots settings, and noindex tags." },
      { title: "Sitemap and links", text: "I cleaned up sitemaps and strengthened internal linking to important posts." },
      { title: "Resubmission", text: "I requested re-indexing for fixed pages and monitored progress." },
    ],
    validation: qa, takeaway: "I addressed technical blockers to help search engines discover and index the site’s content.",
  },
];

export const projectCategories = ["All", "WordPress", "Wix", "Custom"];

// Live-site captures saved in public/case-studies; editable/replaceable in the admin editor.
export const projects: Project[] = baseProjects.map((p) => ({
  ...p,
  screenshots: p.screenshots ?? [
    { image: `/case-studies/${p.slug}-desktop.jpg`, caption: `${p.domain} — desktop homepage` },
    ...(["growthnavigate", "startupbooted", "pedro-vaz-paulo-business-consultant"].includes(p.slug) ? [] : [
      { image: `/case-studies/${p.slug}-mobile.jpg`, caption: `${p.domain} — mobile view` },
    ]),
  ],
}));
