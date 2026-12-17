// Facts here are taken from the resume (YuvSDE-10.pdf). Keep them in sync with it.

export interface Internship {
  company: string;
  role: string;
  stack: string;
  points: string[];
}

export interface ExpeditionMilestone {
  /** Shown in the date column. */
  date: string;
  number: string;
  organization: string;
  /** Full name of the event or organisation. */
  fullName: string;
  achievement: string;
  location: string;
  description?: string;
  logo: string;
  link?: { href: string; label: string };
  type: "leadership" | "competition" | "research";
}

export const internships: Internship[] = [
  {
    company: "Astro Sushil",
    role: "Software development intern",
    stack: "Node.js, Fastify, Prisma, PostgreSQL, BullMQ, Redis, React, Next.js, Flutter, Docker",
    points: [
      "Built a full-stack webinar platform: 32 REST APIs across 6 database models, with Razorpay payments and entitlement-based access.",
      "Added role-based access control, audit logging, secure Zoom access, private recording delivery and automated notifications (BullMQ, Redis, Firebase Cloud Messaging).",
      "Shipped 20+ frontend modules in React, Next.js and Flutter, plus 7 unit and integration test suites and automated deployments.",
    ],
  },
];

export const expeditions: ExpeditionMilestone[] = [
  {
    date: "Feb 2026",
    number: "01",
    organization: "IEEE ICCE 2026",
    fullName: "44th International Conference on Consumer Electronics",
    achievement: "Paper accepted",
    location: "Dubai, UAE",
    description:
      "“AGNI: Adaptive Sensor Fusion and Terrain-Aware Navigation for Autonomous Ground Vehicles.” A fusion pipeline across LiDAR, stereo vision, GPS/IMU and wheel encoders that raised obstacle detection by 18%, cut localization drift by 12% and hazard response time by 20%.",
    logo: "/images/logo-ieee.png",
    link: { href: "https://ieeexplore.ieee.org/document/11449757", label: "Read the paper on IEEE Xplore" },
    type: "research",
  },
  {
    date: "Jan 2026",
    number: "02",
    organization: "ISDC 2026",
    fullName: "International Space Drone Challenge",
    achievement: "Top 10 global rank",
    location: "Udupi, India",
    logo: "/images/logo-isdc.png",
    type: "competition",
  },
  {
    date: "Sep 2025",
    number: "03",
    organization: "IGVC 2025",
    fullName: "Intelligent Ground Vehicle Competition, Autonomous Navigation Challenge",
    achievement: "Global top 15",
    location: "Michigan, USA",
    logo: "/images/logo-igvc.png",
    type: "competition",
  },
  {
    date: "Aug 2024",
    number: "04",
    organization: "ICMTC-8 UGVC",
    fullName: "Unmanned Ground Vehicle Competition",
    achievement: "4th overall, 1st in presentation",
    location: "Cairo, Egypt",
    logo: "/images/logo-icmtc.png",
    type: "competition",
  },
  {
    date: "Sep 2023 – now",
    number: "05",
    organization: "UGV-DTU",
    fullName: "Delhi Technological University's autonomous ground vehicle team",
    achievement: "Vice-Captain and Mechatronics Head",
    location: "New Delhi, India",
    description:
      "Leads delivery of the team's C++ and Python ROS components for autonomous navigation, including code reviews and release coordination across subteams. Standardized sensor-interface validation and field-test protocols.",
    logo: "/images/logo-ugv.png",
    type: "leadership",
  },
];
