export const siteConfig = {
  name: "Akash Kanagala",
  initials: "AK",
  tagline: "Robotics Engineer · ROS 2 Navigation & Manipulation · Robot Learning · Agentic AI",
  description:
    "Robotics Engineer with 2.5 years across autonomous systems, robot learning, manipulation, and AI development — ROS 2, Nav2, MoveIt 2, imitation learning, computer vision, and LLM-based multi-agent systems, deployed on NVIDIA Jetson and real hardware.",
  email: "kanagalaakash11@gmail.com",
  phone: "+91-7981313853",
  github: "https://github.com/armouredalpha",
  linkedin: "https://www.linkedin.com/in/akashkanagala11/",
  medium: "https://medium.com/@akashkanagala",
  portfolio: "https://akash-kanagala.vercel.app/",
  // WhatsApp number in international format, no "+" (used for wa.me links)
  whatsapp: "917981313853",
  whatsappDisplay: "+91 79813 13853",
  // Your photo: put it at public/profile.jpg
  profilePhoto: "/profile.jpg",
  // Resume link. To change it WITHOUT touching code, set NEXT_PUBLIC_RESUME_URL (see .env.example)
  // to a Google Drive share link or a GitHub raw link. Falls back to the copy in /public/resume.
  resume: process.env.NEXT_PUBLIC_RESUME_URL || "/resume/Akash_Kanagala_Resume.pdf",
  twitter: "#",
}

