/* All copy and imagery in one place.

   SOURCE OF TRUTH
   Technology and Construction content — company facts, service names and
   descriptions, project names, stats, values, leadership and contact details —
   is verbatim from BNAB's live CMS at bnab-tech-website.vercel.app
   (/api/content/technology and /api/content/construction).

   Port Services has NO CMS record. It is carried over from the earlier
   prototype in this repo and is marked `fromCms: false` below. It needs
   confirming and, ideally, adding to the CMS so all three lines have one
   source.

   Photography is still freely licensed Wikimedia stand-ins, NOT BNAB's own
   work. `shot` is the brief for the photograph that replaces each one — kept
   for the shoot, deliberately not rendered. Some images repeat across
   projects; there are 12 stand-ins for 12 projects plus service cards. */

const img = (file, width) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    file.replace(/ /g, "_")
  )}?width=${width}`;

export const PHOTOS = {
  buildingSite: "A modern building under construction.jpg",
  concrete: "A construction site with concrete structures.jpg",
  road: "Construction of a road in Tamale Airport (Northern Ghana) 01.jpg",
  plastering: "A construction worker plastering a house 01.jpg",
  dataCentre: "BalticServers data center.jpg",
  laptop: "Business professional working on laptop in a bright office space.jpg",
  network:
    "North Central Telephone Cooperative Rural Broadband keeps TN and KY High-Speed - RUS (20180927-RD-LSC-0933).jpg",
  meeting: "HUB Ashdod accelerator meeting room at Kivunim Youth Centre.jpg",
  temaTerminal: "Containerterminal in Tema, Ghana.jpg",
  temaHarbour: "Industrial Hub of Tema Harbour.jpg",
  portCranes: "Container cranes at the Port of Oakland-.jpg",
  forklift: "Container loading with forklift at warehouse in Thailand.jpg",
};

export const photo = (key, width = 800) => img(PHOTOS[key], width);

/* ---------- company ---------- */

export const COMPANY = {
  legalName: "BNAB Ghana Ltd",
  founded: 2008,
  email: "info@bnabgh.com",
  phone: "+233 20 000 1117",
  addressLines: [
    "BNAB Ghana Ltd",
    "5 Nii Ashong Mlitse Avenue",
    "Adjiringanor - Accra",
    "Ghana - West Africa",
  ],
  hoursWeekday: "8:00 AM - 5:00 PM",
  hoursWeekend: "Closed",
};

/* ---------- about ---------- */

export const ABOUT = {
  title: "About BNAB",
  paragraphs: [
    "Founded in 2008, BNAB Ghana Ltd is a wholly Ghanaian-owned technology and construction firm defined by a culture of absolute ownership and professional discipline. We blend over 50 years of combined managerial expertise with a streamlined methodology to deliver excellence across diverse projects, including shopping malls and industrial complexes.",
    "Our success is built on accountability and shared responsibility. By fostering deep-rooted trust with our clients and partners, we ensure every project is executed with a strategic perspective that prioritizes safety, budget adherence, and on-time delivery. At BNAB, we don't just build structures; we orchestrate resilient solutions through a conscious commitment to superior quality and results.",
  ],
};

/* The CMS carries two conflicting sets: the construction hero claims
   500+ projects / 15+ years / 200+ team, while BOTH about sections agree on
   the figures below. Using the pair that agrees. Needs resolving at source. */
export const STATS = [
  { label: "Happy Clients", value: "290+" },
  { label: "Projects Completed", value: "300+" },
  { label: "Years Experience", value: "50+" },
  { label: "Success Rate", value: "100%" },
];

export const VALUES = [
  {
    icon: "Award",
    title: "Excellence",
    desc: "Committed to delivering superior quality in every project we undertake.",
  },
  {
    icon: "Shield",
    title: "Safety First",
    desc: "Maintaining the highest safety standards to protect our workers and clients.",
  },
  {
    icon: "Clock",
    title: "On-Time Delivery",
    desc: "Meeting deadlines without compromising on quality or safety standards.",
  },
  {
    icon: "Users",
    title: "Expert Team",
    desc: "Skilled professionals with decades of combined construction experience.",
  },
];

/* Names in the CMS are placeholders — Jane Doe, John Smith, Alice Johnson.
   Rendered because the section is real, but these must be replaced before
   this goes anywhere public. */
export const LEADERS = [
  {
    name: "Jane Doe",
    position: "Chief Executive Officer",
    bio: "Jane is an experienced technology executive with 15+ years leading product and engineering teams. She focuses on strategic growth and fostering innovation across the company.",
    placeholder: true,
  },
  {
    name: "Alice Johnson",
    position: "Chief Operating Officer",
    bio: "Alice oversees operations and client delivery, ensuring projects are executed with excellence and on schedule.",
    placeholder: true,
  },
  {
    name: "John Smith",
    position: "Chief Technology Officer",
    bio: "John is a systems architect and engineering leader with deep expertise in scalable distributed systems and AI-driven products.",
    placeholder: true,
  },
];

/* ---------- service lines ---------- */

export const LINES = [
  {
    label: "Technology",
    slug: "technology",
    fromCms: true,
    tagline: "Building the Future",
    detail: "Innovative Technology Solutions",
    photo: "laptop",
    lead: {
      title: "Custom Software Development",
      sub: "Tailored to your business requirements",
      photo: "laptop",
      shot: {
        title: "BNAB developers in the real office — not stock.",
        body: "4:5 crop, natural window light, muted neutrals. Candid beats posed.",
        ref: "Shot list ref #10",
      },
    },
    services: [
      {
        icon: "Code",
        title: "Custom Software Development",
        desc: "Tailored software solutions built to meet your specific business requirements and scale with your growth.",
      },
      {
        icon: "Globe",
        title: "Web Development",
        desc: "Modern, responsive web applications using cutting-edge technologies and best practices.",
      },
      {
        icon: "Smartphone",
        title: "Mobile App Development",
        desc: "Native and cross-platform mobile applications that deliver exceptional user experiences across all devices.",
      },
      {
        icon: "Cloud",
        title: "Cloud Solutions",
        desc: "Scalable cloud infrastructure and migration services to optimize your operations and reduce costs.",
      },
      {
        icon: "Shield",
        title: "Cybersecurity",
        desc: "Comprehensive security solutions to protect your digital assets and ensure compliance.",
      },
      {
        icon: "Database",
        title: "Data Analytics",
        desc: "Transform your data into actionable insights with advanced analytics and business intelligence solutions.",
      },
      {
        icon: "Cpu",
        title: "AI & Machine Learning",
        desc: "Intelligent automation and AI-powered solutions to drive innovation and efficiency.",
      },
      {
        icon: "Zap",
        title: "Tech Consulting",
        desc: "Strategic technology consulting to help you make informed decisions and stay ahead of the curve.",
      },
    ],
  },
  {
    label: "Construction",
    slug: "construction",
    fromCms: true,
    tagline: "Building Tomorrow's Infrastructure",
    detail: "Premier Construction Services",
    photo: "buildingSite",
    /* The CMS `aboutDescription`, which exists only on this line. It belongs
       on a Construction page, not in the company About — it is
       construction-only and its "over 15 years" contradicts both the "over 50
       years of combined managerial expertise" in ABOUT and the 50+ stat.
       Unrendered until that page exists. */
    intro:
      "With over 15 years of experience in the construction industry, BNAB has established itself as a trusted partner for projects ranging from residential developments to large-scale commercial complexes.",
    lead: {
      title: "Commercial Buildings",
      sub: "Office complexes and business centres",
      photo: "buildingSite",
      shot: {
        title: "An actual BNAB commercial site, mid-build.",
        body: "4:3 crop, golden-hour or overcast, real safety gear, muted tones.",
        ref: "Shot list ref #16",
      },
    },
    services: [
      {
        icon: "Building",
        title: "Commercial Buildings",
        desc: "Office complexes, corporate headquarters, and business centers designed for modern enterprises.",
      },
      {
        icon: "Home",
        title: "Residential Projects",
        desc: "Luxury homes, apartment complexes, and residential communities built to the highest standards.",
      },
      {
        icon: "Factory",
        title: "Industrial Facilities",
        desc: "Manufacturing plants, warehouses, and industrial complexes for operational efficiency.",
      },
      {
        icon: "Warehouse",
        title: "Infrastructure",
        desc: "Roads, bridges, and public infrastructure projects that connect communities.",
      },
      {
        icon: "Store",
        title: "Retail & Shopping",
        desc: "Shopping malls, retail stores, and commercial spaces that drive business success.",
      },
      {
        icon: "Utensils",
        title: "Hospitality",
        desc: "Restaurants, hotels, and entertainment venues that create memorable experiences.",
      },
    ],
  },
  {
    /* Not in the CMS — carried over from the earlier prototype in this repo.
       Copy is directional and needs confirming with BNAB. */
    label: "Port Services",
    slug: "port-services",
    fromCms: false,
    tagline: "Keeping Tema Port moving",
    detail: "Stevedoring, haulage and manpower",
    photo: "temaTerminal",
    lead: {
      title: "Manpower & offloading",
      sub: "Vessel-side crews, every shift",
      photo: "temaTerminal",
      shot: {
        title: "BNAB's actual crew at Tema Port during an offloading operation.",
        body: "4:3 crop, overcast diffused light, muted blue-grey tones. Highest-credibility shot on the whole site.",
        ref: "Shot list ref #21",
      },
    },
    services: [
      {
        icon: "Anchor",
        title: "Stevedoring & Offloading",
        desc: "Vessel-side crews working container, bulk and break-bulk at Tema Port around the clock.",
      },
      {
        icon: "Truck",
        title: "Haulage & Warehousing",
        desc: "Bonded and general storage, plus onward haulage from quay to door.",
      },
      {
        icon: "HardHat",
        title: "Terminal Manpower",
        desc: "Trained, certified crews supplied by the shift or by the contract.",
      },
    ],
  },
];

/* ---------- routing ---------- */

export const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const lineBySlug = (slug) => LINES.find((line) => line.slug === slug);

export const projectsForLine = (label) =>
  PROJECTS.filter((project) => project.line === label);

/* ---------- header ---------- */

export const NAV_PRIMARY = LINES.map((line) => ({
  label: line.label,
  href: `/${line.slug}`,
  links: line.services.map((service) => ({
    label: service.title,
    href: `/${line.slug}#${slugify(service.title)}`,
  })),
}));

