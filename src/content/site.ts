import googleReviewData from "./google-reviews.json";
// All copy for the site lives here, so text can be changed without touching layout code.
// Source: the old WordPress site (see /mnt/project-files/site-content/content-from-old-site.md).

export const contact = {
  phones: ["+91 98945 01379", "+91 98941 12826", "+91 70107 15765"],
  emails: ["sales@rookiezzsolutions.com", "contact@rookiezzsolutions.com"],
  // Google Maps business listing (the owner's own link, tracking parts removed).
  mapUrl:
    "https://www.google.com/maps/place/Rookiezz+Solutions/@12.8480702,80.2123218,17z/data=!4m6!3m5!1s0x876b747c120b09cd:0xfc4105218622f989!8m2!3d12.8480702!4d80.2123218!16s%2Fg%2F11y9_xh6br",
  // Opens Google Maps route planning to the office, from wherever the visitor is.
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=12.8480702%2C80.2123218",
  // Embedded map for the Contact page. Uses Google's free embed, so no API key is needed.
  mapEmbedUrl: "https://maps.google.com/maps?q=Rookiezz%20Solutions%2C%20Navalur%2C%20Chennai&ll=12.8480702,80.2123218&z=16&output=embed",
  hours: "Monday to Friday, 9:00 AM to 6:00 PM IST",
  address: "2/293, First Floor, Thazhambur Road, Navalur, Chennai - 600130",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/rookiezz_solutions/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/rookiezz-solutions/" },
    { label: "Facebook", href: "https://www.facebook.com/people/Rookiezz-Solutions/61567927510136/" },
  ],
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Work", href: "/work" },
  { label: "How we work", href: "/how-we-work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerWork = [
  { label: "Case studies", href: "/work" },
  { label: "Websites gallery", href: "/work/websites" },
  { label: "Mobile apps", href: "/work/apps" },
  { label: "Testimonials", href: "/testimonials" },
];

export const footerCompany = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "How we work", href: "/how-we-work" },
  { label: "Careers", href: "/careers" },
  { label: "Areas we serve", href: "/areas-we-serve" },
  { label: "Contact", href: "/contact" },
];

/** The home page's own footer. Its services come from serviceList. */
export const homeFooter = [
  {
    title: "Company",
    links: footerCompany.filter((l) => l.href !== "/areas-we-serve"),
  },
  {
    title: "Work",
    links: [...footerWork, { label: "Areas we serve", href: "/areas-we-serve" }],
  },
];

/** The company tagline. Use this constant wherever the tagline appears. */
export const tagline = "Ignite the Growth";

export const hero = {
  eyebrow: tagline,
  title: ["Build the software", "your business runs on."],
  sub: "Websites, apps, CRM and ERP, planned and built by one team in Chennai.",
  primary: { label: "See our work", href: "/work" },
};

export const services = [
  {
    title: "Custom software, CRM & ERP",
    body: "Software built around how your business actually runs: CRM, ERP, inventory, billing and workflow automation, from government platforms to growing shops.",
    tags: ["CRM", "ERP", "Inventory", "Automation"],
    featured: true,
  },
  {
    title: "Web & mobile apps",
    body: "High-performing websites and Android and iOS apps that feel seamless on every device.",
  },
  {
    title: "Web apps & MVPs",
    body: "Scalable, secure web applications and portals, from internal tools to MVPs for startups.",
  },
  {
    title: "AI agents & automation",
    body: "Chatbots, virtual assistants, document analysers and round-the-clock task automation built around your business.",
  },
  {
    title: "Digital marketing",
    body: "SEO, social media, Google and Meta ads, and performance analytics focused on visibility and leads.",
  },
  {
    title: "Branding & UI/UX",
    body: "Identity design and enterprise UI/UX with consistent branding, usability and accessibility across platforms.",
  },
];

export const process = [
  { title: "Plan", body: "We start with your business goals, audience and requirements, and turn them into a clear strategy." },
  { title: "Prepare", body: "We design the solution, the technical architecture and the roadmap, so delivery has no surprises." },
  { title: "Produce", body: "Our team builds and implements with care for quality, performance and scale." },
  { title: "Publish", body: "We launch, watch the numbers and keep optimising from real data and user feedback." },
];

