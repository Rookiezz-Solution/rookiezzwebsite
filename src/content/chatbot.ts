// Answer bank for the website's FAQ chat assistant.
// It runs entirely in the browser: no AI service and no server. A visitor's question is matched
// against the keywords below and the best answer is shown. Questions it can't match are handed to
// WhatsApp, a phone call or the contact form.
//
// Most answers are built from content that already lives in site.ts, pages.ts and products.ts,
// so changing a page's text also changes what the assistant says.

import { clinic } from "./products";
import { serviceList } from "./pages";
import { about, contact, faq, process } from "./site";

export type ChatLink = { label: string; href: string; external?: boolean };

export type ChatAnswer = {
  id: string;
  /** Words or short phrases that point to this answer. Phrases count for more than single words. */
  keywords: string[];
  text: string;
  links?: ChatLink[];
  /** Suggested follow-up questions, shown as chips under the answer. */
  next?: string[];
};

export const whatsappNumber = "919894501379";
export const whatsappDisplay = "+91 98945 01379";
export const whatsappLink = (message = "Hi Rookiezz, I have a question about your services.") =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const phoneHref = (p: string) => `tel:${p.replace(/\s/g, "")}`;

export const chatIntro = {
  title: "Rookiezz assistant",
  status: "Online · instant answers",
  greeting:
    "Hi! I can answer questions about our services, products, pricing and how we work. Pick a topic below or type your question.",
  starters: ["What services do you offer?", "How much does a website cost?", "Tell me about your products", "Talk to a person"],
  fallback:
    "I'm not sure I have the right answer for that one. Our team can help directly: message us on WhatsApp, call, or send the contact form, and we usually reply within a working day.",
  placeholder: "Type your question…",
};

const serviceKeywords: Record<string, string[]> = {
  "ai-solutions": ["ai", "artificial intelligence", "chatbot", "chat bot", "automation", "automate", "assistant", "gpt", "document"],
  "website-development": ["website", "web site", "site", "ecommerce", "e-commerce", "online store", "shopify", "landing page", "wordpress"],
  "web-app-development": ["web app", "web application", "portal", "mvp", "startup", "dashboard", "saas"],
  "mobile-app-development": ["mobile app", "app", "android", "ios", "iphone", "play store", "app store", "delivery app"],
  "custom-software": ["erp", "crm", "custom software", "software", "inventory", "billing", "pos", "hrm", "workflow"],
  branding: ["branding", "brand", "logo", "identity", "ui/ux", "ui", "ux", "design", "brochure"],
  seo: ["seo", "google ranking", "rank", "search engine", "google business", "local seo", "organic"],
  "google-meta-ads": ["ads", "advertising", "google ads", "meta ads", "facebook ads", "instagram ads", "leads", "marketing", "digital marketing"],
  "video-production": ["video", "reels", "shorts", "ad film", "shoot", "studio", "editing", "youtube"],
};

const serviceAnswers: ChatAnswer[] = serviceList.map((s) => ({
  id: `service-${s.slug}`,
  keywords: serviceKeywords[s.slug] ?? [s.title.toLowerCase()],
  text: `${s.headline} ${s.intro}`,
  links: [{ label: `About ${s.title}`, href: `/services/${s.slug}` }],
  next: s.faqs.slice(0, 2).map((f) => f.q),
}));

// The question-and-answer pairs already shown on the service pages and the home page.
const pageFaqAnswers: ChatAnswer[] = [
  ...serviceList.flatMap((s) =>
    s.faqs.map((f, i) => ({ id: `faq-${s.slug}-${i}`, keywords: [], text: f.a, links: [{ label: s.title, href: `/services/${s.slug}` }], q: f.q })),
  ),
  ...faq.map((f, i) => ({ id: `faq-home-${i}`, keywords: [], text: f.a, q: f.q })),
  ...clinic.faq.map((f, i) => ({ id: `faq-clinic-${i}`, keywords: [], text: f.a, links: [{ label: "Clinic Management", href: "/products" }], q: f.q })),
].map(({ q, ...a }) => ({ ...a, question: q }));

