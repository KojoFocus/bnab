/* All copy and imagery in one place.

   SOURCE OF TRUTH
   The BNAB company brochure, December 2026. Services, projects, clients,
   leadership, figures and departmental emails all come from it. The wording
   here is plainer than the brochure's, but no claim goes further than it does.

   Not in the brochure: the Adjiringanor street address, which BNAB supplied
   in December 2026, and the office hours and the +233 24 222 2231 number,
   carried over from earlier versions of this site.

   BNAB's handwritten notes on the site, also December 2026, overrule or add
   to the brochure on: the $100M+ figure, the phone order, Odawna coming after
   the finished work, the IT and telecom name for the technology line, cell
   sites, and CRM and ERP software. BNAB confirmed it does every part of the
   cell site and software work: building, supplying, installing, setting up
   and maintaining.

   The old CMS (bnab-tech-website.vercel.app) is no longer a source. Its
   leaders, projects and client figures were filler. Don't copy from it. */

/* ---------- photography ----------

   Everything in public/photos is BNAB's own, lifted from the brochure PDF at
   about 720px wide (the Odawna visuals are nearer 450px). Swap in the original
   files under the same names when they turn up.

   `focus` is the CSS object-position: most of the site photos are portrait, so
   a centred crop would lose the subject.

   The `stock-` images are NOT BNAB's work. The brochure has no telecom,
   office or port photography, so these come from Wikimedia Commons under the
   licences in PHOTO_CREDITS, which /privacy shows; the CC ones require that
   credit. Their alt is empty so nothing presents them as BNAB's. `shot` is
   the brief for the photograph that replaces each one; when it does, drop the
   credit too. */

export const PHOTOS = {
  swedruJunction: {
    src: "/photos/swedru-patched-junction.jpg",
    alt: "Freshly patched potholes on a busy street in Swedru",
    focus: "50% 70%",
  },
  swedruAsphalt: {
    src: "/photos/swedru-fresh-asphalt.jpg",
    alt: "New asphalt laid along a roadside in Swedru",
    focus: "50% 25%",
  },
  swedruCrew: {
    src: "/photos/swedru-crew.jpg",
    alt: "BNAB road crew compacting a pothole repair in Swedru",
    focus: "50% 55%",
  },
  swedruRoadside: {
    src: "/photos/swedru-roadside.jpg",
    alt: "A resurfaced strip of road marked off with traffic cones",
    focus: "50% 45%",
  },
  trunkLoader: {
    src: "/photos/trunk-road-loader.jpg",
    alt: "Wheel loader moving road aggregate",
    focus: "50% 35%",
  },
  trunkGrader: {
    src: "/photos/trunk-road-grader.jpg",
    alt: "Motor grader levelling a laterite road",
    focus: "50% 22%",
  },
  trunkTipper: {
    src: "/photos/trunk-road-tipper.jpg",
    alt: "Tipper truck and crew surfacing a trunk road",
    focus: "50% 18%",
  },
  trunkBitumen: {
    src: "/photos/trunk-road-bitumen.jpg",
    alt: "Tanker and tipper truck on a newly surfaced trunk road",
    focus: "50% 35%",
  },
  housingRoad: {
    src: "/photos/housing-access-road.jpg",
    alt: "Access road through a residential estate",
  },
  housingWall: {
    src: "/photos/housing-boundary-wall.jpg",
    alt: "Boundary wall and paved walkway on a housing estate",
  },
  housingGate: {
    src: "/photos/housing-gatehouse.jpg",
    alt: "House with a gated entrance",
    focus: "50% 75%",
  },
  housingStreet: {
    src: "/photos/housing-estate-street.jpg",
    alt: "Street of two-storey houses on an estate",
    focus: "50% 60%",
  },
  odawnaFrontage: {
    src: "/photos/odawna-visual-frontage.jpg",
    alt: "Design visual of the new Odawna Market frontage",
  },
  odawnaInterior: {
    src: "/photos/odawna-visual-interior.jpg",
    alt: "Design visual of the market hall interior",
  },
  odawnaOverview: {
    src: "/photos/odawna-visual-overview.jpg",
    alt: "Design visual of the whole Odawna site",
  },
  odawnaAerialCircle: {
    src: "/photos/odawna-aerial-circle.jpg",
    alt: "Aerial photograph of Odawna, Accra",
  },

  cellSite: {
    src: "/photos/stock-cell-site.jpg",
    alt: "",
    focus: "55% 40%",
    shot: "A cell site BNAB built or maintains, mast and antennas in frame, ideally with a BNAB engineer at work. Subject in the right third.",
  },
  office: {
    src: "/photos/stock-office-meeting.jpg",
    alt: "",
    focus: "75% 75%",
    shot: "BNAB's own team round a table at the Adjiringanor office, mid-meeting. Subject in the right third, window light.",
  },
  portTerminal: {
    src: "/photos/stock-container-terminal.jpg",
    alt: "",
    shot: "BNAB's own dock crew at work. Subject in the right third, overcast light, safety gear on.",
  },
  /* The four Port Services tiles, all from one shoot so they sit together. */
  portDockCrew: {
    src: "/photos/stock-port-dock-crew.jpg",
    alt: "",
    shot: "A BNAB dock crew on the quay, in safety gear.",
  },
  portCargo: {
    src: "/photos/stock-port-cargo.jpg",
    alt: "",
    shot: "A BNAB crew handling cargo alongside a ship.",
  },
  portSupervisors: {
    src: "/photos/stock-port-supervisors.jpg",
    alt: "",
    shot: "A BNAB supervisor going over the plan with a crew.",
  },
  portYard: {
    src: "/photos/stock-port-yard.jpg",
    alt: "",
    shot: "A BNAB crew in full safety gear at work on the terminal.",
  },
};

