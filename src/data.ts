// All the site content. Edit text here and the whole site updates.
// Links or fields left as "" are hidden automatically.

export const site = {
  name: "Sol Andrew Domingo Jr.",
  shortName: "Sol Domingo",
  title: "Digital Solutions Specialist",
  location: "Dubai, UAE",
  tagline: "builds worlds & tools",
  /** The intro at the top: "Hi, I'm <greetingName>. I'm a/an <role>". Roles flip in this order. */
  greetingName: "Sol Andrew",
  /** The cut-out photo in the background of the intro, in /public/about/. */
  heroFigure: "about/sol-street.webp",
  roles: [
    { article: "an", lines: ["IT", "Specialist"] },
    { article: "an", lines: ["E-Commerce", "Specialist"] },
    { article: "a", lines: ["Web", "Developer"] },
    { article: "an", lines: ["App", "Developer"] },
    { article: "a", lines: ["UI/UX", "Designer"] },
    { article: "a", lines: ["Graphic", "Designer"] },
    { article: "a", lines: ["Customer Support", "Specialist"] },
  ],
  intro:
    "IT, e-commerce and AI automation by day, immersive design when the lights go down. Creative Computing graduate working in Dubai.",
  about: [
    "I work where technology meets business: finding smarter ways to solve everyday problems.",
    "My background spans IT support, web management and e-commerce. My focus now is AI and automation that cut repetitive work, improve customer experiences and keep information organised. I’m learning by building.",
  ],
  facts: [
    { value: "3 years", label: "IT, e-commerce and support at Besomi" },
    { value: "BSc", label: "Creative Computing, Bath Spa University" },
    { value: "Dubai", label: "Based in the UAE" },
  ],
  contact: {
    email: "solandrew.domingo2@outlook.com",
    phoneDisplay: "+971 54 422 1497",
    phoneDial: "+971544221497",
    emailSubject: "Portfolio Inquiry – Sol Andrew Domingo Jr.",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/sol-andrew-domingo-jr-25403920a/",
    github: "",
  },
  cvPath: "cv/Domingo_Sol_Andrew_CV.pdf",
};

