export type ShopProduct = {
  slug: string;
  name: string;
  category: "WordPress Theme" | "WordPress Plugin" | "Shopify Section";
  tagline: string;
  description: string;
  includes: string[];
  price: string;
  status: "Available" | "Coming soon";
  // When set, "Buy now" opens this checkout link instead of a prepared email.
  paymentUrl?: string;
  previewImage?: string;
  demoUrl?: string;
  requirements?: string;
  license?: string;
  support?: string;
  delivery?: string;
};

export type AffiliatePick = {
  name: string;
  category: "Domain" | "Hosting" | "Email & Tools";
  tagline: string;
  why: string;
  url: string;
  badge?: string;
};

export type FixService = {
  slug: string;
  name: string;
  category: "Email Automation" | "WordPress" | "WooCommerce";
  tagline: string;
  description: string;
  includes: string[];
  price: string;
  turnaround: string;
  cta: string;
  // When set, the service button opens this checkout link instead of a prepared email.
  paymentUrl?: string;
};

// Where visitors reach me from the shop page — every request button opens a
// prepared email, so the subject and the first lines already name the item.
export const shopEmail = "najninkamalrimi@gmail.com";

export function requestMailto(item: string, price: string) {
  const body = [
    `Hi Naznin,`,
    ``,
    `I'd like to order "${item}" (${price}).`,
    ``,
    `What I need:`,
    `- `,
    ``,
    `My current site or store:`,
    `- `,
    ``,
    `My name:`,
    `- `,
  ].join("\n");
  return `mailto:${shopEmail}?subject=${encodeURIComponent(
    `Shop request: ${item}`,
  )}&body=${encodeURIComponent(body)}`;
}

// Product details remain editable; prices have been approved by the owner.
export const shopProducts: ShopProduct[] = [
  {
    slug: "starter-business-theme",
    name: "Starter Business Theme",
    category: "WordPress Theme",
    tagline: "A fast, clean WordPress theme for small business sites.",
    description:
      "A lightweight custom theme built for speed and easy editing — hero, services, testimonials, and contact sections ready out of the box.",
    includes: [
      "Custom homepage + inner page templates",
      "Compatible with Elementor and Gutenberg",
      "Mobile-first responsive layout",
      "Basic SEO structure baked in",
      "Setup guide included",
    ],
    price: "$49",
    status: "Available",
    previewImage: "",
    demoUrl: "",
    requirements: "",
    license: "",
    support: "",
    delivery: "",
    paymentUrl: "https://www.tabedge.com/pay/JU7jE4Ao1EwTxaoUhPDY",
  },
  {
    slug: "gutenberg-block-pack",
    name: "Gutenberg Block Pack",
    category: "WordPress Plugin",
    tagline: "A collection of custom Gutenberg blocks for content sites.",
    description:
      "Ready-made blocks for hero sections, pricing tables, FAQs, and call-to-action strips — drop them into any block theme.",
    includes: [
      "10+ custom blocks",
      "Block patterns included",
      "No page-builder lock-in",
      "Regular updates",
    ],
    price: "$29",
    status: "Available",
    previewImage: "",
    demoUrl: "",
    requirements: "",
    license: "",
    support: "",
    delivery: "",
  },
  {
    slug: "woocommerce-quick-view",
    name: "WooCommerce Quick View",
    category: "WordPress Plugin",
    tagline: "Let shoppers preview products without leaving the shop page.",
    description:
      "A lightweight plugin that adds a quick-view popup to WooCommerce product grids — fewer clicks, faster buying.",
    includes: [
      "Works with any WooCommerce theme",
      "Add to cart inside the popup",
      "Translation ready",
      "One year of updates",
    ],
    price: "$29",
    status: "Available",
    previewImage: "",
    demoUrl: "",
    requirements: "",
    license: "",
    support: "",
    delivery: "",
    paymentUrl: "https://www.tabedge.com/pay/kGH03sq1yGnjqKx28aFc",
  },
  {
    slug: "shopify-landing-sections",
    name: "Shopify Landing Sections",
    category: "Shopify Section",
    tagline: "Custom Liquid sections for high-converting Shopify pages.",
    description:
      "A pack of editable Liquid sections — announcement bars, feature rows, and testimonial sliders — installable on any Online Store 2.0 theme.",
    includes: [
      "5+ editable Liquid sections",
      "No app subscription needed",
      "Theme editor friendly",
      "Install guide included",
    ],
    price: "$39",
    status: "Available",
    previewImage: "",
    demoUrl: "",
    requirements: "",
    license: "",
    support: "",
    delivery: "",
    paymentUrl: "https://www.tabedge.com/pay/c8lWwKY7Fdg6xaKg8HOO",
  },
];