/** Turns a Google Drive "view" link or a GitHub "blob" link into a direct-download URL; anything else is returned unchanged. */
function toDirectDownload(url: string): string {
  const drive = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
  if (drive) return `https://drive.google.com/uc?export=download&id=${drive[1]}`;
  if (/github\.com\/.+\/blob\//.test(url)) return url.replace("/blob/", "/raw/");
  return url;
}

const resumeUrl = toDirectDownload(
  process.env.NEXT_PUBLIC_RESUME_URL || "/resume/Akash_Kanagala_Resume.pdf",
);

/** Spread onto any resume <a>: forces a download for the bundled PDF and opens external links in a new tab. */
export const resumeLinkProps = {
  href: resumeUrl,
  download: "Akash_Kanagala_Resume.pdf",
  ...(/^https?:/.test(resumeUrl) ? { target: "_blank", rel: "noopener noreferrer" } : {}),
};

/**
 * Pictures and videos for a project live in /public/projects/<folder>/.
 * Drop the files in with the names listed below — anything that is missing is hidden automatically,
 * so the page never shows a broken image.
 */
export type MediaItem = {
  type: "image" | "video"
  src: string
  caption: string
}

export type CaseStudy = {
  problem: string
  approach: string
  highlights: string[]
  stack: { label: string; value: string }[]
  outcome: string
}

export type Project = {
  slug: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  category: "Robotics" | "AI/ML" | "Control Systems" | "Agentic AI" | "Open Source"
  year: string
  cover: string
  featured: boolean
  repo?: string
  /** Extra buttons on the project card and page, e.g. { label: "GitHub", href: "https://…" }, { label: "Demo video", href: "https://…" } */
  links?: { label: string; href: string }[]
  media?: MediaItem[]
  caseStudy?: CaseStudy
}

export const projects: Project[] = [
  {
    slug: "agentic-ros2-assessment",
    title: "Agentic Multi-LLM Assessment System",
    subtitle: "LangGraph multi-agent system that builds, tests, and repairs ROS 2 coding questions",
    description:
      "A multi-agent LangGraph system that turns Markdown requirements into complete ROS 2 workspaces (coding questions) — packages, configurations, and test suites — verified in Docker sandboxes with failure-driven repair loops, and deduplicated against a Supabase pgvector question library.",
    tags: ["LangGraph", "Multi-Agent", "ROS 2", "Docker", "Supabase", "pgvector", "Pydantic", "Python"],
    category: "Agentic AI",
    year: "2026",
    cover: "/projects/agentic-assessment/cover.svg",
    featured: true,
    media: [
      { type: "video", src: "/projects/agentic-assessment/demo.mp4", caption: "Generating a question end to end" },
      { type: "image", src: "/projects/agentic-assessment/screenshot-1.jpg", caption: "Builder GUI: reviewing proposed questions" },
      { type: "image", src: "/projects/agentic-assessment/screenshot-2.jpg", caption: "Build board: plan, workspace, tests, verify, repair" },
    ],
    caseStudy: {
      problem:
        "Writing ROS 2 coding exercises by hand is slow, and the hard part is not the text — it is making sure the workspace builds, the tests are fair, the solution passes, and no two questions repeat. A single-shot LLM prompt guarantees none of that.",
      approach:
        "A LangGraph orchestrator reads Markdown requirements describing the package wanted, proposes questions, and — after a human accepts them — fans out one agent graph per question, all in parallel: plan, workspace (prefill and solution, robot description, launch and config), tests, package, verify. Verification is plain code, not a model: it runs the generated pytest suite against the prefill (every test must fail) and the solution (every test must pass) in a local ROS 2 install or an osrf/ros Docker sandbox. Tests that behave wrongly go back to the writer agents for up to two repair rounds. New questions are embedded with OpenAI text-embedding-3-small and compared against a Supabase pgvector library (HNSW, cosine) to flag near-duplicates.",
      highlights: [
        "Markdown requirements in, complete ROS 2 workspace plus pytest suite out — URDF, launch, Nav2 and SLAM-style configs",
        "Deterministic verifier: tests must fail on the prefill and pass on the solution, in local ROS 2 or a Docker sandbox",
        "Failure-driven repair loop: only objectively failing tests are regenerated, bounded to two rounds",
        "Multi-model orchestration: a different model per task across OpenAI, Anthropic, and Gemini, with per-model budget caps",
        "Supabase pgvector + OpenAI embeddings for semantic deduplication and a reusable question library",
        "Human review gate and an Electron + React GUI; runs are resumable from the run folder",
      ],
      stack: [
        { label: "Agents", value: "LangGraph, parallel per-question graphs, multi-LLM routing" },
        { label: "Verification", value: "pytest, local ROS 2 or Docker (osrf/ros) sandbox" },
        { label: "Storage", value: "Supabase pgvector (HNSW, cosine), OpenAI embeddings" },
        { label: "Languages", value: "Python, Pydantic, TypeScript (GUI)" },
      ],
      outcome:
        "Every generated question is code-verified before it reaches a reviewer — assessment authoring that runs in parallel, repairs its own broken tests, and keeps the question bank free of near-duplicates.",
    },
  },
  {
    slug: "lerobot-imitation",
    title: "Robot Learning with LeRobot",
    subtitle: "Teleoperation, demonstration data, and ACT / π0 policies on SO-101 and OpenArm 2.0",
    description:
      "Teleoperation and manipulation data collection on LeRobot SO-101 and OpenArm 2.0 platforms — demonstration datasets prepared and used with ACT and π0 policy workflows, across roughly 1,000 hours of task data.",
    tags: ["LeRobot", "Imitation Learning", "ACT", "π0", "Teleoperation", "PyTorch"],
    category: "AI/ML",
    year: "2025",
    cover: "/projects/lerobot-openarm/cover.jpg",
    featured: true,
    links: [
      { label: "HF dataset", href: "https://huggingface.co/datasets/NIATphysicalAI/openarm_marker_drawer_3cam" },
      { label: "HF model", href: "https://huggingface.co/NIATphysicalAI/smolvla_openarm_marker_drawer_3cam" },
    ],
    media: [
      { type: "video", src: "/projects/lerobot-openarm/openarm-marker-drawer.mp4", caption: "Bimanual OpenArm picking the marker and placing it in the drawer" },
    ],
    caseStudy: {
      problem:
        "Scripting manipulation tasks joint by joint doesn't generalize and breaks the moment the scene shifts. Imitation learning fixes that — but only with a clean teleoperation pipeline, good demonstrations, and disciplined training.",
      approach:
        "Worked with the LeRobot SO-101 and OpenArm 2.0 platforms for leader–follower teleoperation and manipulation data collection. Prepared demonstration datasets and ran ACT and π0 policy workflows, using roughly 1,000 hours of task data, then deployed the trained policies back on the follower arm for autonomous task execution.",
      highlights: [
        "Leader–follower teleoperation: demonstrations recorded exactly as the robot experiences them",
        "Two platforms: SO-101 and OpenArm 2.0",
        "ACT and π0 policy workflows on curated demonstration datasets",
        "Approximately 1,000 hours of task data collected and used",
        "Published dataset: bimanual OpenArm marker-to-drawer task — 204 episodes, ~84.5k frames at 30 fps, 3 cameras (head + both wrists), in LeRobot format",
        "A SmolVLA policy trained on that dataset",
        "Closed the loop: trained policies execute tasks autonomously on hardware",
      ],
      stack: [
        { label: "Framework", value: "LeRobot (Hugging Face)" },
        { label: "Policies", value: "ACT, π0 (Diffusion Policy explored)" },
        { label: "Training", value: "PyTorch, GPU" },
        { label: "Hardware", value: "SO-101, OpenArm 2.0 leader–follower arms" },
      ],
      outcome:
        "A complete demonstrate → train → deploy loop: tasks taught by showing, not coding — the workflow modern manipulation teams run daily.",
    },
  },
  {
    slug: "f1tenth-autoware",
    title: "F1TENTH × Autoware",
    subtitle: "Autoware autonomy stack with Adaptive Pure Pursuit on a 1/10-scale race car",
    description:
      "Worked with the Autoware stack on an F1TENTH platform — implemented and tuned Adaptive Pure Pursuit for trajectory tracking, with reference path following, adaptive lookahead tuning, and racing-line generation.",
    tags: ["Autoware", "F1TENTH", "ROS 2", "Pure Pursuit", "Control", "Autonomous Racing"],
    category: "Robotics",
    year: "2025",
    cover: "/projects/f1tenth/cover.jpg",
    featured: true,
    media: [
      { type: "video", src: "/projects/f1tenth/demo.mp4", caption: "F1TENTH car driving autonomously" },
      { type: "video", src: "/projects/f1tenth/demo-2.mp4", caption: "Racing-line following" },
      { type: "image", src: "/projects/f1tenth/car-1.jpg", caption: "The F1TENTH platform" },
      { type: "image", src: "/projects/f1tenth/car-2.jpg", caption: "Sensors and compute on the car" },
    ],
    caseStudy: {
      problem:
        "Autoware is built for full-size autonomous vehicles; an F1TENTH car is a fast, twitchy 1/10-scale platform. Getting the industrial stack to drive the small car — and track a path well at speed — is an integration and tuning problem end to end.",
      approach:
        "Brought the Autoware stack onto the F1TENTH platform and implemented Adaptive Pure Pursuit for trajectory tracking. Tuned the adaptive lookahead for small-scale dynamics, worked on reference path following, and generated racing lines for the car to follow.",
      highlights: [
        "Autoware stack running on an F1TENTH platform — real hardware, not a simulation demo",
        "Adaptive Pure Pursuit with lookahead tuned to vehicle speed",
        "Reference path following against generated racing lines",
        "Controller parameter tuning to improve tracking performance",
      ],
      stack: [
        { label: "Autonomy", value: "Autoware, ROS 2" },
        { label: "Platform", value: "F1TENTH 1/10-scale racer" },
        { label: "Control", value: "Adaptive Pure Pursuit, adaptive lookahead" },
        { label: "Languages", value: "Python, C++" },
      ],
      outcome:
        "A working small-scale autonomous racer running the same stack as full-size AVs — proof the industrial toolchain scales down when you understand every layer of it.",
    },
  },
  {
    slug: "multi-robot-fleet",
    title: "Robot Deployment & Multi-Robot Control",
    subtitle: "Task execution across humanoid, quadruped, hexapod, and JetAuto platforms",
    description:
      "Integrated and configured individual robotic platforms to execute task-specific workflows — obstacle traversal, traffic-signal recognition, line following — across humanoid, PuppyPi quadruped, hexapod, and JetAuto robots, with a custom control UI for multi-action execution.",
    tags: ["Deployment", "Humanoid", "Quadruped", "Hexapod", "JetAuto", "Control UI"],
    category: "Robotics",
    year: "2025",
    cover: "/projects/robot-deployment/cover.jpg",
    featured: true,
    media: [
      { type: "video", src: "/projects/robot-deployment/demo-1.mp4", caption: "Humanoid task execution" },
      { type: "video", src: "/projects/robot-deployment/demo-2.mp4", caption: "Quadruped / hexapod behaviours" },
      { type: "video", src: "/projects/robot-deployment/demo-3.mp4", caption: "JetAuto line following and signal recognition" },
      { type: "image", src: "/projects/robot-deployment/photo-1.jpg", caption: "JetAuto, humanoid, hexapod and PuppyPi quadruped on the test arena" },
    ],
    caseStudy: {
      problem:
        "Each robot morphology ships with its own vendor framework and quirks. Getting each platform to run its task reliably — and letting an operator drive them without juggling four codebases — needs adaptation per deployment and a unifying control layer.",
      approach:
        "Integrated and configured each robotic platform for its own task-specific workflow, adapting robot behaviours and control interfaces to the needs of each deployment environment. Extended the vendor frameworks to cover obstacle traversal, traffic-signal recognition, and line following, and built a custom control UI so multi-action sequences can be run from one place.",
      highlights: [
        "Four very different morphologies — legged, wheeled, humanoid",
        "Behaviours: obstacle traversal, traffic-signal recognition, line following",
        "Control interfaces adapted to each deployment environment",
        "Custom operator UI for sequencing multi-action executions",
      ],
      stack: [
        { label: "Platforms", value: "Humanoid, PuppyPi, hexapod, JetAuto" },
        { label: "Behaviours", value: "Traversal, signal recognition, line following" },
        { label: "Interface", value: "Custom multi-robot control UI" },
        { label: "Languages", value: "Python" },
      ],
      outcome:
        "A demo-ready set of robots, each deployed for its own task and drivable from a single UI — without per-platform babysitting.",
    },
  },
  {
    slug: "pipe-crawler-patent",
    title: "Pipe-Crawling Inspection Robot",
    subtitle: "Leech-inspired robot for industrial pipeline inspection — patent application published",
    description:
      "A leech-inspired bidirectional pipeline inspection robot with compliant gripping — ROS 2 control stack with camera and IMU, closed-loop actuation of a Maxon EC 90 Flat BLDC through an EPOS4 controller over CANopen, and a YOLOv8 pipeline for defect detection. Patent Application No. 202531075372 (Published).",
    tags: ["Patent", "ROS 2", "CANopen", "Maxon BLDC", "YOLOv8", "Raspberry Pi", "Gazebo"],
    category: "Control Systems",
    year: "2025",
    cover: "/projects/pipe-crawler/cover.jpg",
    featured: true,
    media: [
      { type: "video", src: "/projects/pipe-crawler/demo.mp4", caption: "Crawling through a test pipe" },
      { type: "image", src: "/projects/pipe-crawler/robot-1.jpg", caption: "The leech-inspired crawler" },
      { type: "image", src: "/projects/pipe-crawler/robot-2.jpg", caption: "Compliant gripping mechanism" },
      { type: "image", src: "/projects/pipe-crawler/cad.jpg", caption: "Mechanical design" },
    ],
    caseStudy: {
      problem:
        "Industrial pipelines need inspection and painting in confined spaces where humans can't go. A crawler must grip compliantly, move bidirectionally, hold position precisely, and see defects as it travels.",
      approach:
        "Designed a leech-inspired locomotion system with compliant gripping and coordinated actuation. Built a ROS 2 control stack integrating camera, IMU, and motor interfaces; used IMU feedback for balance monitoring and camera perception for defect and leakage detection. Implemented closed-loop actuation with an EPOS4 controller and Maxon EC 90 Flat BLDC motor over CANopen, on a distributed microcontroller + Raspberry Pi architecture communicating over I2C. Integrated a YOLOv8 vision pipeline for real-time defect detection.",
      highlights: [
        "Patent Application No. 202531075372 (Published) — leech-inspired coordinated locomotion for in-pipe inspection",
        "Closed-loop motor control of a Maxon EC 90 Flat over CANopen with encoder feedback for synchronized position tracking",
        "Distributed control: microcontrollers + Raspberry Pi over I2C for modularity and fault isolation",
        "YOLOv8 defect detection during traversal — perception-driven inspection",
        "Modular mechanical architecture with custom brackets and mounts, optimized for strength, weight, and assembly",
      ],
      stack: [
        { label: "Motor control", value: "EPOS4, CAN/CANopen, closed-loop" },
        { label: "Actuation", value: "Maxon EC 90 Flat BLDC" },
        { label: "Software", value: "ROS 2, Gazebo, URDF" },
        { label: "Perception", value: "YOLOv8, camera, IMU, Raspberry Pi" },
      ],
      outcome:
        "A published patent application (IIT Kharagpur) for an inspection platform with stable bidirectional locomotion in confined pipelines and live defect detection.",
    },
  },
  {
    slug: "prosthetic-gait-control",
    title: "ML-Driven Prosthetic Control",
    subtitle: "Real-time gait phase detection driving an active ankle — Chanakya Fellowship",
    description:
      "An end-to-end gait phase detection pipeline fusing wearable Movella IMU and FSR sensor data: annotated time-series dataset, XGBoost phase classifier, deployed on Raspberry Pi for real-time inference driving a Maxon DC motor over CAN for adaptive ankle control.",
    tags: ["XGBoost", "IMU", "Sensor Fusion", "Raspberry Pi", "CAN", "Wearables"],
    category: "AI/ML",
    year: "2025",
    cover: "/projects/prosthetic/cover.jpg",
    featured: true,
    media: [
      { type: "image", src: "/projects/prosthetic/prosthetic-1.jpg", caption: "Prosthetic ankle prototype with Raspberry Pi and motor drive" },
      { type: "image", src: "/projects/prosthetic/prosthetic-2.jpg", caption: "Wearable IMU and FSR sensing" },
      { type: "image", src: "/projects/prosthetic/prosthetic-3.jpg", caption: "Motor and electronics" },
      { type: "video", src: "/projects/prosthetic/demo.mp4", caption: "Gait phase detection driving the ankle" },
    ],
    caseStudy: {
      problem:
        "An active ankle prosthesis is only useful if it knows where the wearer is in the gait cycle — in real time, on embedded hardware, from noisy wearable sensors.",
      approach:
        "Fused Movella IMU and FSR (foot pressure) streams into a curated, annotated time-series dataset. Trained an XGBoost classifier for robust gait phase detection, then deployed it on a Raspberry Pi for real-time inference driving Maxon DC motor actuation over CAN — closing the loop from sensing to adaptive ankle control. Carried out under the Chanakya Fellowship (TIH-IoT).",
      highlights: [
        "End to end: wearable sensing → annotated dataset → trained model → real-time actuation",
        "IMU + FSR fusion for phase detection robust to gait variation",
        "XGBoost chosen for reliable, low-latency embedded inference",
        "Maxon DC motor driven over CAN from live model output",
      ],
      stack: [
        { label: "Sensing", value: "Movella IMU, FSR arrays" },
        { label: "Model", value: "XGBoost gait phase classifier" },
        { label: "Deployment", value: "Raspberry Pi, CAN actuation" },
        { label: "Funding", value: "Chanakya Fellowship (TIH-IoT)" },
      ],
      outcome:
        "A working adaptive ankle control loop — ML inference on embedded hardware actuating a real prosthetic joint, delivered under a national fellowship.",
    },
  },
  {
    slug: "so101-cartesian-drawing",
    title: "SO-101 Cartesian Path Planning",
    subtitle: "ROS 2 Control workflow that draws and writes on paper",
    description:
      "A ROS 2 Control-based workflow for the SO-101 arm that generates and executes drawing and handwriting trajectories on paper, using Cartesian path planning with TRAC-IK and Bio-IK inverse kinematics solvers.",
    tags: ["ROS 2", "ROS 2 Control", "TRAC-IK", "Bio-IK", "Cartesian Planning", "SO-101"],
    category: "Robotics",
    year: "2026",
    cover: "/projects/so101-cartesian/cover.jpg",
    featured: false,
    media: [
      { type: "video", src: "/projects/so101-cartesian/drawing.mp4", caption: "SO-101 drawing on paper" },
      { type: "image", src: "/projects/so101-cartesian/drawing-1.jpg", caption: "Handwriting result" },
    ],
    caseStudy: {
      problem:
        "Making an arm write or draw means following a precise Cartesian path with the pen on the paper — joint-space moves are not enough. It needs a planner and an IK solver that behave well along a whole trajectory.",
      approach:
        "Building a ROS 2 Control-based workflow for the SO-101 arm: drawing and handwriting paths are turned into Cartesian trajectories and executed through ROS 2 Control, using the TRAC-IK and Bio-IK inverse kinematics solvers for Cartesian trajectory execution.",
      highlights: [
        "ROS 2 Control hardware interface and controllers for the SO-101",
        "Cartesian path planning for pen trajectories on paper",
        "TRAC-IK and Bio-IK solvers compared for trajectory execution",
      ],
      stack: [
        { label: "Control", value: "ROS 2 Control" },
        { label: "Kinematics", value: "TRAC-IK, Bio-IK" },
        { label: "Planning", value: "Cartesian path planning" },
        { label: "Hardware", value: "SO-101 arm" },
      ],
      outcome:
        "In progress (2026) — turning the SO-101 into a precise drawing and handwriting robot.",
    },
  },
  {
    slug: "robotic-arm-5dof",
    title: "5-DOF Robotic Arm",
    subtitle: "ROS 2 kinematics & motion planning on a 3D-printed serial manipulator",
    description:
      "Designed and 3D-printed a 5-DOF serial manipulator; derived its kinematic model via Denavit–Hartenberg parameters, implemented forward/inverse kinematics, built URDF/XACRO models, and configured a ROS 2–MoveIt 2 pipeline for motion planning and execution.",
    tags: ["ROS 2", "MoveIt 2", "Kinematics", "URDF/XACRO", "3D Printing", "DH Parameters"],
    category: "Robotics",
    year: "2025",
    cover: "/projects/arm-5dof/cover.jpg",
    featured: false,
    media: [
      { type: "video", src: "/projects/arm-5dof/demo.mp4", caption: "MoveIt 2 motion planning on the arm" },
      { type: "image", src: "/projects/arm-5dof/arm-1.jpg", caption: "The 3D-printed arm with servo joints and gripper" },
      { type: "image", src: "/projects/arm-5dof/cad.jpg", caption: "CAD model" },
    ],
    caseStudy: {
      problem:
        "Off-the-shelf arms hide the math. Building a manipulator from scratch — mechanics, kinematics, and planning stack — is the only way to own every layer from CAD to trajectory execution.",
      approach:
        "Designed and 3D-printed a 5-DOF serial manipulator, derived the kinematic model via Denavit–Hartenberg parameters, and implemented forward/inverse kinematics for accurate end-effector pose estimation. Built URDF/XACRO models and configured the ROS 2–MoveIt 2 pipeline for motion planning, trajectory generation, and execution.",
      highlights: [
        "Full DH derivation with FK/IK implemented for the physical arm",
        "URDF/XACRO models matching the printed hardware",
        "MoveIt 2 pipeline: planning, trajectory generation, execution",
        "Designed, printed, and assembled in-house — CAD to motion",
      ],
      stack: [
        { label: "Kinematics", value: "DH parameters, FK/IK" },
        { label: "Planning", value: "ROS 2, MoveIt 2" },
        { label: "Modelling", value: "URDF/XACRO, Fusion 360" },
        { label: "Fabrication", value: "3D printing" },
      ],
      outcome:
        "A complete scratch-built manipulation stack — the kinematics foundations that every later manipulation project stood on.",
    },
  },
  {
    slug: "openrmf-fleet",
    title: "OpenRMF Fleet Management",
    subtitle: "Task-based multi-robot coordination through the RMF fleet integration",
    description:
      "Task-based multi-robot fleet management and navigation coordination with OpenRMF — destination commands such as \"move to Table 1\" are dispatched through the fleet management interface and executed as robot navigation tasks.",
    tags: ["OpenRMF", "ROS 2", "Nav2", "Fleet Management", "Gazebo"],
    category: "Robotics",
    year: "2025",
    cover: "/projects/openrmf/cover.jpg",
    featured: false,
    media: [
      { type: "video", src: "/projects/openrmf/demo.mp4", caption: "Dispatching a task to the fleet" },
      { type: "image", src: "/projects/openrmf/simulation.jpg", caption: "OpenRMF fleet simulation in Gazebo — delivery robots serving a restaurant world" },
      { type: "image", src: "/projects/openrmf/dashboard.jpg", caption: "Fleet dashboard" },
    ],
    caseStudy: {
      problem:
        "Once more than one robot shares a space, someone has to decide who goes where. Operators think in destinations — not in per-robot goal poses.",
      approach:
        "Used OpenRMF for task-based multi-robot fleet management and navigation coordination. Task execution goes through the fleet management interfaces: a destination command such as moving to Table 1 triggers the corresponding robot navigation task through the RMF fleet integration.",
      highlights: [
        "Task-based dispatch through the RMF fleet management interface",
        "Destination commands mapped to robot navigation tasks",
        "Navigation coordination across multiple robots",
      ],
      stack: [
        { label: "Fleet", value: "OpenRMF" },
        { label: "Navigation", value: "ROS 2, Nav2" },
        { label: "Simulation", value: "Gazebo" },
        { label: "Languages", value: "Python" },
      ],
      outcome:
        "High-level destination commands turned into coordinated robot navigation through a fleet manager.",
    },
  },
  {
    slug: "dobot-sdk",
    title: "Dobot Manipulator SDK",
    subtitle: "Custom Python libraries unlocking capabilities absent from the native SDK",
    description:
      "Engineered custom Python libraries for Dobot manipulators — multi-style handwriting generation and 3D-printing extensions, capabilities the native SDK doesn't offer.",
    tags: ["Python", "SDK", "Manipulators", "Dobot", "Motion Control"],
    category: "Robotics",
    year: "2025",
    cover: "/projects/dobot/cover.svg",
    featured: false,
    media: [
      { type: "video", src: "/projects/dobot/handwriting.mp4", caption: "Dobot writing in different styles" },
      { type: "video", src: "/projects/dobot/printing.mp4", caption: "Dobot as a 3D printer" },
      { type: "image", src: "/projects/dobot/print.jpg", caption: "A printed part" },
      { type: "image", src: "/projects/dobot/handwriting.jpg", caption: "Handwriting sample" },
    ],
    caseStudy: {
      problem:
        "The native Dobot SDK covers basic motion but nothing expressive: no handwriting synthesis, no 3D-printing pathway. Anything beyond pick-and-place meant building the library layer yourself.",
      approach:
        "Wrote Python libraries over the low-level Dobot interface: trajectory generation for multi-style handwriting (letterforms mapped to smooth end-effector paths) and an extension pipeline that turns the arms into functional 3D printers.",
      highlights: [
        "Library design over the device interface",
        "Multi-style handwriting generation — letterforms to smooth trajectories",
        "3D-printing extension: slicer output executed on a manipulator",
        "Clean Python API so others can build on it",
      ],
      stack: [
        { label: "Hardware", value: "Dobot manipulators" },
        { label: "Capabilities", value: "Handwriting generation, 3D printing" },
        { label: "Languages", value: "Python" },
        { label: "Interface", value: "Custom SDK layer" },
      ],
      outcome:
        "Capabilities the vendor never shipped — a reusable SDK layer that turned a closed arm into an open platform.",
    },
  },
  {
    slug: "ros2-lyrical-testing",
    title: "ROS 2 Lyrical Luth Testing",
    subtitle: "Open Robotics — Test and Tutorial Party, top 10 contributors worldwide",
    description:
      "Contributed to the ROS 2 Lyrical Luth Test and Tutorial Party and was recognized among the top 10 contributors worldwide for testing, validation, and feedback on the release.",
    tags: ["ROS 2", "Open Source", "Testing", "Validation", "Ubuntu", "Docker"],
    category: "Open Source",
    year: "2026",
    cover: "/projects/lyrical-testing/cover.jpg",
    featured: false,
    media: [
      { type: "image", src: "/projects/lyrical-testing/certificate.jpg", caption: "Top 10 contributor recognition" },
      { type: "image", src: "/projects/lyrical-testing/roscon-india-2026.jpg", caption: "At ROSCon 2026 in my Lyrical t-shirt" },
      { type: "image", src: "/projects/lyrical-testing/testing.jpg", caption: "Testing the release" },
    ],
    caseStudy: {
      problem:
        "A ROS 2 release is only as good as the testing it gets on real machines and real setups before it ships. Open Robotics runs community Test and Tutorial Parties to catch what automated CI cannot.",
      approach:
        "Took part in the ROS 2 Lyrical Luth Test and Tutorial Party: installing and exercising the release, following the tutorials end to end, and reporting validation results and feedback to the maintainers.",
      highlights: [
        "Recognized among the top 10 contributors worldwide",
        "Release testing and validation on real setups",
        "Tutorial walkthroughs with feedback back to the maintainers",
      ],
      stack: [
        { label: "Project", value: "Open Robotics — ROS 2 Lyrical Luth" },
        { label: "Activity", value: "Testing, validation, feedback" },
        { label: "Recognition", value: "Top 10 contributors worldwide" },
      ],
      outcome:
        "Direct contribution to the quality of a ROS 2 release — the same toolchain used across every project on this site.",
    },
  },
]

export const services = [
  {
    icon: "⬡",
    title: "Robotics Engineering",
    description:
      "Full-stack robotics — from URDF and kinematics to autonomous navigation and manipulation on real hardware.",
    items: [
      "ROS 2 / Nav2 / MoveIt 2 systems",
      "Autoware autonomy stacks",
      "Multi-robot fleet orchestration (OpenRMF)",
      "Simulation in Gazebo / Isaac Sim / MuJoCo",
    ],
  },
  {
    icon: "◈",
    title: "Robot Learning & AI",
    description:
      "Imitation learning and LLM-driven agentic pipelines that turn demonstrations and language into robot behaviour.",
    items: [
      "Imitation learning (ACT, π0, Diffusion Policy)",
      "LangGraph multi-agent pipelines",
      "YOLOv8 perception pipelines",
      "RAG & vector-embedding systems",
    ],
  },
  {
    icon: "⌬",
    title: "Embedded & Control",
    description:
      "Closed-loop motor control and edge deployment — the layer where software meets torque.",
    items: [
      "Closed-loop BLDC control (EPOS4)",
      "CAN / CANopen networks",
      "Jetson & Raspberry Pi deployment",
      "PID tuning & system modelling",
    ],
  },
]

export type SkillModule = {
  name: string
  code: string
  domain: "Autonomy" | "Perception" | "AI" | "Simulation" | "Systems" | "Embedded"
  years: number
  projects: number
  related: string[]
  /** logo file in /public/logos, shown on the module when present */
  icon?: string
}

/** Interactive robotics-ecosystem modules — rendered as floating nodes, never bars. */
export const skills: SkillModule[] = [
  { name: "ROS 2", code: "SYS-01", domain: "Autonomy", years: 2, projects: 8, related: ["Nav2", "MoveIt 2", "Gazebo"], icon: "ros.svg" },
  { name: "Nav2 & SLAM", code: "NAV-02", domain: "Autonomy", years: 2, projects: 4, related: ["Cartographer", "Costmaps", "ROS 2"], icon: "nav2.png" },
  { name: "MoveIt 2", code: "MAN-03", domain: "Autonomy", years: 2, projects: 3, related: ["Kinematics", "URDF", "TRAC-IK"], icon: "moveit.png" },
  { name: "Autoware", code: "AVW-04", domain: "Autonomy", years: 1, projects: 1, related: ["F1TENTH", "Pure Pursuit", "Control"] },
  { name: "Imitation Learning", code: "AI-05", domain: "AI", years: 1, projects: 2, related: ["ACT", "π0", "LeRobot"] },
  { name: "LangGraph / Agents", code: "AI-06", domain: "AI", years: 1, projects: 2, related: ["LangChain", "RAG", "Pydantic"] },
  { name: "PyTorch", code: "AI-07", domain: "AI", years: 2, projects: 4, related: ["TensorFlow", "Scikit-learn", "GPU"], icon: "pytorch.svg" },
  { name: "YOLOv8 / Vision", code: "CV-08", domain: "Perception", years: 2, projects: 3, related: ["OpenCV", "Defect Detection", "Jetson"], icon: "opencv.svg" },
  { name: "Sensor Fusion", code: "CV-09", domain: "Perception", years: 1, projects: 2, related: ["IMU", "FSR", "XGBoost"] },
  { name: "Gazebo / Isaac Sim", code: "SIM-10", domain: "Simulation", years: 2, projects: 4, related: ["MuJoCo", "Isaac Lab", "ROS 2"], icon: "gazebo.svg" },
  { name: "URDF / XACRO", code: "SIM-11", domain: "Simulation", years: 2, projects: 4, related: ["DH Params", "CAD", "Gazebo"] },
  { name: "Python", code: "LNG-12", domain: "Systems", years: 4, projects: 9, related: ["C/C++", "Java", "Shell"], icon: "python.svg" },
  { name: "C / C++", code: "LNG-13", domain: "Systems", years: 3, projects: 4, related: ["Embedded", "ROS 2", "Arduino"], icon: "cpp.svg" },
  { name: "Docker / Linux", code: "OPS-14", domain: "Systems", years: 2, projects: 6, related: ["Git", "AWS", "Ubuntu"], icon: "docker.svg" },
  { name: "CAN / CANopen", code: "EMB-15", domain: "Embedded", years: 2, projects: 3, related: ["EPOS4", "Closed-loop", "Maxon"] },
  { name: "Jetson / RasPi", code: "EMB-16", domain: "Embedded", years: 2, projects: 4, related: ["Arduino", "Edge AI", "I2C"], icon: "raspberrypi.svg" },
  { name: "CAD & 3D Printing", code: "MEC-17", domain: "Embedded", years: 4, projects: 5, related: ["SolidWorks", "Fusion 360", "FEA"] },
]

/** Logos shown in the "tools I build with" strip and on project tags (files in /public/logos). */
export const toolLogos: { label: string; file: string }[] = [
  { label: "ROS 2", file: "ros.svg" },
  { label: "Nav2", file: "nav2.png" },
  { label: "MoveIt 2", file: "moveit.png" },
  { label: "Gazebo", file: "gazebo.svg" },
  { label: "Isaac Sim", file: "isaacsim.jpg" },
  { label: "NVIDIA Jetson", file: "nvidia.png" },
  { label: "Raspberry Pi", file: "raspberrypi.svg" },
  { label: "OpenCV", file: "opencv.svg" },
  { label: "PyTorch", file: "pytorch.svg" },
  { label: "Python", file: "python.svg" },
  { label: "C++", file: "cpp.svg" },
  { label: "Docker", file: "docker.svg" },
  { label: "Linux", file: "ubuntu.svg" },
  { label: "Git", file: "git.svg" },
  { label: "AWS", file: "aws.svg" },
]

/** Tag text → logo file, so project tags get the same icons. Keys are lower-case. */
export const tagLogos: Record<string, string> = {
  "ros 2": "ros.svg",
  ros: "ros.svg",
  "ros 2 control": "ros.svg",
  nav2: "nav2.png",
  "moveit 2": "moveit.png",
  gazebo: "gazebo.svg",
  "isaac sim": "isaacsim.jpg",
  jetson: "nvidia.png",
  "raspberry pi": "raspberrypi.svg",
  opencv: "opencv.svg",
  pytorch: "pytorch.svg",
  python: "python.svg",
  "c++": "cpp.svg",
  docker: "docker.svg",
  ubuntu: "ubuntu.svg",
  linux: "ubuntu.svg",
  git: "git.svg",
  aws: "aws.svg",
}

export type LogEntry = {
  year: string
  title: string
  org: string
  description: string
  systems: string[]
  status: "ACTIVE" | "ARCHIVED"
}

/** Career history rendered as command-center mission logs. */
export const timeline: LogEntry[] = [
  {
    year: "2025",
    title: "Robotics Engineer — Product Development",
    org: "NxtWave Disruptive Technologies",
    description:
      "LeRobot teleoperation and imitation learning on SO-101 and OpenArm 2.0 (ACT, π0), Autoware and Adaptive Pure Pursuit on F1TENTH, individual robot deployment and task execution, a multi-agent LangGraph system that generates ROS 2 workspaces, and custom Dobot manipulator libraries — Hyderabad, Oct 2025 to present.",
    systems: ["LeRobot", "Autoware", "ROS 2", "LangGraph"],
    status: "ACTIVE",
  },
  {
    year: "2024",
    title: "Pre-Doctoral Research Fellow",
    org: "IIT Kharagpur",
    description:
      "Leech-inspired pipe-crawling inspection robot (patent application published; EPOS4 closed-loop control over CANopen, YOLOv8 defect detection) and ML-driven prosthetic gait control under the Chanakya Fellowship — Aug 2024 to Sep 2025.",
    systems: ["CANopen", "YOLOv8", "XGBoost", "ROS 2"],
    status: "ARCHIVED",
  },
  {
    year: "2024",
    title: "B.Tech, Mechanical Engineering",
    org: "KITS Warangal",
    description:
      "Mechanical Engineering with a Minor in Electronics & Communication — the mechatronics foundation under everything since.",
    systems: ["Mechanical", "ECE Minor", "CAD", "FEA"],
    status: "ARCHIVED",
  },
  {
    year: "2021",
    title: "Team Captain — Formula Student",
    org: "Team Force Racing (SAE, KITSW)",
    description:
      "Led the Formula Student team in Formula Bharat and the Indian Super Karting Series — Head of Powertrain and SAE Club Chairman. Intake–exhaust design in Ricardo WAVE & ANSYS Fluent, transmission and disc brakes in Fusion 360, electric kart integration, KTM 390 engine wiring.",
    systems: ["Formula Bharat", "Powertrain", "ANSYS", "Fusion 360"],
    status: "ARCHIVED",
  },
]

/** GitHub repo + any extra links for a project, as one list of buttons. */
export function projectLinks(p: Project): { label: string; href: string }[] {
  return [...(p.repo ? [{ label: "GitHub", href: p.repo }] : []), ...(p.links ?? [])]
}

/** Photos for the "Moments" strip on the About page (files live in /public/moments). */
export const moments: MediaItem[] = [
  { type: "image", src: "/moments/iit-kharagpur.jpg", caption: "IIT Kharagpur — Pre-Doctoral Research Fellow, 2024–25" },
  { type: "image", src: "/moments/iit-lab.jpg", caption: "In the lab at IIT Kharagpur, next to a tracked UGV" },
  { type: "image", src: "/projects/lyrical-testing/roscon-india-2026.jpg", caption: "At ROSCon 2026 in my Lyrical t-shirt" },
]

/** Home-hero slideshow: photos of you (and your robots) that fade in one by one. Missing files are skipped. */
export const heroSlides: { src: string; badge: string; pos: string }[] = [
  { src: "/profile.jpg", badge: "ROBOTICS ENGINEER", pos: "center 18%" },
  { src: "/moments/iit-lab.jpg", badge: "IN THE LAB", pos: "center 25%" },
  { src: "/projects/lyrical-testing/roscon-india-2026.jpg", badge: "ROSCON 2026", pos: "center 30%" },
  { src: "/moments/iit-kharagpur.jpg", badge: "IIT KHARAGPUR", pos: "center 30%" },
  { src: "/projects/robot-deployment/photo-1.jpg", badge: "ROBOT DEPLOYMENT", pos: "center" },
  { src: "/projects/arm-5dof/arm-1.jpg", badge: "5-DOF ARM", pos: "center" },
];
