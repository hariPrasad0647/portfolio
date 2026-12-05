export type Doodle = "coin" | "car" | "receipt" | "chat" | "jar" | "film";
export type Tint = "orange" | "pine" | "mustard" | "rust";

export type Project = {
  name: string;
  tagline: string;
  kind: string;
  description: string;
  highlights: string[];
  tags: string[];
  doodle: Doodle;
  tint: Tint;
  image?: string;
  /** Portrait app screenshots, shown as a slideshow on the card. */
  screens?: string[];
  links?: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    name: "GoldPlus",
    tagline: "Digital gold platform",
    kind: "Fintech · On Google Play",
    description:
      "Backend APIs for digital-gold user and transaction workflows: request validation, business rules, and the external services behind them.",
    highlights: [
      "Payment and payout flows wired to financial provider APIs",
      "Validation and business rules for transactions",
    ],
    tags: ["Node.js", "Express", "REST APIs", "Razorpay", "Twilio"],
    doodle: "coin",
    tint: "mustard",
    screens: [
      "/images/projects/goldplus/p1.png",
      "/images/projects/goldplus/p2.png",
      "/images/projects/goldplus/p3.png",
      "/images/projects/goldplus/p4.png",
      "/images/projects/goldplus/p5.png",
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.goldplus.ai",
      },
    ],
  },
  {
    name: "Rutur",
    tagline: "Passenger & driver apps",
    kind: "Ride-booking · On Google Play",
    description:
      "APIs for ride booking, driver and user operations, and the whole trip lifecycle across admin, passenger, and driver apps.",
    highlights: [
      "Fixed ride-status sync across all three apps",
      "Real-time events and the Pusher → Soketi migration",
      "Parcel flow and wallet history",
    ],
    tags: ["Node.js", "Express", "SQL", "WebSockets", "Soketi"],
    doodle: "car",
    tint: "pine",
    screens: [
      "/images/projects/rutur/p1.png",
      "/images/projects/rutur/p2.png",
      "/images/projects/rutur/p3.png",
      "/images/projects/rutur/p4.png",
      "/images/projects/rutur/p5.png",
      "/images/projects/rutur/p6.png",
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.rutur.passenger&hl=en_IN",
      },
    ],
  },
  {
    name: "Finnwal",
    tagline: "Finance & invoice workflows",
    kind: "Fintech · On Google Play",
    description:
      "Invoice and document-processing workflows, from OCR-based extraction to API handling and payments.",
    highlights: [
      "OCR extraction pipeline for invoices",
      "Stripe payments and Bunny CDN file storage",
    ],
    tags: ["Node.js", "REST APIs", "Stripe", "OCR", "Bunny CDN"],
    doodle: "receipt",
    tint: "orange",
    screens: [
      "/images/projects/finnwal/p1.png",
      "/images/projects/finnwal/p2.png",
      "/images/projects/finnwal/p3.png",
      "/images/projects/finnwal/p4.png",
    ],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.finnwal.android",
      },
    ],
  },
  {
    name: "Glunity",
    tagline: "Social networking app",
    kind: "Freelance · APK demo",
    description:
      "A client project with posts, likes, comments, reposts, and profiles, plus real-time chat.",
    highlights: [
      "Real-time chat with Socket.IO",
      "Client state with TanStack Query and Zustand",
      "Backend deployment support",
    ],
    tags: ["Node.js", "Express", "React Native", "MongoDB", "Socket.IO"],
    doodle: "chat",
    tint: "rust",
    screens: [
      "/images/projects/glunity/p1.png",
      "/images/projects/glunity/p2.png",
      "/images/projects/glunity/p3.png",
      "/images/projects/glunity/p4.png",
      "/images/projects/glunity/p5.png",
    ],
  },
  {
    name: "Devi Pickles",
    tagline: "Online pickle shop",
    kind: "Full-stack · Live",
    description:
      "A food ordering site with sign-in, secure payments, and automatic order confirmation emails.",
    highlights: ["Checkout with secure payments", "Order confirmation emails"],
    tags: ["Next.js", "Tailwind CSS", "Payments", "Auth"],
    doodle: "jar",
    tint: "orange",
    image: "/images/projects/devi1.png",
    links: [
      { label: "Visit site", href: "https://www.devipickles.com" },
      { label: "Code", href: "https://github.com/hariPrasad0647/devipickles" },
    ],
  },
  {
    name: "Toolqik",
    tagline: "Free online developer tools",
    kind: "My product · Live",
    description:
      "304 developer tools in one place: generate passwords and keys, hash, encode, decode, and format data right in the browser. No sign-up.",
    highlights: [
      "292 of 304 tools run locally, so input stays on the page",
      "Secure randomness and hashing through the Web Crypto API",
      "19 categories, including JSON, APIs & webhooks, databases, and regex",
    ],
    tags: ["JavaScript", "Web Crypto API", "Developer tools"],
    doodle: "film",
    tint: "pine",
    image: "/images/projects/toolqik.webp",
    links: [{ label: "Visit site", href: "https://www.toolqik.com" }],
  },
];

