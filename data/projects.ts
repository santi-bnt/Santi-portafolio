export type Category = "Software" | "Robotics" | "Embedded" | "Hardware";
export type EvidenceState = "Completed" | "Implemented" | "Tested" | "In progress" | "Planned";
export type ArchitectureNode = { title: string; detail: string; planned?: boolean; branchStart?: boolean };
export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  description: string;
  goal: string;
  status: string;
  featured: boolean;
  presentationRank: number;
  technologies: string[];
  categories: Category[];
  githubUrl?: string;
  demoUrl?: string;
  websiteUrl?: string;
  images: { src: string; alt: string; caption: string; sourceUrl?: string; cardLabel?: string; width?: number; height?: number; kind?: "render" | "photo" | "screenshot" | "diagram" | "illustration" | "reconstruction" }[];
  videos?: { title: string; description: string; url: string; thumbnail: string; alt: string; sourceUrl: string; width: number; height: number; localVideo?: string }[];
  highlights: string[];
  built: string[];
  architecture: ArchitectureNode[];
  technicalWork: { title: string; description: string }[];
  currentStatus: { state: EvidenceState; description: string }[];
  sources: { label: string; url: string }[];
};

const repo = (name: string) => `https://github.com/santi-bnt/${name}`;
const file = (name: string, path: string) => `${repo(name)}/blob/main/${path}`;

