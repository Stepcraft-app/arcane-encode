/**
 * All site copy lives here. Components receive content via props; no copy
 * is hard-coded inside components. Values in [square brackets] are
 * placeholders the team still has to fill in: render them as-is for now.
 */

const year = new Date().getFullYear();

export const site = {
  name: "Arcane Encode",
  legalName: "Arcane Encode B.V.",
  wordmark: "arcane encode",
  mark: "Æ",
  description:
    "Arcane Encode is an independent software studio of three engineers and co-owners, building our own products. First up: Stepcraft.",
  url: "https://www.arcane-encode.com",
  email: "hello@arcane-encode.com",
  kvk: "KVK 42230971",
  country: "The Netherlands",
  countryShort: "NL",
  year,

  status: { label: "Sys online / NL" },

  nav: [
    { label: "Products", href: "#products" },
    { label: "Studio", href: "#studio" },
    { label: "Protocol", href: "#protocol" },
    { label: "Contact", href: "#contact" },
  ],
  headerCta: { label: "Transmit", href: "#contact" },

  hero: {
    eyebrow: "[ 000 ] Independent software studio",
    // The accent word is rendered separately so it can take the accent colour.
    headline: {
      before: "We build our ",
      accent: "own",
      after: " worlds, one commit at a time.",
    },
    intro:
      "Arcane Encode is an independent game and app development studio founded by three software engineers.",
    primaryCta: { label: "See Stepcraft", href: "#products" },
    secondaryCta: { label: "About the studio", href: "#studio" },
    signal: {
      titleLeft: "Signal",
      titleRight: "encode.sys",
      footerLeft: "Operators 03 / 03",
      footerRight: "Online",
    },
  },

  meta: [
    {
      label: "Studio",
      value: "Independent, self-funded",
      valueShort: "Independent",
    },
    { label: "Team", value: "3 engineers, 3 co-owners" },
    {
      label: "In production",
      value: "Stepcraft, mobile game",
      valueShort: "Stepcraft",
    },
    { label: "Base", value: "The Netherlands" },
  ],

  ticker: [
    { text: "Design" },
    { text: "Build" },
    { text: "Ship" },
    { text: "Stepcraft: your steps power the game", highlight: true },
    { text: "Own everything" },
  ],

  products: {
    index: "[ 001 ] Products",
    title: "What we are encoding",
    count: "01 in production",
    items: [
      {
        slug: "stepcraft",
        tag: "Product 001",
        name: "Stepcraft",
        description:
          "A mobile RPG powered by the steps you take in real life. Walk to earn XP, level up your character and push further every day.",
        figure: {
          label: "Fig. 01 / Stepcraft",
          dims: "390 × 844",
          caption: "Stepcraft, in-game",
          captionRight: "iOS / Android",
          image: "/images/stepcraft-screenshot.png",
          imageAlt: "Stepcraft gameplay screen",
          placeholder: "Stepcraft screenshot",
        },
        specs: [
          { label: "Type", value: "Mobile game", hideOnMobile: true },
          { label: "Genre", value: "Fitness RPG" },
          { label: "Platforms", value: "iOS, Android" },
          { label: "Built with", value: "React Native", hideOnMobile: true },
          { label: "Status", value: "Early Access" },
        ],
        links: [
          {
            label: "Get Stepcraft",
            labelShort: "Get Stepcraft",
            href: "https://www.stepcraft.app/",
          },
          {
            label: "Join the Discord",
            labelShort: "Discord",
            href: "https://discord.gg/weFq3NZBHn",
          },
        ],
      },
    ],
    emptySlot: {
      tag: "Slot 002",
      title: "Not yet encoded",
      text: "Reserved for whatever we build next.",
    },
  },

  studio: {
    index: "[ 002 ] Studio",
    statement: "An indie app development studio, building apps we love to use.",
    intro:
      "We are three software engineers turned game developers. Together we do everything involved in building apps and games. Every day we are turning our experience building software and passion for games into apps we love to use.",
    introShort:
      "We are three software, turning our experience building software and passion for games into apps we love to use.",
    team: [
      {
        no: "01",
        name: "tumma",
        role: "Backend engineer",
        roleShort: "Backend",
        image: null as string | null,
        ascii: "tumma" as const,
      },
      {
        no: "02",
        name: "neomaxzero",
        role: "Frontend engineer",
        roleShort: "Frontend",
        image: null as string | null,
        ascii: "maxi" as const,
      },
      {
        no: "03",
        name: "lisajuliette",
        role: "Creative engineer",
        roleShort: "Creative",
        image: null as string | null,
        ascii: "lisa" as const,
      },
    ],
    memberBadge: "Co-owner",
  },

  protocol: {
    index: "[ 003 ] Protocol",
    items: [
      {
        no: "/01",
        title: "Make it fun",
        text: "We try to find everyday things and make them fun.",
      },
      {
        no: "/02",
        title: "Make it challenging",
        text: "We try to challenge ourselves and our users through the products we build.",
      },
      {
        no: "/03",
        title: "Make it sparkle",
        text: "We try to make progress and accomplishments feel special.",
      },
    ],
  },

  contact: {
    index: "[ 004 ] Transmit",
    title: "Open a channel.",
    pageLinks: [
      { label: "Vacancies", href: "/vacancies", mobile: true },
      { label: "Work with us", href: "/work-with-us", mobile: true },
    ],
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/arcane-encode",
        mobile: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/Stepcraft-app",
        mobile: true,
      },
    ],
  },

  vacanciesPage: {
    eyebrow: "[ ∅ ] Careers",
    title: "Vacancies",
    body: "We currently don't have any open vacancies. If you're interested in working at Arcane Encode, we'd still love to hear from you. Send us an email with who you are and what you are looking for, and we'll get back to you as soon as possible.",
    ctaLabel: "Email us",
  },

  workWithUsPage: {
    eyebrow: "[ ∅ ] Collaborate",
    title: "Work with us",
    body: "We're always looking for influencers, brands, and other companies to collaborate with. If you have an idea or want to explore a partnership, get in touch.",
    ctaLabel: "Email us",
  },

  footer: {
    legal: [
      `© ${year} Arcane Encode B.V.`,
      "KVK 42230971",
      "The Netherlands",
      "Privacy",
    ],
    legalShort: [`© ${year}`, "KVK 42230971", "NL"],
    privacyHref: "/privacy",
  },
} as const;

export type Site = typeof site;
