// Copy for the Products pages. Each product gets a card on /products and its own page at
// /products/<slug>. Screenshots live in public/products/<slug>/ and are real screens of the apps.
// Comments say which lines come from the apps themselves and which are still our best guess.

export const productsPage = {
  label: "Products",
  title: "Software we built, run and support ourselves.",
  intro:
    "Alongside the custom work we do for clients, we build our own ready-to-use products. Pick one, see it working, and start the same week.",
};

export type ProductLink = { label: string; href: string; external?: boolean };
export type Shot = { src: string; alt: string; label: string };

export type Product = {
  slug: string;
  name: string;
  kind: string;
  title: string;
  sub: string;
  highlights: string[];
  primary: ProductLink;
  secondary: ProductLink;
  hero: Shot;
  /** "In short": a few plain paragraphs explaining the product. */
  overviewTitle: string;
  overview: string[];
  facts: { value: string; label: string }[];
  /** Screen-by-screen tour, each with a real screenshot. */
  tourTitle: string;
  tour: { title: string; body: string; points: string[]; shot: Shot }[];
  journeyTitle: string;
  journey: { title: string; body: string }[];
  /** Every area of the app, grouped like its own menu. */
  modulesTitle: string;
  modules: { group: string; items: { name: string; body: string }[] }[];
  trustTitle: string;
  trust: { title: string; body: string }[];
  fitsTitle: string;
  fitsFor: string[];
  faq: { q: string; a: string }[];
};

const clinicShot = (file: string, alt: string, label: string): Shot => ({
  src: `/products/clinic-management/${file}.webp`,
  alt,
  label,
});
const retailShot = (file: string, alt: string, label: string): Shot => ({
  src: `/products/retail-erp/${file}.webp`,
  alt,
  label,
});

