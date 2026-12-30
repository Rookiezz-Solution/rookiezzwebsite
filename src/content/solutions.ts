// Home page: "How we solve your business problems" and "All under one roof".
// Images are real: screenshots of live client sites (taken 30 Nov 2026) and project mockups from the old site.
// REVIEW: the problem wording is ours, written from the services and case studies.

export const siteShot = (name: string) => `/work/${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.webp`;
/** 600px-wide copy of the same screenshot, for small cards (about a quarter of the download). */
export const siteThumb = (name: string) => siteShot(name).replace(/\.webp$/, "-sm.webp");

export type Problem = {
  id: string;
  problem: string;
  pain: string;
  fix: string[];
  services: { label: string; slug: string }[];
  image?: { src: string; alt: string; /** Under the picture. Leave out when the picture speaks for itself. */ caption?: string; url?: string; /** Never crop it: the frame takes the picture's own 5:3 shape. */ uncropped?: boolean };
  /** Shown instead of an image when there's no client screenshot for this one. */
  mock?: "chat" | "apps";
  result?: { value: string; label: string; href?: string };
};

export const problems: Problem[] = [
  {
    id: "found",
    problem: "Customers can't find us online",
    pain: "People search Google for what you sell and find your competitors instead.",
    fix: ["A fast, mobile-first website that explains what you do", "Google Business Profile and local SEO set up properly", "WhatsApp, call and enquiry buttons on every page"],
    services: [
      { label: "Website development", slug: "website-development" },
      { label: "SEO", slug: "seo" },
    ],
    image: { src: "/work/covers/found-first.webp", alt: "A search for the best shop near me, with your business as the first result" },
    result: { value: "3x", label: "lead growth for Yathills", href: "/work/yathills" },
  },
  {
    id: "offline",
    problem: "We only sell offline",
    pain: "Orders come by phone and walk-ins, so sales stop when the shop shuts.",
    fix: ["An online store built around how you really price and deliver", "Online payments, order alerts and delivery slots", "Simple admin so your team can update stock themselves"],
    services: [
      { label: "Website development", slug: "website-development" },
      { label: "Web app development", slug: "web-app-development" },
    ],
    image: { src: siteShot("Raji Fancy"), alt: "Raji Fancy jewellery store website home page", caption: "Raji Fancy, online store", url: "https://rajifancy.com/" },
    result: { value: "78,000+", label: "happy customers for Raji Fancy", href: "/work/raji-fancy" },
  },
  {
    id: "spreadsheets",
    problem: "We run on paper and spreadsheets",
    pain: "Stock, bookings and approvals live in registers and Excel files nobody trusts.",
    fix: ["One system for sales, stock, billing and approvals", "Dashboards that show the day at a glance", "Roles and permissions so the right people see the right data"],
    services: [
      { label: "Custom software (ERP & CRM)", slug: "custom-software" },
      { label: "Web app development", slug: "web-app-development" },
    ],
    image: { src: siteShot("Magizhan Auto Tech"), alt: "Magizhan Auto Tech website with booking and inventory", caption: "Magizhan Auto Tech, booking and inventory", url: "https://magizhanautotech.com/" },
    result: { value: "80%", label: "less manual work for NWWA", href: "/work/nwwa" },
  },
  {
    id: "leads",
    problem: "Ads cost money but bring no enquiries",
    pain: "You boost posts and run ads, but can't tell which rupee brought a customer.",
    fix: ["Google and Meta campaigns aimed at people ready to buy", "Landing pages built to turn clicks into calls", "Monthly reports in plain numbers: spend, leads, cost per lead"],
    services: [
      { label: "Google & Meta ads", slug: "google-meta-ads" },
      { label: "SEO", slug: "seo" },
    ],
    image: { src: siteShot("RN Fuel"), alt: "RN Fuel doorstep diesel delivery website", caption: "RN Fuel, doorstep diesel delivery", url: "https://rnfuel.co.in/" },
    result: { value: "3x", label: "lead growth for Yathills", href: "/work/yathills" },
  },
  {
    id: "brand",
    problem: "Our brand looks dated",
    pain: "The logo, posts and website all look different, so customers don't remember you.",
    fix: ["A logo and identity that fits who you are now", "Colours, type and templates your team can reuse", "Packaging, social posts and video in the same style"],
    services: [
      { label: "Branding & identity", slug: "branding" },
      { label: "Video production", slug: "video-production" },
    ],
    // Avardian branding, from the PDF the owner supplied on 2026-12-30.
    image: { src: "/work/covers/avardian-board.webp", alt: "Avardian branding: one logo and one set of blues on a street sign, a bottle, a hoodie, a cap, a laptop bag and an app icon", uncropped: true },
  },
  {
    id: "repetitive",
    problem: "The same questions eat our day",
    pain: "Your team answers the same enquiries and types the same data again and again.",
    fix: ["A chatbot on your site and WhatsApp that answers in English and Tamil", "Forms and documents read and filed automatically", "Follow-ups and reminders that send themselves"],
    services: [
      { label: "AI products & solutions", slug: "ai-solutions" },
      { label: "Custom software (ERP & CRM)", slug: "custom-software" },
    ],
    mock: "chat",
  },
  {
    id: "app",
    problem: "Customers want an app",
    pain: "Regular customers want to order, book or track from their phone.",
    fix: ["Android and iOS apps for customers, staff and delivery partners", "Live order tracking and notifications", "Play Store and App Store launch handled for you"],
    services: [{ label: "Mobile apps", slug: "mobile-app-development" }],
    mock: "apps",
    result: { value: "1L+", label: "users across our platforms", href: "/work/apps" },
  },
];

