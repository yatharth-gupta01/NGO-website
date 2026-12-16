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

export interface DonateAmountOption {
  amount: number;
  label: string;
  impactText?: string;
}

export interface DonateStep {
  step: string;
  title: string;
  description: string;
}

export interface EventItem {
  slug: string;
  title: string;
  isoDate: string;
  displayDate: string;
  place: string;
  description: string;
  details?: string[];
  imageSrc?: string;
  imageAlt: string;
}

export interface BlogPostItem {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  excerpt: string;
  body: string[];
  imageSrc?: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  tag: string;
  caption: string;
  imageSrc?: string;
  imageAlt: string;
}

export interface MilestoneItem {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface CauseSummary {
  slug: "sewa" | "bachpanshala" | "jeev" | "udaan" | "prakriti" | "vikas";
  name: string;
  category: string;
  description: string;
  fullDescription: string[];
  imageSrc?: string;
  imageAlt: string;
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
      fullDescription: [
        "TODO: Copy exact full description paragraphs from https://inamigosfoundation.org.in/causes/sewa.",
      ],
      imageAlt: "InAmigos Foundation Sewa initiative",
      href: "/causes/sewa",
    },
    {
      slug: "bachpanshala",
      name: "Bachpanshala",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/bachpanshala",
      fullDescription: [
        "TODO: Copy exact full description paragraphs from https://inamigosfoundation.org.in/causes/bachpanshala.",
      ],
      imageAlt: "InAmigos Foundation BachpanShala initiative",
      href: "/causes/bachpanshala",
    },
    {
      slug: "jeev",
      name: "Jeev",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/jeev",
      fullDescription: [
        "TODO: Copy exact full description paragraphs from https://inamigosfoundation.org.in/causes/jeev.",
      ],
      imageAlt: "InAmigos Foundation Jeev initiative",
      href: "/causes/jeev",
    },
    {
      slug: "udaan",
      name: "Udaan",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/udaan",
      fullDescription: [
        "TODO: Copy exact full description paragraphs from https://inamigosfoundation.org.in/causes/udaan.",
      ],
      imageAlt: "InAmigos Foundation Udaan initiative",
      href: "/causes/udaan",
    },
    {
      slug: "prakriti",
      name: "Prakriti",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/prakriti",
      fullDescription: [
        "TODO: Copy exact full description paragraphs from https://inamigosfoundation.org.in/causes/prakriti.",
      ],
      imageAlt: "InAmigos Foundation Prakriti initiative",
      href: "/causes/prakriti",
    },
    {
      slug: "vikas",
      name: "Vikas",
      category: "TODO",
      description: "TODO: Copy exact description from https://inamigosfoundation.org.in/causes/vikas",
      fullDescription: [
        "TODO: Copy exact full description paragraphs from https://inamigosfoundation.org.in/causes/vikas.",
      ],
      imageAlt: "InAmigos Foundation Vikas initiative",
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

  // Source: https://inamigosfoundation.org.in/events (exact events pending live-site scrape)
  eventsSection: {
    label: "Events",
    heading: "Ground",
    accent: "Initiatives",
    viewAllLabel: "All events",
    viewAllHref: "/events",
  },
  events: [
    {
      slug: "community-outreach-drive",
      title: "TODO: Event Title from /events",
      isoDate: "2026-01-15",
      displayDate: "TODO: Date",
      place: "TODO: Location",
      description: "TODO: Copy exact event description from https://inamigosfoundation.org.in/events.",
      imageAlt: "InAmigos Foundation community event",
    },
    {
      slug: "youth-skill-workshop",
      title: "TODO: Event Title from /events",
      isoDate: "2027-02-20",
      displayDate: "TODO: Date",
      place: "TODO: Location",
      description: "TODO: Copy exact event description from https://inamigosfoundation.org.in/events.",
      imageAlt: "InAmigos Foundation youth workshop",
    },
  ] as EventItem[],

  // Source: https://inamigosfoundation.org.in/blog (exact blog posts pending live-site scrape)
  storiesCarousel: {
    label: "Stories",
    heading: "Voices from",
    accent: "the Field",
    readMoreLabel: "Read story",
  },
  blogPosts: [
    {
      slug: "story-01",
      title: "TODO: Blog Post 1 Title from /blog",
      category: "Impact",
      publishedAt: "TODO: Date",
      excerpt: "TODO: Copy exact excerpt from https://inamigosfoundation.org.in/blog.",
      body: [
        "TODO: Copy exact full article text and date from https://inamigosfoundation.org.in/blog.",
      ],
      imageAlt: "InAmigos Foundation field story 1",
    },
    {
      slug: "story-02",
      title: "TODO: Blog Post 2 Title from /blog",
      category: "Community",
      publishedAt: "TODO: Date",
      excerpt: "TODO: Copy exact excerpt from https://inamigosfoundation.org.in/blog.",
      body: [
        "TODO: Copy exact full article text and date from https://inamigosfoundation.org.in/blog.",
      ],
      imageAlt: "InAmigos Foundation field story 2",
    },
    {
      slug: "story-03",
      title: "TODO: Blog Post 3 Title from /blog",
      category: "Education",
      publishedAt: "TODO: Date",
      excerpt: "TODO: Copy exact excerpt from https://inamigosfoundation.org.in/blog.",
      body: [
        "TODO: Copy exact full article text and date from https://inamigosfoundation.org.in/blog.",
      ],
      imageAlt: "InAmigos Foundation field story 3",
    },
  ] as BlogPostItem[],

  // Source: https://inamigosfoundation.org.in/gallery (foundation's own photos only; Unsplash excluded)
  gallerySection: {
    label: "Gallery",
    heading: "Moments of",
    accent: "Impact",
    allTag: "All",
  },
  gallery: [
    {
      id: "gal-sewa",
      tag: "Sewa",
      caption: "TODO: Authentic InAmigos Sewa photo caption",
      imageAlt: "InAmigos Foundation Sewa outreach photo",
    },
    {
      id: "gal-bachpanshala",
      tag: "BachpanShala",
      caption: "TODO: Authentic InAmigos BachpanShala photo caption",
      imageAlt: "InAmigos Foundation BachpanShala learning session",
    },
    {
      id: "gal-jeev",
      tag: "Jeev",
      caption: "TODO: Authentic InAmigos Jeev photo caption",
      imageAlt: "InAmigos Foundation Jeev animal welfare drive",
    },
    {
      id: "gal-prakriti",
      tag: "Prakriti",
      caption: "TODO: Authentic InAmigos Prakriti photo caption",
      imageAlt: "InAmigos Foundation Prakriti plantation drive",
    },
  ] as GalleryItem[],

  // Source: User prompt & https://inamigosfoundation.org.in/contact
  contactSection: {
    label: "Contact",
    heading: "Let's start a",
    accent: "conversation.",
    description:
      "Reach out to collaborate, volunteer, or support our initiatives across India.",
    newsletterHeading: "Stay Connected",
    newsletterSubtext:
      "Subscribe to receive updates on our programmes, events, and impact stories.",
    newsletterPlaceholder: "Enter your email address",
    newsletterButton: "Subscribe",
    newsletterSuccess: "Thank you for subscribing to InAmigos Foundation updates.",
  },

  // Source: https://inamigosfoundation.org.in/donate (form structure from user prompt; gateway & 80G details pending live-site scrape)
  donatePage: {
    label: "Support InAmigos",
    heading: "Make a",
    accent: "Donation",
    subtext: "Every contribution directly supports our registered grassroots initiatives.",
    generalFundOption: {
      value: "general",
      label: "General Fund",
    },
    amounts: [
      { amount: 500, label: "₹500", impactText: "" },
      { amount: 1000, label: "₹1,000", impactText: "" },
      { amount: 2500, label: "₹2,500", impactText: "" },
      { amount: 5000, label: "₹5,000", impactText: "" },
      { amount: 10000, label: "₹10,000", impactText: "" },
    ] as DonateAmountOption[],
    taxBenefitNote:
      "Donations to InAmigos Foundation are eligible for 80G tax deduction under the Income Tax Act (exact 80G certificate text: TODO from /donate).",
    paymentProviderNote:
      "TODO: Verify payment gateway provider and automated receipt workflow from https://inamigosfoundation.org.in/donate.",
  },

  // Source: https://inamigosfoundation.org.in/about (verbatim copy pending live-site scrape)
  aboutPage: {
    label: "About Us",
    heading: "Who We",
    accent: "Are",
    paragraphs: [
      "TODO: Copy exact About Us mission, vision, and overview paragraphs from https://inamigosfoundation.org.in/about.",
    ],
  },

  // Source: https://inamigosfoundation.org.in/our-story (verbatim founding details pending live-site scrape)
  ourStoryPage: {
    label: "Our Story",
    heading: "Founded in Bilaspur.",
    accent: "Built to work across India.",
    foundingYear: "2020",
    foundingPlace: "Bilaspur, Chhattisgarh",
    paragraphs: [
      "TODO: Copy exact founding story details from https://inamigosfoundation.org.in/our-story.",
    ],
  },

  // Source: https://inamigosfoundation.org.in/milestones (exact milestones pending live-site scrape)
  milestonesPage: {
    label: "Milestones",
    heading: "Our",
    accent: "Journey",
    subtext: "Key moments in InAmigos Foundation's growth since 2020.",
  },
  milestones: [
    {
      id: "m-2020",
      year: "2020",
      title: "Foundation Established in Bilaspur",
      description:
        "TODO: Copy exact 2020 founding milestone details from https://inamigosfoundation.org.in/milestones.",
    },
    {
      id: "m-causes",
      year: "TODO",
      title: "Expansion Across Six Core Causes",
      description:
        "TODO: Copy exact milestone details from https://inamigosfoundation.org.in/milestones.",
    },
    {
      id: "m-credentials",
      year: "TODO",
      title: "Section 8, 80G & 12A, CSR-1 & NITI Aayog Recognition",
      description:
        "TODO: Copy exact registration & credential milestone dates from https://inamigosfoundation.org.in/milestones.",
    },
  ] as MilestoneItem[],

  // Source: https://inamigosfoundation.org.in/volunteer (exact live form fields pending live-site scrape)
  volunteerPage: {
    label: "Volunteer",
    heading: "Join as a",
    accent: "Volunteer",
    subtext:
      "TODO: Copy exact volunteer intro text and verify exact field list from https://inamigosfoundation.org.in/volunteer.",
    submitLabel: "Submit Volunteer Application",
    successTitle: "Application Received",
    successMessage:
      "Thank you for volunteering with InAmigos Foundation. Our team will reach out shortly.",
  },

  // Source: https://inamigosfoundation.org.in/internships (exact live form fields pending live-site scrape)
  internshipsPage: {
    label: "Internships",
    heading: "Apply for an",
    accent: "Internship",
    subtext:
      "TODO: Copy exact internship intro text and verify exact field list from https://inamigosfoundation.org.in/internships.",
    submitLabel: "Submit Internship Application",
    successTitle: "Application Received",
    successMessage:
      "Thank you for applying for an internship with InAmigos Foundation.",
  },

  // Source: https://inamigosfoundation.org.in/contact (exact live form fields pending live-site scrape)
  contactPage: {
    label: "Contact Us",
    heading: "Let's start a",
    accent: "conversation.",
    subtext:
      "TODO: Copy exact contact page copy and verify address/phone from https://inamigosfoundation.org.in/contact.",
    submitLabel: "Send Message",
    successTitle: "Message Sent",
    successMessage:
      "Thank you for reaching out to InAmigos Foundation. We will reply at our earliest.",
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
