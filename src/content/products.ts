// Copy for the Products page. Lines marked "from the app" are taken from the clinic system's own
// login page (cms.rookiezzsolutions.com/login, read on 5 Dec 2026). Everything else is our best
// guess at what the app does and is waiting for the owner to confirm.

export const productsPage = {
  label: "Products",
  title: "Software we built, run and support ourselves.",
  intro:
    "Alongside the custom work we do for clients, we build our own ready-to-use products. Sign up, log in and start working the same day.",
};

export const clinic = {
  name: "Clinic Management",
  // From the app.
  title: "Your clinic, patients and accounts in one place.",
  sub: "Built for Indian clinics: from the first appointment to the bill, the prescription and the follow-up.",
  signIn: "https://cms.rookiezzsolutions.com/login",
  signUp: "https://cms.rookiezzsolutions.com/signup",
  // From the app: the three feature lines on the login page.
  highlights: [
    "Appointments, front desk and waiting room",
    "Case sheets, prescriptions and chronic care",
    "GST bills, payments and WhatsApp reminders",
  ],

  // Guessed: one clinic day, in order. Built from the app's own "first appointment to follow-up" line.
  journey: [
    { title: "Book", body: "Patients get a slot by phone, walk-in or a shared link. No double bookings." },
    { title: "Check in", body: "The front desk marks arrival and the waiting room list updates for the doctor." },
    { title: "Consult", body: "The doctor sees past visits, writes the case sheet and the prescription in one screen." },
    { title: "Bill", body: "A GST bill is ready the moment the visit ends. Take cash, card or UPI." },
    { title: "Follow up", body: "A WhatsApp reminder goes out before the next visit or the next refill." },
  ],

  // The three groups are from the app. The points under each are guessed.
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

  // Guessed.
  extras: [
    { title: "Staff logins", body: "Separate access for doctors, front desk and the clinic admin." },
    { title: "Works in the browser", body: "Use it on a desktop at the counter or a phone between patients. Nothing to install." },
    { title: "Your data, backed up", body: "Records live securely in the cloud, not on one computer that can break." },
    { title: "Set up with you", body: "Our team helps you add doctors, fees and your letterhead, and trains your staff." },
  ],

  // Guessed.
  fitsFor: ["General practice", "Dental clinics", "Paediatrics", "Diabetes and chronic care", "Skin and hair clinics", "Multi-doctor clinics"],

  // Guessed.
  faq: [
    {
      q: "How do we get started?",
      a: "Create a clinic account, then add your doctors and fees. If you'd like, we'll do the setup with you on a call and train your front desk.",
    },
    {
      q: "Do we need to install anything?",
      a: "No. It runs in the browser on any computer, tablet or phone with an internet connection.",
    },
    {
      q: "Can more than one doctor use it?",
      a: "Yes. Each doctor gets their own calendar and login, and the front desk can book for all of them.",
    },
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
