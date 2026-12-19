// Source: https://inamigosfoundation.org.in (verbatim verified copy)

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
    // Source: https://inamigosfoundation.org.in/logo/mark.png (background removed via sharp, artwork unchanged)
    logoPath: "/images/inamigos-logo-transparent.png",
    logoAlt: "InAmigos Foundation official logo",
  },

  // Source: https://inamigosfoundation.org.in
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

  // Source: https://inamigosfoundation.org.in
  hero: {
    slides: [
      {
        id: "bachpanshala",
        label: "Project BachpanShala",
        headlineLines: ["Nurturing young minds.", "Building bright futures."],
        subtext:
          "Learning sessions, mentorship and school supplies help children access the opportunities they deserve.",
        exploreHref: "/causes/bachpanshala",
        exploreLabel: "Explore BachpanShala",
        donateHref: "/donate?cause=bachpanshala",
        donateLabel: "Donate",
        imageSrc: "/images/bachpanshala-learning.webp",
        imageAlt: "Smiling children holding books at BachpanShala",
      },
      {
        id: "udaan",
        label: "Project Udaan",
        headlineLines: ["Skills today.", "Independence tomorrow."],
        subtext:
          "Supporting women through skill development, entrepreneurship and awareness programmes.",
        exploreHref: "/causes/udaan",
        exploreLabel: "Explore Udaan",
        donateHref: "/donate?cause=udaan",
        donateLabel: "Donate",
        imageSrc: "/images/community-engagement.webp",
        imageAlt: "InAmigos Foundation community outreach and empowerment",
      },
      {
        id: "jeev",
        label: "Project Jeev",
        headlineLines: ["Compassion for", "every life."],
        subtext:
          "Feeding, protection and shelter for animals through the care of dedicated volunteers.",
        exploreHref: "/causes/jeev",
        exploreLabel: "Explore Jeev",
        donateHref: "/donate?cause=jeev",
        donateLabel: "Donate",
        imageSrc: "/images/hero-slide-jeev.webp",
        imageAlt: "InAmigos Foundation Jeev animal welfare initiative",
      },
      {
        id: "sewa",
        label: "Project Sewa",
        headlineLines: ["Serving humanity", "with compassion."],
        subtext:
          "Food and essential clothing for communities, delivered through volunteer-led distribution drives.",
        exploreHref: "/causes/sewa",
        exploreLabel: "Explore Sewa",
        donateHref: "/donate?cause=sewa",
        donateLabel: "Donate",
        imageSrc: "/images/hero-slide-sewa.webp",
        imageAlt: "InAmigos Foundation Sewa food distribution initiative",
      },
      {
        id: "prakriti",
        label: "Project Prakriti",
        headlineLines: ["Plant for a", "better tomorrow."],
        subtext:
          "Tree plantation, clean-up drives and conservation workshops bring communities together for the environment.",
        exploreHref: "/causes/prakriti",
        exploreLabel: "Explore Prakriti",
        donateHref: "/donate?cause=prakriti",
        donateLabel: "Donate",
        imageSrc: "/images/hero-slide-prakriti.webp",
        imageAlt: "InAmigos Foundation Prakriti sapling care initiative",
      },
    ] as HeroSlide[],
    controls: {
      previousLabel: "Previous slide",
      nextLabel: "Next slide",
      pauseLabel: "Pause slideshow",
      playLabel: "Play slideshow",
    },
  },

  // Source: https://inamigosfoundation.org.in
  commitmentStrip: {
    heading: "A foundation. A shared commitment.",
    facts: [
      { value: "2020", label: "Our journey began" },
      { value: "6", label: "Core causes, one purpose" },
      { value: "Section 8", label: "Registered non-profit" },
    ] as CommitmentFact[],
  },

  // Source: https://inamigosfoundation.org.in/causes/*
  causesSection: {
    label: "Our Work",
    heading: "Different causes.",
    accent: "The same care.",
    ctaLabel: "Explore cause",
  },

  causes: [
    {
      slug: "sewa",
      name: "Sewa",
      category: "Food & clothing",
      description:
        "Distribution of food and clothing to underprivileged communities.",
      fullDescription: [
        "Tackling hunger and inadequate clothing among impoverished communities, Project Sewa provides nutritious meals and essential clothing. Beyond meeting basic needs, it fosters dignity and raises awareness about food security, ensuring that families don’t go to bed hungry or suffer in extreme weather conditions.",
        "Key activities include community meal distribution drives, clothing and blanket collection for winter relief, and food security awareness campaigns — with 50,000+ meals and clothing distributed so far.",
      ],
      imageSrc: "/images/sewa-food-distribution.webp",
      imageAlt: "InAmigos Foundation Sewa food distribution drive",
      href: "/causes/sewa",
    },
    {
      slug: "bachpanshala",
      name: "BachpanShala",
      category: "Children & education",
      description:
        "Quality education, healthcare and safe spaces for underprivileged children.",
      fullDescription: [
        "Education is a powerful tool to break the cycle of poverty. Project BachpanShala offers children access to quality education, arranges learning sessions, digital literacy and life-skills training, and provides school supplies — ensuring every child has the opportunity to learn and grow.",
        "Our work includes community learning sessions & workshops, summer camps and mentorship programmes, and awareness campaigns on children’s rights and education.",
      ],
      imageSrc: "/images/bachpanshala-learning.webp",
      imageAlt: "Smiling children holding books at BachpanShala",
      href: "/causes/bachpanshala",
    },
    {
      slug: "jeev",
      name: "Jeev",
      category: "Animal welfare",
      description:
        "Animal welfare — rescue, protection, feeding and shelter for strays.",
      fullDescription: [
        "“Jeev” means animals in Hindi. Project Jeev was initiated to help animals who have nowhere to turn — feeding strays daily, building makeshift shelters, and offering emotional support and companionship through dedicated volunteers.",
        "Daily feeding drives for stray dogs, cats and cows, makeshift shelter building, and volunteer companionship visits support 50+ animals fed daily.",
      ],
      imageSrc: "/images/jeev-animal-welfare.webp",
      imageAlt: "InAmigos Foundation Jeev animal welfare initiative",
      href: "/causes/jeev",
    },
    {
      slug: "udaan",
      name: "Udaan",
      category: "Women’s empowerment",
      description:
        "Women’s empowerment through skill development and financial independence.",
      fullDescription: [
        "A just society begins with empowered women. Project Udaan supports women through skill training — from tailoring and handicrafts to digital literacy and entrepreneurship — alongside awareness campaigns on leadership, rights, health and menstrual hygiene, in collaboration with self-help groups in rural areas.",
        "With 900+ women empowered so far, Udaan focuses on tailoring, handicrafts, digital literacy, entrepreneurship & microfinance support, and leadership workshops.",
      ],
      imageSrc: "/images/community-engagement.webp",
      imageAlt: "InAmigos Foundation community outreach and empowerment",
      href: "/causes/udaan",
    },
    {
      slug: "prakriti",
      name: "Prakriti",
      category: "Our environment",
      description:
        "Environmental conservation, tree plantation and sustainability.",
      fullDescription: [
        "Focused on sustainability, Project Prakriti organizes tree-planting drives, clean-up campaigns and conservation workshops, involving local communities to instill a sense of environmental responsibility for a healthier planet.",
        "Over 20,000+ saplings have been planted through community-led plantation drives, clean-up campaigns, and eco-friendly agriculture support.",
      ],
      imageSrc: "/images/prakriti-sapling-care.webp",
      imageAlt: "InAmigos Foundation Prakriti sapling care drive",
      href: "/causes/prakriti",
    },
    {
      slug: "vikas",
      name: "Vikas",
      category: "Skills & opportunity",
      description:
        "Internships and skill development to enhance employability.",
      fullDescription: [
        "Facilitating employment and skill development through internships across data operations, finance, research, content writing, digital marketing, social work and more — bridging the gap between education and employability for young people PAN India.",
        "Over 30,000+ interns have been trained in 4 years through structured internship programmes, resume building, interview preparation, webinars and career guidance.",
      ],
      imageSrc: "/images/community-engagement.webp",
      imageAlt: "InAmigos Foundation community engagement",
      href: "/causes/vikas",
    },
  ] as CauseSummary[],

  // Source: https://inamigosfoundation.org.in/our-story
  storySection: {
    label: "Our Story",
    heading: "Founded in Bilaspur.",
    accent: "Built to work across India.",
    lines: [
      "Founded on September 23, 2020, by Mr. Govind Shukla, InAmigos Foundation began in Chhattisgarh with a commitment to collective action. Today, its professionals and volunteers work across India.",
      "From education and essential supplies to animal welfare, women’s empowerment, environmental care and skills, our programmes give people different ways to contribute to their communities.",
    ],
    ctaLabel: "Our story",
    ctaHref: "/our-story",
    imageSrc: "/images/founded-in-bilaspur-story.webp",
    imageAlt: "Founded in Bilaspur. Built to work across India.",
  },

  // Source: https://inamigosfoundation.org.in/causes/* (verified figures published on each cause page)
  purposeStats: {
    statementPrefix: "Many hands. A",
    highlightPhrase: "shared purpose",
    statementSuffix: ".",
    rows: [
      {
        id: "meals-clothing",
        value: "50,000+",
        numericValue: 50000,
        suffix: "+",
        label: "Meals & clothing distributed (Sewa)",
        tag: "Sewa",
      },
      {
        id: "interns-trained",
        value: "30,000+",
        numericValue: 30000,
        suffix: "+",
        label: "Interns trained in 4 years (Vikas)",
        tag: "Vikas",
      },
      {
        id: "saplings-planted",
        value: "20,000+",
        numericValue: 20000,
        suffix: "+",
        label: "Saplings planted (Prakriti)",
        tag: "Prakriti",
      },
      {
        id: "women-empowered",
        value: "900+",
        numericValue: 900,
        suffix: "+",
        label: "Women empowered (Udaan)",
        tag: "Udaan",
      },
    ] as ImpactStatRow[],
  },

  // Source: https://inamigosfoundation.org.in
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

  // Source: https://inamigosfoundation.org.in/events
  eventsSection: {
    label: "Our Events",
    heading: "Coming together.",
    accent: "Taking action.",
    viewAllLabel: "Explore events",
    viewAllHref: "/events",
  },
  events: [
    {
      slug: "world-water-day-2025",
      title: "World Water Day 2025",
      isoDate: "2025-03-22",
      displayDate: "22 March 2025",
      place: "Online",
      description:
        "Water is essential for life, yet millions worldwide face water scarcity and pollution. InAmigos Foundation organized an interactive event to educate and inspire action toward a water-secure future.",
      details: [
        "Awareness sessions on water conservation and sustainability",
        "Expert talks on global water challenges and solutions",
        "Workshops on rainwater harvesting and water-efficient practices",
        "Community engagement activities to promote clean water initiatives",
      ],
      imageAlt: "World Water Day 2025",
    },
    {
      slug: "international-day-of-happiness-2025",
      title: "International Day of Happiness 2025",
      isoDate: "2025-03-20",
      displayDate: "20 March 2025",
      place: "Online",
      description:
        "The International Day of Happiness is dedicated to promoting global well-being, kindness and positive change. InAmigos Foundation brought supporters together to explore how small actions make a big impact.",
      details: [
        "Interactive sessions on mindfulness and well-being",
        "Community stories celebrating kindness and gratitude",
      ],
      imageAlt: "International Day of Happiness 2025",
    },
  ] as EventItem[],

  // Source: https://inamigosfoundation.org.in/blog
  storiesCarousel: {
    label: "Stories",
    heading: "Voices from",
    accent: "the Field",
    readMoreLabel: "Read story",
  },
  blogPosts: [
    {
      slug: "project-vikas-transforming-careers",
      title: "Project Vikas: Transforming Careers, One Internship at a Time",
      category: "Education & Skill Development",
      publishedAt: "1 Mar 2025",
      excerpt:
        "For the past four years, Project Vikas has revolutionized internship opportunities across various domains — 1,000+ internships, 100,000+ interns engaged, 30,000+ onboarded.",
      body: [
        "For the past four years, Project Vikas has revolutionized internship opportunities across various domains — 1,000+ internships, 100,000+ interns engaged, 30,000+ onboarded.",
        "Through structured mentorship across data operations, finance, research, content writing, digital marketing, and social work, young people across India build practical experience and career readiness.",
      ],
      imageSrc: "/images/foundation-story-volunteers.webp",
      imageAlt: "Volunteers sharing support with community members",
    },
    {
      slug: "mission-life-sustainable-future",
      title: "Mission LiFE: Our Vision for a Sustainable Development Future",
      category: "Environment",
      publishedAt: "30 Jan 2025",
      excerpt:
        "Mission LiFE (Lifestyle For Environment), introduced at COP26, unites people’s efforts in protecting the environment. Here’s how InAmigos embraces that responsibility.",
      body: [
        "Mission LiFE (Lifestyle For Environment), introduced at COP26, unites people’s efforts in protecting the environment. Here’s how InAmigos embraces that responsibility.",
        "Through Project Prakriti, communities participate in sapling plantation drives, clean-up campaigns, and sustainability workshops across India.",
      ],
      imageSrc: "/images/prakriti-sapling-care.webp",
      imageAlt: "InAmigos Foundation Prakriti sapling care",
    },
    {
      slug: "bachpanshala-shaping-dreams",
      title: "BachpanShala: Shaping Dreams, Building Futures",
      category: "Education",
      publishedAt: "2025",
      excerpt:
        "Childhood is the most formative phase of life — but not all children get to experience it fully. Here’s how BachpanShala is changing that.",
      body: [
        "Childhood is the most formative phase of life — but not all children get to experience it fully. Here’s how BachpanShala is changing that.",
        "Learning sessions, digital literacy, school supplies, and mentorship give children the safe space and confidence they need to grow.",
      ],
      imageSrc: "/images/bachpanshala-learning.webp",
      imageAlt: "Children learning at BachpanShala",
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
      id: "gal-sewa-distribution",
      tag: "Sewa",
      caption: "Sewa food distribution drive",
      imageSrc: "/images/sewa-food-distribution.webp",
      imageAlt: "InAmigos Foundation Sewa food distribution drive",
    },
    {
      id: "gal-bachpanshala-edu",
      tag: "BachpanShala",
      caption: "BachpanShala — right to education",
      imageSrc: "/images/bachpanshala-right-to-education.webp",
      imageAlt: "InAmigos Foundation BachpanShala right to education",
    },
    {
      id: "gal-bachpanshala-learning",
      tag: "BachpanShala",
      caption: "Children learning together",
      imageSrc: "/images/bachpanshala-learning.webp",
      imageAlt: "Children learning at BachpanShala session",
    },
    {
      id: "gal-children-materials",
      tag: "BachpanShala",
      caption: "Children with learning materials",
      imageSrc: "/images/children-learning-materials.webp",
      imageAlt: "Children with learning materials",
    },
    {
      id: "gal-jeev",
      tag: "Jeev",
      caption: "Jeev animal welfare care",
      imageSrc: "/images/jeev-animal-welfare.webp",
      imageAlt: "InAmigos Foundation Jeev animal welfare drive",
    },
    {
      id: "gal-udaan",
      tag: "Udaan",
      caption: "Udaan empowerment initiative",
      imageSrc: "/images/hero-slide-udaan.webp",
      imageAlt: "InAmigos Foundation Udaan initiative",
    },
    {
      id: "gal-prakriti",
      tag: "Prakriti",
      caption: "Prakriti sapling care drive",
      imageSrc: "/images/prakriti-sapling-care.webp",
      imageAlt: "InAmigos Foundation Prakriti sapling care drive",
    },
    {
      id: "gal-community",
      tag: "Community",
      caption: "Community engagement",
      imageSrc: "/images/community-engagement.webp",
      imageAlt: "InAmigos Foundation community engagement",
    },
    {
      id: "gal-volunteers-story",
      tag: "Community",
      caption: "Volunteers sharing support with community members",
      imageSrc: "/images/foundation-story-volunteers.webp",
      imageAlt: "Volunteers sharing support with community members",
    },
    {
      id: "gal-volunteer-akash",
      tag: "Volunteers",
      caption: "Akash — Volunteer",
      imageSrc: "/images/volunteer-akash.webp",
      imageAlt: "Akash, InAmigos Foundation volunteer",
    },
    {
      id: "gal-volunteer-manavi",
      tag: "Volunteers",
      caption: "Manavi Jaiswal — Volunteer",
      imageSrc: "/images/volunteer-manavi-jaiswal.webp",
      imageAlt: "Manavi Jaiswal, InAmigos Foundation volunteer",
    },
    {
      id: "gal-volunteer-faiz",
      tag: "Volunteers",
      caption: "Faiz Khan — Volunteer",
      imageSrc: "/images/volunteer-faiz-khan.webp",
      imageAlt: "Faiz Khan, InAmigos Foundation volunteer",
    },
  ] as GalleryItem[],

  // Source: https://inamigosfoundation.org.in/contact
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

  // Source: https://inamigosfoundation.org.in/donate
  donatePage: {
    label: "Support InAmigos",
    heading: "Make a",
    accent: "Donation",
    subtext:
      "Every contribution directly supports our registered grassroots initiatives across India.",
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
      "Donations to InAmigos Foundation are eligible for 80G tax deduction under the Income Tax Act.",
    paymentProviderNote:
      "Payment gateway checkout integration is configured via lib/payments.ts.",
  },

  // Source: https://inamigosfoundation.org.in/about
  aboutPage: {
    label: "About Us",
    heading: "Rooted in Chhattisgarh.",
    accent: "Working across India.",
    paragraphs: [
      "Founded on September 23, 2020, by Mr. Govind Shukla, InAmigos Foundation began in Chhattisgarh with a commitment to collective action. Today, its professionals and volunteers work across India.",
      "Our work brings people together around learning and skills, essential support, animal welfare, women’s empowerment and care for the environment. Each initiative responds to a different need, with volunteers and partners helping turn shared intent into practical action.",
    ],
  },

  // Source: https://inamigosfoundation.org.in/our-story
  ourStoryPage: {
    label: "Our Story",
    heading: "Founded in Bilaspur.",
    accent: "Built to work across India.",
    foundingYear: "23 September 2020",
    foundingPlace: "Bilaspur, Chhattisgarh",
    paragraphs: [
      "Founded on September 23, 2020, by Mr. Govind Shukla, InAmigos Foundation began in Chhattisgarh with a commitment to collective action. Today, its professionals and volunteers work across India.",
      "From its base in Bilaspur, Chhattisgarh, InAmigos brings together volunteers and partners around learning, essential support, animal welfare, women’s empowerment, environmental care and skills.",
    ],
  },

  // Source: https://inamigosfoundation.org.in/milestones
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
        "Founded on September 23, 2020, by Mr. Govind Shukla in Bilaspur, Chhattisgarh with a commitment to collective action.",
    },
    {
      id: "m-causes",
      year: "PAN India",
      title: "Expansion Across Six Core Causes",
      description:
        "Programmes grew across Sewa (food & clothing), BachpanShala (education), Jeev (animal welfare), Udaan (women’s empowerment), Prakriti (environment), and Vikas (skills & internships).",
    },
    {
      id: "m-credentials",
      year: "Certified",
      title: "Section 8, 80G & 12A, CSR-1 & NITI Aayog Recognition",
      description:
        "Registered non-profit holding Section 8, 80G & 12A tax exemption, CSR-1, NITI Aayog Darpan, and ISO 9001:2015 certification.",
    },
  ] as MilestoneItem[],

  // Source: https://inamigosfoundation.org.in/volunteer
  volunteerPage: {
    label: "Volunteer",
    heading: "Join as a",
    accent: "Volunteer",
    subtext:
      "Give a little time and turn compassion into everyday action across our programmes.",
    submitLabel: "Submit Volunteer Application",
    successTitle: "Application Received",
    successMessage:
      "Thank you for volunteering with InAmigos Foundation. Our team will reach out shortly.",
  },

  // Source: https://inamigosfoundation.org.in/internships
  internshipsPage: {
    label: "Internships",
    heading: "Apply for an",
    accent: "Internship",
    subtext:
      "Explore structured internship opportunities under Project Vikas across research, content, digital marketing, finance, operations, and social work.",
    submitLabel: "Submit Internship Application",
    successTitle: "Application Received",
    successMessage:
      "Thank you for applying for an internship with InAmigos Foundation.",
  },

  // Source: https://inamigosfoundation.org.in/contact
  contactPage: {
    label: "Contact Us",
    heading: "Let's start a",
    accent: "conversation.",
    subtext:
      "Get in touch with InAmigos Foundation for volunteering, internships, partnerships, or support.",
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
    phone: "+91 626 730 9902",
    address: "Bilaspur, Chhattisgarh, India",
  },

  footer: {
    wordmark: "InAmigos",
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
          { label: "BachpanShala", href: "/causes/bachpanshala" },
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