export const projects: Project[] = [
  {
    slug: "internship-radar",
    presentationRank: 1,
    name: "Internship Radar",
    eyebrow: "Personal full stack software project",
    shortDescription: "Full-stack platform for internship discovery, explainable eligibility and fit scoring, application tracking, and tailored resume generation.",
    description: "Internship Radar combines official-source opportunity discovery, eligibility checks, explainable fit scoring, application tracking, and tailored resume generation in one workflow. The public showcase uses fictional candidate data.",
    goal: "Turn opportunity research and application preparation into a traceable workflow, from source and eligibility checks to the resume version prepared for each role.",
    status: "Active development",
    featured: true,
    technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "REST APIs", "LaTeX"],
    categories: ["Software"],
    githubUrl: repo("internship-radar"),
    images: [{ src: "/images/radar-interface.png", alt: "Internship Radar dashboard interface with navigation, pipeline cards, filters, and an empty priority queue in its initial loading state", caption: "UI screenshot · privacy-safe demo", sourceUrl: file("internship-radar", "frontend/app/page.tsx"), width: 1440, height: 1000, kind: "screenshot" }],
    highlights: ["Official-source discovery with provenance and deduplication.", "Technical-fit scoring separated from eligibility hard gates.", "Application history and immutable LaTeX/PDF resume versions."],
    built: ["Next.js App Router interface backed by a server-side API proxy and FastAPI services.", "Source adapters, normalization, explainable ranking, and persistent opportunity/application records.", "Resume Studio and job-specific tailoring with deterministic validation and PDF output."],
    architecture: [{ title: "Next.js", detail: "Interface · server-side proxy" }, { title: "FastAPI", detail: "Discovery · scoring · resumes" }, { title: "PostgreSQL", detail: "Opportunities · applications · versions" }],
    technicalWork: [
      { title: "Evidence before ranking", description: "Official-source adapters normalize roles and retain provenance. Eligibility gates are evaluated separately from technical fit." },
      { title: "Persistent application lifecycle", description: "Saved, applied, expired, and archived states preserve application context and the exact submitted resume version." },
      { title: "Document generation", description: "Structured tailoring plans feed validated LaTeX output. Resume Studio also works without an external AI provider." },
    ],
    currentStatus: [
      { state: "Implemented", description: "Discovery adapters, fit ranking, application tracking, Resume Studio, persistent storage, and LaTeX/PDF generation form the core workflow." },
      { state: "Implemented", description: "The public showcase runs in read-only demo mode; discovery and resume generation are available in a configured installation." },
      { state: "In progress", description: "Application-assistant support is expanding across portals; some integrations currently provide opportunity detection and eligibility details." },
    ],
    sources: [{ label: "README and architecture", url: file("internship-radar", "README.md") }, { label: "Greenhouse discovery implementation", url: file("internship-radar", "backend/app/sources/greenhouse.py") }],
  },
  {
    slug: "cuty",
    presentationRank: 2,
    name: "C.U.T.Y. \u2014 Companion Unit That Yaps",
    eyebrow: "Team robotics project \u2014 integrated hardware demonstration",
    shortDescription: "Team-built companion robot integrating camera-based face tracking, conversational AI, touchscreen interaction, and embedded servo control.",
    description: "C.U.T.Y. is a team-built desk companion that combines conversational AI, camera-based face tracking, touchscreen interaction, and embedded motion control. The integrated system connects Raspberry Pi 5 software to STM32F401 firmware over UART and brings together three servo axes, a carrier board, a 3D-printed enclosure, and a web digital twin. The team demonstrated these elements working together on the physical robot.",
    goal: "Integrate conversational software, computer vision, embedded control, custom electronics, and a physical robotic assembly in a desk companion.",
    status: "Completed project",
    featured: true,
    technologies: ["Python", "C", "Raspberry Pi 5", "STM32F401", "FreeRTOS", "CMSIS-RTOS2", "UART V2", "PWM", "OpenCV", "YuNet", "Gemini Live", "React", "React Three Fiber", "TypeScript", "Three.js", "KiCad", "CadQuery", "FIR filtering"],
    categories: ["Robotics", "Embedded", "Software", "Hardware"],
    githubUrl: repo("C.U.T.Y"),
    websiteUrl: "https://cuty.mx",
    images: [
      { src: "/images/cuty-v17-front-render.png", alt: "Front three-quarter CAD render of the complete white C.U.T.Y. robot with orange details and an expressive face on its screen", caption: "CAD render", sourceUrl: file("C.U.T.Y", "hardware/cad/carcasa_v17_fija/renders/frente_34.png"), width: 1100, height: 1100, kind: "render" },
      { src: "/images/cuty-real.png", alt: "Photograph of the assembled C.U.T.Y. robot on a workbench, with the screen, camera, arms and enclosure visible", caption: "Assembled team robot \u00b7 photo.", sourceUrl: file("C.U.T.Y", "web/public/assembly/cuty-real.png"), width: 589, height: 666, kind: "photo" },
      { src: "/images/cuty-pcb-bringup.jpg", alt: "Photograph of the real C.U.T.Y. carrier PCB with annotated power test points", caption: "Annotated PCB photo", sourceUrl: file("C.U.T.Y", "docs/guides/puesta-en-marcha-electrica/img/donde-medir-cortos.jpg"), width: 1400, height: 1050, kind: "photo" },
      { src: "/images/cuty-carrier-gerber-top.png", alt: "KiCad Gerber preview of the C.U.T.Y. carrier board top layer", caption: "CAD render · carrier PCB", sourceUrl: file("C.U.T.Y", "hardware/electronics/kicad/cuty_carrier/fab/preview/cuty_carrier_top.png"), width: 1600, height: 1473, kind: "diagram" },
      { src: "/images/cuty-v17-xray-render.png", alt: "X-ray CAD render of the C.U.T.Y. enclosure layout", caption: "CAD X-ray visualization of the internal layout.", sourceUrl: file("C.U.T.Y", "hardware/cad/carcasa_v17_fija/renders/rayos_x.png"), width: 1100, height: 1100, kind: "render" },
    ],
    videos: [
      { title: "Touchscreen menu on Raspberry Pi 5", description: "1:40 \u2014 Early Raspberry Pi bench test, before the carrier-board build.", url: "https://drive.google.com/file/d/18gS6-x06Or9xOns-f3th8akWCQ4lYdX0/view?usp=sharing", thumbnail: "/images/cuty-video-menu.jpg", alt: "Video thumbnail of the early C.U.T.Y. touchscreen menu on a Raspberry Pi workbench", sourceUrl: file("C.U.T.Y", "README.md"), width: 640, height: 1138 },
      { title: "Animated face and camera interaction", description: "2:41 \u2014 Early test of the animated face while the camera is moved around.", url: "https://drive.google.com/file/d/18wS_ljNYKt5sPT36ad47nEqohMF8MrIP/view?usp=sharing", thumbnail: "/images/cuty-video-face.jpg", alt: "Video thumbnail of C.U.T.Y.'s animated face and camera module", sourceUrl: file("C.U.T.Y", "README.md"), width: 640, height: 1138 },
    ],
    highlights: [
      "Team-confirmed physical demonstration integrated Raspberry Pi 5, STM32F401 over UART, three servos, camera face tracking, and Gemini Live conversation.",
      "Implemented firmware uses FreeRTOS, interrupt-driven UART V2, bounded trajectories, heartbeat/fault handling, and profile-gated PWM outputs.",
      "Portfolio media distinguishes the assembled robot and PCB photographs from KiCad, CAD, and digital-twin visualizations.",
    ],
    built: [
      "Team-developed Raspberry Pi 5 software combines Gemini Live, OpenCV face detection/tracking, touchscreen expressions, and audio-driven mouth animation.",
      "Team-developed STM32F401 C firmware uses FreeRTOS/CMSIS-RTOS2, interrupt-driven UART V2, bounded trajectories, heartbeat monitoring, fault states, and profile-gated PWM for HEAD_PAN, LEFT_ARM, and RIGHT_ARM.",
      "The optional head-follow path uses a bounded Raspberry-side PID for the camera target. The former body-stabilization PID is not part of the current fixed-base system; no active IMU feedback is implemented.",
      "The React/TypeScript/Three.js digital twin is a frontend visualization and does not command physical actuators. The team also delivered the KiCad carrier-board design and enclosure CAD/print package.",
      "The STM32 applies a five-tap FIR to HEAD_PAN commands. The 511-tap microphone band-pass is optional and disabled by default; no speech-recognition improvement is claimed.",
    ],
    architecture: [
      { title: "Raspberry Pi 5", detail: "Python \u00b7 Gemini Live \u00b7 OpenCV \u00b7 animated touchscreen" },
      { title: "UART V2", detail: "Named-axis goals \u00b7 heartbeat \u00b7 ACK/NACK \u00b7 telemetry" },
      { title: "STM32F401 \u00b7 FreeRTOS", detail: "Interrupt-driven UART \u00b7 motion tasks \u00b7 fault handling" },
      { title: "PWM \u00b7 three servos", detail: "Head \u00b7 left arm \u00b7 right arm \u00b7 profile-gated outputs" },
      { title: "KiCad carrier + enclosure", detail: "Team electronics design \u00b7 CAD/print package" },
      { title: "Web digital twin", detail: "React Three Fiber visualization only \u00b7 no actuator connection" },
    ],
    technicalWork: [
      { title: "Face tracking and PAN control", description: "OpenCV YuNet detection with Haar fallback feeds a smoothed camera target and animated gaze. Optional face following uses a bounded Raspberry-side PID and the guarded motion path; it is distinct from the removed body PID." },
      { title: "Raspberry \u2192 STM32 boundary", description: "The Raspberry motion gate sends allowlisted named-axis targets over UART V2. STM32 firmware owns parsing, state, bounded trajectories, and PWM generation." },
      { title: "FreeRTOS motion control", description: "STM32 firmware uses interrupt-driven USART2, separate RTOS tasks, heartbeat timeout, explicit ARM/START commands, fault handling, calibration-profile checks, and gated PWM outputs." },
      { title: "Integrated system", description: "The team demonstrated the Raspberry Pi 5, STM32F401/UART link, three servos, camera face tracking, and Gemini Live conversation working together on the robot." },
      { title: "Electronics, enclosure and digital twin", description: "The team developed a KiCad carrier board, enclosure CAD and print package, and a React Three Fiber visualization of the robot." },
    ],
    currentStatus: [
      { state: "Completed", description: "Team project demonstrating Raspberry Pi 5 software, an STM32F401 UART link, three servos, camera face tracking, and Gemini Live conversation integrated on the robot." },
      { state: "Implemented", description: "Raspberry Pi software, STM32F401 FreeRTOS firmware, UART V2 communication, three-axis PWM, OpenCV tracking, KiCad electronics, and a web digital twin." },
    ],
    sources: [
      { label: "Project overview, status, photo, videos and team credits", url: file("C.U.T.Y", "README.md") },
      { label: "Architecture, subsystem ownership, and facial PID boundary", url: file("C.U.T.Y", "docs/architecture.md") },
      { label: "STM32F401 / FreeRTOS firmware and UART V2", url: file("C.U.T.Y", "stm32/blackpill_uart/README.md") },
      { label: "Hardware validation guide", url: file("C.U.T.Y", "docs/guides/robot-validation.md") },
      { label: "KiCad carrier board and production files", url: file("C.U.T.Y", "hardware/electronics/kicad/cuty_carrier/README.md") },
      { label: "Digital twin scope and web implementation", url: file("C.U.T.Y", "web/README.md") },
      { label: "Project media and video mapping", url: file("C.U.T.Y", "media/README.md") },
      { label: "Team credits", url: file("C.U.T.Y", "CITATION.cff") },
    ],
  },
  {
    slug: "tuki",
    presentationRank: 3,
    name: "TUKI",
    eyebrow: "Five-Finger Robotic Hand & Digital Twin",
    shortDescription: "Five-finger robotic hand with camera tracking, signal filtering, embedded servo control, and an interactive web digital twin.",
    description: "TUKI combines a five-finger digital twin, camera-based hand tracking, adaptive signal filtering, and embedded control firmware. Its interactive interface supports independent finger poses, gesture presets, and motion sequence recording and playback.",
    goal: "Connect visual motion input, signal processing, interactive simulation, and embedded command handling for a tendon-driven robotic hand.",
    status: "Active development",
    featured: true,
    technologies: ["C", "TypeScript", "Next.js", "Three.js", "MediaPipe", "FRDM-KL25Z", "ESP32", "React Three Fiber", "UART", "PWM", "Digital Signal Processing"],
    categories: ["Robotics", "Embedded"],
    githubUrl: repo("T.U.K.I."),
    demoUrl: "https://tuki-arm.vercel.app/",
    images: [
      { src: "/images/tuki-v2n-v4-r1.webp", alt: "Three-quarter render of TUKI's V2N five-finger hand with the V4 R1 forearm and electronics enclosure", caption: "CAD render · digital twin", sourceUrl: file("T.U.K.I.", "web/public/images/tuki-v2n-v4-r1-technology-hero-3q.webp"), width: 273, height: 749, kind: "render" },
      { src: "/images/tuki-v2n-v4-r1-exterior.png", alt: "TUKI V2N + V4 R1 in the original browser viewer, showing the five-finger hand, forearm enclosure, and Exterior, Interior, and Exploded controls", caption: "UI screenshot · 3D viewer", sourceUrl: file("T.U.K.I.", "web/public/images/tuki-v4-r1-exterior.png"), width: 959, height: 590, kind: "screenshot" },
    ],
    highlights: ["Independent five-finger poses, gestures, and sequence playback.", "MediaPipe tracking, per-finger calibration, and adaptive One Euro filtering.", "FRDM-KL25Z PWM firmware with ramps, watchdog, STOP/DISARM, and an ESP32 UART bridge."],
    built: ["An interactive Next.js digital twin with React Three Fiber and Three.js, five independent finger controls, gesture presets, and sequence recording/playback.", "Browser-based MediaPipe tracking with individual open/closed finger calibration and adaptive One Euro filtering.", "Signal Lab to visualize detected, calibrated, and filtered signals using the same HandPoseProcessor as camera tracking.", "C firmware sources for FRDM-KL25Z with five SG90 PWM channels, motion ramps, watchdog refresh, link timeout, and STOP/DISARM command handling, plus an ESP32 UART bridge."],
    architecture: [
      { title: "MediaPipe → One Euro", detail: "Browser landmarks · per-finger calibration" },
      { title: "Next.js / React Three Fiber", detail: "Digital twin · gestures · playback · Signal Lab" },
      { title: "ESP32 → UART → FRDM-KL25Z", detail: "Separate embedded firmware path", branchStart: true },
      { title: "PWM / SG90 channels", detail: "Motion ramps · watchdog · STOP / DISARM" },
    ],
    technicalWork: [
      { title: "One visual signal pipeline", description: "MediaPipe landmarks become five normalized flexion inputs. Each finger has independent calibration and One Euro filtering, with dead-zone and speed limiting. Signal Lab exercises that same processor with adjustable synthetic inputs." },
      { title: "Interactive motion ownership", description: "A shared pose controller coordinates manual inputs, gestures, camera tracking, and recorded playback. React Three Fiber renders the articulated V2N + V4 R1 assembly without introducing a second source of pose state." },
      { title: "Embedded commands and output control", description: "The ESP32 validates and forwards serial commands. FRDM-KL25Z firmware validates pulse targets, ramps PWM output, and handles a UART timeout and hardware watchdog. STOP freezes pending targets; DISARM drives PWM outputs low." },
    ],
    currentStatus: [{ state: "In progress", description: "The web digital twin, tracking pipeline, controls, and embedded firmware are implemented. Physical hardware development remains a single-finger prototype." }],
    sources: [{ label: "Project overview", url: file("T.U.K.I.", "README.md") }, { label: "Visual processing and embedded control", url: file("T.U.K.I.", "docs/CONTROL_AND_FILTERS.md") }, { label: "One Euro filter and per-finger calibration", url: file("T.U.K.I.", "web/src/lib/hand-tracking.ts") }, { label: "Firmware architecture", url: file("T.U.K.I.", "firmware/README.md") }, { label: "Active model and image provenance", url: file("T.U.K.I.", "docs/ASSET_LICENSES.md") }],
  },
  {
    slug: "skiliair",
    presentationRank: 4,
    name: "SkiliAir",
    eyebrow: "Sensor acquisition & connected hardware",
    shortDescription: "Raspberry Pi air-quality monitor that samples dust levels, stores readings, and displays live measurements with local alerts.",
    description: "SkiliAir connects a Raspberry Pi dust sensor to local indicators, a Flask REST API, MySQL reading history, and a Chart.js dashboard. Threshold logic also controls a buzzer and ventilation fan.",
    goal: "Bring sensor readings, historical data, local status, and threshold-driven ventilation into one connected monitor.",
    status: "Prototype development",
    featured: true,
    technologies: ["Python", "Raspberry Pi", "Flask", "MySQL", "Chart.js", "I2C", "GPIO"],
    categories: ["Embedded", "Software"],
    githubUrl: repo("raspberrypi-air-quality-monitor"),
    images: [
      { src: "/images/skiliair-enclosure.webp", alt: "Closed octagonal SkiliAir enclosure with a front LCD and a visible ventilation fan beneath the grille", caption: "Enclosure Design", cardLabel: "Enclosure visualization", sourceUrl: file("raspberrypi-air-quality-monitor", "README.md"), width: 1226, height: 1283, kind: "reconstruction" },
      { src: "/images/skiliair-internal-hardware.webp", alt: "Original SkiliAir prototype photograph showing internal electronics, jumper wiring, and the LCD assembly", caption: "Internal Hardware", sourceUrl: file("raspberrypi-air-quality-monitor", "README.md"), width: 977, height: 1021, kind: "photo" },
    ],
    highlights: ["Sensor acquisition through an I2C ADC and Flask data endpoints.", "MySQL reading history and live Chart.js visualization.", "LCD status plus threshold-based LED, buzzer, and fan control."],
    built: ["Python sensor acquisition and dust-concentration calculation using an I2C ADC.", "Flask endpoints for current readings, history, and manual fan/buzzer control.", "MySQL logging threads, a 16×2 LCD driver, and threshold-driven GPIO outputs."],
    architecture: [{ title: "Sensor → I2C ADC", detail: "Voltage and dust acquisition" }, { title: "Raspberry Pi / Flask", detail: "GPIO control · LCD · REST" }, { title: "MySQL + Chart.js", detail: "Historical readings · visualization" }],
    technicalWork: [{ title: "One acquisition path, several outputs", description: "Readings feed local indicators and REST responses. A separate logging loop writes concentration values to MySQL." }, { title: "Local hardware feedback", description: "Threshold logic selects LED state, buzzer activation, and ventilation. API routes allow manual fan and buzzer control." }],
    currentStatus: [{ state: "Implemented", description: "Sensor acquisition, REST routes, MySQL persistence, LCD output, and threshold-driven GPIO control form the monitor software." }],
    sources: [{ label: "Project README", url: file("raspberrypi-air-quality-monitor", "README.md") }, { label: "Acquisition, API, logging, and GPIO code", url: file("raspberrypi-air-quality-monitor", "app.py") }],
  },
  {
    slug: "dc-motor-control",
    presentationRank: 5,
    name: "DC Motor Position Control",
    eyebrow: "Real-time embedded control · WebXR interface",
    shortDescription: "Encoder-based motor positioning with a 10 ms ESP32 control loop, selectable controllers, remote setpoints, and telemetry.",
    description: "An ESP32-based motor positioning system closes the loop with an incremental encoder and BTS7960 driver. MQTT connects the local controller to a web dashboard and Meta Quest WebXR interface for setpoints and telemetry.",
    goal: "Run periodic feedback control locally while exposing setpoints, controller state, and telemetry through a remote interface.",
    status: "Completed academic project",
    featured: true,
    technologies: ["C++", "ESP32", "FreeRTOS", "PID", "PWM", "BTS7960", "MQTT", "REST", "WebSockets", "WebXR"],
    categories: ["Embedded", "Hardware", "Robotics"],
    githubUrl: `${repo("Analysis-of-Control-Systems")}/tree/main/Project`,
    images: [{ src: "/images/webxr-motor-interaction.svg", alt: "Reconstructed WebXR motor-control view with a draggable target ball on a minus 180 to plus 180 degree rail, unavailable telemetry fields, Stop Motor and Reset buttons, and a controller ray", caption: "Concept illustration · WebXR scene.", sourceUrl: file("Analysis-of-Control-Systems", "Project/quest3/src/escena.ts"), width: 1500, height: 1000, kind: "reconstruction" }],
    videos: [{ title: "DC Motor Control with Meta Quest", description: "59 s · Original MP4 hosted with the portfolio.", url: "https://drive.google.com/file/d/12N1Gltyewns34_CadHbi_T2PODK1XmWu/view?usp=sharing", thumbnail: "/images/dc-motor-video.jpg", alt: "Frame from the DC motor control recording, showing the motor and interface", sourceUrl: "https://drive.google.com/file/d/12N1Gltyewns34_CadHbi_T2PODK1XmWu/view?usp=sharing", width: 960, height: 270, localVideo: "/videos/dc-motor.mp4" }],
    highlights: ["10 ms FreeRTOS control task with incremental-encoder feedback.", "BTS7960 PWM actuation and selectable P/PI/PID control.", "Remote setpoints, MQTT telemetry, and a WebXR client."],
    built: ["A periodic ESP32 control task with interrupt-based encoder counting and PWM output.", "Selectable P/PI/PID code, conditional integral anti-windup, and bounded output.", "Communication separated from control, with stop behavior on disconnect or expired commands."],
    architecture: [{ title: "Dashboard / WebXR", detail: "Setpoints · REST / WebSockets" }, { title: "API → MQTT → ESP32", detail: "Commands and telemetry" }, { title: "10 ms control loop", detail: "Encoder → controller → BTS7960" }],
    technicalWork: [{ title: "Control timing", description: "A pinned FreeRTOS task uses vTaskDelayUntil for its configured 10 ms period. Encoder updates are protected across interrupt and task contexts." }, { title: "Feedback and actuation", description: "The measured encoder angle closes the loop. PWM magnitude and direction drive the BTS7960; disabled commands clear the integrator and stop the motor." }, { title: "Controller configuration", description: "P is the current default; PI and PID options are also implemented. Controller selection is explicit, with configurable gains for motor-specific tuning." }],
    currentStatus: [{ state: "Implemented", description: "The controller includes local encoder feedback, a configured 10 ms loop, selectable controllers, driver output, remote setpoints, and telemetry. P is the current default." }],
    sources: [{ label: "Controller configuration", url: file("Analysis-of-Control-Systems", "Project/ESP32/README.md") }, { label: "FreeRTOS control implementation", url: file("Analysis-of-Control-Systems", "Project/ESP32/src/ControlPosicion.cpp") }, { label: "Dashboard and API", url: file("Analysis-of-Control-Systems", "Project/ESP_Web_page/README.md") }],
  },
  {
    slug: "satzivo",
    presentationRank: 6,
    name: "satzivo",
    eyebrow: "Full-stack German learning platform",
    shortDescription: "Full-stack German learning platform with interactive exercises, spaced-repetition flashcards, and cloud-synced study progress.",
    description: "satzivo is an independent Goethe A2 preparation platform with reading, listening, writing, speaking, vocabulary, and exam practice. Its React interface connects to an Express API and Supabase for authenticated, cloud-synced learning data.",
    goal: "Combine structured practice, feedback, spaced review, and persistent progress in a bilingual study workflow.",
    status: "Deployed · active development",
    featured: false,
    technologies: ["React", "TypeScript", "Node.js", "Supabase", "PostgreSQL", "Express", "JavaScript", "Vite", "Vercel"],
    categories: ["Software"],
    githubUrl: repo("satzivo"),
    websiteUrl: "https://satzivo.vercel.app",
    images: [
      { src: "/images/satzivo-dashboard-redacted.webp", alt: "satzivo dashboard in English showing a demo learner account, Goethe A2 preparation navigation, practice statistics, and study progress", caption: "UI screenshot · demo account.", sourceUrl: "https://satzivo.vercel.app", width: 2539, height: 1413, kind: "screenshot" },
      { src: "/images/satzivo-system.svg", alt: "satzivo architecture illustration linking German practice in Spanish and English to a React interface, an Express API, and Supabase Auth with PostgreSQL row-level security", caption: "Architecture illustration.", sourceUrl: file("satzivo", "README.md"), width: 1500, height: 1000, kind: "illustration" },
    ],
    videos: [{ title: "Goethe A2 Exam Practice Walkthrough", description: "26 s · English walkthrough of Goethe A2 practice, with Practice Mode, timed Exam Mode, and an interactive grammar exercise.", url: "https://drive.google.com/file/d/1AOjbEf_U9s-lnWiXif5zwVtcDVHIORFz/view?usp=sharing", thumbnail: "/images/satzivo-exam-demo-poster.webp", alt: "satzivo Goethe A2 practice exercise with Practice Mode, timed Exam Mode, and an interactive grammar question", sourceUrl: "https://drive.google.com/file/d/1AOjbEf_U9s-lnWiXif5zwVtcDVHIORFz/view?usp=sharing", width: 2544, height: 1418, localVideo: "/videos/satzivo-demo.mp4" }],
    highlights: ["Authenticated study progress with Supabase Auth and PostgreSQL RLS.", "Exam practice, spaced repetition, and Spanish/English support.", "301-entry local dictionary with an attributed external fallback."],
    built: ["React/TypeScript learning flows for lessons, practice, exam simulations, writing, speaking, flashcards, and study statistics.", "Express APIs with verified user access tokens, cloud session persistence, and user-scoped PostgreSQL policies.", "Adapted SM-2 review scheduling and a curated dictionary with contextual examples and cached Wiktionary fallback.", "Spanish/English interfaces and feedback, plus optional server-configured AI writing feedback and transcription."],
    architecture: [{ title: "React / TypeScript", detail: "Practice · exams · flashcards · ES / EN" }, { title: "Node.js / Express", detail: "Verified tokens · study API · feedback" }, { title: "Supabase", detail: "Auth · PostgreSQL RLS · private storage" }],
    technicalWork: [
      { title: "User-scoped persistence", description: "The API verifies access tokens through Supabase Auth. Sessions, attempts, flashcards, and recordings use user-scoped database policies; cloud updates handle stale revisions rather than silently overwriting newer progress." },
      { title: "Practice and review", description: "Exam Mode uses server-held deadlines and audio-play limits. Flashcards use a documented SM-2 adaptation, while dictionary lookups separate curated local entries from attributed external definitions." },
      { title: "Writing and speaking feedback", description: "Learners can save writing and speaking responses. Configured AI services provide feedback and transcription; built-in writing guidance uses an indicative checklist." },
    ],
    currentStatus: [{ state: "Implemented", description: "The platform includes bilingual study modules, exams, flashcards, dictionary lookup, authenticated cloud routes, and user-scoped database policies. Deployed learning progress is account-based." }, { state: "In progress", description: "The project is expanding its learning content and independent language review; AI feedback and transcription depend on deployment configuration." }],
    sources: [{ label: "Project overview and feature notes", url: file("satzivo", "README.md") }, { label: "Cloud authentication and study API", url: file("satzivo", "server/cloud/study.js") }, { label: "PostgreSQL schema and RLS policies", url: file("satzivo", "supabase/migrations/202611080001_initial_private_data.sql") }, { label: "Dictionary inventory and coverage", url: file("satzivo", "reports/dictionary-coverage.json") }, { label: "Verification report", url: file("satzivo", "docs/verification.md") }],
  },
  {
    slug: "fpga-digital-design",
    presentationRank: 7, name: "FPGA Digital Design & Simulation", eyebrow: "RTL & verification",
    shortDescription: "Verilog digital designs combining UART communication, finite-state machines, PWM, accelerometer input, and simulation testbenches.",
    description: "A set of FPGA digital-design projects covering combinational and sequential logic, finite-state machines, UART, PWM, VGA, and accelerometer-oriented integration for Intel MAX 10 / DE10-Lite.",
    goal: "Apply RTL design, simulation, and FPGA-oriented system integration across digital logic exercises.", status: "Completed coursework", featured: false,
    technologies: ["Verilog", "FPGA", "Intel MAX 10", "UART", "Testbench simulation"], categories: ["Hardware", "Embedded"], githubUrl: repo("Verilog"),
    images: [
      { src: "/images/fpga-de10-lite-concept.webp", alt: "Stylized illustration of a blue DE10-Lite FPGA board with a MAX 10 chip, GPIO and expansion headers, six displays, switches, and USB and VGA connectors", caption: "Concept illustration.", sourceUrl: "https://www.terasic.com.cn/attachment/archive/1021/image/DE10-Lite_layout_top.jpg", width: 1500, height: 1000, kind: "illustration" },
      { src: "/images/de10-lite-reference.jpg", alt: "Terasic manufacturer reference image of the blue DE10-Lite FPGA board with its MAX 10 chip, switches, displays, and expansion connectors", caption: "Manufacturer reference photo.", sourceUrl: "https://www.terasic.com.cn/attachment/archive/1021/image/DE10-Lite_layout_top.jpg", width: 1200, height: 806, kind: "photo" },
    ],
    highlights: ["UART TX/RX modules and simulation testbench.", "FSM, PWM, VGA, and accelerometer integration exercises."],
    built: ["Combinational/sequential modules, top-level wrappers, and simulation testbenches.", "UART transmitter/receiver with asynchronous input synchronization.", "Accelerometer-oriented integration with PWM and display logic."],
    architecture: [{ title: "Verilog RTL", detail: "Logic · FSM · UART" }, { title: "Testbench", detail: "Stimulus · waveforms" }, { title: "MAX 10 target", detail: "Quartus projects · board wrappers" }],
    technicalWork: [{ title: "UART at RTL level", description: "Separate TX/RX state machines implement serial framing. The receive path includes a two-stage synchronizer, and a loopback testbench sends example bytes." }],
    currentStatus: [{ state: "Implemented", description: "The coursework includes RTL modules, UART testbenches and waveforms, and Intel FPGA project files." }],
    sources: [{ label: "Project overview", url: file("Verilog", "README.md") }, { label: "UART design and simulation", url: file("Verilog", "Practices/Practice_6_UART/README.md") }],
  },
  {
    slug: "tic-cat-toe",
    presentationRank: 8, name: "Tic-Cat-Toe Cartesian Robot", eyebrow: "Meta Quest & physical interaction",
    shortDescription: "Cartesian robotic system integrating virtual reality, wireless communication, and closed-loop motion control for interactive gameplay.",
    description: "Cartesian robotic system integrating virtual reality, wireless communication, and closed-loop motion control for interactive gameplay.",
    goal: "Connect Meta Quest gameplay to coordinated Cartesian motion, encoder feedback, and sensor-based game decisions.", status: "Completed team project", featured: false,
    technologies: ["C++", "Arduino", "ESP32", "ESP32-S3", "BLE", "UART", "PID"], categories: ["Robotics", "Embedded"], githubUrl: `${repo("Analysis-of-Control-Systems")}/tree/main/game`,
    images: [{ src: "/images/tic-cat-toe-vr.svg", alt: "Concept reconstruction of a Meta Quest tic-tac-toe interaction showing a virtual board, a schematic Cartesian carriage, a target cell and a controller ray", caption: "Concept illustration.", sourceUrl: file("Analysis-of-Control-Systems", "game/README.md"), width: 1500, height: 1000, kind: "reconstruction" }],
    videos: [
      { title: "Initial Hardware Integration Test", description: "1 min 29 s · Team test of the Meta Quest gameplay and Cartesian robot.", url: "https://drive.google.com/file/d/1nqwA9axBqRkADD1vAZuHD0s31LBe4D8G/view?usp=sharing", thumbnail: "/images/tic-cat-toe-prueba1.jpg", alt: "Team testing Tic-Cat-Toe around the Cartesian robot while the virtual board is visible", sourceUrl: "https://drive.google.com/file/d/1nqwA9axBqRkADD1vAZuHD0s31LBe4D8G/view?usp=sharing", width: 960, height: 269 },
      { title: "Mixed Reality Gameplay Demonstration", description: "4 min 29 s · Stereo Quest capture of the working game during a team demonstration.", url: "https://drive.google.com/file/d/1JBA71WN50Dz40CQce6cUPVEovs9jez5n/view?usp=sharing", thumbnail: "/images/tic-cat-toe-funcionando.jpg", alt: "Stereo Meta Quest capture of the Tic-Cat-Toe game during a team demonstration", sourceUrl: "https://drive.google.com/file/d/1JBA71WN50Dz40CQce6cUPVEovs9jez5n/view?usp=sharing", width: 960, height: 540 },
    ],
    highlights: ["BLE input and state exchange with ESP32-S3.", "UART axis coordination, encoder feedback, and homing firmware."],
    built: ["Dual-controller design: ESP32-S3 coordinates the Quest game, BLE state, LDR cell detection, and Y-axis position control; a separate ESP32 controls the X axis.", "The ESP32-S3 and ESP32 exchange checksummed UART setpoints, telemetry, and homing state.", "Both axes use encoder-based PID position control and automatic homing."],
    architecture: [{ title: "Meta Quest", detail: "Player input and game state" }, { title: "BLE → ESP32-S3", detail: "Game · Y axis · LDRs" }, { title: "UART → ESP32", detail: "X axis · encoder feedback" }],
    technicalWork: [{ title: "Dual-controller architecture", description: "The ESP32-S3 integrates BLE communication with the Quest application, LDR-based board-cell detection, and Y-axis position control. The second ESP32 runs the X-axis position loop. Checksummed UART messages coordinate setpoints, telemetry, and homing between controllers." }],
    currentStatus: [{ state: "Completed", description: "Team project integrating Quest gameplay, BLE and UART communication, encoder-based PID position control, LDR cell detection, and automatic homing." }],
    sources: [{ label: "System, calibration limits, and upstream credits", url: file("Analysis-of-Control-Systems", "game/README.md") }],
  },
  {
    slug: "matt",
    presentationRank: 9, name: "MATT Writing Robot", eyebrow: "Web-controlled embedded prototype",
    shortDescription: "Web-controlled writing robot coordinating Firebase commands, ESP32 communication, UART acknowledgments, and FRDM-KL25Z motion control.",
    description: "MATT links a browser-based writing interface and Firebase command queue to ESP32 firmware, then coordinates status and motion requests with a FRDM-KL25Z controller over UART.",
    goal: "Coordinate a remote writing interface, wireless command handling, and embedded robot control across microcontrollers.", status: "Prototype in development", featured: false,
    technologies: ["C", "C++", "ESP32", "FRDM-KL25Z", "UART", "Firebase"], categories: ["Robotics", "Embedded", "Software"], githubUrl: repo("-MATT-"),
    images: [
      { src: "/images/matt-system-illustration.svg", alt: "Illustration of MATT writing an unfinished M in the center of a whiteboard. Blue brackets and points mark earlier HELLO and ABC lettering and a diagram; the camera observer scans the active letter and sends a conceptual target command.", caption: "Concept illustration · vision flow.", sourceUrl: file("-MATT-", "README.md"), width: 1500, height: 1000, kind: "illustration" },
      { src: "/images/matt-interface.png", alt: "MATT Robot Writer web control interface with writing commands, a command queue, and board controls; no Firebase or robot connection", caption: "UI screenshot · static interface.", sourceUrl: file("-MATT-", "HTTML/index.html"), width: 1440, height: 1000, kind: "screenshot" },
      { src: "/images/matt-assembled-robot.webp", alt: "Assembled MATT writing robot with its white marker carriage, blue linkage, keypad, and black enclosure", caption: "Assembled Robot", width: 1495, height: 877, kind: "photo" },
    ],
    highlights: ["Firebase command handling on ESP32.", "UART acknowledgments, status messages, and cancellation handling."],
    built: ["ESP32 modules for connectivity, Firebase commands, robot actions, and display status.", "UART command formatting and reply parsing for the KL25Z interface."],
    architecture: [{ title: "Web / Firebase", detail: "Commands and status" }, { title: "ESP32", detail: "Wireless bridge" }, { title: "UART → FRDM-KL25Z", detail: "Embedded actuation layer" }],
    technicalWork: [{ title: "Command lifecycle", description: "UART code handles completion/status messages, timeouts, cancellation, and safe text normalization before forwarding commands." }],
    currentStatus: [{ state: "In progress", description: "The team prototype connects web and Firebase commands to ESP32 and KL25Z firmware. The current control path handles UART status, timeouts, cancellation, and command normalization." }],
    sources: [{ label: "Prototype overview", url: file("-MATT-", "README.md") }, { label: "UART command handling", url: file("-MATT-", "ESP32/src/KL25ZSerial.cpp") }],
  },
  {
    slug: "remote-pc",
    presentationRank: 10,
    name: "Remote PC",
    eyebrow: "Secure IoT & embedded systems project",
    shortDescription: "Staged remote PC power-control system linking an ESP32 servo, authenticated web API, MQTT/TLS notifications, and command state.",
    description: "Remote PC combines an authenticated web dashboard, Redis-backed command lifecycle, MQTT/TLS notifications, and ESP32 servo control to request a guarded computer power-button press.",
    goal: "Build a secure control path that tracks remote commands from authorization through device actuation and reported computer availability.",
    status: "Prototype development",
    featured: false,
    technologies: ["C++", "Arduino", "ESP32", "PlatformIO", "Next.js", "TypeScript", "Auth.js", "Upstash Redis", "MQTT/TLS", "HMAC"],
    categories: ["Embedded", "Software", "Hardware"],
    githubUrl: "https://github.com/santi-bnt/remote-pc-open",
    images: [{ src: "/images/remote-pc-cover-illustration.png", alt: "Original conceptual illustration of a laptop, an ESP32 and SG90 servo at the power button, and a phone displaying a remote-control dashboard", caption: "Concept illustration.", sourceUrl: "https://github.com/santi-bnt/remote-pc-open/blob/main/docs/ARCHITECTURE.md", width: 1672, height: 941, kind: "illustration" }],
    highlights: [
      "Local ESP32 dashboard with Wi-Fi provisioning, Wake-on-LAN diagnostics, and safety-bounded servo calibration.",
      "Remote command flow uses authenticated HTTPS, Redis as source of truth, and MQTT/TLS as a wake-up notification path.",
      "Command identifiers, expiration, idempotence, and explicit status distinguish actuation from Windows boot confirmation.",
    ],
    built: [
      "Modular PlatformIO firmware with Arduino C++, TLS communications, persistent configuration, and GPIO13 SG90 control.",
      "Next.js dashboard/API with Google allowlisting, CSRF and origin checks, HMAC-authenticated device requests, Redis command lifecycle, and MQTT notifications.",
      "Optional Windows heartbeat agent reports system status to the application.",
    ],
    architecture: [
      { title: "iPhone / Web PWA", detail: "Authenticated dashboard" },
      { title: "Next.js + Redis", detail: "Authorization · command source of truth" },
      { title: "MQTT/TLS + HTTPS", detail: "Notification · authenticated fetch" },
      { title: "ESP32 + SG90", detail: "Bounded local actuation" },
    ],
    technicalWork: [
      { title: "Two-stage command delivery", description: "MQTT is a non-retained notification that prompts an authenticated HTTPS poll; Redis remains authoritative, so transport reconnects do not execute old or duplicate actions." },
      { title: "Explicit command and device state", description: "The system models pending, received, executing, completed, failed, expired, cancelled, and unknown states instead of treating a delivery acknowledgement as proof that Windows started." },
      { title: "Guarded local actuation", description: "Servo timing and positions are bounded, and startup or reconnect does not initiate motion. Command delivery, device actuation, and reported computer status remain separate states." },
    ],
    currentStatus: [{ state: "Implemented", description: "The prototype combines ESP32 firmware, a web API and dashboard, MQTT/TLS messaging, Redis command coordination, and an optional Windows heartbeat agent." }],
    sources: [],
  },
];