export const NAV_SECONDARY = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* ---------- hero ---------- */

export const SLIDES = LINES.map((line) => ({
  name: line.label,
  tagline: line.tagline,
  detail: line.detail,
  photo: line.photo,
  href: `/${line.slug}`,
}));

/* ---------- projects ----------

   All 12 works from the CMS.

   NOTE: the IoT record has test data spliced into it at source —
     title       "IoT Monitoring PlatforNew Test Projectm"
     description "...and prediThis is a new test project description.ctive..."
     category    "IoT SolutionsTest Category"
   The inserted substrings are removed here, which restores the text
   unambiguously. It still needs fixing in the CMS. */

export const PROJECTS = [
  {
    title: "Metropolitan Tower",
    category: "Commercial Skyscraper",
    year: "2023",
    location: "Downtown District",
    desc: "45-story mixed-use tower featuring office spaces, retail, and luxury residences.",
    line: "Construction",
    photo: "buildingSite",
  },
  {
    title: "Grand Shopping Plaza",
    category: "Retail Complex",
    year: "2023",
    location: "City Center",
    desc: "Large-scale shopping center with 200+ stores, restaurants, and entertainment facilities.",
    line: "Construction",
    photo: "concrete",
  },
  {
    title: "Luxury Residences",
    category: "Residential Complex",
    year: "2022",
    location: "Hillside District",
    desc: "Premium residential development with 150 luxury apartments and amenities.",
    line: "Construction",
    photo: "plastering",
  },
  {
    title: "Tech Campus",
    category: "Corporate Headquarters",
    year: "2022",
    location: "Innovation Park",
    desc: "State-of-the-art corporate campus with sustainable design and modern facilities.",
    line: "Construction",
    photo: "meeting",
  },
  {
    title: "Industrial Complex",
    category: "Manufacturing",
    year: "2021",
    location: "Industrial Zone",
    desc: "Advanced manufacturing facility with automated systems and sustainable features.",
    line: "Construction",
    photo: "forklift",
  },
  {
    title: "Riverside Restaurant",
    category: "Hospitality",
    year: "2021",
    location: "Waterfront",
    desc: "Upscale dining establishment with panoramic views and contemporary architecture.",
    line: "Construction",
    photo: "road",
  },
  {
    title: "AI-Powered CRM",
    category: "AI & ML",
    year: "",
    location: "",
    desc: "Customer relationship management system with AI-driven insights and automated workflow optimization.",
    line: "Technology",
    photo: "dataCentre",
  },
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    year: "",
    location: "",
    desc: "A comprehensive e-commerce solution with advanced analytics, inventory management, and multi-vendor support.",
    line: "Technology",
    photo: "laptop",
  },
  {
    title: "Healthcare Management System",
    category: "Custom Software",
    year: "",
    location: "",
    desc: "HIPAA-compliant healthcare platform for patient management, appointment scheduling, and telemedicine.",
    line: "Technology",
    photo: "network",
  },
  {
    title: "Financial Analytics Dashboard",
    category: "Data Analytics",
    year: "",
    location: "",
    desc: "Real-time financial data visualization and analytics platform for investment firms and banks.",
    line: "Technology",
    photo: "temaHarbour",
  },
  {
    title: "Mobile Banking App",
    category: "Mobile Development",
    year: "",
    location: "",
    desc: "Secure mobile banking application with biometric authentication and real-time transaction monitoring.",
    line: "Technology",
    photo: "portCranes",
  },
  {
    title: "IoT Monitoring Platform",
    category: "IoT Solutions",
    year: "",
    location: "",
    desc: "Industrial IoT platform for real-time monitoring and predictive maintenance of manufacturing equipment.",
    line: "Technology",
    photo: "temaTerminal",
  },
];

/* ---------- contact ---------- */

export const CONTACT_INTRO = {
  title: "Let's Start Your Project",
  desc: "Ready to transform your ideas into reality? Get in touch with our team and let's discuss how we can help your business grow.",
};

export const CONTACT = [
  { icon: "mail", title: "Email us", desc: COMPANY.email },
  { icon: "phone", title: "Call us", desc: COMPANY.phone },
  { icon: "pin", title: "Visit us", desc: "Adjiringanor, Accra" },
  {
    icon: "clock",
    title: "Office hours",
    desc: `Mon-Fri, ${COMPANY.hoursWeekday}`,
  },
];

/* ---------- footer ---------- */

export const FOOTER_COLUMNS = [
  ...LINES.map((line) => ({
    title: line.label,
    links: line.services.slice(0, 5).map((service) => ({
      label: service.title,
      href: `/${line.slug}#${slugify(service.title)}`,
    })),
  })),
  {
    title: "Company",
    links: [
      { label: "About BNAB", href: "/about" },
      { label: "Projects", href: "/projects" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
