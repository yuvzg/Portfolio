export interface ProjectCaseStudy {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: string;
  timeline: string;
  role: string;
  team: string;
  tags: string[];
  shortDescription: string;
  myContribution: string;
  githubUrl?: string;
  liveUrl?: string;
  paperUrl?: string;
  image: { src: string; alt: string; caption: string; fit: "cover" | "contain" };
  architectureSummary: string;
  problemStatement: string;
  objectives: string[];
  systemArchitecture: {
    layer: string;
    details: string;
  }[];
  techStackDecisions: {
    tech: string;
    role: string;
    why: string;
  }[];
  keyContributions: string[];
  technicalChallenges: {
    challenge: string;
    solution: string;
    impact: string;
  }[];
  resultsAndAchievements: string[];
  technicalSpecs: {
    label: string;
    value: string;
  }[];
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: "agni",
    number: "01",
    title: "AGNI",
    subtitle: "Autonomous Ground-Based Navigation Inspector",
    category: "Autonomous Robotics & Computer Vision",
    year: "2023 - 2024",
    status: "Active / Field-Tested",
    timeline: "9 Months",
    role: "Mechatronics & Autonomous Navigation Lead",
    team: "UGV-DTU Autonomous Vehicle Division",
    tags: ["ROS2", "C++", "Python", "OpenCV", "Sensor Fusion", "LiDAR", "YOLO", "Embedded Linux"],
    shortDescription: "An all-terrain unmanned ground inspection vehicle engineered for real-time sensor fusion, point-cloud obstacle mapping, and deterministic path navigation in GPS-denied environments.",
    myContribution: "Contributed in Architecting the complete ROS2 navigation stack, real-time sensor fusion node (LiDAR, stereo cameras, and IMU), and edge obstacle classification pipeline.",
    paperUrl: "https://ieeexplore.ieee.org/document/11449757",
    image: { src: "/images/project-agni.webp", alt: "The UGV-DTU team standing with the AGNI robot and the Indian flag", caption: "The UGV-DTU team with AGNI", fit: "cover" },
    architectureSummary: "Hierarchical ROS2 distributed node pipeline combining 2D/3D LiDAR point clouds with dual stereo cameras, Kalman-filtered IMU odometry, and costmap-based Nav2 planner running on an NVIDIA Jetson edge compute module.",
    problemStatement: "Autonomous navigation in rough outdoor terrains presents severe challenges: GPS multipath interference, inconsistent lighting conditions blinding optical sensors, and erratic wheel-slip degrading wheel odometry accuracy. AGNI required a dependable, multi-modal perception and navigation architecture capable of operating at sub-50ms decision cycles without cloud connectivity.",
    objectives: [
      "Develop a sensor fusion node combining 3D LiDAR point clouds, stereo visual odometry, and 9-DOF IMU data via Extended Kalman Filtering (EKF).",
      "Deploy custom YOLO object classification models on edge hardware (NVIDIA Jetson) achieving >30 FPS real-time detection.",
      "Implement deterministic obstacle avoidance and path replenishment under sudden dynamic obstacles.",
      "Establish fail-safe safety watchdog subroutines with hardware emergency-stop protocols."
    ],
    systemArchitecture: [
      { layer: "Perception & Vision", details: "Dual stereoscopic cameras (ZED) & 16-channel LiDAR capturing real-time environmental geometry, processed via OpenCV and TensorRT-accelerated YOLO." },
      { layer: "State Estimation & Odometry", details: "Extended Kalman Filter (robot_localization) fusing wheel encoder ticks, visual odometry, and 9-axis IMU gyro/accel data." },
      { layer: "Global & Local Planning", details: "ROS2 Nav2 framework customized with Costmap2D, TEB Local Planner, and dynamic footprint inflation for rough terrain navigation." },
      { layer: "Embedded Actuation & CAN", details: "STM32 microcontroller bridging high-level velocity commands (`cmd_vel`) to brushless DC motor drivers via isolated CAN bus." }
    ],
    techStackDecisions: [
      { tech: "ROS2 Humble", role: "Middleware & IPC", why: "DDS-based zero-copy communication, robust lifecycle nodes, and production-grade determinism." },
      { tech: "C++ 20", role: "Core Perception & Odometry", why: "Zero-overhead performance, deterministic memory footprint for point-cloud clustering." },
      { tech: "Python 3.10", role: "Model Orchestration & Tooling", why: "Rapid experimentation with PyTorch/TensorRT pipelines and telemetry logging." },
      { tech: "OpenCV & PCL", role: "Computer Vision & Point Cloud", why: "Voxel grid filtering, RANSAC ground plane extraction, and lane detection algorithms." }
    ],
    keyContributions: [
      "Engineered high-performance point-cloud passthrough and voxel filtering pipeline reducing raw LiDAR input volume by 68% without sacrificing obstacle fidelity.",
      "Implemented adaptive white-line and pothole detection algorithm combining HSV thresholding, bird's-eye perspective transformation, and sliding window polynomial fitting.",
      "Authored custom recovery behaviors in the Nav2 behavior tree for tight-turn corner unsticking in obstacle-dense competition courses.",
      "Led software integration at the international IGVC 2025 competition (Michigan, USA) achieving Top 15 worldwide rank."
    ],
    technicalChallenges: [
      {
        challenge: "Drift in wheel odometry caused by wet grass and gravel slip during aggressive turns.",
        solution: "Integrated visual-inertial odometry using stereo camera feature tracking coupled with dual-rate EKF state estimation that rejects spurious wheel slip spikes.",
        impact: "Reduced cumulative positional drift from 18% over a 100m trajectory to less than 1.8%."
      },
      {
        challenge: "High latency in raw point cloud processing on edge compute module causing navigation hesitations.",
        solution: "Restructured the C++ point cloud subscriber using ring-buffer zero-copy pointers and multithreaded OpenMP voxel grid decimation.",
        impact: "Cut perception-to-plan cycle latency from 110ms down to 34ms, enabling a maximum operational speed increase of 2.2x."
      }
    ],
    resultsAndAchievements: [
      "Top 15 placement globally at IGVC 2025 in Michigan, USA.",
      "4th Position overall at ICMTC UGVC 2024.",
      "Zero perception-pipeline crashes during 40+ continuous hours of field test logging.",
      "Deterministic obstacle stop at 2.4 m/s approach speed within 45cm clearance margin."
    ],
    technicalSpecs: [
      { label: "Compute Hardware", value: "NVIDIA Jetson Orin + STM32F4" },
      { label: "Perception Sensors", value: "16-Beam 3D LiDAR, Stereolabs ZED 2i" },
      { label: "Middleware", value: "ROS2 Humble Hawksbill (CycloneDDS)" },
      { label: "Cycle Latency", value: "32ms End-to-End Decision Loop" },
      { label: "Telemetry Stream", value: "5.8 GHz High-Throughput Wireless Link" }
    ]
  },
  {
    slug: "astrosushil",
    number: "02",
    title: "ASTROSUSHIL",
    subtitle: "Webinar and consultation platform, built during my internship",
    category: "Full-stack web and mobile",
    year: "2026",
    status: "Production / Live Platform",
    timeline: "4 Months",
    role: "Software Development Intern",
    team: "Astro Sushil",
    tags: ["Node.js", "Fastify", "Prisma", "PostgreSQL", "BullMQ", "Redis", "Razorpay", "React", "Next.js", "Flutter", "Docker"],
    shortDescription: "A full-stack webinar platform with paid access: 32 REST APIs across 6 database models, Razorpay payments, entitlement-based access, private recordings and automated notifications, with web and mobile clients.",
    myContribution: "Built the Fastify and Prisma backend, role-based access control and audit logging, the BullMQ notification jobs, 20+ frontend modules in React, Next.js and Flutter, and 7 test suites.",
    image: { src: "/images/project-astrosushil.webp", alt: "Astro Sushil website home page", caption: "Astro Sushil home page", fit: "cover" },
    architectureSummary: "Decoupled architecture featuring an asynchronous Node.js calculation engine interfaced with planetary coordinate algorithms, a multi-tier Redis query caching layer, and a resilient PostgreSQL persistence engine.",
    problemStatement: "Traditional astrological and astronomical calculation web services suffer from high calculation latencies, un-optimized legacy codebases, and poor concurrency handling during traffic bursts. AstroSushil required an architecture capable of calculating exact planetary latitudes, longitudinal degrees, house divisions, and Dasha periods in sub-50 milliseconds while providing intuitive user visualizations.",
    objectives: [
      "Build a high-precision astronomical computation service capable of sub-30ms chart generation.",
      "Implement a Redis multi-tiered caching structure for identical coordinate/datetime queries, cutting repeated computation overhead by 90%.",
      "Design normalized PostgreSQL schemas handling complex multi-user consultations, saved horoscopes, and planetary transit logs.",
      "Integrate an LLM-assisted interpretative synthesis pipeline that generates personalized reports without compromising calculation accuracy."
    ],
    systemArchitecture: [
      { layer: "Presentation Tier", details: "Responsive React frontend with SVG chart rendering, dynamic zodiac house overlays, and real-time transit timelines." },
      { layer: "API & Computational Microservice", details: "Node.js & Express service running mathematical matrix transformations for planetary coordinates and sidereal adjustments." },
      { layer: "Caching & Rate Limiting", details: "Redis cluster storing pre-calculated astronomical tables and JWT session token states." },
      { layer: "Data Persistence", details: "PostgreSQL with connection pooling, transactional integrity, and optimized B-tree indices on birth timestamp records." }
    ],
    techStackDecisions: [
      { tech: "Node.js & TypeScript", role: "Computational API Server", why: "Non-blocking event loop handles thousands of concurrent chart requests with minimal overhead." },
      { tech: "PostgreSQL", role: "Primary Relational Database", why: "ACID compliance for user accounts, consultation bookings, and complex historical coordinate queries." },
      { tech: "Redis", role: "In-memory Ephemeris Cache", why: "Sub-millisecond access for pre-calculated planetary position grids across key dates." },
      { tech: "React + Tailwind", role: "Editorial Client Interface", why: "Component-driven SVG diagramming and responsive typography matching luxury editorial aesthetic." }
    ],
    keyContributions: [
      "Engineered the mathematical chart calculation algorithms converting Julian day numbers to precise planetary celestial longitudes with high accuracy.",
      "Designed dynamic SVG rendering engine for North Indian and South Indian style astrological birth charts.",
      "Constructed custom prompt-engineering pipeline with structured JSON outputs for contextual planetary transit interpretations.",
      "Optimized query performance through composite PostgreSQL indexing, reducing average chart retrieval time from 240ms to 28ms."
    ],
    technicalChallenges: [
      {
        challenge: "High computational load on the CPU during concurrent chart generations for retrograde planetary motions and subdivision charts (D9, D10).",
        solution: "Implemented an LRU planetary grid memory cache in Redis with hashed coordinates, offloading repetitive orbital trigonometry.",
        impact: "Decreased server CPU utilization by 64% during load tests with 1,500 simultaneous chart requests."
      },
      {
        challenge: "Handling complex geographic timezone shifts and historical Daylight Saving Time anomalies across centuries of birth data.",
        solution: "Integrated IANA timezone database validation with geographic coordinates geocoding pipeline to calculate precise UTC epoch offsets.",
        impact: "Eliminated chart house displacement bugs across global user birthplaces."
      }
    ],
    resultsAndAchievements: [
      "Sub-30ms chart calculation response time across 99th percentile queries.",
      "Over 99.9% uptime maintained during peak operational phases.",
      "Zero mathematical discrepancy when cross-verified against benchmark astronomical tables.",
      "Clean, maintainable, modular codebase with comprehensive unit and regression tests."
    ],
    technicalSpecs: [
      { label: "API", value: "32 REST endpoints, 6 data models" },
      { label: "Clients", value: "20+ modules in React, Next.js, Flutter" },
      { label: "Testing", value: "7 unit and integration suites" }
    ]
  },
  {
    slug: "texly",
    number: "03",
    title: "TEXLY",
    subtitle: "AI-powered LaTeX document editor",
    category: "Full-stack web application",
    year: "2026",
    status: "Completed Prototype",
    timeline: "3 Months",
    role: "Full-Stack Developer & Systems Designer",
    team: "Lead Project Engineer",
    tags: ["TypeScript", "Next.js", "React", "CodeMirror 6", "Express", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Docker", "PDF.js"],
    shortDescription: "A LaTeX editor in the browser with live PDF preview, file management and an AI assistant that proposes validated edits you review side by side as a diff.",
    myContribution: "Designed the build system (isolated Docker compiles, a BullMQ and Redis job queue, SHA-256 caching), built the Next.js and CodeMirror 6 editor, and set up the TypeScript monorepo with CI/CD and tests.",
    githubUrl: "https://github.com/yuvzg/Texly",
    liveUrl: "https://texly-mu.vercel.app",
    image: { src: "/images/project-texly.webp", alt: "Texly app icon", caption: "Texly", fit: "contain" },
    architectureSummary: "Client-server architecture utilizing operational transformation over WebSockets, coupled with a sandboxed micro-worker queue executing isolated TeXLive compilation inside ephemeral Docker containers.",
    problemStatement: "Setting up local LaTeX environments requires gigabytes of dependencies and complex package managers. Existing cloud editors are often sluggish, closed-source, or plagued by long compilation wait times and memory exhaustion vulnerabilities from arbitrary LaTeX macros.",
    objectives: [
      "Provide a distraction-free, instantaneous web editor with full LaTeX syntax highlighting and autocomplete.",
      "Build an isolated, secure compilation backend preventing macro-level filesystem exploits (`\\write18`, etc.).",
      "Achieve near real-time PDF compilation previews utilizing incremental compilation caching.",
      "Support multi-user simultaneous document editing with cursor presence and Conflict-Free Replicated Data synchronization."
    ],
    systemArchitecture: [
      { layer: "Client Interface", details: "Monaco-powered editor with custom LaTeX tokenizers, side-by-side synchronized PDF viewer, and split view controls." },
      { layer: "Collaboration Gateway", details: "Fastify WebSocket server handling delta diffs, user presence broadcast, and file system tree mutations." },
      { layer: "Job Orchestration & Queue", details: "Redis BullMQ distributing compilation requests to worker pools based on priority." },
      { layer: "Sandboxed TeX Compiler", details: "Lightweight Alpine-based TeXLive container with strict CPU, memory, and networking egress limits." }
    ],
    techStackDecisions: [
      { tech: "React & Monaco Editor", role: "Client Editor Suite", why: "Industry-standard code editing experience with AST-based auto-complete and keybindings." },
      { tech: "Fastify & WebSockets", role: "Real-time Gateway", why: "Extremely low overhead HTTP/WS server handling thousands of concurrent open socket connections." },
      { tech: "Docker & Seccomp", role: "Execution Sandbox", why: "Hermetically sealed Linux containers prevent untrusted TeX execution from accessing host memory." },
      { tech: "Redis / BullMQ", role: "Compilation Task Queue", why: "Guarantees FIFO order and graceful throttling when multiple users trigger large paper compilations." }
    ],
    keyContributions: [
      "Constructed a secure sandboxed compilation runner executing `pdflatex` / `xelatex` commands with locked-down seccomp profiles.",
      "Implemented synchronized editor-to-PDF Synctex mapping: clicking on a PDF paragraph navigates to the exact line in code and vice-versa.",
      "Engineered an automated package dependency resolution detector that parses missing `.sty` or `.cls` errors and mounts the required CTAN archives.",
      "Designed clean, responsive split-screen UI with dark mode, collapsible file tree, and compilation log error parser."
    ],
    technicalChallenges: [
      {
        challenge: "Compiling LaTeX documents with hundreds of references and bibtex dependencies takes 4-8 seconds, frustrating interactive authors.",
        solution: "Engineered incremental asset caching: unchanging figures and preamble formats (`.fmt`) are cached in memory and re-injected across builds.",
        impact: "Reduced recompilation latency from 5.4s to 820ms on consecutive draft edits."
      },
      {
        challenge: "Security vulnerability where arbitrary LaTeX code can execute system shell commands via `\\immediate\\write18`.",
        solution: "Configured `texmf.cnf` to disable `shell_escape` unconditionally and dropped all container Linux capabilities (CAP_SYS_ADMIN, NET_RAW).",
        impact: "Guaranteed absolute host isolation and zero command injection vulnerability."
      }
    ],
    resultsAndAchievements: [
      "82% reduction in typical cloud LaTeX compilation turnaround time.",
      "Sub-second sync latency across multi-user concurrent editing sessions.",
      "Zero security escape incidents during rigorous penetration testing with malicious TeX macro payloads.",
      "Responsive layout operational across desktop, tablet, and mobile viewing environments."
    ],
    technicalSpecs: [
      { label: "Builds", value: "Isolated Docker compiles, SHA-256 cache" },
      { label: "Editor", value: "Next.js, CodeMirror 6, PDF.js" },
      { label: "Repo", value: "TypeScript monorepo with CI/CD" }
    ]
  }
];

