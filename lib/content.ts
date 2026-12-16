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

  // Source: https://inamigosfoundation.org.in/causes/* (slugs from user prompt; descriptions pending live-site scrape)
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