const curated: ChatAnswer[] = [
  {
    id: "services",
    keywords: ["services", "what do you do", "what do you offer", "offer", "provide", "help with", "capabilities"],
    text: "We build websites, web and mobile apps, custom software like CRM and ERP, and AI chatbots and automation. We also do branding, SEO, Google and Meta ads, and video. You can pick one service or let one team run the whole thing.",
    links: [{ label: "All services", href: "/services" }],
    next: ["How much does a website cost?", "How long does a project take?", "Tell me about your products"],
  },
  {
    id: "pricing",
    keywords: ["price", "pricing", "cost", "costs", "charge", "fee", "fees", "quote", "quotation", "budget", "rate", "how much", "evlo", "evvalavu", "rates", "package", "packages", "plan", "plans"],
    text: "Every project is priced on what it needs, so we don't publish a fixed price list. Tell us what you have in mind and we'll send a clear quote with milestones, usually within a working day. Small business websites are our most affordable starting point.",
    links: [
      { label: "Get a quote on WhatsApp", href: whatsappLink("Hi Rookiezz, I'd like a quote for a project."), external: true },
      { label: "Contact form", href: "/contact" },
    ],
    next: ["How long does a project take?", "Do you support us after launch?"],
  },
  {
    id: "timeline",
    keywords: ["how long", "timeline", "time", "duration", "deadline", "weeks", "days", "fast", "quickly", "deliver", "delivery time"],
    text: "A business website usually takes 2 to 4 weeks once we have your content. A focused mobile app takes 8 to 12 weeks, and larger web apps or ERP take 8 to 16 weeks. We agree milestones up front, so you see progress every week.",
    next: ["How do you work?", "How much does a website cost?"],
  },
  {
    id: "process",
    keywords: ["process", "how do you work", "how you work", "steps", "approach", "method", "start a project", "get started", "begin", "onboarding"],
    text: `We work in four steps. ${process.map((p) => `${p.title}: ${p.body}`).join(" ")}`,
    links: [{ label: "How we work", href: "/how-we-work" }],
    next: ["How long does a project take?", "Talk to a person"],
  },
  {
    id: "products",
    keywords: ["products", "product", "ready made", "readymade", "your own software", "saas", "subscription", "demo"],
    text: "We have two ready-to-use products of our own. Clinic Management runs appointments, case sheets, prescriptions, GST bills and WhatsApp reminders for clinics. Retail ERP handles stock, billing and POS, purchases, customers and GST reports for shops.",
    links: [{ label: "See our products", href: "/products" }],
    next: ["Tell me about Clinic Management", "Tell me about Retail ERP"],
  },
  {
    id: "clinic",
    keywords: ["clinic", "hospital", "doctor", "doctors", "patient", "patients", "prescription", "appointment", "appointments", "case sheet", "dental", "clinic management", "cms"],
    text: `${clinic.title} ${clinic.sub} It covers ${clinic.highlights.join("; ").toLowerCase()}. It runs in the browser, so there's nothing to install.`,
    links: [
      { label: "Clinic Management", href: "/products" },
      { label: "Sign up", href: clinic.signUp, external: true },
    ],
    next: ["How much does it cost?", "Can more than one doctor use it?"],
  },
  {
    id: "retail-erp",
    keywords: ["retail", "retail erp", "shop", "store software", "pos", "point of sale", "stock", "barcode", "invoice", "saree", "textile", "boutique", "billing software"],
    text: "Retail ERP runs a shop from one screen: items, stock, batches and barcodes; quick bills and POS; purchases from vendors; customer offers; and reports on profit, stock value and GST. It also connects to Shopify. You can try the live demo right now.",
    links: [
      { label: "Open the live demo", href: "https://erp-for-retail-business.netlify.app/", external: true },
      { label: "See our products", href: "/products" },
    ],
    next: ["How much does Retail ERP cost?", "Talk to a person"],
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "call", "number", "email", "mail", "reach", "talk", "speak", "person", "human", "someone", "sales", "callback", "call back", "talk to a person"],
    text: `WhatsApp or call us on ${whatsappDisplay}. You can also call ${contact.phones.slice(1).join(" or ")}, or email ${contact.emails[0]}. We're open ${contact.hours}.`,
    links: [
      { label: "Chat on WhatsApp", href: whatsappLink(), external: true },
      { label: `Call ${contact.phones[0]}`, href: phoneHref(contact.phones[0]) },
      { label: "Contact form", href: "/contact" },
    ],
  },
  {
    id: "whatsapp",
    keywords: ["whatsapp", "whats app", "wa", "message you", "text you", "chat with"],
    text: `Yes, message us on WhatsApp at ${whatsappDisplay}. A person from our team replies during working hours, ${contact.hours}.`,
    links: [{ label: "Chat on WhatsApp", href: whatsappLink(), external: true }],
  },
  {
    id: "location",
    keywords: ["where", "location", "address", "office", "located", "visit", "map", "directions", "chennai", "navalur", "enga", "coimbatore", "madurai", "trichy", "salem", "nagercoil", "tamil nadu", "india", "uae", "abroad", "outside chennai", "near me"],
    text: `Our office is at ${contact.address}. We also have a video studio in Perungudi, and we work with clients across Tamil Nadu, India and abroad.`,
    links: [
      { label: "Open in Google Maps", href: contact.mapUrl, external: true },
      { label: "Areas we serve", href: "/areas-we-serve" },
    ],
  },
  {
    id: "hours",
    keywords: ["hours", "timing", "timings", "open", "working hours", "office hours", "saturday", "sunday", "weekend", "holiday"],
    text: `We're open ${contact.hours}. Messages sent outside those hours are answered the next working day.`,
    links: [{ label: "Chat on WhatsApp", href: whatsappLink(), external: true }],
  },
  {
    id: "work",
    keywords: ["portfolio", "work", "projects", "examples", "case study", "case studies", "clients", "previous work", "samples", "references"],
    text: "We've built 20+ business websites, delivery apps like My Box and Uolo, and platforms for the Municipal Corporation of Ooty and NWWA. Our clients range from city halls to seafood shops, in India and the UAE.",
    links: [
      { label: "Case studies", href: "/work" },
      { label: "Websites gallery", href: "/work/websites" },
    ],
    next: ["What services do you offer?", "Talk to a person"],
  },
  {
    id: "reviews",
    keywords: ["reviews", "review", "testimonials", "rating", "trust", "reliable", "feedback"],
    text: "We're rated 4.9 on Google, and our clients include the Indian Navy's NWWA, K2V Seafood, Uolo and Kutty Nadar Jewellery. You can read what they say in their own words.",
    links: [{ label: "Testimonials", href: "/testimonials" }],
  },
  {
    id: "about",
    keywords: ["about", "who are you", "company", "team", "founder", "ceo", "history", "rookiezz"],
    text: `${about.intro} The company is led by ${about.leaders[0].name}, our founder and CEO, and you work directly with the people who build your product.`,
    links: [{ label: "About us", href: "/about" }],
  },
  {
    id: "careers",
    keywords: ["career", "careers", "job", "jobs", "hiring", "vacancy", "internship", "intern", "apply", "resume", "cv"],
    text: "We hire developers, UI/UX designers, digital marketers, video editors and interns. Send your CV and portfolio to contact@rookiezzsolutions.com.",
    links: [{ label: "Careers", href: "/careers" }],
  },
  {
    id: "support",
    keywords: ["support", "maintenance", "after launch", "updates", "hosting", "domain", "amc"],
    text: "Yes. After launch we look after maintenance, updates, hosting, monitoring and new features on a monthly plan, so your site or software keeps running well.",
    links: [{ label: "Talk to us", href: "/contact" }],
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "vanakkam", "good morning", "good evening", "good afternoon"],
    text: "Hello! What would you like to know? I can help with our services, products, pricing, timelines and how to reach the team.",
    next: ["What services do you offer?", "Tell me about your products", "Talk to a person"],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thankyou", "nandri", "great", "ok", "okay", "cool"],
    text: "You're welcome! If you'd like to start something, the team is one message away on WhatsApp.",
    links: [{ label: "Chat on WhatsApp", href: whatsappLink(), external: true }],
  },
];

export type BankEntry = ChatAnswer & { question?: string };

export const answerBank: BankEntry[] = [...curated, ...serviceAnswers, ...pageFaqAnswers];

// Chip labels that map straight to an answer, so tapping a chip never misses.
export const chipTargets: Record<string, string> = {
  "What services do you offer?": "services",
  "How much does a website cost?": "pricing",
  "How much does Retail ERP cost?": "pricing",
  "Tell me about your products": "products",
  "Tell me about Clinic Management": "clinic",
  "Tell me about Retail ERP": "retail-erp",
  "Talk to a person": "contact",
  "How long does a project take?": "timeline",
  "How do you work?": "process",
  "Do you support us after launch?": "support",
};

export const fallbackLinks: ChatLink[] = [
  { label: "Chat on WhatsApp", href: whatsappLink(), external: true },
  { label: `Call ${contact.phones[0]}`, href: phoneHref(contact.phones[0]) },
  { label: "Contact form", href: "/contact" },
];
