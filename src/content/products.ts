// Copy for the Products pages. Each product gets a card on /products and its own page at
// /products/<slug>. Comments say which lines come from the apps themselves and which are our
// best guess, waiting for the owner to confirm.

export const productsPage = {
  label: "Products",
  title: "Software we built, run and support ourselves.",
  intro:
    "Alongside the custom work we do for clients, we build our own ready-to-use products. Pick one, see it working, and start the same week.",
};

export type ProductLink = { label: string; href: string; external?: boolean };

export type Product = {
  slug: string;
  name: string;
  kind: string;
  title: string;
  sub: string;
  highlights: string[];
  primary: ProductLink;
  secondary: ProductLink;
  note: string;
  journeyTitle: string;
  journey: { title: string; body: string }[];
  groupsTitle: string;
  groups: { title: string; body: string; points: string[] }[];
  extras: { title: string; body: string }[];
  fitsTitle: string;
  fitsFor: string[];
  faq: { q: string; a: string }[];
};

const clinic: Product = {
  slug: "clinic-management",
  name: "Clinic Management",
  kind: "For clinics and doctors",
  // From the app's login page (cms.rookiezzsolutions.com/login, read 5 Dec 2026).
  title: "Your clinic, patients and accounts in one place.",
  sub: "Built for Indian clinics: from the first appointment to the bill, the prescription and the follow-up.",
  highlights: [
    "Appointments, front desk and waiting room",
    "Case sheets, prescriptions and chronic care",
    "GST bills, payments and WhatsApp reminders",
  ],
  primary: { label: "Create a clinic account", href: "https://cms.rookiezzsolutions.com/signup", external: true },
  secondary: { label: "Sign in", href: "https://cms.rookiezzsolutions.com/login", external: true },
  note: "Prefer a walkthrough?",

  // Guessed from here down, built around the app's own "first appointment to follow-up" line.
  journeyTitle: "From the first appointment to the follow-up.",
  journey: [
    { title: "Book", body: "Patients get a slot by phone, walk-in or a shared link. No double bookings." },
    { title: "Check in", body: "The front desk marks arrival and the waiting room list updates for the doctor." },
    { title: "Consult", body: "The doctor sees past visits, writes the case sheet and the prescription in one screen." },
    { title: "Bill", body: "A GST bill is ready the moment the visit ends. Take cash, card or UPI." },
    { title: "Follow up", body: "A WhatsApp reminder goes out before the next visit or the next refill." },
  ],
  groupsTitle: "Three desks, one system.",
  groups: [
    {
      title: "Front desk",
      body: "Run the day from one screen instead of a register and a phone.",
      points: ["Appointment calendar for every doctor", "Walk-ins with token numbers", "Live waiting room list"],
    },
    {
      title: "Doctor's desk",
      body: "Every visit, note and prescription for a patient, in one history.",
      points: ["Digital case sheets", "Printable prescriptions with your letterhead", "Chronic care tracking for BP, sugar and more"],
    },
    {
      title: "Billing and reminders",
      body: "Get paid on the spot and bring patients back on time.",
      points: ["GST-ready bills and receipts", "Payments by cash, card or UPI", "WhatsApp reminders for visits and refills"],
    },
  ],
  extras: [
    { title: "Staff logins", body: "Separate access for doctors, front desk and the clinic admin." },
    { title: "Works in the browser", body: "Use it on a desktop at the counter or a phone between patients. Nothing to install." },
    { title: "Your data, backed up", body: "Records live securely in the cloud, not on one computer that can break." },
    { title: "Set up with you", body: "Our team helps you add doctors, fees and your letterhead, and trains your staff." },
  ],
  fitsTitle: "Small clinics and growing ones.",
  fitsFor: ["General practice", "Dental clinics", "Paediatrics", "Diabetes and chronic care", "Skin and hair clinics", "Multi-doctor clinics"],
  faq: [
    {
      q: "How do we get started?",
      a: "Create a clinic account, then add your doctors and fees. If you'd like, we'll do the setup with you on a call and train your front desk.",
    },
    { q: "Do we need to install anything?", a: "No. It runs in the browser on any computer, tablet or phone with an internet connection." },
    { q: "Can more than one doctor use it?", a: "Yes. Each doctor gets their own calendar and login, and the front desk can book for all of them." },
    {
      q: "Is patient data safe?",
      a: "Each staff member signs in with their own account and only sees what their role needs. Data is stored in the cloud and backed up.",
    },
    {
      q: "How much does it cost?",
      a: "It depends on the number of doctors and branches. Call or message us and we'll share a plan that fits your clinic.",
    },
  ],
};