// Testimonials are kept in the clients' own words.
export const testimonials = [
  {
    quote:
      "Rookiezz team oda ERP solution vera level! NGO operations-ku customize pannirukanga: membership management, donations, event tracking, reporting, ellame orae system-la. Time save aagudhu, productivity double aayiduchu!",
    name: "NWWA Team",
    role: "Women NGO, Indian Navy",
    project: "ERP",
  },
  {
    quote:
      "Nanga Chennai la seafood business offline la paneetu irunthom. Rookiezz Solutions smooth-a online store setup pannanga. Mobile-friendly site, fast loading. Customers kitta nalla response.",
    name: "Bala",
    role: "Owner, K2V",
    project: "eCommerce",
  },
  {
    quote:
      "Before SEO panna nama company-ku visibility illa. Now local search la top 3 la varrom. Oru clarity-aana SEO plan kuduthanga. Organic leads increase aagudhu.",
    name: "Kavin Movers",
    role: "Owner",
    project: "SEO",
  },
  {
    quote:
      "Uolo delivery app: fast, bug-free, super smooth UI. App store laum nalla reviews vandhuduchu. Truly one-stop solution team.",
    name: "Prashant",
    role: "Owner, Uolo Delivery App & Healthy Grow",
    project: "Mobile app",
  },
  {
    quote:
      "Jewellery business-ku inventory, billing automation venum nu solli ERP setup pannirukkom. Time save aagudhu and tracking simple.",
    name: "Kamal",
    role: "Owner, Kutty Nadar Jewellery",
    project: "ERP",
  },
  {
    quote:
      "Ads panna theriyama confuse aayirundhom. But Rookiezz Meta Ads la strategy fix pannanga. Leads varradhu start aayiduchu.",
    name: "Praveena",
    role: "MD, Blessings Academy",
    project: "Meta ads",
  },
];

/** Clients for the "Trusted by" row. `logo` is a white mask in public/clients/logos (tinted in CSS); no logo shows the name. `tall` gives a detailed emblem more height than a word mark. */
export const clients: { name: string; logo?: string; w?: number; tall?: boolean }[] = [
  { name: "Raji Fancy", logo: "/clients/logos/raji-fancy.png", w: 150 },
  { name: "Victory Logistics", logo: "/clients/logos/victory-logistics.png", w: 64 },
  { name: "Blutyga", logo: "/clients/logos/blutyga.png", w: 124 },
  { name: "Vanavi", logo: "/clients/logos/vanavi.png", w: 116 },
  { name: "Uolo", logo: "/clients/logos/uolo.png", w: 46 },
  { name: "HK Foods", logo: "/clients/logos/hk-foods.png", w: 120 },
  { name: "PK Digitals", logo: "/clients/logos/pk-digitals.png", w: 132 },
  { name: "Indian Navy NWWA", logo: "/clients/logos/nwwa.png", w: 76, tall: true },
  { name: "K2V", logo: "/clients/logos/k2v.png", w: 86, tall: true },
  { name: "Brainways Tech", logo: "/clients/logos/brainways-tech.png", w: 106, tall: true },
  { name: "Assault Winery", logo: "/clients/logos/assault-winery.png", w: 74, tall: true },
  { name: "Kutty Nadar Jewellery" },
  { name: "NRL Transit", logo: "/clients/logos/nrl-transit.png", w: 78, tall: true },
  { name: "Gem Exprezz", logo: "/clients/logos/gem-exprezz.png", w: 205 },
  { name: "Gravity Fitness UAE", logo: "/clients/logos/gravity-fitness.png", w: 74, tall: true },
  { name: "Slimora Wellness", logo: "/clients/logos/slimora.png", w: 152, tall: true },
  { name: "RK Constructions", logo: "/clients/logos/rk-constructions.png", w: 72, tall: true },
  { name: "Smart Fin Service", logo: "/clients/logos/smart-fin-service.png", w: 220 },
  { name: "D6 Designs", logo: "/clients/logos/d6-designs.png", w: 56, tall: true },
  { name: "Greysquare International", logo: "/clients/logos/greysquare.png", w: 160 },
  { name: "L2S Products", logo: "/clients/logos/l2s-products.png", w: 84, tall: true },
  { name: "Hopes Acupuncture Centre", logo: "/clients/logos/hopes-acupuncture.png", w: 172 },
  { name: "Siva Nadi Jothidam", logo: "/clients/logos/siva-nadi-jothidam.png", w: 190 },
];

