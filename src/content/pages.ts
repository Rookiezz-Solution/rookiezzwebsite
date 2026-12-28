// Content for the service, case study, careers and areas pages.
// Facts come from the old WordPress site and portfolio.rookiezzsolutions.com.
// Lines marked "REVIEW" are our own wording where the old sites had little detail: please check them.

export type Service = {
  slug: string;
  title: string;
  headline: string;
  intro: string;
  features: { title: string; body: string }[];
  includes: string[];
  goodFor: string;
  caseStudy?: string;
  faqs: { q: string; a: string }[];
};

export const serviceList: Service[] = [
  {
    slug: "ai-solutions",
    title: "AI products & solutions",
    headline: "AI that does real work inside your business.",
    intro:
      "Chatbots, virtual assistants, document analysers and automations that answer customers, read paperwork and move data while your team sleeps.",
    features: [
      { title: "Chatbots and assistants", body: "Answer enquiries on your website and WhatsApp in English and Tamil, and hand over to a person when it matters." },
      { title: "Document automation", body: "Read invoices, forms and IDs, pull out the details and drop them straight into your system." },
      { title: "Recommendations", body: "Suggest the right product, plan or next step to each customer from their history." },
      { title: "Round-the-clock tasks", body: "Follow-ups, reminders, reports and data clean-up that run on their own, every day." },
    ],
    includes: ["Use-case workshop", "Prototype in weeks, not months", "Integration with your CRM or ERP", "Accuracy checks and a human fallback", "Monitoring after launch"],
    goodFor: "Businesses drowning in repetitive messages, paperwork or data entry.",
    faqs: [
      { q: "Do we need lots of data to start?", a: "No. Most useful assistants start from your existing FAQs, documents and order history. We tell you upfront what's realistic." },
      { q: "Is our data safe?", a: "Your data stays in accounts you own, access is role-based, and nothing is used to train public models." },
      { q: "Can it work on WhatsApp?", a: "Yes. We connect assistants to WhatsApp Business, your website chat and your internal tools." },
    ],
  },
  {
    slug: "website-development",
    title: "Website development",
    headline: "Websites that look the part and bring in enquiries.",
    intro:
      "Fast, mobile-first business sites and online stores, built on code, Shopify or WordPress, and set up so Google and your customers can find you.",
    features: [
      { title: "Business websites", body: "Clear pages that explain what you do, show your work and make it easy to call, WhatsApp or enquire." },
      { title: "Online stores", body: "Shopify and custom eCommerce with payments, delivery rules and stock that stays in sync." },
      { title: "Built for speed", body: "Pages that load in a blink on a 4G phone, because slow sites lose customers." },
      { title: "SEO-ready from day one", body: "Clean structure, page titles, local business details and analytics set up before launch." },
    ],
    includes: ["Design in your brand", "Copy help and page structure", "Mobile and speed optimisation", "Contact forms and WhatsApp buttons", "Google Analytics and Search Console", "Training to update it yourself"],
    goodFor: "Local businesses, brands and startups that need a site they're proud to share.",
    caseStudy: "yathills",
    faqs: [
      { q: "How long does a website take?", a: "A business site usually takes 2 to 4 weeks once we have your content. Online stores take a little longer. We confirm the timeline in your proposal." },
      { q: "Can I edit the site myself?", a: "Yes. We set up an easy editor and show you how to change text, photos and products." },
      { q: "Do you handle domain and hosting?", a: "We can set up and manage both for you, or work with what you already have." },
    ],
  },
  {
    slug: "web-app-development",
    title: "Web app development",
    headline: "Web apps and portals your team will actually use.",
    intro:
      "Customer portals, booking systems, dashboards and MVPs: scalable, secure web applications built around your workflow.",
    features: [
      { title: "Customer and partner portals", body: "Let customers order, book, pay and track, and let partners log in to their own view." },
      { title: "Internal tools", body: "Replace spreadsheets and WhatsApp groups with one place for approvals, tasks and reports." },
      { title: "MVPs for startups", body: "Ship the smallest version that proves your idea, then grow it with real user feedback." },
      { title: "Integrations", body: "Connect payments, SMS, WhatsApp, maps, accounting and your existing software." },
    ],
    includes: ["Discovery and user flows", "Clickable prototype", "Role-based access", "Cloud hosting on AWS or similar", "Automated backups", "Support and new features after launch"],
    goodFor: "Teams whose work has outgrown spreadsheets, and founders with a product to launch.",
    caseStudy: "ooty-municipal-corporation",
    faqs: [
      { q: "Who owns the code?", a: "You do, once the project is paid in full. We hand over the source and admin access." },
      { q: "Can it grow with us?", a: "Yes. We build on proven, scalable foundations so adding users and features doesn't mean starting again." },
      { q: "Do you offer support after launch?", a: "Yes, with monitoring, updates and new features on a monthly plan." },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile apps (Android & iOS)",
    headline: "Apps that put your business in your customers' pockets.",
    intro:
      "Android and iOS apps for delivery, booking, loyalty and field teams, from design to Play Store and App Store launch.",
    features: [
      { title: "Delivery and ordering apps", body: "Customer, store and delivery-partner apps that work together, like our My Box and Uolo apps." },
      { title: "Booking and memberships", body: "Appointments, classes and subscriptions with reminders and payments built in." },
      { title: "Field and staff apps", body: "Attendance, orders and reports from the field, even with patchy internet." },
      { title: "Store launch", body: "We handle Play Store and App Store listings, reviews and updates." },
    ],
    includes: ["UX design and prototype", "Android and iOS builds", "Admin dashboard", "Push notifications", "Payments and maps", "Store submission and updates"],
    goodFor: "Businesses whose customers order, book or come back often.",
    caseStudy: "healthy-grow",
    faqs: [
      { q: "Android, iOS or both?", a: "Most of our clients launch on both from one shared codebase, which saves time and cost." },
      { q: "How long does an app take?", a: "A focused first version usually takes 8 to 12 weeks. We plan it in milestones so you see progress every week." },
      { q: "Will you publish it for us?", a: "Yes. We prepare the listing, screenshots and submission for both stores." },
    ],
  },
  {
    slug: "custom-software",
    title: "Custom software (ERP & CRM)",
    headline: "ERP and CRM built around how your business runs.",
    intro:
      "Sales, stock, billing, accounts, people and approvals in one system made for your workflow, not a generic package you bend yourself around.",
    features: [
      { title: "CRM and leads", body: "Capture leads from Instagram, WhatsApp and your website, follow up on time and see what converts." },
      { title: "ERP and inventory", body: "Purchases, stock, production and sales in one place, with live numbers instead of month-end surprises." },
      { title: "Billing and accounts", body: "GST invoices, payments, dues and reports, connected to the rest of your operations." },
      { title: "Workflow automation", body: "Approvals, reminders and reports that happen on their own, with a clear audit trail." },
    ],
    includes: ["Process mapping with your team", "Data migration from spreadsheets", "Role-based access", "Reports and dashboards", "Staff training", "Ongoing support and changes"],
    goodFor: "Growing businesses, NGOs and government bodies running on spreadsheets and paper.",
    caseStudy: "nwwa",
    faqs: [
      { q: "Why custom instead of off-the-shelf?", a: "Off-the-shelf software makes you change how you work. Custom software fits your process, so your team actually uses it." },
      { q: "Can you move our existing data?", a: "Yes. We import your spreadsheets and old records and check them with you before go-live." },
      { q: "Is it secure enough for government work?", a: "Yes. Our platforms for the Municipal Corporation of Ooty and NWWA use role-based access, audit logs and regular backups." },
    ],
  },
  {
    slug: "branding",
    title: "Branding & identity",
    headline: "A brand people remember and trust.",
    intro:
      "Logos, colours, type and design systems, plus product UI/UX, so your business looks consistent everywhere customers meet it.",
    features: [
      { title: "Logo and identity", body: "A logo and visual identity with meaning behind it, delivered in every format you need." },
      { title: "Brand guidelines", body: "Colours, fonts, tone and examples, so everyone who designs for you stays on brand." },
      { title: "Product UI/UX", body: "App and software interfaces that are clear, accessible and easy to learn." },
      { title: "Marketing creatives", body: "Social posts, brochures, banners and packaging in your new look." },
    ],
    includes: ["Brand discovery session", "2 to 3 initial directions", "Revisions as agreed", "Final files for print and web", "A short brand guide"],
    goodFor: "New businesses, and established ones that have outgrown their look.",
    faqs: [
      { q: "How many logo options do we get?", a: "Usually 2 to 3 directions, then we refine the one you pick. The exact rounds are in your proposal." },
      { q: "Do we own the final logo?", a: "Yes. Once paid in full, the final artwork and rights are yours." },
      { q: "Can you refresh our existing logo?", a: "Yes. Often a careful refresh keeps the recognition you've built while fixing what doesn't work." },
    ],
  },
  {
    slug: "seo",
    title: "SEO",
    headline: "Show up when local customers search.",
    intro:
      "Search engine optimisation and Google Business Profile work that gets you found for the searches that bring paying customers.",
    features: [
      { title: "Local SEO", body: "Rank in Google Maps and \"near me\" searches in your city, like Kavin Movers did in Chennai." },
      { title: "Google Business Profile", body: "A complete, active profile with photos, posts and a steady flow of reviews." },
      { title: "On-page and technical SEO", body: "Fix speed, structure and page titles so Google understands every page." },
      { title: "Content that ranks", body: "Pages and articles that answer what your customers are searching for." },
    ],
    includes: ["SEO audit", "Keyword plan for your area", "On-page fixes", "Google Business Profile optimisation", "Monthly ranking and traffic report"],
    goodFor: "Local service businesses, clinics, shops and B2B companies.",
    faqs: [
      { q: "How long until we see results?", a: "Local SEO often moves in 2 to 3 months. Competitive searches take longer. We report progress every month." },
      { q: "Can you guarantee first place on Google?", a: "No one honestly can. We guarantee the work and clear reporting, and we focus on searches that bring business." },
      { q: "Do we need a new website?", a: "Not always. We start with an audit and tell you whether fixes are enough." },
    ],
  },
  {
    slug: "google-meta-ads",
    title: "Google & Meta ads",
    headline: "Ads that bring enquiries, not just clicks.",
    intro:
      "Google Search, Instagram and Facebook campaigns set up, run and measured against leads and sales.",
    features: [
      { title: "Google Search ads", body: "Appear at the top when people are ready to buy, with spend focused on searches that convert." },
      { title: "Instagram and Facebook ads", body: "Reach the right people in your area with creatives built for each audience." },
      { title: "Lead capture", body: "Lead forms, WhatsApp clicks and landing pages that turn interest into enquiries." },
      { title: "Tracking that tells the truth", body: "Pixel and conversion tracking so you know which rupee brought which lead." },
    ],
    includes: ["Account and pixel setup", "Audience and keyword plan", "Ad creatives and copy", "Weekly optimisation", "Monthly results report"],
    goodFor: "Businesses ready to spend on ads and wanting to see what each rupee returns.",
    faqs: [
      { q: "What budget do we need?", a: "It depends on your city and industry. We suggest a test budget, prove what works, then scale." },
      { q: "Is ad spend included in your fee?", a: "No. Ad spend is paid directly to Google or Meta. Our fee covers setup and management." },
      { q: "How soon will we get leads?", a: "Search ads can bring enquiries in the first week. Social campaigns usually need 2 to 3 weeks of testing." },
    ],
  },
  {
    slug: "video-production",
    title: "Video production",
    headline: "Reels and films that stop the scroll.",
    intro:
      "Scripting, shooting and editing for reels, shorts, ad films and brand stories, at our Perungudi studio or on location.",
    features: [
      { title: "Reels and shorts", body: "Short, punchy videos made for Instagram and YouTube, planned around what your audience watches." },
      { title: "Ad films", body: "Product and brand ads built to perform on Meta and YouTube." },
      { title: "Studio or on location", body: "Shoot at our studio in Perungudi, Chennai, or at your shop, office or site." },
      { title: "Monthly content packages", body: "Scripting, shooting, editing and posting every month, so your feed never goes quiet." },
    ],
    includes: ["Concept and script", "Shoot with crew and equipment", "Editing, captions and music", "Formats for every platform", "Posting support on monthly plans"],
    goodFor: "Brands, shops, clinics and founders who want to show up on social media every week.",
    faqs: [
      { q: "Where do you shoot?", a: "At our studio in Perungudi, Chennai, or at your location. Travel outside Chennai is charged separately." },
      { q: "Can we reschedule a shoot?", a: "Yes, once at no cost with at least 24 hours' notice." },
      { q: "Do you also post the videos?", a: "Yes, on our monthly social media packages we handle scripting, shooting, editing and posting." },
    ],
  },
];

export type CaseStudyDetail = {
  slug: string;
  client: string; // matches caseStudies[].client in site.ts
  sector: string;
  services: string[];
  challenge: string;
  solution: string[];
  result: string;
};

export const caseStudyDetails: CaseStudyDetail[] = [
  {
    slug: "ooty-municipal-corporation",
    client: "Municipal Corporation of Ooty",
    sector: "Government",
    services: ["Web application", "Dashboards", "Hosting and support"],
    challenge:
      "Complaints were written in paper registers and passed between offices by hand. Citizens had no way to follow up, and officials couldn't see which issues were stuck.",
    solution: [
      "An online portal where citizens file complaints with photos and location.",
      "Automatic routing to the right department, with deadlines and reminders.",
      "Live status tracking for citizens, and dashboards and monthly analytics for officials.",
    ],
    result: "Response time fell from 72 hours to 24, and more than 50,000 citizens have been served.",
  },
  {
    slug: "nwwa",
    client: "NWWA",
    sector: "Non-profit (Indian Navy women's welfare)",
    services: ["Custom ERP", "Workflow automation", "Role-based access"],
    challenge:
      "Membership, donations, events, approvals and accounts lived in separate spreadsheets, and every request needed rounds of manual coordination.",
    solution: [
      "One secure platform for member registration, document approvals and accounts.",
      "Role-based access so each office sees exactly what it should.",
      "Automated workflows and reports that replace manual follow-ups.",
    ],
    result: "80% less manual work, processing five times faster, and more than 10,000 records managed securely.",
  },
  {
    slug: "raji-fancy",
    client: "Raji Fancy",
    sector: "Jewellery retail",
    services: ["eCommerce website", "Branding", "Google & Meta ads"],
    // REVIEW: challenge and result wording is ours; the figures (78,000+ customers, 4.8 rating) are from rajifancy.com.
    challenge:
      "A busy Chennai jewellery shop with hundreds of temple, bridal and daily-wear designs. Customers outside the area could only order by phone or WhatsApp.",
    solution: [
      "An online store with collections for neckwear, jhumkas, hip belts, bangles and more.",
      "Shop by category and by budget, plus celebrity and customer looks that link to products.",
      "WhatsApp chat, partial cash on delivery and international cards at checkout.",
    ],
    result: "Raji Fancy now serves more than 78,000 happy customers online and in store, with a 4.8\u2605 rating.",
  },
  {
    slug: "hk-foods",
    client: "HK Foods",
    sector: "Food and wellness",
    services: ["eCommerce website", "Product catalogue"],
    // REVIEW: challenge and result wording is ours; product facts are from hemaskitchenfoods.com.
    challenge:
      "Hema's Kitchen makes homemade health mixes, podis, masalas and postpartum foods. Orders came by phone and word of mouth, so new customers couldn't find or buy them.",
    solution: [
      "An online store with clear categories: health mix, instant mix, masalas, podis, postpartum and beauty.",
      "Combos, limited-time offers and best-seller tabs so shoppers find favourites fast.",
      "Customer reviews and ratings on every product, plus WhatsApp for quick questions.",
    ],
    result: "Families across Tamil Nadu and Bangalore now order Hema's Kitchen recipes online, with 5.0\u2605 product ratings.",
  },
  {
    slug: "yathills",
    client: "Yathills",
    sector: "Real estate",
    services: ["Website development", "Digital marketing", "Lead generation"],
    // REVIEW: challenge wording is ours.
    challenge: "A premium real estate brand needed a website that matched its properties and a steady flow of serious buyer enquiries.",
    solution: [
      "A new website with property listings and virtual tours.",
      "A data-driven marketing plan across search and social.",
      "Lead capture that routes enquiries to the sales team quickly.",
    ],
    result: "Leads grew three times over.",
  },
  {
    slug: "healthy-grow",
    client: "Healthy Grow",
    sector: "Health and wellness",
    services: ["eCommerce", "CRM", "Subscriptions"],
    // REVIEW: challenge wording is ours.
    challenge: "A health and wellness store wanted repeat customers and less manual work fulfilling orders.",
    solution: [
      "An online store with a subscription system for regular orders.",
      "CRM integration so the team knows every customer's history.",
      "Automated order fulfilment from checkout to dispatch.",
    ],
    result: "Customer engagement rose 60%.",
  },
];

// REVIEW: roles are examples. Replace with the roles you're actually hiring for.
export const careers = {
  intro:
    "We're a small, senior team in Navalur, Chennai, building software for city halls, NGOs and growing businesses. We like people who learn fast, care about details and stay with a project after launch.",
  perks: [
    { title: "Real projects", body: "Work on platforms used by thousands of people, not demo apps." },
    { title: "Learn from founders", body: "Sit next to the people who plan, design and build every project." },
    { title: "Grow across skills", body: "Designers learn code, developers learn product, everyone learns the client." },
    { title: "Chennai office", body: "Work together at our office on Thazhambur Road, Navalur." },
  ],
  roles: [
    { title: "Full-stack developer", type: "Full time", body: "React or Next.js on the front, Node or Python on the back, and care for clean, tested code." },
    { title: "UI/UX designer", type: "Full time", body: "Design websites, apps and dashboards in Figma, from user flows to polished screens." },
    { title: "Digital marketing executive", type: "Full time", body: "Run SEO, Google and Meta ads for clients, and report results clearly." },
    { title: "Video editor", type: "Full time or freelance", body: "Edit reels, shorts and ad films that people watch to the end." },
    { title: "Interns", type: "3 to 6 months", body: "Development, design and marketing internships for students and fresh graduates." },
  ],
  email: "hr@rookiezzsolutions.com",
};

// REVIEW: the city lines are our wording; the city list comes from the old site.
export const areas = [
  { city: "Chennai", body: "Our home. We're based in Navalur on the OMR corridor, with a video studio in Perungudi, and meet Chennai clients in person." },
  { city: "Coimbatore", body: "Websites, ERP and marketing for Coimbatore's manufacturers, textile firms and retailers." },
  { city: "Madurai", body: "Online stores, booking sites and local SEO for Madurai's shops, clinics and service businesses." },
  { city: "Trichy", body: "Websites and custom software for Trichy's schools, traders and growing companies." },
  { city: "Salem", body: "ERP, billing and online stores for Salem's textile, steel and trading businesses." },
  { city: "Nagercoil", body: "Websites, social media and ads that help Nagercoil businesses reach customers across Kanyakumari district." },
];