const CC_BY_2 = { name: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0" };
const CC_BY_SA_3 = { name: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0" };
const CC_BY_SA_4 = { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" };
/* Public domain needs no credit, but the Kenyan ministry asks for one. */
const PUBLIC_DOMAIN = { name: "public domain" };
const MEAACT = "MEAACT photo / Stuart Price";
const mombasa = (n) => ({
  title: `Mombasa Port, 31 July 2015 (${n})`,
  author: MEAACT,
  source: `https://commons.wikimedia.org/wiki/File:2015_07_31_Mombasa_Port_JPEG_RESIZED_${n}.jpg`,
  license: PUBLIC_DOMAIN,
});

export const PHOTO_CREDITS = [
  {
    title: "10 Technological Advantages of Masts for a Nation",
    author: "Director Mtonga Kenya",
    source:
      "https://commons.wikimedia.org/wiki/File:10_Technological_Advantages_of_Masts_for_a_Nation.jpg",
    license: CC_BY_SA_4,
  },
  {
    title: "Wocintech (microsoft) - 241",
    author: "WOCinTech Chat",
    source:
      "https://commons.wikimedia.org/wiki/File:Wocintech_(microsoft)_-_241_(25392499753).jpg",
    license: CC_BY_2,
  },
  {
    title: "Containerterminal in Tema, Ghana",
    author: "SteKrueBe",
    source:
      "https://commons.wikimedia.org/wiki/File:Containerterminal_in_Tema,_Ghana.jpg",
    license: CC_BY_SA_3,
  },
  mombasa("0019"),
  mombasa("0020"),
  mombasa("0030"),
  mombasa("0036"),
];

/* Spread onto an <img>. Pass alt="" after it where the photo is decorative. */
export const photo = (key) => {
  const { src, alt, focus } = PHOTOS[key];
  return { src, alt, style: focus ? { objectPosition: focus } : undefined };
};

/* ---------- company ---------- */

export const COMPANY = {
  legalName: "BNAB Ghana Ltd",
  founded: 2008,
  email: "info@bnabgh.com",
  salesEmail: "sales@bnabgh.com",
  /* In BNAB's order. The first is the one shown where there is room for only
     one, such as the footer; the office landline goes last. */
  phones: ["+233 24 111 1122", "+233 24 222 2231", "+233 30 250 7641"],
  addressLines: [
    "BNAB Ghana Ltd",
    "26 Nii Ashong Mlitse Avenue",
    "Adjiringanor - Accra",
    "Ghana - West Africa",
  ],
  postalLines: ["P. O. Box KA 30661", "Kotoka International Airport", "Accra, Ghana"],
  hoursWeekday: "8:00 AM - 5:00 PM",
  hoursWeekend: "Closed",
};

/* BNAB's accounts haven't been supplied, so the footer shows no social icons.
   Add entries as { label, href }, where label is LinkedIn, Facebook, Instagram
   or X, and the matching icons appear. */
export const SOCIAL = [];

/* ---------- about ---------- */

/* The homepage shows the first paragraph, /about shows both. */
export const ABOUT = {
  title: "About BNAB",
  paragraphs: [
    "BNAB is a privately owned Ghanaian company that has been in construction since 2008. We build and repair roads, put up and renovate buildings, develop markets, and look after them once they are in use. We also provide IT and telecom services, port labour, training and project management.",
    "Our crews stay on site while the work is running, so routine jobs get done on time and urgent ones are dealt with quickly. Ultimately, we believe that people do business with people, and we try to be clear with ours from the first phone call to the day we hand over.",
  ],
};

export const STATS = [
  { label: "Year we started", value: String(COMPANY.founded) },
  { label: "Value of completed projects", value: "$100M+" },
  { label: "Years of combined leadership experience", value: "100+" },
];

export const DIRECTION = [
  {
    title: "Our mission",
    desc: "To build lasting relationships with our clients and partners by being open and reliable, and to build infrastructure good enough to help communities and their economies grow.",
  },
  {
    title: "Our vision",
    desc: "To be West Africa's leading construction and infrastructure company, known for new ideas, high standards and sustainable work that leaves communities better off.",
  },
];

export const VALUES = [
  {
    title: "Commitment",
    desc: "We answer when you call and work to the deadline we agreed.",
  },
  {
    title: "Quality",
    desc: "Pothole or highway, the work is held to the same standard.",
  },
  {
    title: "Integrity",
    desc: "We are honest with clients, including when the news is not good.",
  },
  {
    title: "Adaptability",
    desc: "No two sites are the same, so we change how we work to suit.",
  },
];

/* ---------- leadership ----------

   In the order of the brochure's Senior Management page, read across: CEO,
   COO, CFO, supply chain, investment. The facts are from there too. It gives no
   pronoun for Mike Owusu, so that bio doesn't use one. */
export const LEADERS = [
  {
    name: "Kwadwo Adjei-Barwuah",
    position: "Chief Executive Officer",
    bio: "Kwadwo has spent more than 31 years in telecommunications and infrastructure, at British Telecom, MTN, Vodafone and Modern Construction Company. That gave him a thorough grounding in civil engineering and large projects. BNAB's growth, and its reputation for delivering well, owe a great deal to his leadership.",
  },
  {
    name: "George Ofori",
    position: "Chief Operations Officer",
    bio: "George has 31 years of experience in IT and telecommunications, running operations across East and West Africa and the Middle East. He has worked for Zain, TIGO and Vodafone.",
  },
  {
    name: "Kingsley Aduah",
    position: "Chief Financial Officer",
    bio: "Kingsley is a Chartered Accountant with more than 26 years of multinational experience. He connects finance to operations, and has restructured businesses, worked with start-ups and managed finances in some of Africa's harder markets.",
  },
  {
    name: "Mike Owusu",
    position: "Director of Supply Chain Management",
    bio: "Mike has led supply chains for more than 16 years in energy, telecommunications, agribusiness and finance. Mike holds an MBA from Purdue University and is a professional member of the Chartered Institute of Procurement & Supply (CIPS).",
  },
  {
    name: "Kwame Okyere Prempeh Forson",
    position: "Investment and Strategy",
    bio: "Kwame has more than 20 years of experience in construction, pharmaceuticals, banking and education, including work with Bellway Homes, Novartis Pharma and HSBC Bank. He works on strategy, partnerships and new business.",
  },
];

/* ---------- service lines ----------

   Four entries a line, so each page is one row. Merge into an existing entry
   before adding a fifth. */

export const LINES = [
  {
    label: "Construction",
    slug: "construction",
    tagline: "Roads, buildings and markets",
    detail: "Design, construction, repair and upkeep, in Ghana and West Africa",
    photo: "trunkTipper",
    intro:
      "We have been building since 2008, for government agencies, private clients and international organisations.",
    cta: "Planning a road or a building?",
    services: [
      {
        title: "Roads",
        desc: "Survey and design, earthworks, asphalt and concrete, resurfacing, drainage, bridges, signs and street lights.",
      },
      {
        title: "Buildings",
        desc: "New homes, offices, shops, schools and hospitals, and the repair and renovation of existing ones.",
      },
      {
        title: "Markets",
        desc: "Stalls and sheds, sanitation, access roads and walkways, whether new or renovated.",
      },
      {
        title: "Maintenance",
        desc: "Planned and corrective maintenance, facility management and upkeep of infrastructure.",
      },
    ],
  },
  {
    label: "Technology",
    slug: "technology",
    tagline: "IT and telecom services",
    detail: "Cell sites, networks, software, support and advice",
    photo: "cellSite",
    intro:
      "Much of our leadership came from telecoms, at British Telecom, MTN, Vodafone, Zain and TIGO. That is the experience behind our IT and telecom work.",
    cta: "Need a cell site, a network or software?",
    services: [
      {
        title: "Cell sites and networks",
        desc: "Cell sites and IT networks, built, equipped, installed and maintained.",
      },
      {
        title: "Software",
        desc: "CRM, ERP and other business software, built or supplied, set up and supported.",
      },
      {
        title: "Support",
        desc: "Help with hardware and software when something stops working.",
      },
      {
        title: "Advice",
        desc: "Which technology suits the job, and how to make separate systems work together.",
      },
    ],
  },
  {
    label: "Port Services",
    slug: "port-services",
    tagline: "Dock labour and cargo support",
    detail: "Crews, supervision and safety support for port operations",
    photo: "portTerminal",
    intro:
      "We supply labour and cargo support to port operators under contract, within a scope agreed with each client.",
    cta: "Need a crew at the port?",
    services: [
      {
        title: "Dock labour",
        desc: "Dock workers, supplied and deployed where the operation needs them.",
        photo: "portDockCrew",
      },
      {
        title: "Cargo handling",
        desc: "Crews to help handle cargo and support related port operations.",
        photo: "portCargo",
      },
      {
        title: "Supervision",
        desc: "Coordination, supervision and attendance for the whole crew.",
        photo: "portSupervisors",
      },
      {
        title: "Safety",
        desc: "Support with health and safety, and with meeting port requirements.",
        photo: "portYard",
      },
    ],
  },
  {
    label: "Consulting",
    slug: "consulting",
    tagline: "Project management and training",
    detail: "For construction and technology projects",
    photo: "office",
    intro:
      "We help clients plan and run construction and technology projects, and we train the people who work on them.",
    cta: "Want help running a project?",
    services: [
      {
        title: "Training",
        desc: "Project planning, site management, road building, renovation, equipment handling and safety.",
      },
      {
        title: "Project controls",
        desc: "Schedule, budget and changes in scope, tracked through every phase.",
      },
      {
        title: "Reporting",
        desc: "Web-based reports and live project data, so you can see where the work stands.",
      },
      {
        title: "Safety and quality",
        desc: "Checks that run from design through to the work on site.",
      },
    ],
  },
];

export const lineBySlug = (slug) => LINES.find((line) => line.slug === slug);

/* ---------- navigation ---------- */

export const NAV_SERVICES = LINES.map((line) => ({
  label: line.label,
  href: `/${line.slug}`,
}));

export const NAV_COMPANY = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* ---------- projects ----------

   The brochure gives no dates or contract values, so none are shown. It marks
   the four CONTRACTS as completed; the rest it lists without a status. Place
   names are as printed; BNAB confirmed Mamford and Agona Abrema in December
   2026.

   PROJECTS is work done; the homepage shows the first three. BNAB wants
   Odawna after the finished work, under "Upcoming projects", so it is kept
   apart in ODAWNA and shown last on /projects. */

export const PROJECTS = [
  {
    title: "Swedru Pothole Patching",
    client: "Department of Urban Roads",
    desc: "Repairs on busy streets, done with traffic still moving around the crews.",
    photos: ["swedruCrew", "swedruJunction", "swedruAsphalt", "swedruRoadside"],
  },
  {
    title: "Routine Trunk Road Maintenance",
    client: "Ministry of Roads and Highways",
    desc: "Grading, surfacing and upkeep on the Ankamu and Apam town roads.",
    photos: ["trunkGrader", "trunkTipper", "trunkLoader", "trunkBitumen"],
  },
  {
    title: "Private Housing Developments",
    client: "Private clients",
    desc: "Residential estates and the access roads that serve them.",
    photos: ["housingStreet", "housingRoad", "housingWall", "housingGate"],
  },
];

export const CONTRACTS = [
  {
    client: "Ghana Highway Authority",
    location: "Ankamu, Mamford, Hweda",
    scope: "Highway construction and rehabilitation",
  },
  {
    client: "Department of Feeder Roads",
    location: "Effutu, Agona Abrema",
    scope: "Rural road development and improvement",
  },
  {
    client: "Department of Urban Roads",
    location: "Swedru, Winneba",
    scope: "Urban road network development",
  },
  {
    client: "Department of Urban Roads",
    location: "Mankessim",
    scope: "Municipal road improvement",
  },
];

export const ODAWNA = {
  title: "Odawna Market Regeneration",
  client: "Accra",
  paragraphs: [
    "Odawna Market is near Kwame Nkrumah Circle in Accra. BNAB is working on its regeneration through a public-private partnership, with the Korle Klottey Municipal Assembly as the main partner. Final approval and signing took a few years of work with the Assembly, the Regional Coordinating Council, the ministries responsible for finance and local government, and the Attorney-General's Department.",
    "The plan covers modern stalls and commercial space, better drainage, sanitation and waste management, parking and storage, walkways accessible to disabled people, ICT systems to help run the market, and its long-term maintenance.",
  ],
  photos: ["odawnaFrontage", "odawnaInterior", "odawnaOverview"],
  caption: "Design visuals",
};

/* ---------- contact ---------- */

export const CONTACT_INTRO = {
  title: "Talk to us",
  desc: "Tell us what you need and who to call back. We answer during office hours, Monday to Friday.",
};