export const legal = [
  { label: "Privacy Policy", href: "/privacy-policy", short: "Privacy", slug: "privacy-policy", title: "Privacy Policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions", short: "Terms", slug: "terms-and-conditions", title: "Terms & Conditions" },
  { label: "Cancellation & Refund", href: "/cancellation-refund-policy", short: "Refunds", slug: "cancellation-refund-policy", title: "Cancellation & Refund Policy" },
  { label: "Delivery Policy", href: "/delivery-policy", short: "Delivery", slug: "delivery-policy", title: "Delivery Policy" },
] as const;

/** The Services page. One picture each, in public/services/<slug>.webp (and -sm). The app screens in them show sample data. */
export const servicesStory = {
  title: ["Everything your", "business needs", "to grow online."],
  /** Buttons under the headline: the first service of each kind. */
  jumps: [
    { label: "Build", slug: "website-development" },
    { label: "Brand", slug: "branding" },
    { label: "Grow", slug: "seo" },
  ],
  items: [
    { slug: "ai-solutions", title: ["AI products", "& solutions"], tags: ["Chatbots", "Document reading", "Automation"] },
    { slug: "website-development", title: ["Website", "development"], tags: ["Business sites", "Online stores", "Speed"] },
    { slug: "web-app-development", title: ["Web app", "development"], tags: ["Portals", "Booking systems", "Dashboards"] },
    { slug: "mobile-app-development", title: ["Mobile apps", "for Android & iOS"], tags: ["Delivery", "Booking", "Field teams"] },
    { slug: "custom-software", title: ["Custom software", "ERP & CRM"], tags: ["Stock", "Billing", "Accounts"] },
    { slug: "branding", title: ["Branding", "& identity"], tags: ["Logo", "Brand guide", "Packaging"] },
    { slug: "seo", title: ["SEO", "& Google Maps"], tags: ["Local search", "Business Profile", "Content"] },
    { slug: "google-meta-ads", title: ["Google", "& Meta ads"], tags: ["Search ads", "Instagram", "Lead tracking"] },
    { slug: "video-production", title: ["Video", "production"], tags: ["Reels", "Ad films", "Brand stories"] },
  ],
};

export const servicesPage = {
  intro:
    "We help businesses grow through smart technology, creative solutions and modern digital strategy. Pick one service or let us run the whole stack.",
  items: [
    {
      title: "CRM & ERP systems",
      body: "Custom CRM, ERP, inventory and billing systems that bring your sales, stock, accounts and people into one place.",
      points: ["CRM and lead management", "ERP and inventory", "Billing and accounts", "Workflow automation"],
    },
    {
      title: "AI-powered products",
      body: "Document analysers, recommendation engines, virtual assistants, chatbots and automation tools built for the way your company works.",
      points: ["Chatbots and virtual assistants", "Document and data automation", "Round-the-clock task automation", "AI features inside your apps"],
    },
    {
      title: "Website development",
      body: "Responsive, fast websites that represent your brand properly and turn visitors into enquiries.",
      points: ["Business and portfolio sites", "eCommerce and Shopify stores", "SEO-ready structure", "Speed and mobile optimisation"],
    },
    {
      title: "Web applications",
      body: "Scalable, secure and easy-to-use web apps, from internal tools to full customer portals.",
      points: ["ERP, CRM, POS, HRM and inventory", "Customer and partner portals", "MVPs for startups", "Integrations with your systems"],
    },
    {
      title: "Mobile apps",
      body: "Native and cross-platform Android and iOS apps that put your brand in your customers' pockets.",
      points: ["Android and iOS", "Delivery and booking apps", "App store launch", "Updates and maintenance"],
    },
    {
      title: "Branding & UI/UX",
      body: "Logos, identity systems and enterprise UI/UX with consistent branding, usability and accessibility across every platform.",
      points: ["Logo and identity design", "Product and app UI/UX", "Design systems", "Marketing creatives"],
    },
    {
      title: "Digital marketing",
      body: "Visibility and leads from SEO, social media, Google and Meta ads, content and email, all measured.",
      points: ["SEO and Google Business Profile", "Google and Meta ads", "Social media management", "Performance analytics"],
    },
  ],
};