export type ServiceIcon =
  | "rocket"
  | "api"
  | "card"
  | "bolt"
  | "dash"
  | "wrench";

export const SERVICES: {
  title: string;
  body: string;
  tint: Tint;
  icon: ServiceIcon;
}[] = [
  {
    title: "MVPs & web apps",
    icon: "rocket",
    body: "Take an idea from requirements to a working MERN app you can put in front of users.",
    tint: "orange",
  },
  {
    title: "Backend & APIs",
    icon: "api",
    body: "REST APIs, business logic, auth, and database design that stay tidy as you grow.",
    tint: "pine",
  },
  {
    title: "Payments & integrations",
    icon: "card",
    body: "Razorpay, RazorpayX, Stripe, Cashfree, Twilio, FCM, and other third-party services.",
    tint: "mustard",
  },
  {
    title: "Real-time features",
    icon: "bolt",
    body: "Chat, live status, and notifications with Socket.IO, WebSockets, Pusher, or Soketi.",
    tint: "rust",
  },
  {
    title: "Sites & dashboards",
    icon: "dash",
    body: "Business websites, landing pages, and admin dashboards.",
    tint: "pine",
  },
  {
    title: "Fixes & upkeep",
    icon: "wrench",
    body: "Bug fixing, feature additions, and maintenance for an existing product.",
    tint: "orange",
  },
];

export const TOOLBOX: { shelf: string; items: string[] }[] = [
  {
    shelf: "Backend & APIs",
    items: ["Node.js", "Express.js", "REST APIs", "JWT auth"],
  },
  { shelf: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  {
    shelf: "Integrations",
    items: [
      "Razorpay",
      "RazorpayX",
      "Stripe",
      "Cashfree",
      "Twilio",
      "Firebase Cloud Messaging",
    ],
  },
  {
    shelf: "Real-time",
    items: ["Socket.IO", "WebSockets", "Pusher", "Soketi"],
  },
  {
    shelf: "Frontend",
    items: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    shelf: "Tools & deploys",
    items: ["Git", "GitHub", "Postman", "Render", "Railway", "PM2"],
  },
];

export type JourneyEntry = {
  when: string;
  title: string;
  place: string;
  href?: string;
  body: string;
  kind: "work" | "study";
  current?: boolean;
};

export const JOURNEY: JourneyEntry[] = [
  {
    when: "Apr 2026 – now",
    title: "Node.js Developer",
    place: "OZRIT",
    href: "https://ozrit.com",
    body: "I build and maintain backend APIs, business logic, database operations, and third-party integrations, and I fix production issues as they come up.",
    kind: "work",
    current: true,
  },
  {
    when: "Oct 2025 – Apr 2026",
    title: "Software Developer",
    place: "Hanvitec",
    href: "https://www.hanvitec.com/",
    body: "Worked on application features, API and database operations, debugging, and ongoing maintenance.",
    kind: "work",
  },
  {
    when: "2023 – 2025",
    title: "Industry-Ready Certification",
    place: "NxtWave",
    href: "https://www.ccbp.in/",
    body: "Full-stack program covering React, JavaScript, Node.js, REST APIs, databases, and auth.",
    kind: "study",
  },
  {
    when: "2018 – 2022",
    title: "B.Tech",
    place: "Balaji Institute of Technology and Science",
    body: "Graduated in 2022, then moved into software development.",
    kind: "study",
  },
];
