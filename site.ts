/**
 * Company site configuration.
 * Update CONTACT settings before going live — never use a personal Gmail here.
 */
export const siteConfig = {
  name: "Kaprosys Innovations",
  shortName: "Kaprosys",
  legalName: "Kaprosys Innovations (OPC) Private Limited",
  tagline:
    "Integrated IT, cloud, AI, infrastructure, and workforce solutions for growing organizations.",
  description:
    "Kaprosys Innovations delivers multi-domain technology and operations services across IT software, cloud, networking, AI, construction support, and manpower outsourcing from Bhubaneswar, India.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kaprosys.in",
  locale: "en_IN",

  /**
   * Company inbox only. Create this mailbox on your domain (or Google Workspace),
   * then set NEXT_PUBLIC_CONTACT_EMAIL in GitHub Actions / hosting env.
   * Do not put a personal @gmail.com address here.
   */
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@kaprosys.in",

  address: {
    lines: [
      "Plot No-131, Satya Nagar",
      "Punjabi Colony, Bhubaneswar",
      "Khorda, Odisha 751007, India",
    ],
    city: "Bhubaneswar",
    country: "India",
  },

  cin: "U78300OD2026OPC052994",

  nav: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],

  services: [
    {
      id: "manpower",
      title: "Manpower & Outsourcing",
      summary:
        "Skilled workforce deployment and operational support tailored for scalable business execution.",
      image: "/images/manpower.jpg",
      points: [
        "Technical workforce deployment",
        "Operational outsourcing support",
        "Scalable staffing solutions",
      ],
    },
    {
      id: "it",
      title: "IT & Software",
      summary:
        "Enterprise applications, automation systems, and scalable software solutions.",
      image: "/images/it-software.jpg",
      points: [
        "Enterprise applications",
        "Automation systems",
        "Custom software solutions",
      ],
    },
    {
      id: "cloud",
      title: "Cloud Services",
      summary:
        "Cloud architecture, DevOps implementation, and infrastructure optimization.",
      image: "/images/cloud.jpg",
      points: [
        "Cloud architecture",
        "CI/CD implementation",
        "Infrastructure optimization",
      ],
    },
    {
      id: "networking",
      title: "Networking",
      summary:
        "Secure networking infrastructure with monitoring, performance, and connectivity solutions.",
      image: "/images/networking.jpg",
      points: [
        "Infrastructure setup",
        "Monitoring solutions",
        "Connectivity optimization",
      ],
    },
    {
      id: "construction",
      title: "Construction",
      summary:
        "Civil and commercial project execution with quality-focused delivery models.",
      image: "/images/construction.jpg",
      points: [
        "Commercial projects",
        "Infrastructure development",
        "Execution management",
      ],
    },
    {
      id: "ai",
      title: "AI & Future Tech",
      summary:
        "AI-driven automation, analytics, and intelligent business systems.",
      image: "/images/ai.jpg",
      points: [
        "AI automation",
        "GenAI integration",
        "Business intelligence solutions",
      ],
    },
  ],
} as const;