export const about = {
  intro:
    "Rookiezz Solutions is an IT company in Chennai, Tamil Nadu. We build websites, apps and custom software for startups, small businesses and enterprises, and help them grow with branding and digital marketing.",
  body: [
    "We work with businesses in Chennai, across Tamil Nadu, all over India and beyond.",
    "What sets us apart is a focus on useful, outcome-driven work: mobile-friendly websites for local companies, marketing that brings real enquiries, and ERP that saves teams hours every week.",
  ],
  // The founder's own words (owner, 29 Dec 2026): keep them exactly as they are.
  quote: {
    lines: ["We see beyond today's possibilities.", "We create what tomorrow demands.", "We build what the future remembers."],
    by: "Founder, Rookiezz Solutions",
  },
  // The story of the name, as Ram told it (owner, 29 Dec 2026).
  name: {
    body: [
      "It began with a college project. Ram and the team were noobies, and nobody expects much from noobies. So they turned it into a team name: Professional Rookies.",
      "They joked that rookies are lazy. In practice, it meant they always looked for the easier way to get something done, and that is how they found their solutions.",
      "When Ram started the company, the name came too. Rookiezz brings the fresh eyes. Solutions is what you get.",
    ],
  },
  timeline: [
    {
      date: "2023",
      title: "The transition",
      body: "After years of building together as students under the name Professional Rookies, we each joined the corporate world to learn how real products and teams work.",
    },
    {
      date: "19 Mar 2024",
      title: "The launch",
      body: "Rookiezz Solutions began with small projects for local shops, students and startups: banners, logos and simple websites, often at minimal cost, to earn trust.",
    },
    {
      date: "Sep 2024",
      title: "The leap of faith",
      body: "Our founder left corporate life and we registered the company, moving from creative jobs to complete IT solutions.",
    },
    {
      date: "Jan 2025",
      title: "The product vision",
      body: "We started building products of our own, shaped by the gaps we'd seen in every client project.",
    },
    {
      date: "2025–26",
      title: "Government-grade work",
      body: "Platforms for the Municipal Corporation of Ooty and NWWA, and clients from Chennai to the UAE.",
    },
  ],
  // Photos are cut-outs with a clear background in public/team/: Ram's is for the hero, the rest are 600x607
  // with the head at the top and the shoulders reaching both sides.
  leaders: [
    { name: "Ram Kishore", role: "Founder & CEO", tag: "Founder & CEO", photo: "/team/ram.webp" },
    { name: "Arthy Prenisha P", role: "Operations Head", tag: "Runs operations", photo: "/team/arthy.webp" },
    { name: "Aiswarya RK", role: "Development Team", tag: "Writes the code", photo: "/team/aiswarya.webp" },
    { name: "Ayisha Banu", role: "Development Team", tag: "Builds the sites", photo: "/team/ayisha.webp" },
    { name: "Preetha Rabin", role: "Digital Marketing & Business Growth Executive", tag: "Grows the brands", photo: "/team/preetha.webp" },
    { name: "Praveen Kumar J", role: "Creative Team", tag: "Cuts the videos", photo: "/team/praveen.webp" },
    { name: "Shahrukh Khan", role: "Creative Team", tag: "Edits the stories", photo: "/team/shahrukh.webp" },
  ],
};

export const serviceOptions = [
  "CRM / ERP",
  "Website",
  "Web application",
  "Mobile app",
  "AI & automation",
  "Branding & UI/UX",
  "Digital marketing",
  "Something else",
];

// From the portfolio site (portfolio.rookiezzsolutions.com), November 2026.
export const stats = [
  { value: "1L+", label: "Users across our platforms" },
  { value: "150+", label: "Clients served" },
  { value: "10+", label: "International clients" },
  { value: "2+", label: "Government projects" },
];

