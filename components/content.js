/* All copy and imagery in one place.

   SOURCE OF TRUTH
   Technology and Construction content — company facts, service names, project
   names, stats, values, leadership and contact details — comes from BNAB's
   live CMS at bnab-tech-website.vercel.app (/api/content/technology and
   /api/content/construction).

   Facts are unchanged. The prose is NOT verbatim: the CMS descriptions were
   generic marketing filler ("cutting-edge", "state-of-the-art", "transform
   your ideas into reality", a purpose clause bolted onto every construction
   service) and have been rewritten plain, in the register of the Port
   Services copy. No claim was added that the CMS did not already make. The
   CMS still holds the old wording and should be updated to match.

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
  phones: ["+233 24 111 1122", "+233 24 222 2231"],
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
    "BNAB Ghana Ltd has been wholly Ghanaian-owned since 2008, working across technology and construction. Our managers bring more than 50 years of combined experience, on work ranging from shopping malls to industrial complexes.",
    "One team stays accountable for a project from the first drawing to handover. That is how the work comes in safely, on budget, and on the date we agreed.",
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
    title: "Quality",
    desc: "Work checked stage by stage, so defects are found before handover rather than after.",
  },
  {
    icon: "Shield",
    title: "Safety First",
    desc: "Site rules, proper gear and daily briefings, for our crews and everyone else on site.",
  },
  {
    icon: "Clock",
    title: "On-Time Delivery",
    desc: "Programmes we can hold to, and early notice to you if a date has to move.",
  },
  {
    icon: "Users",
    title: "Experienced Team",
    desc: "Supervisors, engineers and tradesmen who have run this type of work before.",
  },
];

/* Names in the CMS are placeholders — Jane Doe, John Smith, Alice Johnson.
   Rendered because the section is real, but these must be replaced before
   this goes anywhere public. */
export const LEADERS = [
  {
    name: "Jane Doe",
    position: "Chief Executive Officer",
    bio: "Fifteen years leading product and engineering teams. Sets the direction of the business and where it invests.",
    placeholder: true,
  },
  {
    name: "Alice Johnson",
    position: "Chief Operating Officer",
    bio: "Runs operations and client delivery, from programme through to handover.",
    placeholder: true,
  },
  {
    name: "John Smith",
    position: "Chief Technology Officer",
    bio: "Systems architect. Leads the engineering side of BNAB's software work.",
    placeholder: true,
  },
];

/* ---------- service lines ---------- */

export const LINES = [
  {
    label: "Technology",
    slug: "technology",
    fromCms: true,
    tagline: "Software that fits the business",
    detail: "Custom systems, web, mobile and cloud",
    photo: "laptop",
    lead: {
      title: "Custom Software Development",
      sub: "Built around how the business already works",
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
        desc: "Systems built around how a business already works, and sized to grow with it.",
      },
      {
        icon: "Globe",
        title: "Web Development",
        desc: "Websites and web applications that hold up on any screen and on a slow connection.",
      },
      {
        icon: "Smartphone",
        title: "Mobile App Development",
        desc: "Android and iOS apps, native or from one shared codebase where that makes sense.",
      },
      {
        icon: "Cloud",
        title: "Cloud Solutions",
        desc: "Migration onto cloud infrastructure, and the running of it afterwards.",
      },
      {
        icon: "Shield",
        title: "Cybersecurity",
        desc: "Assessments, hardening and monitoring, plus the evidence auditors ask for.",
      },
      {
        icon: "Database",
        title: "Data Analytics",
        desc: "Reporting and dashboards built on the data a business already collects.",
      },
      {
        icon: "Cpu",
        title: "AI & Machine Learning",
        desc: "Automation of repetitive work, where a model does the job better than a fixed rule.",
      },
      {
        icon: "Zap",
        title: "Tech Consulting",
        desc: "A second opinion on what to build, what to buy and what to leave alone.",
      },
    ],
  },
  {
    label: "Construction",
    slug: "construction",
    fromCms: true,
    tagline: "Building across Ghana since 2008",
    detail: "Commercial, residential, industrial and civil",
    photo: "buildingSite",
    /* The CMS `aboutDescription`, which exists only on this line. It belongs
       on a Construction page, not in the company About, and LinePage renders
       it there. Its "over 15 years" read oddly beside the "over 50 years of
       combined managerial expertise" in ABOUT and the 50+ stat — different
       measures, same site — so it now dates from the founding year instead. */
    intro:
      "Construction work since 2008, from single residential units to large commercial complexes.",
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
        desc: "Office complexes, corporate headquarters and business centres, shell and core through to fit-out.",
      },
      {
        icon: "Home",
        title: "Residential Projects",
        desc: "Houses, apartment blocks and residential estates, single units through to phased developments.",
      },
      {
        icon: "Factory",
        title: "Industrial Facilities",
        desc: "Manufacturing plants, warehouses and industrial complexes.",
      },
      {
        icon: "Warehouse",
        title: "Infrastructure",
        desc: "Roads, bridges and public works.",
      },
      {
        icon: "Store",
        title: "Retail & Shopping",
        desc: "Shopping malls, retail units and commercial fit-out.",
      },
      {
        icon: "Utensils",
        title: "Hospitality",
        desc: "Hotels, restaurants and entertainment venues.",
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
    desc: "45 storeys of office, retail and residential space.",
    line: "Construction",
    photo: "buildingSite",
  },
  {
    title: "Grand Shopping Plaza",
    category: "Retail Complex",
    year: "2023",
    location: "City Center",
    desc: "Shopping centre with over 200 units, restaurants and entertainment space.",
    line: "Construction",
    photo: "concrete",
  },
  {
    title: "Luxury Residences",
    category: "Residential Complex",
    year: "2022",
    location: "Hillside District",
    desc: "150 apartments with shared amenities.",
    line: "Construction",
    photo: "plastering",
  },
  {
    title: "Tech Campus",
    category: "Corporate Headquarters",
    year: "2022",
    location: "Innovation Park",
    desc: "Corporate campus built to a sustainable design brief.",
    line: "Construction",
    photo: "meeting",
  },
  {
    title: "Industrial Complex",
    category: "Manufacturing",
    year: "2021",
    location: "Industrial Zone",
    desc: "Manufacturing facility with automated systems.",
    line: "Construction",
    photo: "forklift",
  },
  {
    title: "Riverside Restaurant",
    category: "Hospitality",
    year: "2021",
    location: "Waterfront",
    desc: "Waterfront restaurant with river views.",
    line: "Construction",
    photo: "road",
  },
  {
    title: "AI-Powered CRM",
    category: "AI & ML",
    year: "",
    location: "",
    desc: "Customer relationship system with automated workflows and model-driven scoring.",
    line: "Technology",
    photo: "dataCentre",
  },
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    year: "",
    location: "",
    desc: "Multi-vendor storefront with inventory management and sales reporting.",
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
    desc: "Financial data visualisation for investment firms and banks.",
    line: "Technology",
    photo: "temaHarbour",
  },
  {
    title: "Mobile Banking App",
    category: "Mobile Development",
    year: "",
    location: "",
    desc: "Mobile banking app with biometric sign-in and transaction monitoring.",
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
  title: "Start a project",
  desc: "Tell us what you need and who to call back. We answer during office hours, Monday to Friday.",
};

export const CONTACT = [
  { icon: "mail", title: "Email us", desc: COMPANY.email },
  { icon: "phone", title: "Call us", desc: COMPANY.phones.join(" · ") },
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
