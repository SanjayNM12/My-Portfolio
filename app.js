/* =====================================================
   Portfolio Interactions, Case Studies & Theme Control
   ===================================================== */

const SCHEMATICS = {
  "soc-wazuh-nethra": `
    <svg viewBox="0 0 360 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="360" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#a855f7"/><stop offset="100%" stop-color="#f43f5e"/>
        </linearGradient>
      </defs>
      <path d="M0 28H360M0 56H360M0 84H360M60 0V112M120 0V112M180 0V112M240 0V112M300 0V112" stroke="rgba(148,163,184,0.06)" stroke-width="1"/>
      <!-- Left endpoint nodes -->
      <rect x="26" y="20" width="44" height="22" rx="4" stroke="#38bdf8" stroke-opacity="0.7" stroke-width="1.2" fill="#0b0b14"/>
      <rect x="26" y="70" width="44" height="22" rx="4" stroke="#38bdf8" stroke-opacity="0.7" stroke-width="1.2" fill="#0b0b14"/>
      <text x="48" y="34" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="8">EP-01</text>
      <text x="48" y="84" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="8">EP-02</text>
      <!-- Connector streams -->
      <path d="M70 31H116L146 56M70 81H116L146 56" stroke="url(#g1)" stroke-width="1.4" stroke-dasharray="4 3"/>
      <!-- Central SIEM Shield -->
      <path d="M180 20L210 32V56C210 75 196 87 180 94C164 87 150 75 150 56V32L180 20Z" fill="#0d0d18" stroke="url(#g1)" stroke-width="1.8"/>
      <path d="M171 56L177 62L190 48" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Right telemetry pulse -->
      <path d="M210 56H246L254 40L264 72L274 48L282 56H334" stroke="url(#g1)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="334" cy="56" r="3.5" fill="#f43f5e"/>
      <text x="292" y="30" text-anchor="middle" fill="#a855f7" font-family="JetBrains Mono,monospace" font-size="8">WAZUH // NETHRA</text>
    </svg>`,
  "hr-power-automate": `
    <svg viewBox="0 0 360 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g2" x1="20" y1="56" x2="340" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#a855f7"/><stop offset="100%" stop-color="#f43f5e"/>
        </linearGradient>
      </defs>
      <path d="M0 28H360M0 56H360M0 84H360M90 0V112M180 0V112M270 0V112" stroke="rgba(148,163,184,0.06)" stroke-width="1"/>
      <path d="M84 56H122M194 56H220M220 56V33H244M220 56V79H244" stroke="url(#g2)" stroke-width="1.5"/>
      <rect x="20" y="40" width="64" height="32" rx="6" fill="#0d0d18" stroke="#38bdf8" stroke-width="1.4"/>
      <text x="52" y="59" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono,monospace" font-size="8.5">FORM</text>
      <rect x="122" y="38" width="72" height="36" rx="6" fill="#0d0d18" stroke="#a855f7" stroke-width="1.5"/>
      <text x="158" y="54" text-anchor="middle" fill="#c4b5fd" font-family="JetBrains Mono,monospace" font-size="8">DUP CHECK</text>
      <text x="158" y="66" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="7.5">id = n + 1</text>
      <rect x="244" y="18" width="94" height="28" rx="6" fill="#0d0d18" stroke="#38bdf8" stroke-width="1.3"/>
      <text x="291" y="35" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="8">user@domain</text>
      <rect x="244" y="65" width="94" height="28" rx="6" fill="#0d0d18" stroke="#f43f5e" stroke-width="1.3"/>
      <text x="291" y="82" text-anchor="middle" fill="#fda4af" font-family="JetBrains Mono,monospace" font-size="8">user2@domain</text>
    </svg>`,
  "iot-anomaly-ml": `
    <svg viewBox="0 0 360 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g3" x1="0" y1="56" x2="360" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#a855f7"/><stop offset="100%" stop-color="#f43f5e"/>
        </linearGradient>
      </defs>
      <path d="M0 28H360M0 56H360M0 84H360M60 0V112M120 0V112M180 0V112M240 0V112M300 0V112" stroke="rgba(148,163,184,0.06)" stroke-width="1"/>
      <path d="M18 74L48 70L74 75L102 66L128 72L152 68L178 24L200 72L226 67L256 71L288 64L340 68" stroke="url(#g3)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="178" cy="24" r="11" stroke="#f43f5e" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="3 2"/>
      <circle cx="178" cy="24" r="4" fill="#f43f5e"/>
      <rect x="200" y="14" width="136" height="22" rx="4" fill="#0d0d18" stroke="rgba(244,63,94,0.6)" stroke-width="1.1"/>
      <text x="268" y="28" text-anchor="middle" fill="#fda4af" font-family="JetBrains Mono,monospace" font-size="8">ANOMALY DETECTED</text>
      <text x="72" y="98" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="7.5">NF-UNSW-NB15-v3</text>
      <text x="286" y="98" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="7.5">ML // FLASK API</text>
    </svg>`,
  "aev-audit": `
    <svg viewBox="0 0 360 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g4" x1="80" y1="20" x2="280" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#a855f7"/><stop offset="100%" stop-color="#f43f5e"/>
        </linearGradient>
      </defs>
      <path d="M0 28H360M0 56H360M0 84H360M90 0V112M180 0V112M270 0V112" stroke="rgba(148,163,184,0.06)" stroke-width="1"/>
      <!-- Radar arcs -->
      <path d="M266 36C278 44 278 68 266 76" stroke="#38bdf8" stroke-opacity="0.7" stroke-width="1.4"/>
      <path d="M278 27C296 40 296 72 278 85" stroke="#a855f7" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="3 3"/>
      <path d="M94 36C82 44 82 68 94 76" stroke="#f43f5e" stroke-opacity="0.7" stroke-width="1.4"/>
      <!-- Wireframe EV silhouette -->
      <rect x="116" y="30" width="128" height="52" rx="18" fill="#0d0d18" stroke="url(#g4)" stroke-width="1.8"/>
      <rect x="148" y="40" width="64" height="32" rx="8" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.2"/>
      <circle cx="132" cy="56" r="3" fill="#f43f5e"/>
      <circle cx="228" cy="56" r="3" fill="#38bdf8"/>
      <text x="180" y="59" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono,monospace" font-size="8">CAN FD // EV</text>
      <text x="52" y="24" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="7.5">IR SENSORS</text>
      <text x="312" y="24" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="7.5">GDPR AUDIT</text>
    </svg>`,
  "iot-forensics": `
    <svg viewBox="0 0 360 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g5" x1="30" y1="20" x2="330" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#a855f7"/><stop offset="100%" stop-color="#f43f5e"/>
        </linearGradient>
      </defs>
      <path d="M0 28H360M0 56H360M0 84H360M90 0V112M180 0V112M270 0V112" stroke="rgba(148,163,184,0.06)" stroke-width="1"/>
      <line x1="64" y1="34" x2="176" y2="56" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="1.2"/>
      <line x1="64" y1="82" x2="176" y2="56" stroke="#a855f7" stroke-opacity="0.55" stroke-width="1.2"/>
      <line x1="176" y1="56" x2="294" y2="34" stroke="#a855f7" stroke-opacity="0.55" stroke-width="1.2"/>
      <line x1="176" y1="56" x2="294" y2="82" stroke="#f43f5e" stroke-opacity="0.6" stroke-width="1.2"/>
      <circle cx="64" cy="34" r="14" fill="#0d0d18" stroke="#38bdf8" stroke-width="1.3"/>
      <circle cx="64" cy="82" r="14" fill="#0d0d18" stroke="#a855f7" stroke-width="1.3"/>
      <circle cx="294" cy="34" r="14" fill="#0d0d18" stroke="#38bdf8" stroke-width="1.3"/>
      <circle cx="294" cy="82" r="14" fill="#0d0d18" stroke="#f43f5e" stroke-width="1.3"/>
      <circle cx="176" cy="56" r="24" fill="#0d0d18" stroke="url(#g5)" stroke-width="1.8"/>
      <text x="64" y="37" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono,monospace" font-size="7">MQTT</text>
      <text x="64" y="85" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono,monospace" font-size="7">CoAP</text>
      <text x="176" y="59" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="8">PCAP</text>
      <text x="294" y="37" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono,monospace" font-size="7">NODE</text>
      <text x="294" y="85" text-anchor="middle" fill="#fda4af" font-family="JetBrains Mono,monospace" font-size="7">LOG</text>
    </svg>`,
  "card-encryption": `
    <svg viewBox="0 0 360 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g6" x1="20" y1="56" x2="340" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="50%" stop-color="#a855f7"/><stop offset="100%" stop-color="#f43f5e"/>
        </linearGradient>
      </defs>
      <path d="M0 28H360M0 56H360M0 84H360M90 0V112M180 0V112M270 0V112" stroke="rgba(148,163,184,0.06)" stroke-width="1"/>
      <!-- Card -->
      <rect x="28" y="30" width="84" height="52" rx="7" fill="#0d0d18" stroke="#38bdf8" stroke-width="1.4"/>
      <rect x="40" y="46" width="16" height="12" rx="2" stroke="#a855f7" stroke-width="1.2"/>
      <line x1="40" y1="68" x2="96" y2="68" stroke="#475569" stroke-width="1.5"/>
      <!-- Tunnel -->
      <path d="M112 56H246" stroke="url(#g6)" stroke-width="1.8" stroke-dasharray="5 3"/>
      <rect x="136" y="42" width="86" height="28" rx="6" fill="#0d0d18" stroke="url(#g6)" stroke-width="1.4"/>
      <text x="179" y="59" text-anchor="middle" fill="#e2e8f0" font-family="JetBrains Mono,monospace" font-size="8">RSA / AES-256</text>
      <!-- Lock -->
      <rect x="260" y="48" width="54" height="38" rx="6" fill="#0d0d18" stroke="#f43f5e" stroke-width="1.5"/>
      <path d="M274 48V38C274 30.5 280 25 287 25C294 25 300 30.5 300 38V48" stroke="#a855f7" stroke-width="1.6"/>
      <circle cx="287" cy="67" r="4" fill="#f43f5e"/>
    </svg>`,
  "web-weather": `
    <svg viewBox="0 0 360 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><linearGradient id="gw" x1="40" y1="20" x2="320" y2="90" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#a855f7"/><stop offset="100%" stop-color="#f43f5e"/></linearGradient></defs>
      <path d="M126 74H238C250 74 260 64 260 52C260 40 250 31 238 31C236 31 234 31.3 232 31.8C226 21 214 14 200 14C181 14 166 28 164 46C162 45.4 159 45 156 45C140 45 126 58 126 74Z" fill="#0d0d18" stroke="url(#gw)" stroke-width="1.8"/>
      <text x="180" y="96" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono,monospace" font-size="8.5">REST API // LIVE WEATHER</text>
    </svg>`,
  "web-sketchpad": `
    <svg viewBox="0 0 360 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><linearGradient id="gs" x1="40" y1="20" x2="320" y2="90" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#a855f7"/><stop offset="100%" stop-color="#f43f5e"/></linearGradient></defs>
      <rect x="64" y="18" width="232" height="72" rx="8" fill="#0d0d18" stroke="rgba(139,92,246,0.45)" stroke-width="1.3"/>
      <path d="M96 68C124 28 156 80 190 42C216 14 238 72 268 48" stroke="url(#gs)" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="268" cy="48" r="4" fill="#f43f5e"/>
    </svg>`,
  "web-notes": `
    <svg viewBox="0 0 360 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="62" y="20" width="72" height="70" rx="6" fill="#0d0d18" stroke="#38bdf8" stroke-width="1.3"/>
      <rect x="144" y="20" width="72" height="70" rx="6" fill="#0d0d18" stroke="#a855f7" stroke-width="1.3"/>
      <rect x="226" y="20" width="72" height="70" rx="6" fill="#0d0d18" stroke="#f43f5e" stroke-width="1.3"/>
      <path d="M74 38H120M74 50H112M156 38H202M156 50H192M238 38H284M238 50H274" stroke="#64748b" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`
};