const retail: Product = {
  slug: "retail-erp",
  name: "Retail ERP",
  kind: "For shops and retail brands",
  // Title and sub are ours. The demo's dashboard says: "What is on the shelves right now,
  // what needs reordering, and how sales are going."
  title: "Your shop's stock, sales and profit on one screen.",
  sub: "See what's on the shelves right now, what needs reordering and how sales are going, from the counter to the accounts.",
  // From the demo's menu (erp-for-retail-business.netlify.app, read 5 Dec 2026).
  highlights: [
    "Stock, batches, barcodes and reorder lists",
    "POS billing, invoices, returns and day-end cash",
    "Purchases, vendor bills, GST and profit reports",
  ],
  primary: { label: "Try the live demo", href: "https://erp-for-retail-business.netlify.app/", external: true },
  secondary: { label: "Book a demo call", href: "/contact" },
  note: "Want it set up for your shop?",

  journeyTitle: "From the vendor to the customer, and back again.",
  // Built from the demo's Purchases, Items, Sales, Customers and Reports menus.
  journey: [
    { title: "Buy", body: "Raise purchase orders, receive stock against them and record the vendor's bill." },
    { title: "Stock", body: "Every piece is tracked by size, batch and barcode, with a minimum level for each." },
    { title: "Sell", body: "Bill at the POS counter or create invoices and sales orders, with GST worked out for you." },
    { title: "Follow up", body: "See which customers owe you money or are going quiet, and send them an offer." },
    { title: "Report", body: "Revenue, profit, margins, stock value and GST, ready whenever you need them." },
  ],
  groupsTitle: "Everything a shop runs on.",
  // Group names and points are taken from the demo's menu; the one-line bodies are ours.
  groups: [
    {
      title: "Stock",
      body: "Know exactly what you have, and what to order next.",
      points: ["Items, item groups and price lists", "Stock and batches, stock counts and adjustments", "Reorder list and barcode labels"],
    },
    {
      title: "Sales",
      body: "A fast counter for walk-ins and proper paperwork for everyone else.",
      points: ["POS terminal and quick bill", "Sales orders, invoices and payments received", "Credit notes, returns and day-end cash"],
    },
    {
      title: "Purchases and reports",
      body: "Keep vendors paid and your numbers honest.",
      points: ["Vendors, purchase orders and bills", "Receive stock with approvals", "Revenue, profit margin, stock value and GST reports"],
    },
  ],
  extras: [
    { title: "Customer follow-ups", body: "A daily list of balances to collect and customers going quiet, plus offers and automations." },
    { title: "Shopify connected", body: "The demo has a Shopify section, so online and in-store stock can stay in one place." },
    { title: "Today's dashboard", body: "Sales, collections, refunds, gross and net profit for the day, on the first screen you see." },
    { title: "Made for your shop", body: "We set it up with your products, sizes and branding, and can add what your business needs." },
  ],
  fitsTitle: "Built for shops that sell real things.",
  // Guessed. The demo is stocked with sarees and kurtis.
  fitsFor: ["Sarees and ethnic wear", "Fashion boutiques", "Jewellery and accessories", "Footwear", "Gift and home stores", "Multi-branch retail"],
  // Guessed.
  faq: [
    {
      q: "Can I try it before buying?",
      a: "Yes. The live demo is filled with sample products and sales, so you can click through every screen. When you're ready, we'll set it up with your own data.",
    },
    {
      q: "Does it work with my online store?",
      a: "It has a Shopify connection, so stock and orders from your online store can sit alongside your in-store sales.",
    },
    {
      q: "Does it handle GST?",
      a: "Yes. Bills and invoices include GST, and there's a GST report for your filings.",
    },
    {
      q: "Can it be changed to fit my business?",
      a: "Yes. We built it, so we can add fields, reports or screens that your shop needs.",
    },
    {
      q: "How much does it cost?",
      a: "It depends on your branches, users and any custom work. Book a call and we'll share a plan that fits.",
    },
  ],
};

export const products: Product[] = [clinic, retail];

/** Home page: each product has a small 3D room (product-rooms.tsx). */
export const homeProducts = {
  title: "Step inside the software we built.",
  items: [
    {
      room: "clinic",
      picture: "A small 3D clinic: patients in the waiting chairs, a bed, and a doctor at a desk with the day's bookings on screen.",
      name: clinic.name,
      body: clinic.title,
      href: `/products/${clinic.slug}`,
      app: { label: "Create an account", href: clinic.primary.href },
    },
    {
      room: "shop",
      picture: "A small 3D clothes shop: folded sarees on shelves, a rail of kurtis, and a counter with the day's sales on screen.",
      name: retail.name,
      body: retail.title.replace("'", "\u2019"),
      href: `/products/${retail.slug}`,
      app: { label: retail.primary.label, href: retail.primary.href },
    },
  ],
} as const;