export const whyUs = [
  { title: "Hands-on team", body: "Direct access to the people who build your product. No layers, no delays." },
  { title: "No middlemen", body: "Your vision reaches our developers directly, so nothing gets lost." },
  { title: "Custom software", body: "Built from scratch to match your exact business workflow." },
  { title: "Business first", body: "We measure success in business outcomes, not just shipped code." },
  { title: "Support after launch", body: "Maintenance, updates, monitoring and scaling once you're live." },
  { title: "Government-grade", body: "Trusted by municipal and government bodies for mission-critical platforms." },
  { title: "International delivery", body: "Serving clients from India to the UAE and beyond." },
];

export const processDetail = [
  { title: "Plan", sub: "Discovery & strategy", points: ["Market research", "User personas", "Technical architecture", "Project roadmap"] },
  { title: "Prepare", sub: "Design & prototype", points: ["UI/UX design", "Interactive prototypes", "Brand integration", "Feedback loops"] },
  { title: "Produce", sub: "Development & testing", points: ["Agile development", "Quality assurance", "Performance optimisation", "Security audits"] },
  { title: "Publish", sub: "Launch & support", points: ["Deployment", "Monitoring", "Analytics setup", "Ongoing support"] },
];

export const caseStudies = [
  {
    client: "Municipal Corporation of Ooty",
    // A plain icon, not their emblem: their site uses the state seal, which businesses may not use.
    logo: "/clients/logos/city-hall.svg",
    category: "Software",
    type: "Citizen service portal",
    metric: "3x",
    metricLabel: "faster complaint resolution",
    body: "Citizens used to log complaints on paper registers. Now they file online with photos, complaints route to the right department instantly, and everyone can track progress in real time.",
    points: ["Response time cut from 72h to 24h", "50K+ citizens served", "Department dashboards and monthly analytics"],
    quote: "What used to take weeks of follow-up now resolves in hours with full transparency.",
  },
  {
    client: "NWWA",
    logo: "/clients/logos/nwwa.png",
    category: "Software",
    type: "Workflow automation",
    metric: "80%",
    metricLabel: "less manual work",
    body: "A complete digital operations platform replacing spreadsheets: member registration, document approvals, role-based access, accounts and reporting in one secure system.",
    points: ["5x faster processing", "10K+ records managed", "Government-grade security"],
    quote: "Rookiezz replaced months of manual coordination with automated workflows.",
  },
  {
    client: "Raji Fancy",
    type: "Jewellery online store",
    category: "eCommerce",
    metric: "78,000+",
    metricLabel: "happy customers",
    body: "A Chennai jewellery shop selling temple, bridal and daily-wear pieces online and in store. Shoppers browse by category or budget and order in a few taps.",
    points: ["Shop by category and by budget", "One store online and offline", "4.8\u2605 customer rating"],
  },
  {
    client: "HK Foods",
    type: "Homemade food online store",
    category: "eCommerce",
    metric: "5.0\u2605",
    metricLabel: "product ratings",
    body: "Hema's Kitchen Foods sells homemade health mixes, podis, masalas and postpartum foods from Chennai. The new store lets families order traditional recipes online.",
    points: ["Shop by category", "Combos and limited-time offers", "Customer reviews on every product"],
  },
  {
    client: "Yathills",
    category: "Marketing",
    type: "Website + digital marketing",
    metric: "3x",
    metricLabel: "lead growth",
    body: "A premium real estate brand rebuilt with a new website and a data-driven marketing strategy.",
    points: ["Website development", "Digital marketing", "Lead generation"],
  },
  {
    client: "Healthy Grow",
    category: "eCommerce",
    type: "eCommerce + CRM",
    metric: "60%",
    metricLabel: "more engagement",
    body: "A health and wellness store with subscriptions, CRM integration and automated order fulfilment.",
    points: ["Subscription system", "CRM", "Order automation"],
    quote: "Their customised eCommerce solution made everything seamless.",
  },
];

/**
 * Home page "Latest work" row. `client` matches caseStudies above, which holds the type and the result.
 * The two pictures in covers/ are free stock photos (Pexels 16442049 and 5966154).
 * REVIEW: swap them for real project pictures when the owner sends them.
 */