const clinic: Product = {
  slug: "clinic-management",
  name: "Clinic Management",
  kind: "For clinics and doctors",
  // From the app's sign-in page (cms.rookiezzsolutions.com/login, read 5 Dec 2026).
  title: "Your clinic, patients and accounts in one place.",
  sub: "Built for Indian clinics: from the first appointment to the bill, the prescription and the follow-up.",
  highlights: [
    "Appointments, front desk and waiting room",
    "Case sheets, prescriptions and chronic care",
    "GST bills, payments and WhatsApp reminders",
  ],
  // The app's sign-up page says it's a development version (test data only), so we point
  // new clinics to a demo call instead of self sign-up for now.
  primary: { label: "Book a free demo", href: "/contact" },
  secondary: { label: "Sign in", href: "https://cms.rookiezzsolutions.com/login", external: true },
  hero: clinicShot("sign-in", "Clinic Management sign-in screen with its three feature lines", "cms.rookiezzsolutions.com"),

  overviewTitle: "One system for the whole clinic, not just the doctor.",
  overview: [
    "Most small clinics still run on a paper register at the front desk, a phone full of appointment messages, a prescription pad and a billing book. Information about one patient ends up in four places, and nobody sees the full picture.",
    "Clinic Management puts all of it in one place. The front desk books and checks patients in, the doctor writes the case sheet and prescription on the same record, and the bill is ready when the visit ends. Reminders go out on WhatsApp so patients come back on time.",
    "It runs in the browser, so it works on the computer at the counter and the doctor's phone alike. Each clinic gets its own account, the admin adds their staff, and everyone sees only what their role needs.",
  ],
  facts: [
    { value: "1", label: "record per patient, from first visit to follow-up" },
    { value: "3", label: "desks covered: front desk, doctor and billing" },
    { value: "0", label: "software to install. It runs in the browser" },
  ],

  tourTitle: "A look inside.",
  tour: [],

  // Guessed: built around the app's own "first appointment to follow-up" line.
  journeyTitle: "From the first appointment to the follow-up.",
  journey: [
    { title: "Book", body: "Patients get a slot by phone, walk-in or a shared link. No double bookings." },
    { title: "Check in", body: "The front desk marks arrival and the waiting room list updates for the doctor." },
    { title: "Consult", body: "The doctor sees past visits and writes the case sheet and prescription on one screen." },
    { title: "Bill", body: "A GST bill is ready the moment the visit ends. Take cash, card or UPI." },
    { title: "Follow up", body: "A WhatsApp reminder goes out before the next visit or the next refill." },
  ],

  modulesTitle: "Everything a clinic runs on.",
  // Group names are from the app; the lines under them are guessed until checked inside the app.
  modules: [
    {
      group: "Front desk",
      items: [
        { name: "Appointments", body: "A calendar for every doctor, with walk-ins and phone bookings." },
        { name: "Waiting room", body: "Who has arrived, who is with the doctor and who is next." },
        { name: "Patient records", body: "Contact details, history and every past visit in one place." },
      ],
    },
    {
      group: "Doctor's desk",
      items: [
        { name: "Case sheets", body: "Complaints, findings and diagnosis for each visit." },
        { name: "Prescriptions", body: "Written on screen and printed or shared with the patient." },
        { name: "Chronic care", body: "Follow patients with long-term conditions across visits." },
      ],
    },
    {
      group: "Billing and reminders",
      items: [
        { name: "GST bills", body: "Bills for consultations and services with GST worked out." },
        { name: "Payments", body: "Record cash, card and UPI, and see what was collected today." },
        { name: "WhatsApp reminders", body: "Nudges for upcoming visits and follow-ups." },
      ],
    },
  ],

  trustTitle: "Safe for patient data.",
  trust: [
    { title: "A login for each person", body: "The clinic admin adds staff. Each person signs in with their own email and password." },
    { title: "Admin controls access", body: "Passwords are reset by the clinic admin, not by anyone who asks." },
    { title: "Your data, backed up", body: "Records live in the cloud, not on one computer that can break or get lost." },
    { title: "Set up with you", body: "Our team helps you add doctors, fees and your letterhead, and trains your staff." },
  ],

  fitsTitle: "Small clinics and growing ones.",
  fitsFor: ["General practice", "Dental clinics", "Paediatrics", "Diabetes and chronic care", "Skin and hair clinics", "Multi-doctor clinics"],
  faq: [
    {
      q: "How do we get started?",
      a: "Book a demo and we'll show you the app with sample data. When you're ready, we create your clinic account, add your doctors and fees, and train your front desk.",
    },
    { q: "Do we need to install anything?", a: "No. It runs in the browser on any computer, tablet or phone with an internet connection." },
    { q: "Can more than one doctor use it?", a: "Yes. The clinic admin adds each doctor and staff member with their own login." },
    {
      q: "Is patient data safe?",
      a: "Each staff member signs in with their own account, and only the clinic admin can add people or reset passwords. Data is stored in the cloud and backed up.",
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
  title: "Your shop's stock, sales and profit on one screen.",
  // The demo dashboard's own line, lightly edited.
  sub: "See what's on the shelves right now, what needs reordering and how sales are going, from the counter to the accounts.",
  // From the demo's menu (erp-for-retail-business.netlify.app, read 5 Dec 2026).
  highlights: [
    "Stock, batches, barcodes and reorder lists",
    "POS billing, invoices, returns and day-end cash",
    "Purchases, vendor bills, GST and profit reports",
  ],
  primary: { label: "Try the live demo", href: "https://erp-for-retail-business.netlify.app/", external: true },
  secondary: { label: "Book a demo call", href: "/contact" },
  hero: retailShot("dashboard", "Retail ERP dashboard showing stock on the shelves, customer follow-ups and a low-stock alert", "Dashboard"),

  overviewTitle: "Built for a real shop, not a spreadsheet.",
  overview: [
    "A busy shop juggles a lot: what's in stock in which size, which vendor is owed money, who bought on credit, what sold today and whether the month actually made a profit. Usually that lives in a billing app, a notebook and the owner's head.",
    "Retail ERP brings it into one system. Stock comes in against a purchase order, gets a barcode, and is sold at the POS counter or on an invoice. Every sale updates stock, money and profit at the same moment, so the dashboard always shows the truth.",
    "Every morning it makes a to-do list for you: messages to send, customers going quiet, money to collect and products to reorder. It is also built to connect to Shopify, so your online store and your shop can share one stock count.",
  ],
  // From the demo's own screens.
  facts: [
    { value: "40+", label: "screens across stock, sales, purchases, customers and reports" },
    { value: "6", label: "staff roles, from owner to read-only auditor" },
    { value: "25", label: "ready-made reports, plus a full Excel export" },
  ],

  tourTitle: "A tour of the real app.",
  // Screens and wording from the live demo.
  tour: [
    {
      title: "Today, at a glance",
      body: "The first screen tells you what's on the shelves, how much is low or out of stock, today's customer follow-ups and what needs reordering. Sales, collections, refunds and today's profit sit just below.",
      points: ["Stock health: in stock, low and out of stock", "Sales for today, this month or the last 30 days", "Gross and net profit for the day, after expenses"],
      shot: retailShot("dashboard", "Dashboard with 121 pieces on the shelves, follow-ups and a reorder alert", "Dashboard"),
    },
    {
      title: "Every product, size and vendor",
      body: "Products are listed with their ID, category and current vendor. Filter by where they're sold, add stock in a couple of taps, and export the list to Excel. A product that runs out moves to drafts, so the list stays clean.",
      points: ["Item groups, categories and price lists", "Stock by batch with its cost, plus stock counts", "Barcode labels and a reorder list at the minimum"],
      shot: retailShot("items", "Product list with sarees, kurtis and jewellery, their categories and vendors", "Items"),
    },
    {
      title: "Bills, invoices and money owed",
      body: "Every sale becomes an invoice with its status. The top line shows what customers owe, what's overdue and what you've invoiced this month. Bill walk-ins fast at the POS counter, and close each day by counting the cash drawer.",
      points: ["POS terminal and a quick bill screen", "Credit notes, sales returns and draft orders", "Day-end cash closing against what the system expects"],
      shot: retailShot("invoices", "Invoice list with receivables, overdue amount and paid invoices", "Invoices"),
    },
    {
      title: "A to-do list for your customers",
      body: "Each day the app checks your customers, bills and stock, then writes the messages for you: birthday and anniversary wishes, offers and payment reminders. Review them and send each one on WhatsApp with a tap.",
      points: ["Messages ready to send, and calls to make", "Customers going quiet, before you lose them", "Money to collect from credit sales"],
      shot: retailShot("todays-actions", "Today's actions with messages ready, calls to make and money to collect", "Today's actions"),
    },
    {
      title: "Analytics you can act on",
      body: "See how the shop is really doing over the last 30 or 90 days: sales, average bill, pieces sold, refunds, gross profit and expenses, with what sells best and how customers pay.",
      points: ["Sales per day and top items", "Payment modes: cash, UPI and card", "Where your stock money is sitting"],
      shot: retailShot("analytics", "Analytics with sales, average sale, pieces sold, refunds, gross profit and expenses", "Analytics"),
    },
    {
      title: "Profit, properly worked out",
      body: "Revenue and profit is calculated the way an accountant would: sales after discounts and refunds, GST taken out, then the cost of the exact batches sold. Approved expenses and lost stock come off to give net profit.",
      points: ["Gross and net profit by month or year", "Profit margin for every item", "GST collected, refunded and payable"],
      shot: retailShot("revenue-profit", "Revenue and profit screen with sales, net sales before GST, gross and net profit", "Revenue & profit"),
    },
  ],

  journeyTitle: "From the vendor to the customer, and back again.",
  journey: [
    { title: "Buy", body: "Raise a purchase order, receive the stock against it and record the vendor's bill." },
    { title: "Stock", body: "Each piece is tracked by size, batch and barcode, with a minimum level to reorder at." },
    { title: "Sell", body: "Bill at the POS counter or on an invoice. Stock, money and profit update together." },
    { title: "Follow up", body: "Send the day's messages, collect what's owed and win back quiet customers." },
    { title: "Report", body: "Close the day's cash, then check profit, margins, stock value and GST." },
  ],

  modulesTitle: "Every screen, grouped like the app's own menu.",
  // From the demo's menu and screens.
  modules: [
    {
      group: "Items",
      items: [
        { name: "Items and item groups", body: "Products with sizes, categories, photos and prices." },
        { name: "Price lists", body: "Different prices for retail, wholesale or offers." },
        { name: "Stock and batches", body: "Every batch with its cost, so profit is exact." },
        { name: "Stock count and adjustments", body: "Recount the shelves and record damage or stock found." },
        { name: "Reorder list", body: "Everything at or below its minimum, with what's already ordered." },
        { name: "Barcode labels", body: "Print labels for new stock." },
      ],
    },
    {
      group: "Sales",
      items: [
        { name: "POS terminal and quick bill", body: "Scan or search, take payment, print the bill." },
        { name: "Sales orders and invoices", body: "Proper paperwork for orders and credit customers." },
        { name: "Payments received", body: "Cash, UPI and card collected, against each bill." },
        { name: "Credit notes and returns", body: "Goods back into the right batch, money credited." },
        { name: "Day-end cash", body: "Count the drawer note by note and record any difference." },
      ],
    },
    {
      group: "Customers",
      items: [
        { name: "Today's actions", body: "A daily to-do list of messages, calls and money to collect." },
        { name: "Customers", body: "History, balances and VIP tags for every customer." },
        { name: "Offers and automations", body: "Birthday, anniversary and win-back messages that write themselves." },
      ],
    },
    {
      group: "Purchases",
      items: [
        { name: "Vendors", body: "Every supplier, with what's billed, paid and due." },
        { name: "Purchase orders and bills", body: "Order, receive stock and record the bill in one flow." },
        { name: "Approvals", body: "New products and expenses wait for the owner's OK." },
      ],
    },
    {
      group: "Reports",
      items: [
        { name: "Revenue and profit", body: "Month by month, before GST, using the real cost of goods." },
        { name: "Profit margin and stock value", body: "Margin per item and what your stock is worth at cost." },
        { name: "GST, expenses and refunds", body: "Everything you need for filing and for the accountant." },
      ],
    },
    {
      group: "Online and admin",
      items: [
        { name: "Shopify sync", body: "Shop and online store can share one stock pool. Conflicts are flagged, never overwritten." },
        { name: "Users and roles", body: "Owner, manager, receiving, inventory, staff and read-only auditor." },
        { name: "Audit trail and backup", body: "Who changed what and when, plus a one-click Excel export of everything." },
      ],
    },
  ],

  trustTitle: "Control without the chaos.",
  // From the demo's Users & roles, Audit and Data & backup screens.
  trust: [
    { title: "Six staff roles", body: "Owner, manager, receiving, inventory, staff and a read-only auditor. Each sees only what they need." },
    { title: "Switch someone off instantly", body: "Deactivating a staff member blocks them at once. Their past work stays on record under their name." },
    { title: "Every change on record", body: "The audit trail shows who changed what and when, and you can send a date range to your auditor." },
    { title: "Your data is yours", body: "Download everything as one Excel file any time. The database is backed up automatically." },
  ],

  fitsTitle: "Built for shops that sell real things.",
  // The demo is stocked with sarees, kurtis and jewellery. The rest is guessed.
  fitsFor: ["Sarees and ethnic wear", "Fashion boutiques", "Jewellery and accessories", "Footwear", "Gift and home stores", "Shops that also sell on Shopify"],
  faq: [
    {
      q: "Can I try it before buying?",
      a: "Yes. The live demo is filled with sample products and sales, so you can click through every screen. When you're ready, we set it up with your own products and staff.",
    },
    {
      q: "Does it work with my online store?",
      a: "Shopify sync is built in and is being switched on store by store. Once it's on, your shop and your online store share one stock count, and any mismatch is flagged for you to decide rather than overwritten.",
    },
    { q: "Does it handle GST?", a: "Yes. Bills include GST, and the GST summary shows what you collected, refunded, paid and still owe." },
    {
      q: "Can my staff use it without seeing profits?",
      a: "Yes. Profit and cost screens are for the owner. Staff roles only see the screens their job needs.",
    },
    { q: "Can it be changed to fit my business?", a: "Yes. We built it, so we can add fields, reports or screens your shop needs." },
    {
      q: "How much does it cost?",
      a: "It depends on your branches, users and any custom work. Book a call and we'll share a plan that fits.",
    },
  ],
};

export const products: Product[] = [clinic, retail];
