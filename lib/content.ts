/**
 * Groundwork Leads — all site copy and configuration.
 * Edit everything here. Values wrapped in [PLACEHOLDER] must be filled in
 * before launch (see the list at the bottom of this file).
 */

// ─────────────────────────────────────────────────────────────────────────────
// PLACEHOLDERS — fill these in before going live
// ─────────────────────────────────────────────────────────────────────────────
export const config = {
  // Contact
  // Leave both blank to hide every phone link on the site. Fill both in to show them.
  phoneDisplay: "", // e.g. "(207) 555-0123", shown on screen
  phoneHref: "", // e.g. "+12075550123", used for tap-to-call links
  email: "hello@groundworkleads.com", // [PLACEHOLDER] contact email

  // Booking: the Cal.com routing form shown in the "See if your region is open" section
  calLink: "forms/ojuXyaTGskuqZr1qSnZxqE",

  // Fallback form, only shown if calLink above is left blank. Formspree or similar.
  formEndpoint: "https://formspree.io/f/your-form-id", // [PLACEHOLDER] form POST endpoint

  // Site / SEO
  siteUrl: "https://groundworkleads.com", // [PLACEHOLDER] canonical production URL

  // Analytics — leave blank to disable until you have real IDs
  googleAnalyticsId: "", // [PLACEHOLDER] e.g. "G-XXXXXXXXXX"
  metaPixelId: "", // [PLACEHOLDER] e.g. "123456789012345"

  // Pricing numbers
  setupFee: "$ TBD", // [PLACEHOLDER] one-time setup fee, e.g. "$1,500"
  perClosedJob: "$ TBD", // [PLACEHOLDER] fee per closed job, e.g. "$750"
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// SEO / metadata
// ─────────────────────────────────────────────────────────────────────────────
export const seo = {
  title: "Groundwork Leads | Septic replacement jobs, pay when you close",
  description:
    "We run the ads, qualify every lead with AI in 60 seconds, and book only ready-to-buy septic replacement jobs onto your calendar. You quote and close. You pay mostly when the job closes.",
  ogTitle: "Jobs, not calls. Septic replacement jobs, pay when you close.",
  ogDescription:
    "Lead generation built for septic contractors. Qualified appointments on your calendar: not tire kickers, not retainers with nothing to show.",
};

// ─────────────────────────────────────────────────────────────────────────────
// Header
// ─────────────────────────────────────────────────────────────────────────────
export const header = {
  bookCta: "Book a call",
  callLabel: "Call us",
  links: [
    { label: "How it works", href: "#how" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Hero — the headline is authored as two lines (keep each line short)
// ─────────────────────────────────────────────────────────────────────────────
export const hero = {
  headlineLines: ["Jobs,", "not calls."],
  subhead:
    "Septic replacement jobs, screened and booked onto your calendar. You pay when you close.",
  primaryCta: "Book a 15-min call",
  imageAlt: "A new septic tank set into a freshly dug trench, lids and risers in place",
};

// ─────────────────────────────────────────────────────────────────────────────
// Problem — set as a poster list; the first line is the heading
// ─────────────────────────────────────────────────────────────────────────────
export const problem = {
  heading: "What eats your week",
  points: [
    {
      title: "Pump-out callers",
      body: "Most leads want a $300 pump-out or a price over the phone. Your crew loses half a day on people who were never replacing a system.",
    },
    {
      title: "Retainers",
      body: "You've paid an agency, watched a dashboard and had nothing to show for it. The invoice came anyway, win or lose.",
    },
    {
      title: "Cold leads",
      body: "You're in the field, not at a desk. A lead that sits for an hour goes cold, and nobody calls it back in time.",
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// How it works — one verb per full-screen panel
// ─────────────────────────────────────────────────────────────────────────────
export const howItWorks = {
  heading: "How it works",
  steps: [
    {
      verb: "Find",
      body: "We build and run your Google and Facebook ads, aimed at homeowners in your area whose system needs replacing.",
      image: "/images/backhoe-house.jpg",
      alt: "A backhoe digging a hole beside a brick house",
      position: "50% 60%",
    },
    {
      verb: "Screen",
      body: "Our AI texts every lead within 60 seconds, day or night, and sorts the failing systems from the pump-out calls.",
      image: "/images/old-drain-field.jpg",
      alt: "An old, overgrown drain field under autumn trees",
      position: "50% 70%",
    },
    {
      verb: "Book",
      body: "Only homeowners with a failing system, in your area and ready to move are booked onto your calendar.",
      image: "/images/tank-install-crew.jpg",
      alt: "A crew standing over a septic tank installation in red clay",
      position: "60% 60%",
    },
    {
      verb: "Close",
      body: "You show up, quote and close the job. Apart from a small setup fee, we get paid when you do.",
      image: "/images/concrete-tank.jpg",
      alt: "A concrete 850-gallon septic tank set into dug earth",
      position: "50% 55%",
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Qualified lead checklist — a poster list, plus the live 60-second check
// ─────────────────────────────────────────────────────────────────────────────
export const qualified = {
  heading: "What gets booked",
  intro:
    "We don't send you names to chase. A lead reaches your calendar only when it clears all four.",
  items: [
    { title: "Homeowner", detail: "Can approve the job" },
    { title: "Failing system", detail: "Backups, wet ground, failed inspection" },
    { title: "Your ZIP codes", detail: "Inside the radius you drive" },
    { title: "Ready now", detail: "Wants it done within 30 days" },
  ],
};

export type QualifierOption = { label: string; seconds: number; reject?: string };

export const qualifier = {
  heading: "Play the homeowner.",
  body: "Answer the way a real lead would. See what reaches your calendar inside 60 seconds, and what never does.",
  steps: [
    {
      ask: "Hi, this is the scheduling line for your septic contractor. What's going on with your system?",
      options: [
        { label: "Sewage backing up into the house", seconds: 14 },
        { label: "Soggy ground over the drain field", seconds: 12 },
        {
          label: "I just need it pumped",
          seconds: 9,
          reject: "Pump-out request. Not a replacement, so it never reaches your calendar.",
        },
      ] as QualifierOption[],
    },
    {
      ask: "Sorry to hear it. Do you own the home?",
      options: [
        { label: "Yes, it's mine", seconds: 6 },
        { label: "No, I rent", seconds: 6, reject: "Tenant. Can't approve the job, so it's filtered out." },
      ] as QualifierOption[],
    },
    {
      ask: "What's the property's ZIP code?",
      options: [
        { label: "One on your list", seconds: 9 },
        { label: "Two counties over", seconds: 9, reject: "Outside your service area. Filtered out." },
      ] as QualifierOption[],
    },
    {
      ask: "Last one: when do you want it fixed?",
      options: [
        { label: "As soon as possible", seconds: 8 },
        { label: "Maybe next year", seconds: 8, reject: "Not ready to buy. Filtered out." },
      ] as QualifierOption[],
    },
  ],
  booked: "Booked: replacement estimate, Thursday 9:30 am. It's on your calendar.",
  restart: "Run another lead",
};

// ─────────────────────────────────────────────────────────────────────────────
// Pricing — tiles step up in height; the tallest is how we mostly get paid
// ─────────────────────────────────────────────────────────────────────────────
export const pricing = {
  heading: "Pay when you close.",
  intro:
    "Built so our incentives match yours. If you don't close jobs, we don't make money.",
  tiles: [
    {
      name: "Ad spend",
      price: "Your budget",
      lines: [
        "Paid straight to Google and Facebook",
        "You own the ad account",
        "We suggest a starting budget on the call",
      ],
    },
    {
      name: "Setup, once",
      price: config.setupFee,
      lines: [
        "Ads built for your service area",
        "AI qualifier set up and tuned",
        "Booking wired to your calendar",
        "One time, not a monthly retainer",
      ],
    },
    {
      name: "Per closed job",
      price: config.perClosedJob,
      lines: [
        "Charged only on jobs you win",
        "From leads we booked for you",
        "No monthly retainer, ever",
        "You keep the full ticket",
        "No close, no charge",
      ],
    },
  ],
  cta: "Book a call",
};

// ─────────────────────────────────────────────────────────────────────────────
// Film band
// ─────────────────────────────────────────────────────────────────────────────
export const film = {
  heading: "Your crew digs. We dial.",
  caption:
    "While your crew is in the ground, every lead still gets answered, screened and booked.",
};

// ─────────────────────────────────────────────────────────────────────────────
// Pilot (with the honest note about results)
// ─────────────────────────────────────────────────────────────────────────────
export const pilot = {
  heading: "Three per region.",
  paragraphs: [
    "We run one set of ads per market, so every region stays small on purpose. Right now we're taking three pilot contractors per region, each with an exclusive territory and hands-on setup while we're small.",
    "Pilot contractors lock in pilot terms before pricing goes up. There are no case studies here yet: our first pilots are being set up now, and their results go on this page as the jobs close.",
  ],
  cta: "Check if your region is open",
};

// ─────────────────────────────────────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────────────────────────────────────
export const faq = {
  heading: "Straight answers.",
  items: [
    {
      topic: "Territory",
      q: "Do I get an exclusive territory?",
      a: "Yes. We run one contractor per service area for the jobs we generate. We won't take your competitor down the road and send them the same leads. Your region is yours while you're active with us.",
    },
    {
      topic: "Contract",
      q: "How long is the contract?",
      a: "There's no long lock-in. After the one-time setup it's month to month. If it's not working for you, you can stop. We'd rather keep you because it works than because a contract says so.",
    },
    {
      topic: "Ad spend",
      q: "Who pays for the ad spend?",
      a: "You do, and it goes straight to Google and Facebook, not to us. We build and manage the campaigns; you own the ad account and the budget. We'll recommend a starting number for your market on the call.",
    },
    {
      topic: "Closed jobs",
      q: "How do you know when a job actually closed?",
      a: "We confirm it with you. Since you pay per closed job, we keep a simple shared record of which booked appointments turned into signed work. No guesswork, no inflated dashboards.",
    },
    {
      topic: "Coverage",
      q: "What areas do you cover?",
      a: "We work with septic contractors across the US, in rural and suburban markets. We take a limited number of contractors per region, so the first step is a quick call to check whether your area is open.",
    },
    {
      topic: "Bad leads",
      q: "What if the leads are bad?",
      a: "Then we haven't done our job. Every lead is screened for homeowner, failing system, your area and ready within 30 days before it reaches your calendar. If one slips through that clearly doesn't fit, tell us and it doesn't count.",
    },
    {
      topic: "The AI",
      q: "What does the AI actually do?",
      a: "The second a lead comes in, it texts them and asks the questions you'd ask: what's going on with the system, are they the homeowner, where are they, how soon. It qualifies and books in under a minute, so leads don't go cold.",
    },
    {
      topic: "Timing",
      q: "How fast can I start getting appointments?",
      a: "Most setups take a few days to build campaigns and connect everything. Appointments start landing as the ads ramp. We'll give you a realistic timeline for your market on the call.",
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Final CTA / booking
// ─────────────────────────────────────────────────────────────────────────────
export const finalCta = {
  heading: "See if your region is open.",
  // Shown after the Cal.com form is finished (the message text itself comes from Cal.com)
  done: {
    messageHeading: "You're on the list.",
    messageBody: "Thanks. We'll be in touch shortly to tell you if your region is open.",
    bookedHeading: "Your call is booked.",
    bookedBody: "The calendar invite is on its way to your email.",
  },
  subhead:
    "Fifteen minutes on the phone. We'll tell you straight whether we can fill your calendar with septic replacement jobs, or not.",
  form: {
    fields: {
      name: "Your name",
      company: "Company name",
      phone: "Phone",
      email: "Email",
      serviceArea: "Service area (city or ZIPs)",
      monthlyJobs: "Replacement jobs per month",
    },
    submit: "Request my call",
    disclaimer:
      "We'll only use this to contact you about working together. No spam, no selling your info.",
    successTitle: "Got it.",
    successBody: "Thanks. We'll be in touch shortly to book your call.",
    errorBody: "Something went wrong. Please call us or email instead.",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────────────────────────────────────
export const footer = {
  tagline: "Qualified septic replacement jobs for contractors who'd rather be in the field.",
  privacyLabel: "Privacy policy",
  privacyHref: "/privacy/",
  copyright: "Groundwork Leads",
};

// Found pictures and footage — every one is credited in the footer
export const credits = [
  { title: "Japanese septic tank installed", by: "Project Kei", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/w/index.php?curid=90724340" },
  { title: "Backhoe digging a hole in front of a house", by: "Ivan Radic", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://www.flickr.com/photos/26344495@N05/50577002142" },
  { title: "Septic drain field Großbeeren", by: "Leonhard Lenz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Septic_drain_field_Gro%C3%9Fbeeren_on_2019-11-05_04.jpg" },
  { title: "Septic tank installation", by: "Jonathan Billinger", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", page: "https://commons.wikimedia.org/wiki/File:Septic_tank_installation_-_geograph.org.uk_-_7914060.jpg" },
  { title: "Septic tank 1", by: "Nonztp", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/w/index.php?curid=89035717" },
  { title: "Excavator digging land and loading truck", by: "KEmel49", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Excavator_digging_land_and_loading_truck.webm" },
];