// Fixed-price help for sites and automations that are already live and
// already broken. Prices are owner-approved and editable in the CMS.
export const fixServices: FixService[] = [
  {
    slug: "email-automation-fix",
    name: "Email Automation Error Fix",
    category: "Email Automation",
    tagline: "I find and fix the email or SMS flow that stopped sending.",
    description:
      "Triggers that never fire, contacts stuck in the wrong pipeline, duplicate or missing sends, templates that never arrive. I trace the whole automation end to end and repair the break.",
    includes: [
      "End-to-end review of the trigger-to-action sequence",
      "Fix in GoHighLevel, Make.com, or your form and webhook",
      "Duplicate and missing-send check",
      "Contact tagging and pipeline cleanup",
      "A short note on what broke and how to avoid it",
    ],
    price: "from $79",
    turnaround: "24-48 hours",
    cta: "Get my emails fixed",
    paymentUrl: "https://www.tabedge.com/pay/zIilraiELiMgsZcwNM2V",
  },
  {
    slug: "wordpress-audit-debug",
    name: "WordPress Auditing & Debugging",
    category: "WordPress",
    tagline: "A full check-up of your WordPress site, with the faults fixed.",
    description:
      "Slow pages, plugin conflicts, broken links, failing forms, and security holes usually hide in plain sight. I audit the site, list every fault I find, and repair the critical ones.",
    includes: [
      "Speed and Core Web Vitals check",
      "Plugin conflict and PHP error hunt",
      "Broken link and 404 sweep",
      "Form, checkout, and email delivery test",
      "Security, permission, and update review",
      "Written report of findings and what I fixed",
    ],
    price: "from $97",
    turnaround: "2-3 days",
    cta: "Book a site audit",
    paymentUrl: "https://www.tabedge.com/pay/IYtJYqYtZIvi1iGnTCUU",
  },
  {
    slug: "woocommerce-product-upload",
    name: "WooCommerce Product Description & Upload",
    category: "WooCommerce",
    tagline: "Product listings written, organized, and uploaded — ready for sale.",
    description:
      "Clear, engaging descriptions for every product, details organized accurately, and listings made complete and ready for sale. I agree on the scope and timeline before preparing and uploading your listings.",
    includes: [
      "Clear, engaging description for each product",
      "Product details and categories organized accurately",
      "Images, pricing, and stock settings checked",
      "SEO-friendly titles and meta details",
      "Listings complete and ready for sale",
    ],
    price: "from $59",
    turnaround: "Scope agreed before work starts",
    cta: "Get my products listed",
    paymentUrl: "https://www.tabedge.com/pay/cPgUsYrq3P7cL1xl5xQM",
  },
];

export const affiliatePicks: AffiliatePick[] = [
  {
    name: "Namecheap",
    category: "Domain",
    tagline: "Affordable domains with free privacy protection.",
    why: "My go-to for registering client domains — fair renewal prices and an easy dashboard.",
    url: "https://www.namecheap.com/",
    badge: "Best for domains",
  },
  {
    name: "Hostinger",
    category: "Hosting",
    tagline: "Fast shared hosting at a beginner-friendly price.",
    why: "Great value for new WordPress sites, with one-click installs and a simple control panel.",
    url: "https://www.hostinger.com/",
  },
  {
    name: "Cloudways",
    category: "Hosting",
    tagline: "Managed cloud hosting for growing stores.",
    why: "When a site outgrows shared hosting, this is where I move it — speed and control without server headaches.",
    url: "https://www.cloudways.com/",
    badge: "Best for WooCommerce",
  },
  {
    name: "SiteGround",
    category: "Hosting",
    tagline: "Reliable WordPress hosting with strong support.",
    why: "Solid uptime and genuinely helpful support — a safe pick for business sites.",
    url: "https://www.siteground.com/",
  },
];

/** Extend legacy editable entries without replacing any existing values. */
export function withShopProductFields<T extends object>(product: T) {
  return { previewImage: "", demoUrl: "", requirements: "", license: "", support: "", delivery: "", ...product };
}

export function filterShopProducts(products: ShopProduct[], category: string, query: string) {
  const search = query.trim().toLowerCase();
  return products.filter((product) =>
    (category === "All products" || product.category === category) &&
    `${product.name} ${product.tagline} ${product.category}`.toLowerCase().includes(search),
  );
}

export function productPurchase(product: ShopProduct) {
  const checkout = product.status === "Available" && Boolean(product.paymentUrl);
  return { href: checkout ? product.paymentUrl : requestMailto(product.name, product.price), checkout };
}