export const mailto = (subject: string = site.contact.emailSubject) =>
  `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;

/** The immersive room. Change the URL if the room moves. */
export const room = {
  url: "https://rc-corner-immersive.vercel.app/",
  title: "RC Corner, Chinese New Year",
  summary:
    "A three-wall LED exhibition built for RC Corner. Lanterns, gold and red light wrap around the visitor on three sides.",
  tags: ["Immersive", "Three.js", "LED walls", "Claude-assisted"],
};

export const graphicDesign = [
  {
    title: "JSS Media intro",
    kind: "Motion graphics",
    summary: "A short animated intro for JSS Media, built around gold typography and light effects.",
    video: "graphic-design/jss-media-intro.mp4",
    poster: "graphic-design/jss-media-intro-poster.jpg",
    tags: ["Motion graphics", "3D animation", "Video", "0:20"],
  },
];

export interface Slide { src: string; caption: string }
export interface Project {
  id: string;
  category: "ai" | "experience";
  title: string;
  status?: string;
  badge?: string;
  aiAssisted?: boolean;
  result: string;
  summary: string;
  tags: string[];
  image: string;
  imageAlt?: string;
  caseStudy: {
    context?: string;
    purpose?: string;
    problem?: string;
    role?: string[];
    approach?: string;
    features?: string[];
    featuresLabel?: string;
    tools?: string[];
    outcome?: string;
    note?: string;
    screenshots?: Slide[];
    walkthrough?: { title: string; note?: string; slides: Slide[] };
    /** Grouped duties, shown as one list per group. */
    responsibilities?: { title: string; items: string[] }[];
  };
  links: { demo: string; repo: string; screenshots: string };
}

export const projects: Project[] = [
  {
    "id": "order-tracking-system",
    "category": "ai",
    "title": "Order Tracking System",
    "status": "Internal tool",
    "aiAssisted": true,
    "result": "One place to follow order progress, approvals and updates across five departments",
    "summary": "An internal web application for managing orders across sales, procurement, management, accounts and logistics.",
    "tags": [
      "Web application",
      "Gemini"
    ],
    "image": "projects/thumbnails/order-tracking.webp",
    "imageAlt": "Illustration of a parcel following a tracked route to a location pin",
    "caseStudy": {
      "problem": "Order information and follow-ups were spread across spreadsheets and messages, making departmental handoffs and pending actions difficult to monitor.",
      "role": [
        "Developed and refined the application with AI assistance",
        "Translated business requirements into workflows, interfaces and features"
      ],
      "features": [
        "Department-specific dashboards and access controls",
        "Tracking of customer, stock and project orders",
        "Item-level approvals and recommendations",
        "Procurement, payment and logistics status updates",
        "Order comments and activity history",
        "Automated reminders for pending actions",
        "Administrative reporting",
        "Gemini assistant integration"
      ],
      "tools": [
        "Gemini"
      ],
      "outcome": "A central interface for viewing order progress, responsibilities, approvals and updates across departments.",
      "walkthrough": {
        "title": "Application walkthrough",
        "note": "Anonymized. All names, email addresses, clients and order records shown are illustrative.",
        "slides": [
          {
            "src": "projects/order-tracking/slide-01.webp",
            "caption": "Order Tracking System"
          },
          {
            "src": "projects/order-tracking/slide-02.webp",
            "caption": "Secure access"
          },
          {
            "src": "projects/order-tracking/slide-03.webp",
            "caption": "Dashboard directory"
          },
          {
            "src": "projects/order-tracking/slide-04.webp",
            "caption": "All orders status"
          },
          {
            "src": "projects/order-tracking/slide-05.webp",
            "caption": "Sales coordinator"
          },
          {
            "src": "projects/order-tracking/slide-06.webp",
            "caption": "Create or edit an order"
          },
          {
            "src": "projects/order-tracking/slide-07.webp",
            "caption": "Procurement manager"
          },
          {
            "src": "projects/order-tracking/slide-08.webp",
            "caption": "Procurement"
          },
          {
            "src": "projects/order-tracking/slide-09.webp",
            "caption": "Management approval"
          },
          {
            "src": "projects/order-tracking/slide-10.webp",
            "caption": "Accounts"
          },
          {
            "src": "projects/order-tracking/slide-11.webp",
            "caption": "Logistics"
          },
          {
            "src": "projects/order-tracking/slide-12.webp",
            "caption": "Admin portal"
          },
          {
            "src": "projects/order-tracking/slide-13.webp",
            "caption": "Automated department reminders"
          }
        ]
      }
    },
    "links": {
      "demo": "",
      "repo": "",
      "screenshots": ""
    }
  },
  {
    "id": "gmail-order-followup",
    "category": "ai",
    "title": "Gmail Order Follow-up Automation",
    "status": "Working",
    "aiAssisted": true,
    "result": "Order follow-ups tracked from Gmail, with scheduled reminder emails",
    "summary": "A Gmail add-on and web dashboard for tracking active orders, item-level delivery estimates and follow-up reminders.",
    "tags": [
      "Google Apps Script",
      "JavaScript",
      "Google Sheets",
      "Gmail",
      "CardService"
    ],
    "image": "projects/thumbnails/gmail-follow-up.webp",
    "imageAlt": "Illustration of a Gmail envelope with a sync badge",
    "caseStudy": {
      "problem": "Updates arriving through email threads needed a structured way to track order details, expected arrival dates and the latest notes.",
      "role": [
        "Developed and refined the tool with AI assistance",
        "Built the Gmail workflow, the dashboard and the reminder configuration"
      ],
      "features": [
        "Create order follow-ups from the Gmail sidebar",
        "Detect order numbers from email text",
        "Add updates and mark orders complete from Gmail",
        "Track multiple items with separate lead times and ETAs",
        "Maintain notes and pending/completed status",
        "Send scheduled summaries with active orders, item ETAs and latest updates",
        "Configure reminder recipients, frequency and sending hour"
      ],
      "tools": [
        "Google Apps Script",
        "JavaScript",
        "Google Sheets",
        "Gmail",
        "CardService"
      ],
      "outcome": "A working dashboard and Gmail add-on that organise active order follow-ups and automate scheduled reminder emails.",
      "screenshots": [
        {
          "src": "",
          "caption": "Gmail sidebar add-on"
        },
        {
          "src": "",
          "caption": "Follow-up dashboard"
        }
      ]
    },
    "links": {
      "demo": "",
      "repo": "",
      "screenshots": ""
    }
  },
  {
    "id": "hourline",
    "category": "ai",
    "title": "Hourline",
    "status": "Live",
    "aiAssisted": true,
    "result": "Agreed hours, tracked time and approved pay for an hourly remote team, in one app",
    "summary": "A web application for assigning tasks to hourly remote workers, tracking time against manager-approved hours, reviewing work and calculating pay from approved hours only.",
    "tags": [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Vercel",
      "Claude-assisted"
    ],
    "image": "projects/thumbnails/hourline.webp",
    "imageAlt": "Illustration of a clock next to an approved worker ID badge",
    "caseStudy": {
      "problem": "Hourly remote work was coordinated through chats and spreadsheets, so it was hard to agree hours up front, check time against what was approved, and calculate pay with confidence.",
      "role": [
        "Designed and built the application with AI assistance (Claude)",
        "Defined the workflow: worker estimates, manager approval, hour limits, and separate approval of work and time",
        "Deployed it on free plans: Vercel hosting, a Supabase database with private file storage, and Gmail SMTP for sign-in emails"
      ],
      "features": [
        "Workers estimate the hours a task needs; managers approve, adjust or send it back",
        "Timer with server-enforced hour limits, 80% warnings and an automatic stop at the limit",
        "One running timer per worker and no overlapping time entries",
        "Manual entries and corrections with reasons and approval; logged time is never edited or deleted",
        "Work review kept separate from time approval",
        "Clarification questions, blockers and file attachments on every task",
        "Pay from approved hours at each entry’s stored rate, with payment records and CSV export",
        "Invite-only email sign-in, per-worker data privacy and an append-only activity log"
      ],
      "tools": [
        "Claude",
        "Next.js",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Vercel"
      ],
      "outcome": "A deployed, invite-only web app for agreeing hours before work starts, tracking time against approved limits, reviewing deliverables and preparing payment records."
    },
    "links": {
      "demo": "",
      "repo": "",
      "screenshots": ""
    }
  },
  {
    "id": "it-ticketing-system",
    "category": "ai",
    "title": "IT Ticketing System",
    "status": "Internal tool",
    "result": "One place to report, prioritise, track and resolve IT support requests",
    "summary": "An internal IT ticketing system, set up on Spiceworks, where employees report technical issues and support requests, and the IT team assigns, prioritises, tracks and resolves them.",
    "tags": [
      "Spiceworks",
      "IT support",
      "Help desk"
    ],
    "image": "projects/thumbnails/it-ticketing.webp",
    "imageAlt": "Illustration of a support ticket with a headset and a priority flag",
    "caseStudy": {
      "problem": "IT requests arrived informally through scattered messages and conversations, which made it hard to prioritise issues, follow their progress and see what was still outstanding.",
      "context": "Used by employees across departments to report hardware, software, account access, connectivity and other technical issues, and by the IT department to handle them.",
      "role": [
        "Designed and implemented the internal IT ticketing workflow on Spiceworks",
        "Organised how support requests are submitted, assigned and tracked",
        "Established a more structured process for handling IT incidents"
      ],
      "features": [
        "Centralised submission of IT support requests",
        "Ticket assignment and tracking",
        "Issue status monitoring",
        "Prioritisation of technical issues",
        "Recording of troubleshooting steps and resolutions",
        "Monitoring of pending and completed tickets",
        "Central documentation of IT support activities"
      ],
      "tools": [
        "Spiceworks"
      ],
      "outcome": "A structured, central way to manage IT issues that reduces reliance on informal requests and scattered communications."
    },
    "links": {
      "demo": "",
      "repo": "",
      "screenshots": ""
    }
  },
  {
    "id": "quotation-machine",
    "category": "ai",
    "title": "Quotation Machine",
    "badge": "Internal company project",
    "aiAssisted": true,
    "result": "Supports procurement's quotation and internal-information lookup tasks",
    "summary": "An internal procurement tool created with Claude assistance to support quotation preparation and checking internal company information.",
    "tags": [
      "Procurement",
      "Quotations",
      "Claude-assisted"
    ],
    "image": "",
    "caseStudy": {
      "purpose": "Help procurement staff prepare quotations and consult the internal information needed for their work.",
      "role": [
        "I participated in this project as part of the team."
      ],
      "approach": "Created using Claude assistance.",
      "featuresLabel": "capabilities",
      "features": [
        "Supports quotation preparation",
        "Helps procurement staff check internal company data"
      ],
      "outcome": "A tool that supports procurement's quotation and internal-information lookup tasks."
    },
    "links": {
      "demo": "",
      "repo": "",
      "screenshots": ""
    }
  },
  {
    "id": "it-support",
    "category": "experience",
    "title": "IT Support & Systems Troubleshooting",
    "status": "Work experience",
    "result": "Employees, accounts, networks and business systems supported day to day",
    "summary": "Supporting employees, systems, networks and business applications, and keeping IT work organised and documented.",
    "tags": [
      "Google Workspace",
      "Networking & DNS",
      "Magento & Odoo",
      "Spiceworks"
    ],
    "image": "",
    "caseStudy": {
      "context": "IT support and systems work at Besomi Electronics.",
      "responsibilities": [
        {
          "title": "IT Technical Support & Troubleshooting",
          "items": [
            "Provided technical support to employees for hardware, software, and system-related issues.",
            "Diagnosed and resolved laptop, desktop, printer, network, and peripheral problems.",
            "Troubleshot connectivity issues, wireless networks, and printer configuration errors.",
            "Performed software installation, configuration, updates, and troubleshooting.",
            "Assisted employees with account access, password issues, and application errors.",
            "Coordinated hardware repairs, maintenance, and technical replacements."
          ]
        },
        {
          "title": "System Administration & User Management",
          "items": [
            "Managed user accounts, access permissions, and organizational settings in Google Workspace.",
            "Supported email configuration, mailbox troubleshooting, and domain-related services.",
            "Assisted with DNS configuration and email authentication, including SPF, DKIM, and DMARC.",
            "Managed user access to internal business applications and company systems.",
            "Supported employee onboarding and offboarding, including account provisioning and access revocation."
          ]
        },
        {
          "title": "Network & Infrastructure Support",
          "items": [
            "Troubleshot LAN, Wi-Fi, internet connectivity, and network-related issues.",
            "Configured and maintained printers and other network-connected devices.",
            "Assisted with domain management, DNS records, and website connectivity.",
            "Monitored and supported VPS hosting environments and internal web-based services.",
            "Investigated system access issues and coordinated troubleshooting across infrastructure components."
          ]
        },
        {
          "title": "Business Application Support",
          "items": [
            "Provided technical support for Magento e-commerce and Odoo ERP systems.",
            "Investigated website functionality, product data, inventory synchronization, and configuration issues.",
            "Assisted with troubleshooting application errors and user access problems.",
            "Supported business workflows involving inventory, quotations, sales orders, and product availability.",
            "Coordinated with relevant teams to resolve system-related operational issues."
          ]
        },
        {
          "title": "IT Asset & Device Management",
          "items": [
            "Managed company IT equipment, including laptops, tablets, printers, and peripherals.",
            "Coordinated hardware allocation, repair requests, device returns, and replacement activities.",
            "Maintained IT asset records and supported employee equipment handovers.",
            "Assisted with hardware procurement, vendor coordination, and repair cost tracking.",
            "Supported employee onboarding by preparing and configuring IT equipment."
          ]
        },
        {
          "title": "IT Process Improvement & Technical Documentation",
          "items": [
            "Developed and maintained an internal IT ticketing and support workflow.",
            "Documented technical issues, troubleshooting procedures, and resolution steps.",
            "Created onboarding documentation and IT equipment checklists.",
            "Assisted with improving internal IT processes and standardizing support procedures.",
            "Coordinated with HR, Finance, Procurement, and other departments to resolve technical and operational requests."
          ]
        },
        {
          "title": "Biometrics & CCTV Installation",
          "items": [
            "Assisted with installing, configuring, and pilot testing biometric attendance devices across multiple locations.",
            "Supported technical coordination and planning for integration with the attendance system.",
            "Supported CCTV camera installation, setup, and troubleshooting."
          ]
        },
        {
          "title": "Website & Hosting Support",
          "items": [
            "Supported Magento storefront configuration and troubleshooting.",
            "Assisted with product display, stock status, lead-time information, and website content updates.",
            "Managed domain and DNS-related tasks through the hosting provider.",
            "Supported VPS renewal coordination and hosting-related administration.",
            "Assisted with troubleshooting integrations and internal web-based tools."
          ]
        },
        {
          "title": "Automation & Internal Tools",
          "items": [
            "Supported the development and maintenance of internal IT tools and automated workflows.",
            "Assisted with troubleshooting Python-based services and cloud-hosted applications.",
            "Worked with API integrations and AI-powered tools for internal business processes.",
            "Helped improve reporting workflows by consolidating information from business systems.",
            "Investigated data inconsistencies and application integration issues."
          ]
        }
      ],
      "tools": [
        "Windows",
        "Google Workspace",
        "DNS, SPF, DKIM & DMARC",
        "LAN & Wi-Fi",
        "Magento",
        "Odoo",
        "VPS hosting",
        "Python",
        "Spiceworks",
        "Biometric attendance",
        "CCTV"
      ]
    },
    "links": {
      "demo": "",
      "repo": "",
      "screenshots": ""
    }
  },
  {
    "id": "ecommerce-platform-management",
    "category": "experience",
    "title": "E-Commerce & Digital Platform Management",
    "status": "Work experience",
    "result": "Product catalogue, stock and SEO kept up to date on WordPress, WooCommerce and Magento",
    "summary": "Maintaining online product catalogues, product information, stock and content, and optimising product pages for search.",
    "tags": [
      "WordPress",
      "WooCommerce",
      "Magento",
      "Excel"
    ],
    "image": "",
    "caseStudy": {
      "context": "Part of my role at Besomi Electronics, Dubai.",
      "role": [
        "Uploading products and maintaining product content",
        "Keeping stock information up to date",
        "Optimising product pages for search (SEO)",
        "Maintaining e-commerce spreadsheets to support stock accuracy and order processing"
      ],
      "tools": [
        "WordPress",
        "WooCommerce",
        "Magento",
        "Excel"
      ]
    },
    "links": {
      "demo": "",
      "repo": "",
      "screenshots": ""
    }
  },
  {
    "id": "personal-portfolio",
    "category": "experience",
    "title": "Personal Portfolio & Web Development",
    "status": "Live",
    "result": "Responsive, accessible portfolio, built and live",
    "summary": "This site, designed for usability, accessibility and easy updates.",
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS"
    ],
    "image": "",
    "caseStudy": {
      "role": [
        "Content driven from a single set of config files, so projects and skills are easy to update",
        "Responsive layout for desktop, tablet and mobile",
        "Keyboard navigation, visible focus states and reduced-motion support"
      ],
      "tools": [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS"
      ]
    },
    "links": {
      "demo": "",
      "repo": "",
      "screenshots": ""
    }
  }
];

export const experience = [
  {
    "role": "IT, E-Commerce and Customer Support Specialist",
    "organisation": "Besomi Electronics LLC / Besomi Group",
    "location": "Dubai, UAE",
    "dates": "July 2023 – Present",
    "points": [
      "IT support for workplace hardware, software and equipment",
      "Product uploads, stock information and product SEO on the website",
      "E-commerce spreadsheets for stock accuracy and order processing",
      "Customer inquiries, order updates and follow-ups",
      "System implementations, including biometric attendance"
    ]
  }
];

export const education = [
  {
    "qualification": "Bachelor of Science in Creative Computing",
    "institution": "Bath Spa University",
    "location": "Ras Al Khaimah, UAE",
    "dates": "",
    "description": "Background in creative technology, computing, digital development, website design and application development."
  }
];

export const certifications = [
  {
    "title": "One Million Prompters",
    "issuer": "Dubai Future Foundation & Dubai Centre for Artificial Intelligence",
    "date": "",
    "type": "Certificate of completion",
    "topics": [
      "Prompt engineering",
      "AI systems"
    ],
    "image": "certificates/one-million-prompters.webp",
    "file": "certificates/one-million-prompters.pdf",
    "verifyUrl": ""
  },
  {
    "title": "Core 2: OS, Software, Security and Operational Procedures",
    "issuer": "IBM",
    "via": "Offered through Coursera",
    "date": "Aug 5, 2025",
    "type": "Course certificate",
    "topics": [
      "Operating systems",
      "Software",
      "Security",
      "Operational procedures"
    ],
    "image": "certificates/ibm-core-2-os-software-security.webp",
    "file": "certificates/ibm-core-2-os-software-security.pdf",
    "verifyUrl": "https://coursera.org/verify/EOHZ3ZCZ7V59"
  },
  {
    "title": "Core 1: Hardware and Network Troubleshooting",
    "issuer": "IBM",
    "via": "Offered through Coursera",
    "date": "Jun 26, 2025",
    "type": "Course certificate",
    "topics": [
      "Hardware",
      "Networking",
      "Troubleshooting"
    ],
    "image": "certificates/ibm-core-1-hardware-network-troubleshooting.webp",
    "file": "certificates/ibm-core-1-hardware-network-troubleshooting.pdf",
    "verifyUrl": "https://coursera.org/verify/XOYOY0HKSXYQ"
  }
];

// The toolkit (tools and their logos) is edited in src/site/Toolkit.tsx.

/**
 * MY EXPERIENCE: one monitor per area.
 * `projects` are project ids above; each gets a "Read the case study" link.
 * `link` is an optional jump to a section on the page, e.g. "#design".
 */
export const experienceAreas: {
  id: string;
  label: string;
  where: string;
  summary: string;
  /** A plain line, or a heading with a line under it and an optional piece on the Work wall to jump to. */
  points: (string | { title: string; text: string; to?: string })[];
  tools: string[];
  projects: string[];
  link?: { href: string; label: string };
}[] = [
  {
    id: "it-support",
    label: "IT Support",
    where: "Besomi Electronics, Dubai · July 2023 to now",
    summary:
      "Supporting employees, systems, networks and business applications, and keeping IT work organised and documented.",
    points: [
      "Technical support and troubleshooting for hardware, software and printers",
      "User accounts and access in Google Workspace",
      "Network, Wi-Fi and email domain (DNS, SPF, DKIM, DMARC) support",
      "Magento and Odoo application support",
      "IT asset and device management",
      "Biometric attendance and CCTV installation",
      "Website and hosting support",
    ],
    tools: ["Windows", "Google Workspace", "Spiceworks", "Odoo", "CCTV"],
    projects: ["it-support", "it-ticketing-system"],
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    where: "Besomi Electronics, Dubai · July 2023 to now",
    summary:
      "Running the online side of the business: product catalogues, stock, product content and orders.",
    points: [
      "Uploading products and maintaining product content",
      "Keeping stock information up to date",
      "Optimising product pages for search (SEO)",
      "Spreadsheets for stock accuracy and order processing",
      "Customer inquiries, order updates and follow-ups",
    ],
    tools: ["WordPress", "WooCommerce", "Magento", "Excel"],
    projects: ["ecommerce-platform-management", "order-tracking-system", "gmail-order-followup"],
  },
  {
    id: "ui-ux",
    label: "UI/UX Designer",
    where: "Websites and web apps",
    summary: "Designing interfaces that are clear, responsive and easy to use, for the websites and tools I build.",
    points: [
      "Designed and built Hourline, a time-tracking web app for remote teams",
      "Designed this portfolio: responsive on desktop, tablet and phone",
      "Keyboard navigation, visible focus states and reduced-motion support",
      "Turning business requirements into workflows and screens",
    ],
    tools: ["UI design", "UX design", "React", "TypeScript", "Next.js"],
    projects: ["hourline", "personal-portfolio"],
  },
  {
    id: "ai-solutions",
    label: "AI Solutions",
    where: "AI-assisted tools for everyday business work",
    summary:
      "Designing and building tools with AI that replace spreadsheets, scattered messages and repetitive work.",
    points: [
      "Hourline: agreed hours, tracked time and approved pay for remote teams",
      "Order Tracking System: one place to follow orders across five departments",
      "Gmail add-on that tracks order follow-ups and sends scheduled reminders",
      "Quotation Machine for procurement, built as part of a team",
      "Turning business requirements into workflows, screens and features",
    ],
    tools: ["Claude", "ChatGPT", "Gemini", "Google Apps Script", "Next.js", "Supabase"],
    projects: ["hourline", "order-tracking-system", "gmail-order-followup", "quotation-machine"],
  },
  {
    id: "graphic-design",
    label: "Graphic Design",
    where: "Print, packaging, motion and 3D",
    summary:
      "Event print, product packaging, logo animation and 3D, from A4 posters to a walk-in LED room.",
    points: [
      {
        title: "Print and events",
        text: "A tri-fold leaflet and a set of A4 posters for the Raspberry Pi Ultimate Lab.",
        to: "Raspberry Pi Ultimate Lab",
      },
      {
        title: "Packaging",
        text: "Four cover designs for BD Ultrasonic's solid-state battery.",
        to: "BD Ultrasonic Solid-State Battery",
      },
      {
        title: "Motion and logo animation",
        text: "A brand intro and a sand-formed logo reveal for JSS Media.",
        to: "JSS Media Intro",
      },
      {
        title: "3D and immersive",
        text: "A Chinese New Year flight simulation and a three-wall LED room for RC Corner.",
        to: "Celestial Flight",
      },
    ],
    tools: ["Print", "Packaging", "Motion graphics", "3D animation", "Three.js"],
    projects: [],
  },
];
