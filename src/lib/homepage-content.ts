// Built-in homepage content; the admin panel can override each list.
//
// The homepage leads with one thing: WordPress and Shopify development.
// "defaultSkills" is that core offering, shown as large cards. Everything else
// a client can also hire me for lives in "defaultCapabilities" and is shown as
// a shorter, clearly secondary list.

export const defaultSkills: { name: string; desc: string }[] = [
  {
    name: "WordPress",
    desc: "Custom themes, plugin work, and hooks — plus Elementor and Gutenberg builds that stay easy for you to edit.",
  },
  {
    name: "WooCommerce",
    desc: "Product setup, checkout flows, and store customisation that keep the buying path short and dependable.",
  },
  {
    name: "Elementor",
    desc: "Page, widget, and theme template customisation — your design brought into WordPress without guesswork.",
  },
  {
    name: "Gutenberg",
    desc: "Block customisation, block patterns, and full-site editing so editors get layouts that hold together.",
  },
  {
    name: "Shopify",
    desc: "Store setup, Liquid theme customisation, and storefronts built to turn visits into orders.",
  },
];

export const defaultCapabilities: { name: string; desc: string }[] = [
  { name: "Wix Studio & Velo", desc: "Wix Studio sites and Velo custom code for dynamic, business-ready pages." },
  { name: "Frontend Engineering", desc: "Semantic HTML, modern CSS, JavaScript, and React — responsive and accessible by design." },
  { name: "PHP & Integrations", desc: "Server-side logic, REST API integrations, and third-party service connections built to last." },
  { name: "AI Automation", desc: "GoHighLevel and Make.com workflows that follow up with leads, sync your data, and book calls." },
  { name: "Analytics & SEO", desc: "GA4, GTM, Search Console, Bing, and Clarity setups with technical SEO foundations baked in." },
  { name: "Performance & Security", desc: "Core Web Vitals optimization, hardening, and troubleshooting — fast, stable, trustworthy sites." },
  { name: "DevOps & Workflow", desc: "Hosting and cPanel management, Git/GitHub version control, and clean deployment workflows." },
];

export const defaultExperience = [
  {
    tag: "GrowthScribe · Nov 2025 – Present",
    title: "Technical Analyst",
    result: "CMS and platform management, technical implementation and fixes, process improvement, quality assurance, and cross-functional coordination.",
  },
  {
    tag: "GrowthScribe · Sep 2023 – Oct 2025",
    title: "Web Developer — WordPress & Shopify Specialist",
    result: "WordPress and Shopify website development, customization, and responsive web experiences.",
  },
  {
    tag: "GrowthScribe · Oct 2022 – Sep 2023",
    title: "Full-Stack Trainee",
    result: "Full-stack development training and hands-on web development experience.",
  },
];

export const defaultStats = [
  { value: "4+", label: "Years of experience" },
  { value: "3", label: "Roles at GrowthScribe" },
  { value: "5", label: "Platforms mastered" },
  { value: "PGDIT", label: "Currently studying at NSTU" },
];

export const defaultMarquee = [
  "WordPress",
  "WooCommerce",
  "Elementor",
  "Gutenberg",
  "Shopify",
  "Liquid",
  "PHP",
  "JavaScript",
  "React",
  "CSS",
  "Tailwind",
  "Wix Studio",
  "Velo",
  "ACF",
  "GoHighLevel",
  "Make.com",
  "GA4",
  "GTM",
];


export const defaultHero = {
  badge: "Available for new projects",
  firstName: "Naznin",
  lastName: "Kamal",
  role: "WordPress & Shopify Developer",
  roleDetail: "WooCommerce, Elementor & custom website solutions",
  intro:
    "I build and customise WordPress and Shopify websites that explain your business clearly and make it easy for the right people to get in touch. 4+ years of it, most recently as a Technical Analyst at GrowthScribe.",
  floatingLabel: "always building with",
  floatingText: "WordPress · Shopify · WooCommerce",
};

export const defaultAbout = {
  heading: "I help growing businesses build a presence",
  highlight: "worth trusting",
  paragraphs: [
    "I'm Naznin Kamal, a web developer and designer based in Noakhali, Bangladesh. Over the last four years, I've helped founders, agencies, and growing teams turn a rough idea into a website that clearly explains what they do and makes it easy for the right people to get in touch.",
    "Every project starts with the same two questions: who is this page for, and what should they do after reading it? I shape the structure, wording, and pace of a page so the answer is obvious within seconds, then look after the details that quietly decide whether people stay — a form that behaves, a page that opens quickly on a phone, a layout that still holds together when the content changes.",
    "At GrowthScribe, I progressed from a trainee to a developer and then to my current role as a Technical Analyst. That path taught me to read a project from both sides: how it's put together, and whether it's actually doing its job. I keep notes as I go, agree on the scope before work begins, and prefer steady, plain communication over last-minute surprises.",
  ],
  educationDegree: "Postgraduate Diploma in Information Technology (PGDIT)",
  educationSchool: "Noakhali Science and Technology University (NSTU)",
  educationStatus: "Currently studying",
};