const PROJECTS = [
  {
    id: "soc-wazuh-nethra",
    category: "security",
    categoryLabel: "SOC & Compliance",
    date: "Sep 2026 – Present",
    title: "SOC Build-Out, Wazuh & Nethra Endpoint Compliance",
    context: "Tenacium DC · Security Operations Center Analyst",
    summary:
      "Supporting SOC monitoring with Wazuh, deploying Nethra across company endpoints, and documenting telemetry for the Endpoint Monitoring Policy.",
    challenge:
      "Needed consistent visibility across staff endpoints for OS patching, antivirus health, firewall configuration, and security telemetry to support Cyber Essentials / CE+ certification and ongoing SOC monitoring.",
    solution:
      "Supported SOC tooling setup in Wazuh, deployed Nethra across organisational devices to track compliance and updates, ran 1-on-1 staff device compliance checks, standardised corporate security policies, and documented Nethra's data collection within the Endpoint Monitoring Policy.",
    impact:
      "Strengthened organisational Cyber Essentials & CE+ readiness and established clear, repeatable endpoint compliance tracking and policy documentation.",
    tags: ["Wazuh", "Nethra", "Cyber Essentials / CE+", "Endpoint Policy", "SOC"]
  },
  {
    id: "hr-power-automate",
    category: "automation",
    categoryLabel: "Workflow Automation",
    date: "2026",
    title: "HR Onboarding & Offboarding Automation",
    context: "Tenacium DC · Microsoft SharePoint & Power Automate",
    summary:
      "Self-learned SharePoint and Power Automate within days to automate onboarding/offboarding forms, conditional workflows, and duplicate-username handling.",
    challenge:
      "Manual HR onboarding and offboarding created inconsistent tracking, and SharePoint lacked native unique-ID generation when new joiners shared identical names.",
    solution:
      "Designed structured intake forms, conditional approval flows, and reporting trackers in Microsoft SharePoint and Power Automate. Built a custom variable and auto-increment logic workaround to generate collision-free usernames (e.g., firstname.lastname2@domain).",
    impact:
      "Delivered a reliable, self-maintaining HR lifecycle workflow rapidly without external consultants, reducing manual data entry and naming conflicts.",
    tags: ["Power Automate", "SharePoint", "Conditional Logic", "Workflow Design"]
  },
  {
    id: "iot-anomaly-ml",
    category: "automation",
    categoryLabel: "Security ML Prototype",
    date: "2026",
    title: "IoT Network Anomaly Detection Prototype",
    context: "Tenacium DC · NF-UNSW-NB15-v3 Dataset & Flask API",
    summary:
      "Researched network intrusion datasets, produced EDA visualisations and reports, and built a working anomaly detection ML prototype with a Flask API and dashboard.",
    challenge:
      "Identifying abnormal traffic patterns in IoT/network telemetry requires understanding imbalanced intrusion datasets and exposing model predictions in a usable interface.",
    solution:
      "Analysed the NF-UNSW-NB15-v3 dataset, created Exploratory Data Analysis (EDA) charts and summary reports, and collaborated to wrap a working machine-learning pipeline behind a Flask API and lightweight monitoring dashboard.",
    impact:
      "Delivered an end-to-end proof-of-concept demonstrating how network flow data can be surfaced cleanly for anomaly review.",
    tags: ["Python", "Flask API", "NF-UNSW-NB15-v3", "EDA", "ML Pipeline"]
  },
  {
    id: "aev-audit",
    category: "security",
    categoryLabel: "GRC & Audit",
    date: "Jul 2024",
    title: "Cybersecurity Audit & Compliance — Autonomous Electric Vehicle",
    context: "MSc Cyber Security · Coventry University",
    summary:
      "Comprehensive security audit of CAN FD, IEEE 802.11 subsystems, and internal sensors assessed against GDPR and the UK Highway Code.",
    challenge:
      "Autonomous electric vehicles combine safety-critical in-vehicle networks (CAN FD), wireless interfaces, and biometric/environmental sensors that introduce both safety and data-privacy risks.",
    solution:
      "Conducted threat analysis across CAN FD, IEEE 802.11, and internal sensors (facial recognition, weight sensors, IR cameras), mapping technical risks against UK Highway Code safety expectations and GDPR data protection requirements.",
    impact:
      "Produced an actionable audit report with prioritised technical mitigations and regulatory compliance recommendations.",
    tags: ["GDPR", "UK Highway Code", "CAN FD", "IEEE 802.11", "Risk Assessment"]
  },
  {
    id: "iot-forensics",
    category: "security",
    categoryLabel: "Digital Forensics",
    date: "Dec 2024",
    title: "Forensics of IoT & Interconnected Devices",
    context: "MSc Cyber Security Dissertation / Research · Coventry University",
    summary:
      "Vulnerability scanning and protocol-level packet analysis (MQTT, CoAP) to evaluate forensic artefacts in IoT environments.",
    challenge:
      "IoT ecosystems use lightweight protocols and constrained hardware that make traditional forensic acquisition and evidence preservation difficult.",
    solution:
      "Performed vulnerability assessments on IoT devices and networks, inspected MQTT and CoAP communication packet structures, and evaluated retrievable forensic artefacts across device and network layers.",
    impact:
      "Documented practical investigative challenges and evidence-extraction approaches for IoT security incidents.",
    tags: ["IoT Security", "MQTT", "CoAP", "Wireshark", "Digital Forensics"]
  },
  {
    id: "card-encryption",
    category: "security",
    categoryLabel: "Cryptography",
    date: "Apr 2024",
    title: "Enhanced Encryption Protocol for Credit Card Transactions",
    context: "MSc Cyber Security · Coventry University",
    summary:
      "Designed and implemented a secure banking transaction protocol combining hybrid RSA/AES-256 encryption with EMV-inspired authentication.",
    challenge:
      "Payment card workflows must balance fast symmetric data protection with secure key exchange and authentication to prevent interception and replay risks.",
    solution:
      "Designed a hybrid cryptographic protocol pairing RSA key protection with AES-256 payload encryption alongside EMV-inspired authentication steps.",
    impact:
      "Demonstrated practical secure protocol design strengthening confidentiality and transaction integrity.",
    tags: ["RSA", "AES-256", "EMV Concepts", "Applied Cryptography"]
  },
  {
    id: "web-weather",
    category: "web",
    categoryLabel: "Web Lab",
    date: "JavaScript API App",
    title: "Live Weather Application",
    context: "Interactive Front-End Web Lab",
    summary:
      "Lightweight JavaScript web app consuming a live weather REST API to render real-time conditions and dynamic icons.",
    challenge:
      "Integrating third-party REST API responses cleanly into a responsive UI with graceful error handling.",
    solution:
      "Built a clean HTML/CSS/JS client fetching live meteorological data via REST API calls and updating weather states dynamically.",
    impact:
      "Reinforced hands-on API integration and client-side JavaScript fundamentals.",
    tags: ["JavaScript", "REST API", "HTML", "CSS"],
    liveUrl: "./Weather App/index.html"
  },
  {
    id: "web-sketchpad",
    category: "web",
    categoryLabel: "Web Lab",
    date: "HTML5 Canvas",
    title: "Interactive Sketch Pad",
    context: "Interactive Front-End Web Lab",
    summary:
      "Browser-based drawing canvas supporting brush, shapes, eraser, and pointer tracking built in vanilla JavaScript.",
    challenge:
      "Handling real-time pointer coordinates and geometric shape drawing smoothly on an HTML5 Canvas.",
    solution:
      "Implemented brush, rectangle, circle, triangle, and eraser tools using native Canvas 2D APIs and custom toolbar controls.",
    impact:
      "Demonstrated interactive event-driven JavaScript and UI state management.",
    tags: ["HTML5 Canvas", "JavaScript", "UI Controls"],
    liveUrl: "./Drawing Pad/index.html"
  },
  {
    id: "web-notes",
    category: "web",
    categoryLabel: "Web Lab",
    date: "LocalStorage App",
    title: "Sticky Notes App",
    context: "Interactive Front-End Web Lab",
    summary:
      "Browser-based notes manager supporting create, edit, delete, and persistent LocalStorage state.",
    challenge:
      "Providing clean CRUD note persistence entirely on the client side without a backend database.",
    solution:
      "Built a modal-driven notes board backed by browser LocalStorage with instant updates.",
    impact:
      "Solidified DOM manipulation and browser storage patterns.",
    tags: ["JavaScript", "LocalStorage", "CRUD"],
    liveUrl: "./Notes/index.html"
  }
];

