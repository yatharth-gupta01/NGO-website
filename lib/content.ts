// Source: https://inamigosfoundation.org.in
// TODO: Populate exact verbatim text and URLs from live site pages once Chrome remote debugging is enabled.

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  platform: "instagram" | "facebook" | "linkedin" | "youtube" | "twitter";
  label: string;
  href: string;
}

export interface HeroSlide {
  id: "bachpanshala" | "udaan" | "jeev" | "sewa" | "prakriti";
  label: string;
  headlineLines: string[];
  subtext: string;
  exploreHref: string;
  exploreLabel: string;
  donateHref: string;
  donateLabel: string;
  imageSrc?: string;
  imageAlt: string;
}

export interface CommitmentFact {
  value: string;
  label: string;
}

export interface ImpactStatRow {
  id: string;
  value: string;
  numericValue: number | null;
  suffix: string;
  label: string;
  tag?: string;
}

export interface DonateStep {
  step: string;
  title: string;
  description: string;
}

export interface CauseSummary {
  slug: "sewa" | "bachpanshala" | "jeev" | "udaan" | "prakriti" | "vikas";
  name: string;
  category: string;
  description: string;
  href: string;
}

export const siteContent = {
  brand: {
    name: "InAmigos Foundation",
    shortWordmark: "InAmigos",
    domain: "https://inamigosfoundation.org.in",
    // TODO: Place official unchanged InAmigos logo file in public/images/inamigos-logo.png
    logoPath: "/images/inamigos-logo.png",
    logoAlt: "InAmigos Foundation official logo",
  },

  // Source: https://inamigosfoundation.org.in (pending live-site verification)
  nav: {
    items: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Our Story", href: "/our-story" },
      { label: "Causes", href: "/causes" },
      { label: "Events", href: "/events" },
      { label: "Gallery", href: "/gallery" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ] as NavItem[],
    donateCta: {
      label: "Donate",
      href: "/donate",
    },
  },

  // Source: https://inamigosfoundation.org.in (slide names from prompt; verbatim headlines/subtext/photos pending live-site scrape)
  hero: {
    slides: [
      {
        id: "bachpanshala",
        label: "BachpanShala",
        headlineLines: ["BachpanShala", "TODO: Exact Headline"],
        subtext: "TODO: Copy exact subtext for BachpanShala slide from https://inamigosfoundation.org.in",
        exploreHref: "/causes/bachpanshala",
        exploreLabel: "Explore",
        donateHref: "/donate",
        donateLabel: "Donate",
        imageAlt: "InAmigos Foundation BachpanShala initiative",
      },
      {
        id: "udaan",
        label: "Udaan",
        headlineLines: ["Udaan", "TODO: Exact Headline"],
        subtext: "TODO: Copy exact subtext for Udaan slide from https://inamigosfoundation.org.in",
        exploreHref: "/causes/udaan",
        exploreLabel: "Explore",
        donateHref: "/donate",
        donateLabel: "Donate",
        imageAlt: "InAmigos Foundation Udaan initiative",
      },
      {
        id: "jeev",
        label: "Jeev",
        headlineLines: ["Jeev", "TODO: Exact Headline"],
        subtext: "TODO: Copy exact subtext for Jeev slide from https://inamigosfoundation.org.in",
        exploreHref: "/causes/jeev",
        exploreLabel: "Explore",
        donateHref: "/donate",
        donateLabel: "Donate",
        imageAlt: "InAmigos Foundation Jeev initiative",
      },
      {
        id: "sewa",
        label: "Sewa",
        headlineLines: ["Sewa", "TODO: Exact Headline"],
        subtext: "TODO: Copy exact subtext for Sewa slide from https://inamigosfoundation.org.in",
        exploreHref: "/causes/sewa",
        exploreLabel: "Explore",
        donateHref: "/donate",
        donateLabel: "Donate",
        imageAlt: "InAmigos Foundation Sewa initiative",
      },
      {
        id: "prakriti",
        label: "Prakriti",
        headlineLines: ["Prakriti", "TODO: Exact Headline"],
        subtext: "TODO: Copy exact subtext for Prakriti slide from https://inamigosfoundation.org.in",
        exploreHref: "/causes/prakriti",
        exploreLabel: "Explore",
        donateHref: "/donate",
        donateLabel: "Donate",
        imageAlt: "InAmigos Foundation Prakriti initiative",
      },
    ] as HeroSlide[],
    controls: {
      previousLabel: "Previous slide",
      nextLabel: "Next slide",
      pauseLabel: "Pause slideshow",
      playLabel: "Play slideshow",
    },
  },

  // Source: User prompt & https://inamigosfoundation.org.in
  commitmentStrip: {
    heading: "A foundation. A shared commitment.",
    facts: [
      { value: "2020", label: "Founded" },
      { value: "TODO", label: "Programmes (verify 6 causes vs 7 programmes)" },
      { value: "Section 8", label: "Registered Non-Profit" },
    ] as CommitmentFact[],
  },

  // Source: https://inamigosfoundation.org.in/causes/* (slugs from user prompt; descriptions pending live-site scrape)
  causesSection: {
    label: "Our Causes",
    heading: "Different causes.",
    accent: "The same care.",
    ctaLabel: "Explore cause",
  },

  causes: [
    {
      slug: "sewa",
      name: "Sewa",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/sewa",
      href: "/causes/sewa",
    },
    {
      slug: "bachpanshala",
      name: "Bachpanshala",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/bachpanshala",
      href: "/causes/bachpanshala",
    },
    {
      slug: "jeev",
      name: "Jeev",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/jeev",
      href: "/causes/jeev",
    },
    {
      slug: "udaan",
      name: "Udaan",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/udaan",
      href: "/causes/udaan",
    },
    {
      slug: "prakriti",
      name: "Prakriti",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/prakriti",
      href: "/causes/prakriti",
    },
    {
      slug: "vikas",
      name: "Vikas",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/vikas",
      href: "/causes/vikas",
    },
  ] as CauseSummary[],

  // Source: https://inamigosfoundation.org.in/our-story (heading from user prompt; verbatim paragraphs & photo pending live-site scrape)
  storySection: {
    label: "Our Story",
    heading: "Founded in Bilaspur.",
    accent: "Built to work across India.",
    lines: [
      "TODO: Copy exact story paragraph lines from https://inamigosfoundation.org.in and /our-story",
      "TODO: Verify Bilaspur origin details and national programmes.",
    ],
    ctaLabel: "Our story",
    ctaHref: "/our-story",
    imageSrc: undefined as string | undefined,
    imageAlt: "InAmigos Foundation community work in Bilaspur and across India",
  },

  // Source: https://inamigosfoundation.org.in (statement from user prompt; counter values pending live-site scroll capture)
  purposeStats: {
    statementPrefix: "Many hands. A",
    highlightPhrase: "shared purpose",
    statementSuffix: ".",
    rows: [
      {
        id: "lives-impacted",
        value: "TODO",
        numericValue: null,
        suffix: "+",
        label: "Lives Impacted",
      },
      {
        id: "volunteers",
        value: "TODO",
        numericValue: null,
        suffix: "+",
        label: "Volunteers",
      },
      {
        id: "programmes",
        value: "TODO",
        numericValue: null,
        suffix: "+",
        label: "Programmes & Drives",
      },
      {
        id: "communities",
        value: "TODO",
        numericValue: null,
        suffix: "+",
        label: "Communities Reached",
      },
    ] as ImpactStatRow[],
  },

  // Source: User prompt & https://inamigosfoundation.org.in/donate
  joinBanner: {
    heading: "Bring what you can.",
    accent: "Be part of what comes next.",
    donateCta: { label: "Donate", href: "/donate" },
    volunteerCta: { label: "Become a volunteer", href: "/volunteer" },
    steps: [
      {
        step: "01",
        title: "Choose a cause",
        description: "Select the initiative you want to support.",
      },
      {
        step: "02",
        title: "Pick an amount",
        description: "Choose a contribution that fits your capacity.",
      },
      {
        step: "03",
        title: "Complete payment",
        description: "Receive your 80G tax-exempt donation receipt.",
      },
    ] as DonateStep[],
  },

  // Source: User-verified credentials & official email
  credentials: [
    "Section 8",
    "80G & 12A",
    "CSR-1",
    "NITI Aayog",
    "ISO 9001:2015",
  ],

  contact: {
    email: "support@inamigosfoundation.org.in",
    // TODO: Verify address and phone number from https://inamigosfoundation.org.in/contact
    phone: "",
    address: "",
  },

  footer: {
    wordmark: "InAmigos",
    // TODO: Verify exact link columns from https://inamigosfoundation.org.in footer
    columns: [
      {
        heading: "Foundation",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Our Story", href: "/our-story" },
          { label: "Milestones", href: "/milestones" },
          { label: "Events", href: "/events" },
        ],
      },
      {
        heading: "Causes",
        links: [
          { label: "Sewa", href: "/causes/sewa" },
          { label: "Bachpanshala", href: "/causes/bachpanshala" },
          { label: "Jeev", href: "/causes/jeev" },
          { label: "Udaan", href: "/causes/udaan" },
          { label: "Prakriti", href: "/causes/prakriti" },
          { label: "Vikas", href: "/causes/vikas" },
        ],
      },
      {
        heading: "Get Involved",
        links: [
          { label: "Volunteer", href: "/volunteer" },
          { label: "Internships", href: "/internships" },
          { label: "Donate", href: "/donate" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ] as FooterColumn[],
    socials: [
      { platform: "instagram", label: "Instagram", href: "https://inamigosfoundation.org.in" },
      { platform: "facebook", label: "Facebook", href: "https://inamigosfoundation.org.in" },
      { platform: "linkedin", label: "LinkedIn", href: "https://inamigosfoundation.org.in" },
      { platform: "youtube", label: "YouTube", href: "https://inamigosfoundation.org.in" },
    ] as SocialLink[],
    copyright: "© InAmigos Foundation. All rights reserved.",
  },
} as const;