export const defaultArticle = {
  category: "BUSINESS & AI",
  readTime: "Insights · 1 min read",
  title: "Your business deserves more than a website. It deserves growth.",
  intro:
    "Customers now find businesses through search, social, and AI answers. If your website doesn’t earn their trust in seconds, they choose someone else.",
  sections: [
    {
      heading: "A website that wins trust fast",
      body: "Visitors decide in seconds. I build fast, clear WordPress, Shopify, and Wix sites that show what you offer and make it easy to get in touch.",
    },
    {
      heading: "AI that saves you hours",
      body: "Skip the hype. I set up practical AI workflows — product descriptions, customer replies, content ideas — that cut repetitive work while keeping your brand’s voice consistent.",
    },
    {
      heading: "Get found where customers look",
      body: "Clear service pages, examples of your work, and a fast mobile experience help customers and search engines understand what you offer.",
    },
    {
      heading: "Technology tied to results",
      body: "Every project starts with your goal: more inquiries, more sales, less manual work. Then we measure what actually matters.",
    },
  ],
  takeawayHeadline: "AI is the tool. Your growth is the goal.",
  takeawayText:
    "Tell me where your business is stuck — I’ll show you the next practical step.",
  buttonText: "Discuss your business",
};

export const defaultPageTitles = {
  home: {
    title: "WordPress & Shopify Developer | WooCommerce & Elementor — Naznin Kamal",
    description:
      "I build and customise WordPress and Shopify websites — WooCommerce stores, Elementor and Gutenberg builds, and custom website solutions. Wix, frontend work, and AI automation on request.",
  },
  caseStudies: {
    title: "Case Studies — How I Build Websites | Naznin Kamal",
    description:
      "A closer look at the live websites and platforms I built — what each client needed, how I approached the work, and what I checked before launch.",
  },
  shop: {
    title: "Shop — Themes, Plugins, Site Fixes & Hosting Picks | Naznin Kamal",
    description:
      "Buy custom WordPress themes and plugins, get email automation errors fixed or a WordPress site audited, and see the domain and hosting services I recommend.",
  },
};

export const defaultSiteSettings = {
  faviconUrl: "/favicon.png",
};

export const defaultClientQuotes = {
  heading: "Client perspectives",
  quotes: [
    {
      name: "Darul Sifat",
      role: "COO, GoGifte.com",
      quote: "A thoughtful approach to building an affiliate storefront, with attention to product discovery and a clear shopping experience.",
      approved: false,
    },
    {
      name: "Tashin Kamal",
      role: "Automation expert",
      quote: "A practical approach to connecting tools and organizing workflows, with a focus on making everyday processes simpler.",
      approved: false,
    },
    {
      name: "Kartik Ahuja",
      role: "COO, GrowthScribe",
      quote: "Attention to the small details that matter in website development, from clear layouts to a reliable experience across devices.",
      approved: false,
    },
  ],
};

export const defaultWorkingTerms = {
  heading: "Working together",
  items: [
    { question: "How does a project start?", answer: "Send an inquiry through the contact form or book a free 30-minute discovery call. We'll discuss your goals, audience, and the platform that fits best. I then provide a clear written proposal covering deliverables, schedule, and price — nothing starts until you approve it." },
    { question: "Which platforms do you build on?", answer: "WordPress (custom themes, Elementor, Gutenberg blocks, WooCommerce), Shopify (Liquid themes and storefronts), Wix Studio, and custom React builds. I recommend the platform after understanding your project — not before." },
    { question: "How do we communicate during the project?", answer: "You work directly with me — no account managers or handoffs. I share progress updates at agreed milestones, and you can review the work on a staging site before it goes live. I answer your questions personally." },
    { question: "Which timezone do I work in?", answer: "I'm based in Bangladesh and work in Dhaka time (UTC+6). I regularly overlap with clients in Europe, the US, and Australia — meeting times follow the timezone shown in my booking calendar." },
    { question: "How are scope and payment terms agreed?", answer: "Before work begins, we agree on the deliverables, schedule, price, and payment terms in writing. For larger projects, we can agree on milestones and a payment schedule that matches the scope." },
    { question: "How can you pay?", answer: "I accept Visa and bank transfer. Contact me to confirm the payment arrangement for your project; payments are not collected through this website." },
    { question: "Will I be able to update the site myself?", answer: "Yes. Every site is built so you can edit text, images, and products without touching code. I include a walkthrough of your admin area at handover, and the structure is documented so any future developer can pick it up." },
    { question: "What about revisions and support?", answer: "We'll confirm the revisions and any post-delivery support included in your project before work begins. If you need ongoing updates, backups, or monitoring, we can discuss a separate maintenance arrangement." },
    { question: "What do you need from me to begin?", answer: "Your logo and brand assets (if you have them), any content or product information, and access to your domain or hosting if the site already exists. If you're starting from zero, I can guide you through domain and hosting setup — see my recommended picks in the Shop." },
  ],
};
