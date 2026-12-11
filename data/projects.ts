export type Category = "Software" | "Robotics" | "Embedded" | "Hardware";
export type EvidenceState = "Implemented" | "Tested" | "In progress" | "Planned";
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
  technologies: string[];
  categories: Category[];
  githubUrl: string;
  demoUrl?: string;
  websiteUrl?: string;
  images: { src: string; alt: string; caption: string; sourceUrl: string; width?: number; height?: number; kind?: "render" | "photo" | "screenshot" | "diagram" | "illustration" | "reconstruction" }[];
  videos?: { title: string; description: string; url: string; thumbnail: string; alt: string; sourceUrl: string; width: number; height: number }[];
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
    name: "Internship Radar",
    eyebrow: "Personal full stack software project",
    shortDescription: "An explainable platform for internship discovery, application tracking, and tailored resumes.",
    description: "A personal full stack project that brings opportunity discovery, eligibility analysis, application history, and resume preparation into one workflow. The public repository is a privacy-safe showcase with fictional candidate data; it is not a record of employment.",
    goal: "Make opportunity research and application preparation traceable: where a role came from, why it matches, which requirements are hard gates, and which resume version was used.",
    status: "Active development",
    featured: true,
    technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "REST APIs", "LaTeX"],
    categories: ["Software"],
    githubUrl: repo("internship-radar"),
    images: [{ src: "/images/radar-interface.png", alt: "Internship Radar dashboard interface with navigation, pipeline cards, filters, and an empty priority queue in its initial loading state", caption: "Repository UI preview — initial loading state, rendered without backend data or real candidate information.", sourceUrl: file("internship-radar", "frontend/app/page.tsx"), width: 1440, height: 1000, kind: "screenshot" }],
    highlights: ["Official-source discovery with provenance and deduplication.", "Technical-fit scoring separated from eligibility hard gates.", "Application history and immutable LaTeX/PDF resume versions."],
    built: ["Next.js App Router interface backed by a server-side API proxy and FastAPI services.", "Source adapters, normalization, explainable ranking, and persistent opportunity/application records.", "Resume Studio and job-specific tailoring with deterministic validation and PDF output."],
    architecture: [{ title: "Next.js", detail: "Interface · server-side proxy" }, { title: "FastAPI", detail: "Discovery · scoring · resumes" }, { title: "PostgreSQL", detail: "Opportunities · applications · versions" }],
    technicalWork: [
      { title: "Evidence before ranking", description: "Official-source adapters normalize roles and retain provenance. Eligibility gates are evaluated separately from technical fit." },
      { title: "Persistent application lifecycle", description: "Saved, applied, expired, and archived states preserve application context and the exact submitted resume version." },
      { title: "Document generation", description: "Structured tailoring plans feed validated LaTeX output. OpenAI integration is optional; Resume Studio does not require an external AI provider." },
    ],
    currentStatus: [
      { state: "Implemented", description: "Discovery adapters, ranking, application tracking, Resume Studio, persistent storage, and LaTeX/PDF generation are documented in the public source." },
      { state: "Implemented", description: "The public demo mode is read-only. Discovery and document generation require a configured private installation; scheduled automation requires explicit configuration." },
      { state: "In progress", description: "Application-assistant portal support varies. Some adapters are beta or detection-only; final submission remains user-controlled and blocked in the assistant." },
    ],
    sources: [{ label: "README and architecture", url: file("internship-radar", "README.md") }, { label: "Greenhouse discovery implementation", url: file("internship-radar", "backend/app/sources/greenhouse.py") }],
  },
  {
    slug: "cuty",
    name: "C.U.T.Y.",
    eyebrow: "Companion Unit That Yaps · Team robotics project",
    shortDescription: "A team-built desk companion combining voice, camera-based face tracking, an animated touchscreen face, and profile-gated servo motion.",
    description: "C.U.T.Y. (Companion Unit That Yaps) is a team robotics project developed at Tecnológico de Monterrey, Campus Guadalajara. Raspberry Pi 5 software handles voice, vision, the animated face, and high-level behavior; a separate STM32F401 and FreeRTOS firmware path owns UART command handling and motion control. The repository also contains a KiCad carrier PCB, a 3D-printable enclosure, and a frontend-only digital twin. The public project credits multiple team members and does not assign individual ownership to each subsystem.",
    goal: "Connect voice and visual interaction to local actuator control while keeping high-level behavior on the Raspberry Pi and real-time motion and safety logic on the STM32.",
    status: "System integration in progress",
    featured: true,
    technologies: ["Python", "C", "STM32F401", "FreeRTOS", "UART V2", "OpenCV", "Gemini Live", "Raspberry Pi 5", "React Three Fiber", "TypeScript", "Three.js", "PWM", "KiCad", "CadQuery", "Digital Signal Processing"],
    categories: ["Robotics", "Embedded", "Software", "Hardware"],
    githubUrl: repo("C.U.T.Y"),
    websiteUrl: "https://cuty.mx",
    images: [
      { src: "/images/cuty-real.png", alt: "Photograph of the assembled C.U.T.Y. robot on a workbench, with its screen, camera, arms, and enclosure visible", caption: "Assembled C.U.T.Y. prototype — photograph from the project repository.", sourceUrl: file("C.U.T.Y", "web/public/assembly/cuty-real.png"), width: 589, height: 666, kind: "photo" },
      { src: "/images/cuty-v17-front-render.png", alt: "Front three-quarter CAD render of the current C.U.T.Y. Nido enclosure with screen face and arms", caption: "Nido V17 mechanical design — repository CAD render, not a photograph.", sourceUrl: file("C.U.T.Y", "hardware/cad/carcasa_v17_fija/renders/frente_34.png"), width: 1100, height: 1100, kind: "render" },
      { src: "/images/cuty-v17-xray-render.png", alt: "X-ray CAD render showing the internal arrangement of the C.U.T.Y. enclosure", caption: "Nido V17 internal arrangement — repository X-ray render.", sourceUrl: file("C.U.T.Y", "hardware/cad/carcasa_v17_fija/renders/rayos_x.png"), width: 1100, height: 1100, kind: "render" },
      { src: "/images/cuty-pcb-bringup.jpg", alt: "Photograph of the C.U.T.Y. carrier PCB during a continuity-check guide, with multimeter probes and annotated power test points", caption: "Carrier v1.1 in an annotated continuity-check guide. The image documents test locations; it is not a validation result.", sourceUrl: file("C.U.T.Y", "docs/guides/puesta-en-marcha-electrica/img/donde-medir-cortos.jpg"), width: 1400, height: 1050, kind: "photo" },
      { src: "/images/cuty-carrier-gerber-top.png", alt: "Top-layer Gerber design preview of the C.U.T.Y. carrier PCB showing component outlines, connectors, pads, and routed traces", caption: "Carrier v1.1 top copper and silkscreen — Gerber design preview, not a board photograph.", sourceUrl: file("C.U.T.Y", "hardware/electronics/kicad/cuty_carrier/fab/preview/cuty_carrier_top.png"), width: 1600, height: 1473, kind: "diagram" },
    ],
    videos: [
      { title: "Touchscreen menu on Raspberry Pi 5", description: "1:40 · Early bench test of the Terminal, Internet, and C.U.T.Y. menu before the carrier board.", url: "https://drive.google.com/file/d/18wS_ljNYKt5sPT36ad47nEqohMF8MrIP/view?usp=sharing", thumbnail: "/images/cuty-video-menu.jpg", alt: "Video thumbnail showing the C.U.T.Y. touchscreen menu connected to a Raspberry Pi on a workbench", sourceUrl: file("C.U.T.Y", "README.md"), width: 640, height: 1138 },
      { title: "Animated face and camera interaction", description: "2:41 · Early test showing the animated face while the camera is moved around.", url: "https://drive.google.com/file/d/18gS6-x06Or9xOns-f3th8akWCQ4lYdX0/view?usp=sharing", thumbnail: "/images/cuty-video-face.jpg", alt: "Video thumbnail showing C.U.T.Y.'s animated face on the touchscreen with the camera module held above it", sourceUrl: file("C.U.T.Y", "README.md"), width: 640, height: 1138 },
    ],
    highlights: ["Raspberry Pi 5 software for Gemini Live voice interaction, camera-based face tracking, and an animated touchscreen face.", "STM32F401 firmware with FreeRTOS, UART V2, trajectory control, heartbeat handling, and profile-gated PWM outputs.", "Team-designed KiCad carrier and 3D-printed enclosure, with repository photos, renders, Gerber previews, and bring-up guides."],
    built: [
      "Python software on Raspberry Pi 5 for Gemini Live voice sessions, camera-based face detection and tracking, touchscreen UI, animated expressions, and audio-driven mouth movement.",
      "C firmware for STM32F401 with FreeRTOS tasks, UART V2 framing, named-axis motion commands, bounded trajectories, heartbeat monitoring, and local safety states. Physical PWM callbacks are gated by firmware build/profile configuration.",
      "A React 19, TypeScript, and Vite digital twin using React Three Fiber and Three.js. The web scene is a frontend simulation; its motion demonstrations do not command the robot. Optional status telemetry is read-only.",
      "KiCad carrier v1.1 sources, schematic, Gerbers, BOM, and documented supplier-assembly order, plus a parametric 3D-printable enclosure and assembly guides.",
      "Digital filters in C and Python: a five-tap FIR on the STM32 head-pan command path and an optional microphone speech band-pass on Raspberry Pi. The website's plots use synthetic signals.",
    ],
    architecture: [
      { title: "Raspberry Pi 5", detail: "Voice · vision · touchscreen · high-level behavior" },
      { title: "UART V2", detail: "Named-axis goals · heartbeat · ACK / NACK · telemetry" },
      { title: "STM32F401 · FreeRTOS", detail: "Command parsing · motion tasks · local safety state" },
      { title: "PWM · 3 MG996R servos", detail: "Profile-gated output · per-axis calibration required" },
    ],
    technicalWork: [
      { title: "Keep perception separate from actuation", description: "Camera detection and tracking produce visual targets for the animated face. The optional head-follow path converts visual error into a bounded pan goal through the Raspberry motion gate; vision and face rendering do not generate PWM directly." },
      { title: "A defined Pi-to-STM32 boundary", description: "High-level behavior requests allowlisted named-axis goals through a shared motion executor. The Raspberry bridge serializes UART V2; it does not stream raw servo PWM. The STM32 owns command parsing, state, trajectories, and output gating." },
      { title: "FreeRTOS motion and safety", description: "The STM32 firmware separates UART reception, command handling, motion, safety monitoring, and transmission across RTOS tasks. Heartbeat timeout, explicit ARM/START states, and profile-gated outputs are implemented in source; hardware fault-injection and final calibration are still open." },
      { title: "Electronics and mechanical integration", description: "The KiCad carrier joins the Raspberry Pi, Black Pill, display, audio board, power rails, and servo connectors. The repository includes a documented supplier-assembly order, PCB bring-up photos, and a current CAD enclosure; receipt, electrical checks, calibration, and stable integrated operation must be verified separately." },
      { title: "Digital signal processing", description: "The STM32 code applies a five-tap FIR to the head-pan command path at a nominal 50 Hz. Raspberry Pi code includes a 511-tap speech band-pass for incoming microphone audio, disabled by default. The website plots synthetic reference signals; documented filter responses are calculations, not physical measurements." },
    ],
    currentStatus: [
      { state: "Implemented", description: "Repository source contains the Raspberry Pi voice, vision, face and UI software; STM32F401 C firmware with FreeRTOS, UART V2, motion/trajectory logic and profile-gated PWM; and the frontend digital twin, carrier PCB design and enclosure model." },
      { state: "Tested", description: "The latest repository CI run (Dec 4, 2026; current main commit 727fc0e) passed Raspberry Pi tests, STM32 host tests and firmware build, plus web lint, tests, and build. Team documentation also reports Pi audio/Gemini, display/touch and camera observations, and earlier physical Pi-to-STM32 UART and three-servo movement. Those reports do not verify the current calibrated profile or final integrated behavior; this portfolio did not repeat hardware tests." },
      { state: "In progress", description: "Final per-axis calibration, current profile-to-board commissioning, and the supervised integrated validation sequence remain open. The repository documents the carrier production package and supplier assembly, but receipt, hand-fitted parts, electrical checks, and stable operation must be confirmed separately." },
    ],
    sources: [
      { label: "Project overview, team credits, and linked demo thumbnails", url: file("C.U.T.Y", "README.md") },
      { label: "Subsystem ownership and reported hardware observations", url: file("C.U.T.Y", "docs/architecture.md") },
      { label: "STM32F401 / FreeRTOS firmware and UART V2", url: file("C.U.T.Y", "stm32/blackpill_uart/README.md") },
      { label: "FIR filters and validation boundaries", url: file("C.U.T.Y", "docs/raspberry/digital-signal-processing-fir.md") },
      { label: "Carrier PCB design and supplier assembly package", url: file("C.U.T.Y", "hardware/electronics/kicad/cuty_carrier/README.md") },
      { label: "Digital twin scope and web implementation", url: file("C.U.T.Y", "web/README.md") },
      { label: "Physical validation sequence and remaining checks", url: file("C.U.T.Y", "docs/guides/robot-validation.md") },
      { label: "Latest automated Raspberry, STM32, and web CI run", url: "https://github.com/santi-bnt/C.U.T.Y/actions/runs/47416880132" },
      { label: "Team authorship metadata", url: file("C.U.T.Y", "CITATION.cff") },
    ],
  },
  {
    slug: "tuki",
    name: "TUKI",
    eyebrow: "Five-Finger Robotic Hand & Digital Twin",
    shortDescription: "A five-finger robotic-hand project combining a web digital twin, camera tracking, signal filtering, and embedded control firmware.",
    description: "TUKI combines an interactive five-finger digital twin with computer-vision hand tracking, adaptive digital filtering, and embedded C control firmware. The Next.js and React Three Fiber interface supports independent finger controls, gestures, and sequence recording and playback, using the V2N + V4 R1 visual assembly.",
    goal: "Explore the full engineering stack of a tendon-driven robotic hand: visual motion input, signal processing, interactive simulation, and embedded command handling.",
    status: "Active development",
    featured: true,
    technologies: ["C", "TypeScript", "Next.js", "Three.js", "MediaPipe", "FRDM-KL25Z", "ESP32", "React Three Fiber", "UART", "PWM", "Digital Signal Processing"],
    categories: ["Robotics", "Embedded"],
    githubUrl: repo("T.U.K.I."),
    demoUrl: "https://tuki-arm.vercel.app/",
    images: [
      { src: "/images/tuki-v2n-v4-r1.webp", alt: "Three-quarter render of TUKI's V2N five-finger hand with the V4 R1 forearm and electronics enclosure", caption: "TUKI V2N + V4 R1 — three-quarter digital-twin render from the project repository.", sourceUrl: file("T.U.K.I.", "web/public/images/tuki-v2n-v4-r1-technology-hero-3q.webp"), width: 273, height: 749, kind: "render" },
      { src: "/images/tuki-v2n-v4-r1-exterior.png", alt: "TUKI V2N + V4 R1 in the original browser viewer, showing the five-finger hand, forearm enclosure, and Exterior, Interior, and Exploded controls", caption: "Exterior view of V2N + V4 R1 in the project's 3D viewer.", sourceUrl: file("T.U.K.I.", "web/public/images/tuki-v4-r1-exterior.png"), width: 959, height: 590, kind: "screenshot" },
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
    currentStatus: [
      { state: "Implemented", description: "The web digital twin, five-finger controls, gestures, playback, MediaPipe integration, per-finger calibration, and Signal Lab are present, alongside the ESP32 bridge and FRDM-KL25Z firmware sources." },
      { state: "In progress", description: "Prototype scope: the browser runs simulation separately from the firmware. Physical work is documented as a partial single-finger prototype; complete five-servo operation remains experimental." },
    ],
    sources: [{ label: "Project overview", url: file("T.U.K.I.", "README.md") }, { label: "Visual processing and embedded control", url: file("T.U.K.I.", "docs/CONTROL_AND_FILTERS.md") }, { label: "One Euro filter and per-finger calibration", url: file("T.U.K.I.", "web/src/lib/hand-tracking.ts") }, { label: "Firmware architecture", url: file("T.U.K.I.", "firmware/README.md") }, { label: "Active model and image provenance", url: file("T.U.K.I.", "docs/ASSET_LICENSES.md") }],
  },
  {
    slug: "skiliair",
    name: "SkiliAir",
    eyebrow: "Sensor acquisition & connected hardware",
    shortDescription: "A Raspberry Pi air-quality monitor with persistent logging and a live web dashboard.",
    description: "A Raspberry Pi monitoring system linking sensor acquisition, local hardware feedback, a Flask REST API, MySQL history, and Chart.js visualization. The README describes PM2.5/PM10 monitoring; the checked-in implementation exposes a single calculated dust-concentration stream, not separate validated particle-size channels.",
    goal: "Bring sensor readings, historical data, local status, and threshold-driven ventilation into one inspectable system.",
    status: "Prototype implementation",
    featured: true,
    technologies: ["Python", "Raspberry Pi", "Flask", "MySQL", "Chart.js", "I2C", "GPIO"],
    categories: ["Embedded", "Software"],
    githubUrl: repo("raspberrypi-air-quality-monitor"),
    images: [{ src: "/images/skiliair-system.svg", alt: "Illustrated SkiliAir system with airborne dust, an analog sensor and ADC, a generic Raspberry Pi board, LCD, indicator outputs, and a ventilation fan", caption: "System illustration based on the repository: dust acquisition, Raspberry Pi, LCD and ventilation. Generic hardware layout; no specific Pi model or measured readings implied.", sourceUrl: file("raspberrypi-air-quality-monitor", "app.py"), width: 1500, height: 1000, kind: "illustration" }],
    highlights: ["Sensor acquisition through an I2C ADC and Flask data endpoints.", "MySQL reading history and live Chart.js visualization.", "LCD status plus threshold-based LED, buzzer, and fan control."],
    built: ["Python sensor acquisition and dust-concentration calculation using an I2C ADC.", "Flask endpoints for current readings, history, and manual fan/buzzer control.", "MySQL logging threads, a 16×2 LCD driver, and threshold-driven GPIO outputs."],
    architecture: [{ title: "Sensor → I2C ADC", detail: "Voltage and dust acquisition" }, { title: "Raspberry Pi / Flask", detail: "GPIO control · LCD · REST" }, { title: "MySQL + Chart.js", detail: "Historical readings · visualization" }],
    technicalWork: [{ title: "One acquisition path, several outputs", description: "Readings feed local indicators and REST responses. A separate logging loop writes concentration values to MySQL." }, { title: "Local hardware feedback", description: "Threshold logic selects LED state, buzzer activation, and ventilation. API routes allow manual fan and buzzer control." }],
    currentStatus: [{ state: "Implemented", description: "Sensor acquisition, REST routes, MySQL persistence, LCD output, and GPIO threshold logic are present in app.py; the repository includes the dashboard template." }, { state: "In progress", description: "No hardware test report, calibration accuracy, or separate validated PM2.5/PM10 measurements were found. No performance or measurement-accuracy claim is made." }],
    sources: [{ label: "Project README", url: file("raspberrypi-air-quality-monitor", "README.md") }, { label: "Acquisition, API, logging, and GPIO code", url: file("raspberrypi-air-quality-monitor", "app.py") }],
  },
  {
    slug: "dc-motor-control",
    name: "DC Motor Position Control",
    eyebrow: "Real-time embedded control · WebXR interface",
    shortDescription: "Encoder feedback and a 10 ms ESP32 control loop, connected to remote setpoints and telemetry.",
    description: "A DC motor position-control system with a BTS7960 driver, incremental encoder, selectable P/PI/PID firmware, MQTT communication, a web dashboard, and a Quest WebXR client. Control executes locally on ESP32; the interface sends setpoints and observes telemetry.",
    goal: "Keep feedback control local and periodic while making setpoints, controller state, and telemetry accessible from a remote interface.",
    status: "Tuning & validation",
    featured: true,
    technologies: ["C++", "ESP32", "FreeRTOS", "PID", "PWM", "BTS7960", "MQTT", "REST", "WebSockets", "WebXR"],
    categories: ["Embedded", "Hardware", "Robotics"],
    githubUrl: `${repo("Analysis-of-Control-Systems")}/tree/main/Project`,
    images: [{ src: "/images/webxr-motor-interaction.svg", alt: "Reconstructed WebXR motor-control view with a draggable target ball on a minus 180 to plus 180 degree rail, unavailable telemetry fields, Stop Motor and Reset buttons, and a controller ray", caption: "Reconstructed WebXR interaction based on the documented scene. Not a headset screenshot; telemetry is intentionally unavailable.", sourceUrl: file("Analysis-of-Control-Systems", "Project/quest3/src/escena.ts"), width: 1500, height: 1000, kind: "reconstruction" }],
    highlights: ["10 ms FreeRTOS control task with incremental-encoder feedback.", "BTS7960 PWM actuation and selectable P/PI/PID control.", "Remote setpoints, MQTT telemetry, and a WebXR client."],
    built: ["A periodic ESP32 control task with interrupt-based encoder counting and PWM output.", "Selectable P/PI/PID code, conditional integral anti-windup, and bounded output.", "Communication separated from control, with stop behavior on disconnect or expired commands."],
    architecture: [{ title: "Dashboard / WebXR", detail: "Setpoints · REST / WebSockets" }, { title: "API → MQTT → ESP32", detail: "Commands and telemetry" }, { title: "10 ms control loop", detail: "Encoder → controller → BTS7960" }],
    technicalWork: [{ title: "Control timing", description: "A pinned FreeRTOS task uses vTaskDelayUntil for its configured 10 ms period. Encoder updates are protected across interrupt and task contexts." }, { title: "Feedback and actuation", description: "The measured encoder angle closes the loop. PWM magnitude and direction drive the BTS7960; disabled commands clear the integrator and stop the motor." }, { title: "Configuration is part of the result", description: "P is currently enabled. PI/PID implementations exist, but the documented gains came from a different plant and require motor-specific validation. No hard real-time timing guarantee or tuned PID performance is claimed." }],
    currentStatus: [{ state: "Implemented", description: "Local encoder feedback, 10 ms control scheduling, selectable controllers, driver output, remote commands, and telemetry are present in source." }, { state: "In progress", description: "P is the current default. PID gain validation and physical encoder-scale checks remain necessary. Startup defines relative zero; the encoder does not retain absolute position." }],
    sources: [{ label: "Controller configuration and limitations", url: file("Analysis-of-Control-Systems", "Project/ESP32/README.md") }, { label: "FreeRTOS control implementation", url: file("Analysis-of-Control-Systems", "Project/ESP32/src/ControlPosicion.cpp") }, { label: "Dashboard and API", url: file("Analysis-of-Control-Systems", "Project/ESP_Web_page/README.md") }],
  },
  {
    slug: "satzivo",
    name: "satzivo",
    eyebrow: "Full-stack German learning platform",
    shortDescription: "Goethe A2 practice, spaced-repetition flashcards, and cloud-synced study progress.",
    description: "An independent German-learning platform for Goethe-Zertifikat A2 preparation, with reading, listening, writing, speaking, vocabulary, and exam simulations. A React interface connects to an Express API and Supabase for authenticated study data. It is not affiliated with the Goethe-Institut.",
    goal: "Bring structured practice, feedback, review scheduling, and persistent progress into one bilingual study workflow.",
    status: "Deployed · active development",
    featured: false,
    technologies: ["React", "TypeScript", "Node.js", "Supabase", "PostgreSQL", "Express", "JavaScript", "Vite", "Vercel"],
    categories: ["Software"],
    githubUrl: repo("satzivo"),
    websiteUrl: "https://satzivo.vercel.app",
    images: [{ src: "/images/satzivo-system.svg", alt: "satzivo architecture illustration linking German practice in Spanish and English to a React interface, an Express API, and Supabase Auth with PostgreSQL row-level security", caption: "Architecture illustration based on the repository. Example German text; not an application screenshot or learner progress record.", sourceUrl: file("satzivo", "README.md"), width: 1500, height: 1000, kind: "illustration" }],
    highlights: ["Authenticated study progress with Supabase Auth and PostgreSQL RLS.", "Exam practice, spaced repetition, and Spanish/English support.", "301-entry local dictionary with an attributed external fallback."],
    built: ["React/TypeScript learning flows for lessons, practice, exam simulations, writing, speaking, flashcards, and study statistics.", "Express APIs with verified user access tokens, cloud session persistence, and user-scoped PostgreSQL policies.", "Adapted SM-2 review scheduling and a curated dictionary with contextual examples and cached Wiktionary fallback.", "Spanish/English interfaces and feedback, plus optional server-configured AI writing feedback and transcription."],
    architecture: [{ title: "React / TypeScript", detail: "Practice · exams · flashcards · ES / EN" }, { title: "Node.js / Express", detail: "Verified tokens · study API · feedback" }, { title: "Supabase", detail: "Auth · PostgreSQL RLS · private storage" }],
    technicalWork: [
      { title: "User-scoped persistence", description: "The API verifies access tokens through Supabase Auth. Sessions, attempts, flashcards, and recordings use user-scoped database policies; cloud updates handle stale revisions rather than silently overwriting newer progress." },
      { title: "Practice and review", description: "Exam Mode uses server-held deadlines and audio-play limits. Flashcards use a documented SM-2 adaptation, while dictionary lookups separate curated local entries from attributed external definitions." },
      { title: "Feedback with clear limits", description: "Writing and speaking responses can be saved. AI feedback and transcription require server configuration; fallback feedback is an indicative checklist, not an official Goethe score or a pronunciation assessment." },
    ],
    currentStatus: [
      { state: "Implemented", description: "Learning modules, exams, bilingual interfaces, flashcards, dictionary lookup, authenticated cloud study routes, and RLS migrations are present in the repository. Local guest mode uses SQLite; the deployed study flow requires an account." },
      { state: "Tested", description: "Repository verification documents server/content and UI tests, content validators, production API checks, and cross-account isolation checks. Those source-project tests were not rerun as part of the portfolio update." },
      { state: "Tested", description: "The public application returned HTTP 200 and displayed its sign-in screen during the portfolio review. Authenticated learning flows were not exercised in that review." },
      { state: "In progress", description: "Independent linguistic review, physical mobile-device and microphone checks, and broader content-bank targets remain outstanding. External dictionary coverage is partial; provider-dependent AI features are not assumed active on the public deployment." },
    ],
    sources: [{ label: "Project overview and feature boundaries", url: file("satzivo", "README.md") }, { label: "Cloud authentication and study API", url: file("satzivo", "server/cloud/study.js") }, { label: "PostgreSQL schema and RLS policies", url: file("satzivo", "supabase/migrations/202611080001_initial_private_data.sql") }, { label: "Dictionary inventory and coverage", url: file("satzivo", "reports/dictionary-coverage.json") }, { label: "Repository verification report", url: file("satzivo", "docs/verification.md") }],
  },
  {
    slug: "fpga-digital-design", name: "FPGA Digital Design & Simulation", eyebrow: "RTL & verification",
    shortDescription: "Verilog modules, UART communication, testbenches, and accelerometer-based digital designs.",
    description: "A collection of digital-design coursework with combinational and sequential logic, finite state machines, UART, PWM, VGA, and accelerometer integration targeting Intel MAX 10 / DE10-Lite.",
    goal: "Connect RTL design with simulation and FPGA-oriented system integration.", status: "Source & simulation artifacts", featured: false,
    technologies: ["Verilog", "FPGA", "Intel MAX 10", "UART", "Testbench simulation"], categories: ["Hardware", "Embedded"], githubUrl: repo("Verilog"),
    images: [
      { src: "/images/fpga-de10-lite-concept.webp", alt: "Stylized illustration of a blue DE10-Lite FPGA board with a MAX 10 chip, GPIO and expansion headers, six displays, switches, and USB and VGA connectors", caption: "Stylized DE10-Lite / MAX 10 illustration based on the Terasic reference. Not an exact pinout or a photograph of the project.", sourceUrl: "https://www.terasic.com.cn/attachment/archive/1021/image/DE10-Lite_layout_top.jpg", width: 1500, height: 1000, kind: "illustration" },
      { src: "/images/de10-lite-reference.jpg", alt: "Terasic manufacturer reference image of the blue DE10-Lite FPGA board with its MAX 10 chip, switches, displays, and expansion connectors", caption: "DE10-Lite / MAX 10 — manufacturer reference image from Terasic. Not a photo of this project's physical setup.", sourceUrl: "https://www.terasic.com.cn/attachment/archive/1021/image/DE10-Lite_layout_top.jpg", width: 1200, height: 806, kind: "photo" },
    ],
    highlights: ["UART TX/RX modules and simulation testbench.", "FSM, PWM, VGA, and accelerometer integration exercises."],
    built: ["Combinational/sequential modules, top-level wrappers, and simulation testbenches.", "UART transmitter/receiver with asynchronous input synchronization.", "Accelerometer-oriented integration with PWM and display logic."],
    architecture: [{ title: "Verilog RTL", detail: "Logic · FSM · UART" }, { title: "Testbench", detail: "Stimulus · waveforms" }, { title: "MAX 10 target", detail: "Quartus projects · board wrappers" }],
    technicalWork: [{ title: "UART at RTL level", description: "Separate TX/RX state machines implement serial framing. The receive path includes a two-stage synchronizer, and a loopback testbench sends example bytes." }],
    currentStatus: [{ state: "Implemented", description: "RTL, testbenches, waveform artifacts, and FPGA project files exist. The UART documentation describes simulation; those simulations were not rerun for this portfolio." }, { state: "In progress", description: "Repository artifacts do not establish complete physical validation of every FPGA design or an assembled accelerometer-controlled robotic arm." }],
    sources: [{ label: "Repository overview", url: file("Verilog", "README.md") }, { label: "UART design and simulation", url: file("Verilog", "Practices/Practice_6_UART/README.md") }],
  },
  {
    slug: "tic-cat-toe", name: "Tic-Cat-Toe Cartesian Robot", eyebrow: "Meta Quest & physical interaction",
    shortDescription: "A Meta Quest game connected to a two-axis Cartesian machine over BLE and UART.",
    description: "A team Cartesian robot and Meta Quest game connecting ESP32-S3 game/axis control with an ESP32 X-axis controller. The repository credits upstream Quest application work; this portfolio does not claim sole authorship of the game or its assets.",
    goal: "Connect mixed-reality player input with a physical machine, position feedback, and sensor-based game decisions.", status: "Integration & calibration", featured: false,
    technologies: ["C++", "Arduino", "ESP32", "ESP32-S3", "BLE", "UART", "PID"], categories: ["Robotics", "Embedded"], githubUrl: `${repo("Analysis-of-Control-Systems")}/tree/main/game`,
    images: [{ src: "/images/tic-cat-toe-vr.svg", alt: "Concept reconstruction of a Meta Quest tic-tac-toe interaction showing a virtual board, a schematic Cartesian carriage, a target cell and a controller ray", caption: "VR interaction reconstruction based on the repository. Game state and machine geometry are illustrative, not a screenshot or photograph of the actual setup.", sourceUrl: file("Analysis-of-Control-Systems", "game/README.md"), width: 1500, height: 1000, kind: "reconstruction" }],
    highlights: ["BLE input and state exchange with ESP32-S3.", "UART axis coordination, encoder feedback, and homing firmware."],
    built: ["Current Arduino firmware for both axes, with UART coordination and homing.", "BLE game state/command protocol and LDR cell detection.", "Encoder-based PID control adapted to Cartesian positions."],
    architecture: [{ title: "Meta Quest", detail: "Player input and game state" }, { title: "BLE → ESP32-S3", detail: "Game · Y axis · LDRs" }, { title: "UART → ESP32", detail: "X axis · encoder feedback" }],
    technicalWork: [{ title: "Two control domains", description: "The ESP32-S3 coordinates gameplay and the Y axis. The ESP32 controls X; checksummed UART lines exchange setpoints, telemetry, and homing state." }],
    currentStatus: [{ state: "Implemented", description: "The repository contains Quest integration, BLE/UART protocols, encoder control, and current homing firmware. An older non-homing firmware variant is retained separately." }, { state: "In progress", description: "The README flags geometry and PID values for physical calibration, including a third-row coordinate beyond the configured Y travel. Complete physical validation is not asserted." }],
    sources: [{ label: "System, calibration limits, and upstream credits", url: file("Analysis-of-Control-Systems", "game/README.md") }],
  },
  {
    slug: "matt", name: "MATT Writing Robot", eyebrow: "Web-controlled embedded prototype",
    shortDescription: "A web-to-hardware command path using Firebase, ESP32, UART, and FRDM-KL25Z.",
    description: "An educational team prototype for whiteboard interaction. Its source connects a web command layer and Firebase to ESP32 firmware and a FRDM-KL25Z controller over UART.",
    goal: "Coordinate a remote interface, wireless communication, and low-level writing-robot control across microcontrollers.", status: "Prototype in development", featured: false,
    technologies: ["C", "C++", "ESP32", "FRDM-KL25Z", "UART", "Firebase"], categories: ["Robotics", "Embedded", "Software"], githubUrl: repo("-MATT-"),
    images: [
      { src: "/images/matt-system-illustration.svg", alt: "Illustration of MATT writing an unfinished M in the center of a whiteboard. Blue brackets and points mark earlier HELLO and ABC lettering and a diagram; the camera observer scans the active letter and sends a conceptual target command.", caption: "Illustrative reconstruction from the owner's photos and sketch. Lettering, recognition overlays, scan and target-command flow are conceptual; not evidence of completed vision integration.", sourceUrl: file("-MATT-", "README.md"), width: 1500, height: 1000, kind: "illustration" },
      { src: "/images/matt-interface.png", alt: "MATT Robot Writer web control interface with writing commands, a command queue, and board controls; no Firebase or robot connection", caption: "Repository web interface — static preview with Firebase and robot disconnected.", sourceUrl: file("-MATT-", "HTTML/index.html"), width: 1440, height: 1000, kind: "screenshot" },
    ],
    highlights: ["Firebase command handling on ESP32.", "UART acknowledgments, status messages, and cancellation handling."],
    built: ["ESP32 modules for connectivity, Firebase commands, robot actions, and display status.", "UART command formatting and reply parsing for the KL25Z interface."],
    architecture: [{ title: "Web / Firebase", detail: "Commands and status" }, { title: "ESP32", detail: "Wireless bridge" }, { title: "UART → FRDM-KL25Z", detail: "Embedded actuation layer" }],
    technicalWork: [{ title: "Command lifecycle", description: "UART code handles completion/status messages, timeouts, cancellation, and safe text normalization before forwarding commands." }],
    currentStatus: [{ state: "Implemented", description: "ESP32/Firebase and UART communication modules are present. The README identifies a functional educational prototype under development." }, { state: "Planned", description: "More accurate trajectories, improved localization, and full vision-based movement correction are listed as future improvements; no autonomous writing-accuracy claim is made." }],
    sources: [{ label: "Prototype overview and future work", url: file("-MATT-", "README.md") }, { label: "UART command handling", url: file("-MATT-", "ESP32/src/KL25ZSerial.cpp") }],
  },
];
