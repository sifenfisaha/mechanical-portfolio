// All SUNEX LAB copy lives here. Content rules for this site:
// - Do not describe the owner as a student outside the Education section.
// - Do not invent clients, employment, results or certifications.
// - Label conceptual designs and learning projects as such.

export const site = {
  brand: "SUNEX LAB",
  owner: "Suhayl Hashim Mohammed",
  tagline: "From Machines to Intelligence.",
  role: "Mechanical Design Engineer",
  disciplines:
    "Mechanical Design | CAD | Product Development | Automation | Robotics",
  description:
    "Mechanical design engineer with product development, assemblies, animation, simulation, and automation projects from Ethiopia.",
  email: "suhaylhashim@gmail.com",
  // Phone or WhatsApp number; shown on Contact and in the footer once set.
  phone: "",
  location: "Ethiopia",
  availability:
    "Available for freelance design, collaboration, and internships.",
  // The "Download CV" buttons are hidden when this is empty.
  cvUrl: "/cv/Suhayl-Hashim-Mohammed-CV.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/suhayl-hashim",
    instagram: "https://www.instagram.com/sunexlab",
    tiktok: "https://www.tiktok.com/@sunexlab",
    telegram: "https://t.me/sunexlab",
  },
};

// Figures used everywhere on the site; keep them in one place.
export const stats = [
  { value: "50+", label: "Mechanical assemblies designed" },
  { value: "13,000+", label: "LinkedIn followers" },
  { value: "CSWP", label: "SOLIDWORKS Certified Professional" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
];

/* ---------------------------------------------------------------- Home */

export const hero = {
  title: ["Engineering ideas.", "Designing possibilities.", "Building the future."],
  body: "I'm Suhayl Hashim Mohammed, a mechanical design engineer building products, mechanisms, and automated systems from first concept to detailed model.",
  caption: "Designing today. Engineering tomorrow.",
  ctas: [
    { label: "Explore My Projects", href: "/projects" },
    { label: "Let's Connect", href: "/contact" },
  ],
};

export const vision = {
  eyebrow: "My Vision",
  title: ["From mechanical design", "to intelligent systems."],
  paragraphs: [
    "I believe the future of engineering will be shaped by the integration of mechanical systems, artificial intelligence, automation, and robotics.",
    "I'm committed to continuous learning and practical experimentation.",
  ],
  interestsLabel: "I am particularly interested in",
  interests: [
    "Humanoid Robotics",
    "Autonomous Machines",
    "Intelligent Manufacturing",
    "Automotive Engineering",
    "Aerospace Systems",
    "Advanced Mechanical Design",
    "Robotics and AI Integration",
  ],
  closing:
    "The future is not only something we imagine. It is something we design, engineer, and build.",
};

/* ---------------------------------------------------------------- About */

export const about = {
  eyebrow: "About",
  title: ["The mind behind", "the designs."],
  subheadline:
    "Curiosity drives innovation. Engineering turns ideas into reality.",
  paragraphs: [
    "I am Suhayl Hashim Mohammed, a mechanical design engineer passionate about engineering innovation, product development, automation, and robotics.",
    "My journey is driven by a deep interest in understanding how machines work, how mechanical systems interact, and how engineering can solve real-world problems.",
    "I work with professional CAD, simulation, and automation software to develop 3D models, mechanical components, assemblies, and engineering concepts. I have designed more than 50 mechanical assemblies, and my experience also includes industry design work, automotive workshop environments, and automation and control systems.",
    "I enjoy exploring the connection between mechanical engineering and emerging technologies. My interests extend beyond traditional machine design into robotics, intelligent machines, and advanced engineering systems.",
    "Alongside technical development, I value leadership, creativity, collaboration, and continuous learning.",
    "I believe engineering is more than designing machines. It is about understanding problems, developing solutions, and creating technologies that improve the way people live and work.",
  ],
  philosophy: [
    "Think critically.",
    "Design purposefully.",
    "Build practically.",
    "Learn continuously.",
    "Innovate responsibly.",
  ],
  statement:
    "I don't just want to understand how machines work. I want to help design what comes next.",
  facts: [
    { label: "Based in", value: "Ethiopia" },
    { label: "Core tools", value: "Professional CAD, simulation & automation software" },
    { label: "Certification", value: "Certified SolidWorks Professional (CSWP)" },
    { label: "Focus", value: "Mechanical design, automation & robotics" },
    { label: "Languages", value: "English · Amharic · Arabic" },
  ],
};

/* ------------------------------------------------------------ Expertise */

export const capabilities = {
  eyebrow: "What I Do",
  title: ["Engineering capabilities"],
  body: "My work covers several interconnected areas of engineering, from mechanical design to intelligent systems.",
  // Expertise cards. `tag` is the matching filter on /projects.
  items: [
    {
      title: "Mechanical Design",
      text: "Components, assemblies, and mechanisms designed for function, structure, and practical use.",
      tag: "3D Modeling",
    },
    {
      title: "3D Modeling",
      text: "Parts, surfacing, sheet metal, and product geometry in professional CAD software.",
      tag: "3D Modeling",
    },
    {
      title: "Assembly Design",
      text: "Mates, motion constraints, bills of material, and exploded views.",
      tag: "Assembly",
    },
    {
      title: "Animation and Motion Study",
      text: "Kinematic animations, mechanism motion, and design walkthroughs.",
      tag: "Animation",
    },
    {
      title: "Simulation and Analysis",
      text: "Finite element analysis for stress, deflection, and modal behavior; CFD; torsional and torque analysis; motion analysis.",
      tag: "Simulation",
    },
    {
      title: "Product Development",
      text: "Engineering ideas developed from first concept to detailed design through modeling and iteration.",
      tag: "3D Modeling",
    },
    {
      title: "Automation and Control",
      text: "Mechanical systems combined with sensors, controllers, PLCs, and programming.",
      tag: "Automation",
    },
    {
      title: "Robotics and Intelligent Systems",
      text: "Mechanical design integrated with programming and artificial intelligence.",
      tag: "Automation",
    },
    {
      title: "Technical Drawing",
      text: "Dimensioned drawings, GD&T basics, and bills of material.",
      tag: "3D Modeling",
    },
    {
      title: "PDM and Collaborative Design",
      text: "Data management and version control with SOLIDWORKS PDM and ENOVIA.",
      tag: "Assembly",
    },
  ],
  // Homepage "What I Do": six areas, described with the Expertise copy above.
  home: [
    { title: "Mechanical Design", from: "Mechanical Design" },
    { title: "Computer-Aided Design", from: "3D Modeling" },
    { title: "Product Development", from: "Product Development" },
    { title: "Engineering Analysis", from: "Simulation and Analysis" },
    { title: "Automation and Control", from: "Automation and Control" },
    { title: "Robotics and Intelligent Systems", from: "Robotics and Intelligent Systems" },
  ],
};

export type Proficiency = "Proficient" | "Working Knowledge" | "Currently Learning";

// Filled segments out of three for the proficiency indicator.
export const proficiencyLevel: Record<Proficiency, number> = {
  Proficient: 3,
  "Working Knowledge": 2,
  "Currently Learning": 1,
};

export type Software = {
  name: string;
  proficiency: Proficiency;
  /** Marked as a core tool. */
  core?: boolean;
  body: string;
  capabilities?: string[];
  /** Tools with enough material get a detail page at /expertise/<slug>. */
  page?: {
    slug: string;
    /** Certificates whose title contains this text (case-insensitive). */
    certificates: string;
  };
};

export const software = {
  eyebrow: "Software & Technical Skills",
  title: ["Engineering tools.", "Digital capabilities."],
  body: "Professional CAD, simulation, and automation software, plus the programming and data tools I use alongside them.",
  groups: [
    {
      title: "Design and CAD",
      intro: "Modeling parts, assemblies, surfaces, and drawings.",
      items: [
        {
          name: "SolidWorks",
          proficiency: "Proficient",
          core: true,
          page: { slug: "solidworks", certificates: "solidworks" },
          body: "Used for 3D parts, assemblies, technical drawings, motion studies, and mechanical product concepts.",
          capabilities: [
            "3D Part Modeling",
            "Assembly Design",
            "Engineering Drawings",
            "Surfacing & Sheet Metal",
            "Exploded Views",
            "Motion Study",
            "Mold Tools",
            "Design Visualization",
          ],
        },
        {
          name: "CATIA V5",
          proficiency: "Proficient",
          core: true,
          page: { slug: "catia-v5", certificates: "catia" },
          body: "Used for mechanical modeling, product design, aircraft assemblies, and kinematics.",
          capabilities: [
            "Part Design",
            "Assembly Design",
            "Generative Shape Design",
            "Kinematics (DMU)",
            "Mechanical Component Development",
            "3D Product Modeling",
          ],
        },
        {
          name: "Autodesk Fusion 360",
          proficiency: "Working Knowledge",
          body: "3D modeling and integrated product design workflows.",
        },
        {
          name: "AutoCAD",
          proficiency: "Working Knowledge",
          body: "Engineering drafting, technical drawings, dimensioning, and 2D layouts.",
        },
        {
          name: "Siemens NX",
          proficiency: "Currently Learning",
          body: "Advanced CAD modeling and integrated product engineering workflows.",
        },
      ],
    },
    {
      title: "Simulation",
      intro: "Checking stress, deflection, flow, and motion before anything is built.",
      items: [
        {
          name: "SOLIDWORKS Simulation",
          proficiency: "Working Knowledge",
          body: "Static stress and displacement studies, flow simulation, and motion analysis.",
        },
        {
          name: "ANSYS",
          proficiency: "Currently Learning",
          body: "Finite element analysis, structural simulation, stress distribution, and deformation.",
        },
      ],
    },
    {
      title: "Automation and Control",
      intro: "Bringing sensors, controllers, and logic into mechanical systems.",
      items: [
        {
          name: "Arduino",
          proficiency: "Working Knowledge",
          body: "Microcontrollers, basic programming, sensors, and electronic system integration.",
        },
        {
          name: "Siemens PLC and Zelio Logic",
          proficiency: "Working Knowledge",
          body: "PLC fundamentals, ladder logic, control concepts, and basic automation systems.",
        },
      ],
    },
    {
      title: "Programming and Data",
      intro: "Code for control logic, analysis, and dashboards.",
      items: [
        {
          name: "Python",
          proficiency: "Working Knowledge",
          body: "Scripting and data analysis.",
        },
        {
          name: "C/C++",
          proficiency: "Working Knowledge",
          body: "Embedded and microcontroller programming.",
        },
        {
          name: "SQL",
          proficiency: "Working Knowledge",
          body: "Querying and preparing data for analysis and dashboards.",
        },
      ],
    },
  ] satisfies { title: string; intro: string; items: Software[] }[],
};

// Tool ticker on the homepage. `href` points to a detail page where one exists.
export const toolStrip: { name: string; href?: string }[] = [
  { name: "SolidWorks", href: "/expertise/solidworks" },
  { name: "CATIA V5", href: "/expertise/catia-v5" },
  { name: "3DEXPERIENCE" },
  { name: "Fusion 360" },
  { name: "AutoCAD" },
  { name: "Siemens NX" },
  { name: "ANSYS" },
  { name: "Arduino" },
  { name: "Siemens PLC" },
  { name: "Python" },
  { name: "C/C++" },
];

/* ----------------------------------------------------------- Experience */

type Bullet = string | { label: string; href: string };

export const experience = {
  eyebrow: "Professional Experience",
  title: ["Practical experience.", "Engineering exposure."],
  body: "Mechanical design work in industry and as a freelancer, alongside hands-on time in automotive workshops.",
  // Newest first. Dates use the "Jul 2026 – Present" format.
  items: [
    {
      role: "Mechanical Design Engineer (Intern)",
      organization: "Top Water Ethiopia",
      period: "Jul 2026 – Present",
      areas: [
        "Mechanical design support",
        "System analysis",
        "Water infrastructure equipment",
        {
          label: "Preform sack-loading solution",
          href: "/projects/preform-sack-loading-solution",
        },
      ] as Bullet[],
      summary:
        "On-site in Addis Ababa supporting mechanical design and system analysis for water infrastructure equipment.",
    },
    {
      role: "Dala Studio Campus Ambassador",
      organization: "Gebeya Inc.",
      period: "Apr 2026 – Present",
      areas: [
        "Campus representation",
        "Student engagement",
        "Outreach initiatives",
      ] as Bullet[],
      summary:
        "Represents Gebeya's Dala Studio program on campus, supporting student engagement and outreach.",
    },
    {
      role: "Product Design and Data Analytics Specialist (Freelance)",
      organization: "SUNEX LAB",
      period: "Dec 2025 – Present",
      areas: [
        "50+ mechanical assemblies in professional CAD software",
        { label: "Hydraulic systems", href: "/projects#hydraulics" },
        { label: "Motors", href: "/projects/stepper-motor" },
        { label: "Consumer products", href: "/projects#3d-modeling" },
        "Data analytics: SQL, Python, dashboards",
        "Product design breakdowns on LinkedIn",
      ] as Bullet[],
      summary:
        "Designed more than 50 mechanical assemblies and shares product design breakdowns with over 13,000 LinkedIn followers.",
    },
    {
      role: "Mechanical Engineering Intern",
      organization: "Tamrin Motors",
      period: "Jul – Sep 2025",
      areas: [
        "Vehicle inspection and maintenance",
        "Suspension systems",
        "Transmission systems",
        "Chassis inspection and repair",
        "Body dent repair and painting",
      ] as Bullet[],
      summary:
        "45-day internship in vehicle inspection and maintenance, suspension, transmission, chassis repair, and painting.",
    },
    {
      role: "Automotive Workshop Trainee",
      organization: "Delil Garage",
      period: "Jun – Sep 2024",
      areas: [
        "Transmission systems",
        "Vehicle maintenance",
        "Mechanical troubleshooting",
        "Workshop practices",
      ] as Bullet[],
      summary:
        "Hands-on work with transmission systems, vehicle maintenance, and mechanical troubleshooting.",
    },
  ],
};

/* ----------------------------------------------------------- Leadership */

export const leadership = {
  eyebrow: "Leadership & Community",
  title: ["Beyond engineering:", "leadership and impact."],
  body: "Engineering is strengthened by communication, teamwork, responsibility, and the ability to work toward shared goals.",
  items: [
    {
      role: "President",
      organization: "Hira Muslim Students Association",
      period: "Since 2019",
      description:
        "Leads the association's organizational activities, educational initiatives, and student programs.",
      list: [
        "Coordinating organizational activities",
        "Supporting educational initiatives",
        "Organizing student programs and events",
      ],
      stats: [],
    },
    {
      role: "Student Council President",
      organization: "High School",
      period: "",
      description:
        "Led student governance initiatives and represented student interests to the administration.",
      list: [
        "Leading student governance initiatives",
        "Representing student interests to the administration",
      ],
      stats: [],
    },
    {
      role: "Program Organizer / Volunteer",
      organization: "AI and Computer Literacy Initiative",
      period: "",
      description:
        "Organized a 10-week AI and computer-literacy program for 25 children, with more than 90% attendance.",
      list: [
        "Program organization",
        "Coordinating learning activities",
        "Introducing young learners to AI and technology",
      ],
      stats: [
        { value: "10", label: "Weeks" },
        { value: "25", label: "Children" },
        { value: "90%+", label: "Attendance" },
      ],
    },
    {
      role: "Group Leadership and Collaboration",
      organization: "ALX Pathway",
      period: "",
      description:
        "Coordinated group work and collaborative learning throughout the ALX Pathway program.",
      list: ["Group coordination", "Peer engagement", "Collaborative learning"],
      stats: [],
    },
  ],
};

/* ------------------------------------------------------------ Education */

const ds = "Dassault Systèmes";

export const education = {
  eyebrow: "Education & Certifications",
  title: ["A foundation for", "continuous growth."],
  degree: {
    title: "Bachelor's Degree in Mechanical Engineering",
    institution: "Adama Science and Technology University (ASTU)",
    location: "Ethiopia",
    status: "In Progress",
    // Expected graduation year, once confirmed.
    expected: "",
  },
  // Featured certificates, always visible. Each `href` is a certificate file
  // (PDF or image) in /public/certificates. Show title, issuer and date only.
  certifications: [
    {
      title: "Certified SOLIDWORKS Professional (CSWP)",
      issuer: ds,
      date: "June 2026",
      href: "/certificates/solidworks-design-professional-cswp.pdf",
    },
    {
      title: "SOLIDWORKS Design Associate (CSWA)",
      issuer: ds,
      date: "June 2026",
      href: "/certificates/solidworks-design-associate-cswa.pdf",
    },
    {
      title: "SOLIDWORKS Simulation Associate",
      issuer: ds,
      date: "September 2026",
      href: "/certificates/solidworks-simulation-associate.pdf",
    },
    {
      title: "ALX Pathway Foundations",
      issuer: "ALX",
      date: "December 2025",
      href: "/certificates/alx-pathway-foundations.webp",
    },
  ] as Certificate[],
  // Everything else, grouped by issuer under "View all".
  moreGroups: [
    {
      issuer: ds,
      items: [
        { title: "SOLIDWORKS Additive Manufacturing Associate", date: "June 2026", href: "/certificates/solidworks-additive-manufacturing-associate.pdf" },
        { title: "SOLIDWORKS Electrical Design Associate", date: "June 2026", href: "/certificates/solidworks-electrical-design-associate.pdf" },
        { title: "SOLIDWORKS Sustainability Associate", date: "June 2026", href: "/certificates/solidworks-sustainability-associate.pdf" },
        { title: "SOLIDWORKS xDesign Associate", date: "June 2026", href: "/certificates/solidworks-xdesign-associate.pdf" },
        { title: "SOLIDWORKS xShape Associate", date: "June 2026", href: "/certificates/solidworks-xshape-associate.pdf" },
        { title: "SOLIDWORKS xMold Associate", date: "June 2026", href: "/certificates/solidworks-xmold-associate.pdf" },
        { title: "SOLIDWORKS PDM Associate", date: "August 2026", href: "/certificates/solidworks-pdm-associate.pdf" },
        { title: "Collaborative Designer for SOLIDWORKS Associate", date: "August 2026", href: "/certificates/collaborative-designer-for-solidworks-associate.pdf" },
        { title: "ENOVIA Collaborative Industry Innovator Associate", date: "August 2026", href: "/certificates/enovia-collaborative-industry-innovator-associate.pdf" },
        { title: "3DSwymer Associate", date: "August 2026", href: "/certificates/3dswymer-associate.pdf" },
      ],
    },
    {
      issuer: "Great Learning Academy",
      items: [
        { title: "CATIA V5 Basics", date: "July 2024", href: "/certificates/catia-v5-basics.pdf" },
      ],
    },
    {
      issuer: "Google / Coursera",
      items: [
        { title: "Google Data Analytics Professional Certificate", date: "July 2026", href: "/certificates/google-data-analytics.pdf" },
        { title: "Introduction to Data Analysis Using Python", date: "July 2026", href: "/certificates/intro-data-analysis-python.pdf" },
      ],
    },
    {
      issuer: "ALX",
      items: [
        { title: "ALX Data Analytics", date: "April 2026", href: "/certificates/alx-data-analytics.webp" },
        { title: "ALX Founder Academy", date: "May 2026", href: "/certificates/alx-founder-academy.webp" },
        { title: "ALX Professional Foundations", date: "December 2025", href: "/certificates/alx-professional-foundations.webp" },
      ],
    },
    {
      issuer: "O'Reilly",
      items: [
        { title: "Adobe Visual Design", date: "March 2026", href: "/certificates/adobe-visual-design.pdf" },
        { title: "Photoshop CC Basics", date: "February 2026", href: "/certificates/photoshop-cc-basics.pdf" },
        { title: "Digital Marketing Analytics", date: "January 2026", href: "/certificates/digital-marketing-analytics.pdf" },
      ],
    },
    {
      issuer: "Other",
      // Listed on the CV; no certificate files supplied yet, so no links.
      items: [
        { title: "Microsoft Excel Professional Certificate" },
        { title: "IBM Data and AI Literacy" },
        { title: "Microsoft AI Literacy" },
        { title: "Agile Scrum Project Management" },
        { title: "UX Design" },
      ],
    },
  ] as { issuer: string; items: Certificate[] }[],
  currentLearning: [
    "Mechanical design",
    "Programming and automation",
    "Robotics and intelligent systems",
    "Advanced engineering simulation",
  ],
};

export type Certificate = {
  title: string;
  issuer?: string;
  date?: string;
  href?: string;
};

/* -------------------------------------------------------------- Contact */

export const contact = {
  eyebrow: "Contact",
  title: ["Have an engineering idea,", "project, or opportunity?"],
  body: "Let's turn ideas into engineering solutions.",
  inquiryTypes: [
    "Freelance design",
    "Client project",
    "Internship or job",
    "Collaboration",
    "Other",
  ],
  cta: {
    title: "Have an engineering idea, project, or opportunity?",
    body: "Let's turn ideas into engineering solutions.",
    button: "Let's Connect",
  },
};

export const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Expertise", href: "/expertise" },
      { label: "Projects", href: "/projects" },
    ],
  },
  {
    title: "Background",
    links: [
      { label: "Experience", href: "/experience" },
      { label: "Education", href: "/education" },
      { label: "Leadership", href: "/leadership" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "LinkedIn", href: site.socials.linkedin },
      { label: "Instagram", href: site.socials.instagram },
      { label: "TikTok", href: site.socials.tiktok },
      { label: "Telegram", href: site.socials.telegram },
      { label: "Email", href: `mailto:${site.email}` },
    ],
  },
];

/* ------------------------------------------------------------- Helpers */

/** Software that has its own detail page. */
export function softwarePages() {
  const items: Software[] = software.groups.flatMap(
    (group): Software[] => group.items,
  );
  return items.filter(
    (item): item is Software & { page: NonNullable<Software["page"]> } =>
      Boolean(item.page),
  );
}

/** Every certificate on the site, featured first, each with its issuer. */
export function allCertificates(): Certificate[] {
  return [
    ...education.certifications,
    ...education.moreGroups.flatMap((group) =>
      group.items.map((item) => ({ issuer: group.issuer, ...item })),
    ),
  ];
}