export const appIcons = [
  { name: "My Box", src: "/apps/mybox-user.webp" },
  { name: "MyBox Store", src: "/apps/mybox-store.webp" },
  { name: "My Box Delivery", src: "/apps/mybox-delivery.webp" },
  { name: "Uolo Delivery", src: "/apps/uolo-user.webp" },
];

/** What separate vendors cost you, versus one team. */
export const roof = {
  label: "All under one roof",
  title: "Every service your business needs.",
  apartTitle: "Nine services, built to fit together.",
  apartNote: "Open it up and every part has a job. Pick one to see what it covers.",
  /** One service per piece of the pawn, from its base to its head. */
  pieces: [
    { slug: "custom-software", name: "ERP & CRM" },
    { slug: "website-development", name: "Websites" },
    { slug: "web-app-development", name: "Web apps" },
    { slug: "mobile-app-development", name: "Mobile apps" },
    { slug: "branding", name: "Branding" },
    { slug: "seo", name: "SEO" },
    { slug: "google-meta-ads", name: "Google & Meta ads" },
    { slug: "video-production", name: "Video" },
    { slug: "ai-solutions", name: "AI & automation" },
  ],
  facts: [
    { label: "One person to call", body: "One project manager who knows your whole business." },
    { label: "One contract", body: "One contract, one invoice, one support number." },
  ],
};

/** Which real client sites to show on each service page. */
export const serviceWork: Record<string, string[]> = {
  "ai-solutions": ["Victory Logistics", "Magizhan Auto Tech", "Dr Karthika ENT Clinic"],
  "website-development": ["Yathills", "Stain Dairy Touch", "Raji Fancy", "Gravity Fitness UAE"],
  "web-app-development": ["Victory Logistics", "Magizhan Auto Tech", "Greysquare International"],
  "mobile-app-development": [],
  "custom-software": ["Magizhan Auto Tech", "Victory Logistics", "Frexims India"],
  branding: ["D6 Designs", "Stain Dairy Touch", "Raji Fancy"],
  seo: ["RN Fuel", "RK Constructions", "Dr Karthika ENT Clinic"],
  "google-meta-ads": ["Yathills", "Gravity Fitness UAE", "Raji Fancy"],
  "video-production": ["Stain Dairy Touch", "Gravity Fitness UAE", "RN Fuel"],
};

/** A hero image for each case study, where we have a real one. */
export const caseStudyImage: Record<string, { src: string; alt: string }> = {
  "raji-fancy": { src: siteShot("Raji Fancy"), alt: "Raji Fancy jewellery store home page" },
  "hk-foods": { src: "/work/hk-foods.webp", alt: "Hema's Kitchen Foods online store home page" },
  yathills: { src: siteShot("Yathills"), alt: "Yathills website home page" },
};