export const latestWork: {
  title: string;
  link: { label: string; href: string };
  /** The closing line; the odd parts are in the accent colour. */
  note: string[];
  items: { client: string; name?: string; img?: string; focus?: string }[];
} = {
  title: "Latest work",
  link: { label: "All case studies", href: "/work" },
  note: ["Real results, from ", "city halls", " to ", "jewellery stores."],
  items: [
    { client: "Raji Fancy", img: "/work/raji-fancy.webp" },
    { client: "Municipal Corporation of Ooty", name: "Ooty Municipality", img: "/work/covers/ooty-hills.webp" },
    { client: "HK Foods", img: "/work/hk-foods.webp" },
    { client: "NWWA" },
    { client: "Yathills", img: "/work/yathills.webp", focus: "60% 100%" },
    { client: "Healthy Grow", img: "/work/covers/healthy-grow.webp" },
  ],
};

/** Home page: who we are, above the numbers and client logos. */
export const team = {
  label: "The story behind our name",
  title: ["We started as rookies.", "We kept the name."],
  body: "Our college project team called itself Professional Rookies: noobies who always looked for the easier way. Today that is how we plan, build and grow websites, apps and software for you.",
  link: { label: "Read our story", href: "/about#our-name" },
};

/**
 * Pictures for the drifting photo strip (`PhotoStrip`). Not on any page now; kept for team and office photos.
 * REVIEW: swap in real team and office photos when the owner sends them (public/team/*.webp).
 */
export const stripPhotos = [
  { src: "/work/raji-fancy.webp", name: "Raji Fancy", alt: "Raji Fancy jewellery store website" },
  { src: "/work/hk-foods.webp", name: "HK Foods", alt: "Hema's Kitchen Foods online store" },
  { src: "/work/yathills.webp", name: "Yathills", alt: "Yathills real estate website" },
  { src: "/work/gravity-fitness-uae.webp", name: "Gravity Fitness UAE", alt: "Gravity Fitness UAE website" },
  { src: "/work/magizhan-auto-tech.webp", name: "Magizhan Auto Tech", alt: "Magizhan Auto Tech website" },
  { src: "/work/stain-dairy-touch.webp", name: "Stain Dairy Touch", alt: "Stain Dairy Touch website" },
  { src: "/work/dr-karthika-ent-clinic.webp", name: "Dr Karthika ENT Clinic", alt: "Dr Karthika ENT Clinic website" },
  { src: "/work/greysquare-international.webp", name: "Greysquare International", alt: "Greysquare International website" },
];

/** How many websites we have launched in all (owner, 28 Dec 2026). The list below is a selection. */
export const websitesLaunched = "200+";

