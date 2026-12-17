export interface CapabilityCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    focus: string;
  }[];
}

export const capabilities: CapabilityCategory[] = [
  {
    id: "programming",
    number: "01",
    title: "PROGRAMMING",
    description: "Core languages utilized for algorithmic precision, high-throughput systems, and edge robotics computation.",
    skills: [
      { name: "C++", level: "Advanced", focus: "Systems, ROS2, Algorithmic Performance" },
      { name: "Python", level: "Advanced", focus: "Computer Vision, Automation, Data Pipelines" },
      { name: "TypeScript", level: "Proficient", focus: "Type-safe Full Stack & Architecture" },
      { name: "JavaScript (ES6+)", level: "Advanced", focus: "Asynchronous I/O, Web Platforms" }
    ]
  },
  {
    id: "backend",
    number: "02",
    title: "BACKEND & ARCHITECTURE",
    description: "Architecting scalable services, low-latency microservices, and reliable API backends.",
    skills: [
      { name: "Node.js", level: "Advanced", focus: "Event-driven Services, Real-time I/O" },
      { name: "Fastify", level: "Proficient", focus: "High-throughput Lightweight Microservices" },
      { name: "Express.js", level: "Advanced", focus: "REST APIs, Middleware, Service Integration" },
      { name: "REST & WebSockets", level: "Advanced", focus: "Bi-directional Streaming & Protocols" }
    ]
  },
  {
    id: "frontend",
    number: "03",
    title: "FRONTEND ENGINEERING",
    description: "Building expressive, accessible, and high-performance client interfaces and state systems.",
    skills: [
      { name: "React", level: "Advanced", focus: "Component Architecture, Hooks, Concurrent UI" },
      { name: "Next.js", level: "Proficient", focus: "SSR/SSG, Routing, Web Optimization" },
      { name: "Tailwind CSS", level: "Advanced", focus: "Design Systems, Responsive Layouts" },
      { name: "Flutter", level: "Familiar", focus: "Cross-platform Mobile Interfaces" }
    ]
  },
  {
    id: "databases",
    number: "04",
    title: "DATABASES & CACHING",
    description: "Persistent data modeling, query optimization, and memory cache strategies.",
    skills: [
      { name: "PostgreSQL", level: "Proficient", focus: "Relational Modeling, Indexing, Transactions" },
      { name: "Redis", level: "Proficient", focus: "In-memory Caching, Pub/Sub, Rate Limiting" },
      { name: "MongoDB", level: "Advanced", focus: "Document Stores, Aggregations, Mongoose" }
    ]
  },
  {
    id: "robotics-ai",
    number: "05",
    title: "ROBOTICS & EMBEDDED AI",
    description: "Autonomous perception, point-cloud filtering, and edge deep learning inference.",
    skills: [
      { name: "ROS2 (Robot Operating System)", level: "Advanced", focus: "Nodes, Publishers, Nav2, URDF" },
      { name: "OpenCV", level: "Advanced", focus: "Feature Extraction, Color Segmentation, Homography" },
      { name: "YOLO", level: "Proficient", focus: "Real-time Object Detection & TensorRT Deployment" },
      { name: "Sensor Fusion & Embedded Linux", level: "Advanced", focus: "LiDAR, Stereo Camera, IMU, CAN Bus" }
    ]
  },
  {
    id: "infrastructure",
    number: "06",
    title: "TOOLS & INFRASTRUCTURE",
    description: "Developer tooling, virtualization, operating environments, and automated delivery.",
    skills: [
      { name: "Linux / POSIX", level: "Advanced", focus: "Kernel CLI, Bash Scripting, Daemons" },
      { name: "Docker", level: "Proficient", focus: "Multi-stage Containers, Reproducible Envs" },
      { name: "Git & GitHub Actions", level: "Advanced", focus: "Trunk-based Workflows, CI/CD" },
      { name: "Vite & Tooling", level: "Proficient", focus: "Modern Bundling, Asset Pipelines" }
    ]
  }
];