// DOM Elements
const projectsGrid = document.getElementById("projectsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const copyEmailBtn = document.getElementById("copyEmailBtn");

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Pac-Man Preloader (brief, smooth fade-out with safe fallback)
const preloader = document.getElementById("preloader");
if (preloader) {
  if (location.search.includes("noloader")) {
    preloader.style.display = "none";
  } else {
    const hideLoader = () => preloader.classList.add("hide-preloader");
    window.addEventListener("load", () => setTimeout(hideLoader, 550));
    setTimeout(hideLoader, 1600);
  }
}

// Theme Persistence
const savedTheme = localStorage.getItem("snm-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("snm-theme", next);
});

// Mobile Menu
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Render Projects
function renderProjects(filter = "all") {
  const list =
    filter === "all"
      ? PROJECTS.filter((p) => p.category !== "web")
      : PROJECTS.filter((p) => p.category === filter);

  projectsGrid.innerHTML = "";

  list.forEach((proj) => {
    const card = document.createElement("article");
    card.className = "card project-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View details for ${proj.title}`);

    card.innerHTML = `
      <div class="project-visual">${SCHEMATICS[proj.id] || ""}</div>
      <div class="project-body">
        <div>
          <div class="project-top">
            <span class="mono-tag">${proj.categoryLabel}</span>
            <span class="sub-date">${proj.date}</span>
          </div>
          <h3>${proj.title}</h3>
          <p class="project-summary">${proj.summary}</p>
          <div class="tag-list">
            ${proj.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
        </div>
        <div class="project-link-row">
          <span>Read case study</span>
          <span aria-hidden="true">&rarr;</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openModal(proj));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(proj);
      }
    });

    projectsGrid.appendChild(card);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
});

// Modal Controls
function openModal(proj) {
  document.getElementById("modalCategory").textContent = proj.categoryLabel;
  document.getElementById("modalDate").textContent = proj.date;
  document.getElementById("modalTitle").textContent = proj.title;
  document.getElementById("modalContext").textContent = proj.context;
  document.getElementById("modalChallenge").textContent = proj.challenge;
  document.getElementById("modalSolution").textContent = proj.solution;
  document.getElementById("modalImpact").textContent = proj.impact;
  document.getElementById("modalTags").innerHTML = proj.tags
    .map((t) => `<span>${t}</span>`)
    .join("");

  const footer = document.getElementById("modalFooter");
  footer.innerHTML = "";
  if (proj.liveUrl) {
    const a = document.createElement("a");
    a.href = proj.liveUrl;
    a.target = "_blank";
    a.rel = "noopener";
    a.className = "btn btn-primary btn-sm";
    a.textContent = "Launch Live App ↗";
    footer.appendChild(a);
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// Copy Email
copyEmailBtn.addEventListener("click", async () => {
  const email = "sanjaymiranda12@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    copyEmailBtn.textContent = "Copied!";
    setTimeout(() => {
      copyEmailBtn.textContent = "Copy Email Address";
    }, 2000);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

// Active Nav Highlight on Scroll
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((s) => observer.observe(s));

// Initial Render (shows the 6 featured Cybersecurity, GRC, Automation & ML case studies)
renderProjects("all");