export const websites = [
  { name: "Raji Fancy", url: "https://rajifancy.com/", sector: "Jewellery & retail", body: "Jewellery store selling online and in store." },
  { name: "L2S (Veer Vil)", url: "https://veervilprivatelimited.com/", sector: "Manufacturing", body: "B2B catalogue for an industrial manufacturer." },
  { name: "Greysquare International", url: "https://greysquareinternational.com/", sector: "International trade", body: "Global trading and commodity management." },
  { name: "RK Constructions", url: "https://rkconstructionandinfra.in/", sector: "Construction", body: "Project showcase and lead generation." },
  { name: "Magizhan Auto Tech", url: "https://magizhanautotech.com/", sector: "Automobile", body: "Auto service booking and inventory management." },
  { name: "Dr Karthika ENT Clinic", url: "https://drkarthikaentclinic.com/", sector: "Healthcare", body: "Appointment booking and patient portal." },
  { name: "Gravity Fitness UAE", url: "https://gravityfitnessuae.com/", sector: "Fitness", body: "Memberships and class scheduling in the UAE." },
  { name: "Frexims India", url: "https://freximsindia.com/", sector: "Import & export", body: "Global trade catalogue and enquiries." },
  { name: "RN Fuel", url: "https://rnfuel.co.in/", sector: "Fuel & energy", body: "Licensed doorstep diesel delivery across South India." },
  { name: "Stain Dairy Touch", url: "https://staindairytouch.com/", sector: "Food & beverage", body: "Premium ice cream brand with distributor onboarding." },
  { name: "D6 Designs", url: "https://d6designs.in/", sector: "Creative agency", body: "Portfolio for a brand identity studio." },
  { name: "Yathills", url: "https://yathills.com/", sector: "Real estate", body: "Property listings with virtual tours." },
  { name: "Mobile Plus Store", url: "https://mobileplusstore.com/", sector: "Electronics", body: "Multi-brand store with product comparison." },
  { name: "Victory Logistics", url: "https://victorylogisticss.com/", sector: "Logistics", body: "Shipment tracking and fleet management." },
  { name: "Mylai Sree Mahalakshmi Caterers", url: "http://mylaisreemahalakshmicaterers.in/", sector: "Catering", body: "Menu showcase and event booking." },
  { name: "PK Digitals", url: "https://pkdigitals.com/", sector: "Digital services", body: "Portfolio and service catalogue." },
  { name: "NRL Transit", url: "https://nrltransit.com/", sector: "Transport", body: "Coach travel, staff transport and goods logistics across South India." },
  { name: "Gem Exprezz", url: "https://gemexprezz.in/", sector: "Restaurant", body: "Menu and combos for a multicuisine restaurant in Navalur, Chennai." },
  { name: "Slimora", url: "https://slimora.co.in/", sector: "Skin & hair clinic", body: "Treatments and bookings for a skin and hair clinic in Chennai." },
  { name: "Hopes Acupuncture", url: "https://hopesacupuncture.com/", sector: "Healthcare", body: "Online booking for an acupuncture centre in Kanyakumari." },
  { name: "Siva Nadi Jothidam", url: "https://www.onlinenadiastroved.com/", sector: "Astrology", body: "Online Nadi readings from Vaitheeswaran Koil, booked from anywhere." },
];

export const apps = [
  { name: "My Box", url: "https://play.google.com/store/apps/details?id=com.mybox.userapp", body: "On-demand delivery from local stores to your door." },
  { name: "My Box Delivery", url: "https://play.google.com/store/apps/details?id=com.mybox.deliveryapp", body: "Partner app with live orders, routes and earnings." },
  { name: "MyBox Store", url: "https://play.google.com/store/apps/details?id=com.mybox.storeapp", body: "Lets local shops list products and manage orders." },
  { name: "Uolo Delivery", url: "https://play.google.com/store/apps/details?id=com.uolo.user", body: "Hyper-local delivery of essentials from nearby stores." },
];

// Real reviews from the Google Maps listing, baked in at build time.
// Refresh them with `APIFY_TOKEN=... npm run reviews:update` (see scripts/update-google-reviews.mjs).
export const googleReviews = {
  ...googleReviewData,
  // Opens the listing's full review list on Google.
  readUrl: `https://search.google.com/local/reviews?placeid=${googleReviewData.placeId}`,
  // Opens Google's "rate and review" box for the listing.
  writeUrl: `https://search.google.com/local/writereview?placeid=${googleReviewData.placeId}`,
};

export const faq = [
  { q: "What services do you offer?", a: "Website development, web applications, mobile apps, CRM, ERP, SEO, digital marketing, video production, UI/UX design and hosting: everything your business needs to grow digitally." },
  { q: "How long does a website take?", a: "A standard business website takes 2 to 4 weeks. Complex web applications take 8 to 16 weeks. We agree milestones up front." },
  { q: "Do you work on government projects?", a: "Yes. We've delivered platforms for the Municipal Corporation of Ooty and NWWA, with high-security, large-scale requirements." },
  { q: "Do you work with international clients?", a: "Yes. We serve clients across India and abroad, including Gravity Fitness in the UAE, and we're set up for smooth remote collaboration." },
  { q: "What makes you different?", a: "You work directly with the core team, with no middlemen. We focus on business outcomes, and we're MSME and GST registered." },
  { q: "Do you support us after launch?", a: "Yes: maintenance, updates, performance monitoring and help scaling, so your site or software keeps performing." },
  { q: "Can you build custom software?", a: "Yes. CRM, ERP, inventory management and bespoke applications built around your own workflows." },
];
