import reactivitiesImg from "../Assets/Reactivities.png";
import dslImg from "../Assets/dsl.png";
import expensesLiveImg from "../Assets/expenses-live.png";
import gpt3LiveImg from "../Assets/GPT-3-live.png";
import vgaESP32Img from "../Assets/VGAESP32-render.jpg";
import vgaESP32HardwareImg from "../Assets/VGAESP32.JPG";
import vgaESP32PosterImg from "../Assets/VGAESP32-poster.jpg";
import dataScienceFinalProjectImg from "../Assets/dataScience.png";
import computerSecurityImg from "../Assets/computerSecurity.png";
import tradingAlgorithmImg from "../Assets/tradingAlgorithm.png";
import findCommonFollowersImg from "../Assets/findCommonFollowers.png";

import polarisCover from "../Assets/Projects/polaris/cover.png";
import polarisDashboard from "../Assets/Projects/polaris/manual_p8_0.jpeg";
import polarisMap from "../Assets/Projects/polaris/manual_p9_0.jpeg";
import polarisTable from "../Assets/Projects/polaris/manual_p9_1.jpeg";
import polarisCharts from "../Assets/Projects/polaris/manual_p10_0.jpeg";
import polarisAnalysis from "../Assets/Projects/polaris/manual_p10_1.jpeg";
import polarisMobile from "../Assets/Projects/polaris/manual_p14_0.jpeg";
import polarisMobileLive from "../Assets/Projects/polaris/mobile_live1.png";
import polarisMobileMain from "../Assets/Projects/polaris/mobile_main.png";
import polarisWebVideo from "../Assets/Projects/polaris/demo_web.mp4";
import polarisMobileVideo from "../Assets/Projects/polaris/demo_mobile.mp4";

import tedakLogin from "../Assets/Projects/tedak/login.png";
import tedakRequests from "../Assets/Projects/tedak/requests.jpeg";
import tedakMeetings from "../Assets/Projects/tedak/meetings.jpeg";
import tedakEnactments from "../Assets/Projects/tedak/enactments.jpeg";
import tedakRegNatural from "../Assets/Projects/tedak/register_natural.jpg";
import tedakRegLegal from "../Assets/Projects/tedak/register_legal.jpg";
import tedakWorkflow from "../Assets/Projects/tedak/workflow.png";
import tedakRequestsLive from "../Assets/Projects/tedak/requests_live.png";
import tedakProfileLive from "../Assets/Projects/tedak/profile_live.png";
import tedakVideo from "../Assets/Projects/tedak/demo.mp4";

import dadfarLogo from "../Assets/Projects/dadfar/logo.png";
import dadfarHome from "../Assets/Projects/dadfar/live_home.png";
import dadfarCalc from "../Assets/Projects/dadfar/live_calc.png";
import dadfarDocCalc from "../Assets/Projects/dadfar/live_doc_calc.png";
import dadfarGenCalc from "../Assets/Projects/dadfar/live_gen_calc.png";
import dadfarLogin from "../Assets/Projects/dadfar/live_login.png";
import dadfarVideo from "../Assets/Projects/dadfar/demo.mp4";

import fieldopsLogo from "../Assets/Projects/fieldops/logo.png";
import fieldopsDesign from "../Assets/Projects/fieldops/design.jpg";
import fieldopsWebPortal from "../Assets/Projects/fieldops/web_portal.png";
import fieldopsMobile1 from "../Assets/Projects/fieldops/mobile_1.png";
import fieldopsMobile2 from "../Assets/Projects/fieldops/mobile_2.png";
import fieldopsMobile3 from "../Assets/Projects/fieldops/mobile_3.png";
import fieldopsMobile4 from "../Assets/Projects/fieldops/mobile_4.png";
import fieldopsMobile5 from "../Assets/Projects/fieldops/mobile_5.jpg";
import fieldopsTablet1 from "../Assets/Projects/fieldops/tablet_1.png";
import fieldopsTablet2 from "../Assets/Projects/fieldops/tablet_2.jpg";
import fieldopsDemo1 from "../Assets/Projects/fieldops/demo_1.mp4";
import fieldopsDemo2 from "../Assets/Projects/fieldops/demo_2.mp4";

import convertappLogo from "../Assets/Projects/convertapp/logo.png";
import convertappScreen1 from "../Assets/Projects/convertapp/screen1.jpg";
import convertappScreen2 from "../Assets/Projects/convertapp/screen2.jpg";

import concertifyHome from "../Assets/Projects/concertify/home.png";
import concertifyLogin from "../Assets/Projects/concertify/login.png";
import concertifyList from "../Assets/Projects/concertify/concerts_list.png";
import concertifyDetails from "../Assets/Projects/concertify/concert_details.png";
import concertifyVideo from "../Assets/Projects/concertify/demo.mp4";

import eventifyHome from "../Assets/Projects/eventify/home.jpg";
import eventifyLogin from "../Assets/Projects/eventify/login.png";
import eventifyRegister from "../Assets/Projects/eventify/register.png";
import eventifyCatalog from "../Assets/Projects/eventify/events_catalog.png";
import eventifyCreate from "../Assets/Projects/eventify/create_event.png";
import eventifyVideo from "../Assets/Projects/eventify/demo.mp4";

import iustlcCover from "../Assets/Projects/iustlc/cover.jpg";

export type ProjectCategory =
  | "Production & Web"
  | "Mobile Apps"
  | "Networks & Security"
  | "AI & Embedded";

export interface ProjectMedia {
  type: "image" | "video";
  url: string;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  featured?: boolean;
  shortDescription: string;
  extendedDescription: string[];
  highlights?: string[];
  tags: string[];
  ghLink?: string;
  demoLink?: string;
  mainImage: string;
  media: ProjectMedia[];
}

export const projectsData: Project[] = [
  {
    id: "polaris",
    title: "Polaris",
    subtitle: "Mobile Network Monitoring & QoE System",
    category: "Networks & Security",
    featured: true,
    shortDescription:
      "End-to-end cellular network Quality-of-Experience (QoE) monitoring platform with a native Android Kotlin client, Django REST backend, and React geospatial analytics dashboard.",
    extendedDescription: [
      "Polaris is an end-to-end cellular network Quality-of-Experience (QoE) monitoring system engineered to measure real-world mobile network performance across GSM and LTE technologies.",
      "On the mobile edge, a battery-optimized native Android foreground service continuously collects passive cellular telemetry — including network generation, CellIdentity (PLMN/LAC/TAC/CellID), ARFCN-to-frequency conversion, and RSRP/SINR/RSRQ signal quality — while orchestrating active tests (Download/Upload throughput, Ping latency, DNS resolution, Web page loading, and SMS).",
      "The Django REST Framework backend with SimpleJWT authentication and MySQL storage powers role-based access control (Admin/Viewer), hierarchical global and per-user remote client configuration, and automated CSV/KML geospatial exports via Pandas and SimpleKML.",
      "The React.js analytics dashboard visualizes drive-test and crowd-sourced measurements on interactive color-coded React Leaflet signal maps alongside Recharts time-series analytics."
    ],
    highlights: [
      "Native Android (Kotlin) foreground service for passive GSM/LTE telemetry & active QoE probes",
      "Hierarchical global & per-user remote client configuration pushed from the backend",
      "Interactive color-coded signal strength maps (React Leaflet) & Recharts analytics",
      "Role-Based Access Control (Admin/Viewer) with SimpleJWT & CSV/KML export pipelines"
    ],
    tags: [
      "Kotlin",
      "Android",
      "OkHttp",
      "Play Services Location",
      "Python",
      "Django",
      "DRF",
      "SimpleJWT",
      "MySQL",
      "Pandas",
      "SimpleKML",
      "React.js",
      "React Leaflet",
      "Recharts",
      "Tailwind CSS",
      "Axios"
    ],
    demoLink: "https://polaris-umber-seven.vercel.app/",
    mainImage: polarisDashboard,
    media: [
      { type: "video", url: polarisWebVideo, caption: "Polaris Web Analytics — Full Dark-Mode Walkthrough" },
      { type: "video", url: polarisMobileVideo, caption: "Polaris Mobile Client (Android APK) Walkthrough" },
      { type: "image", url: polarisDashboard, caption: "Web Analytics Dashboard & Quick Actions" },
      { type: "image", url: polarisMap, caption: "Geospatial RSRP Signal Strength Map (React Leaflet)" },
      { type: "image", url: polarisMobileMain, caption: "Android Client — Live Passive Log & Active QoE Test" },
      { type: "image", url: polarisMobileLive, caption: "Android Client — Authentication Screen (Emulator)" },
      { type: "image", url: polarisMobile, caption: "Native Android Client — Live Passive & Active QoE Log" },
      { type: "image", url: polarisAnalysis, caption: "Network KPI Summary & Technology Distribution" },
      { type: "image", url: polarisCharts, caption: "Time-Series RSRP/RSRQ Signal Charts" },
      { type: "image", url: polarisTable, caption: "Sortable Passive Measurements Table & CSV/KML Export" },
      { type: "image", url: polarisCover, caption: "Polaris Live Authentication Portal" }
    ]
  },
  {
    id: "srlk-fieldops",
    title: "SRLK FieldsOps",
    subtitle: "Field Operations & EV Infrastructure Platform",
    category: "Production & Web",
    featured: true,
    shortDescription:
      "Production field operations suite (Flutter mobile app, React admin dashboard, and Django REST backend) for an EV charging infrastructure provider, published on Google Play and the Apple App Store.",
    extendedDescription: [
      "SRLK FieldsOps is a full-scale production operations platform architected, developed, and deployed for an EV charging infrastructure provider, actively serving field technicians, supervisors, and enterprise clients.",
      "The cross-platform Flutter mobile application (published on both Google Play and the Apple App Store) provides shift-based GPS location tracking, offline-resilient task execution, digital evidence capture (photos, videos, audio), and real-time Firebase Cloud Messaging (FCM) push notifications.",
      "The React + Vite + Tailwind CSS web admin dashboard features region/site/task assignment workflows, drag-and-drop scheduling, interactive Google Maps visualizations, OTP email verification, automated PDF/Excel report generation, and a dedicated client portal.",
      "Backed by Python/Django, PostgreSQL, and Dockerized deployment pipelines on DigitalOcean."
    ],
    highlights: [
      "Published on Google Play & Apple App Store with cross-platform Flutter & Dart",
      "Shift-based GPS tracking, drag-and-drop scheduling & region/site/task workflows",
      "OTP email verification, Firebase (FCM) push alerts & automated PDF/Excel reporting",
      "Dedicated Client Portal & Dockerized Django + PostgreSQL backend on DigitalOcean"
    ],
    tags: [
      "Flutter",
      "Dart",
      "React",
      "Vite",
      "Tailwind CSS",
      "Google Maps API",
      "Python",
      "Django",
      "PostgreSQL",
      "Firebase (FCM)",
      "Docker"
    ],
    demoLink: "https://srlkfieldsops.com",
    mainImage: fieldopsWebPortal,
    media: [
      { type: "video", url: fieldopsDemo1, caption: "Mobile App Walkthrough — Tasks & Field Workflows" },
      { type: "video", url: fieldopsDemo2, caption: "Mobile App Walkthrough — GPS Tracking & Evidence" },
      { type: "image", url: fieldopsWebPortal, caption: "Production Web Admin Portal (srlkfieldsops.com)" },
      { type: "image", url: fieldopsMobile1, caption: "Mobile App — Dashboard & Shift Overview" },
      { type: "image", url: fieldopsMobile2, caption: "Mobile App — Task Assignment & Details" },
      { type: "image", url: fieldopsMobile3, caption: "Mobile App — Site Inspection & Checklist" },
      { type: "image", url: fieldopsMobile4, caption: "Mobile App — Evidence & Media Capture" },
      { type: "image", url: fieldopsMobile5, caption: "Mobile App — Live Map & Location Tracking" },
      { type: "image", url: fieldopsTablet1, caption: "iPad Pro — Responsive Operations View" },
      { type: "image", url: fieldopsTablet2, caption: "iPad Pro — Map & Site Management" },
      { type: "image", url: fieldopsDesign, caption: "System Architecture & Design" },
      { type: "image", url: fieldopsLogo, caption: "SRLK FieldsOps Brand Identity" }
    ]
  },
  {
    id: "tedak",
    title: "Tedak",
    subtitle: "Organizational Request, Meeting & Enactment Platform (B.Sc. Final Project)",
    category: "Production & Web",
    featured: true,
    shortDescription:
      "Full-stack enterprise administrative workflow system managing inter-organizational service requests, committee meetings, enactments/resolutions, and voting processes with 59 RESTful API endpoints.",
    extendedDescription: [
      "Tedak (B.Sc. Final Project at IUST) is an enterprise-grade administrative workflow platform designed to digitize and streamline complex inter-organizational governance.",
      "The system orchestrates the complete lifecycle of organizational service requests, committee meeting scheduling and agendas, formal enactments/resolutions, and multi-stakeholder voting processes.",
      "The backend exposes 59 well-structured RESTful API endpoints built with Python and Django, secured by JWT authentication and granular Role-Based Access Control (RBAC) across organizational hierarchies.",
      "Containerized with Docker and paired with a responsive React + Vite + Tailwind CSS + MUI frontend for seamless desktop and mobile administration."
    ],
    highlights: [
      "59 RESTful API endpoints with JWT authentication & granular Role-Based Access Control",
      "End-to-end workflows for service requests, committee meetings, enactments & voting",
      "Dockerized Python/Django backend with PostgreSQL & SQLite support",
      "Modern React + Vite + Tailwind CSS + Material UI administrative interface"
    ],
    tags: [
      "Python",
      "Django",
      "PostgreSQL",
      "SQLite",
      "Docker",
      "React",
      "Vite",
      "Tailwind CSS",
      "MUI",
      "JWT",
      "RBAC"
    ],
    mainImage: tedakRequests,
    media: [
      { type: "video", url: tedakVideo, caption: "Tedak Live Frontend Walkthrough" },
      { type: "image", url: tedakRequestsLive, caption: "Live Service Requests Portal (Capture)" },
      { type: "image", url: tedakProfileLive, caption: "User Profile & Role Dashboard (Capture)" },
      { type: "image", url: tedakRequests, caption: "Service Requests Portal" },
      { type: "image", url: tedakMeetings, caption: "Expert & Committee Meetings Management" },
      { type: "image", url: tedakEnactments, caption: "Committee Enactments & Resolutions" },
      { type: "image", url: tedakLogin, caption: "Authentication & SSO Portal" },
      { type: "image", url: tedakRegNatural, caption: "Natural Person Registration (Dark Mode)" },
      { type: "image", url: tedakRegLegal, caption: "Legal Entity & Representatives Registration" },
      { type: "image", url: tedakWorkflow, caption: "Inter-Organizational Governance Workflow" }
    ]
  },
  {
    id: "dadfar",
    title: "Dadfar",
    subtitle: "Legal Reference Mobile & Web Platform",
    category: "Mobile Apps",
    featured: true,
    shortDescription:
      "Cross-platform legal reference and document search application providing structured access to statutes, legal codes, legal calculators, and fast full-text lookup across mobile and web.",
    extendedDescription: [
      "Dadfar is a comprehensive legal ecosystem built for law professionals, students, and citizens, delivering instant access to structured statutes and legal codes across mobile and web.",
      "It features fast full-text search across thousands of indexed legal articles, specialized legal calculators (judicial fees, notary/document fees, rent-to-deposit conversions), and exam preparation modules.",
      "Designed with a Django REST API backend and hybrid local SQLite / server database architecture for responsive querying and offline-friendly legal content access, paired with Flutter mobile and React.js web clients."
    ],
    highlights: [
      "Cross-platform Flutter mobile app & React.js web interface",
      "Fast full-text statute lookup with offline-friendly SQLite caching",
      "Built-in judicial, notary & general legal calculators",
      "Django REST API backend with automated legal document indexing"
    ],
    tags: [
      "Flutter",
      "Dart",
      "Django",
      "React.js",
      "SQLite",
      "RESTful APIs",
      "Python"
    ],
    mainImage: dadfarHome,
    media: [
      { type: "video", url: dadfarVideo, caption: "Dadfar Live App Flow Walkthrough" },
      { type: "image", url: dadfarHome, caption: "Dadfar Home — Laws, Judicial, Calculators & Tools" },
      { type: "image", url: dadfarCalc, caption: "Judicial Fee & Attorney Wage Calculator" },
      { type: "image", url: dadfarDocCalc, caption: "Notary & Document Transfer Calculator" },
      { type: "image", url: dadfarGenCalc, caption: "General Financial & Real Estate Calculator" },
      { type: "image", url: dadfarLogin, caption: "Welcome & OTP Authentication Screen" },
      { type: "image", url: dadfarLogo, caption: "Dadfar Brand Identity" }
    ]
  },
  {
    id: "image-optimizer",
    title: "Image Optimizer & Converter",
    subtitle: "Cross-Platform Batch Image Utility",
    category: "Mobile Apps",
    shortDescription:
      "Cross-platform Flutter mobile utility for batch image format conversion, compression, and optimization across Android and iOS with modular feature-based architecture.",
    extendedDescription: [
      "A production-ready cross-platform mobile utility built with Flutter and Dart for batch image format conversion, smart compression, and storage optimization on Android and iOS.",
      "Engineered with a clean modular feature-based architecture that strictly separates core services, multi-threaded image processing pipelines, user settings, and monetization modules.",
      "Users can select entire photo batches, customize target formats and compression ratios, and preview quality vs. file size savings before exporting."
    ],
    highlights: [
      "Batch format conversion & compression pipeline across Android & iOS",
      "Modular feature-based architecture separating processing, settings & monetization",
      "Real-time quality vs. file-size comparison preview"
    ],
    tags: [
      "Flutter",
      "Dart",
      "Cross-Platform Image Processing",
      "Modular Architecture",
      "BLoC"
    ],
    mainImage: convertappLogo,
    media: [
      { type: "image", url: convertappScreen1, caption: "Batch Selection & Format Converter" },
      { type: "image", url: convertappScreen2, caption: "Compression Quality Preview" }
    ]
  },
  {
    id: "concertify",
    title: "Concertify",
    subtitle: "Concert Ticket Aggregation Platform",
    category: "Production & Web",
    shortDescription:
      "Concert ticket aggregation platform consolidating listings from multiple sources, featuring an automated web scraper and Clean Architecture ASP.NET Core backend.",
    extendedDescription: [
      "Concertify consolidates live concert ticket listings from multiple ticketing providers into a unified, searchable discovery platform.",
      "Features an automated web scraper for continuous listing synchronization, paired with a React + TypeScript + MUI/Bootstrap frontend.",
      "The backend is architected in C# and ASP.NET Core following Clean Architecture principles with PostgreSQL, comprehensive unit tests, Docker containerization, and CI/CD pipelines."
    ],
    tags: [
      "React",
      "TypeScript",
      "MUI",
      "Bootstrap",
      "C#",
      "ASP.NET Core",
      "PostgreSQL",
      "Docker",
      "CI/CD",
      "Clean Architecture",
      "Unit Tests"
    ],
    ghLink: "https://github.com/4Achar-SE4031",
    mainImage: concertifyHome,
    media: [
      { type: "video", url: concertifyVideo, caption: "Concertify 30fps Walkthrough — Concerts, Filter & Details" },
      { type: "image", url: concertifyHome, caption: "Concertify Landing & Discovery Page" },
      { type: "image", url: concertifyList, caption: "Concerts Catalog & Multi-Filter Bar" },
      { type: "image", url: concertifyDetails, caption: "Concert Details & Rating View" },
      { type: "image", url: concertifyLogin, caption: "User Authentication Portal" }
    ]
  },
  {
    id: "eventify",
    title: "Eventify",
    subtitle: "Event Management, Chat & Ticketing Platform",
    category: "Production & Web",
    shortDescription:
      "Full-stack event management platform enabling users to host and attend events with integrated real-time chat and ticketing workflows.",
    extendedDescription: [
      "Eventify is a full-stack event management platform that empowers organizers to create, publish, and manage events while attendees discover and book tickets seamlessly.",
      "Includes an integrated real-time chat system for event communities, digital ticketing, and a responsive React + MUI + Bootstrap interface backed by Python, Django, MySQL, and automated CI/CD."
    ],
    tags: [
      "React",
      "JavaScript",
      "MUI",
      "Bootstrap",
      "Python",
      "Django",
      "MySQL",
      "RESTful APIs",
      "CI/CD"
    ],
    ghLink: "https://github.com/SAD4022-XCode",
    mainImage: eventifyHome,
    media: [
      { type: "video", url: eventifyVideo, caption: "Eventify 30fps Live Flow Walkthrough" },
      { type: "image", url: eventifyHome, caption: "Eventify Landing Page" },
      { type: "image", url: eventifyCatalog, caption: "Events Catalog & Filtering" },
      { type: "image", url: eventifyCreate, caption: "Create Event Management Console" },
      { type: "image", url: eventifyLogin, caption: "Sign In & Google OAuth Portal" },
      { type: "image", url: eventifyRegister, caption: "User Registration Flow" }
    ]
  },
  {
    id: "computer-security",
    title: "Computer Security",
    subtitle: "Cryptographic Algorithms & Secure Auth Suite",
    category: "Networks & Security",
    shortDescription:
      "Implemented cryptographic algorithms (RSA, AES, OpenSSL) for secure communication and authentication, with an interactive Qt GUI and Linux automation.",
    extendedDescription: [
      "A comprehensive cybersecurity suite implementing symmetric and asymmetric cryptographic algorithms for secure communication, key exchange, and authentication.",
      "Includes practical implementations and testing of RSA, AES, and OpenSSL primitives, alongside Linux Bash scripting for automated security workflows and a Qt-based desktop interface for visualizing encryption/decryption."
    ],
    tags: [
      "Python",
      "Cryptography",
      "OpenSSL",
      "RSA",
      "AES",
      "Linux",
      "Bash Scripting",
      "Qt"
    ],
    ghLink: "https://github.com/AliShokoohi23/Computer-Security",
    mainImage: computerSecurityImg,
    media: [{ type: "image", url: computerSecurityImg, caption: "Cryptography & Security Suite" }]
  },
  {
    id: "vga-esp32",
    title: "VGA-ESP32",
    subtitle: "Embedded VGA Attendance System over MQTT",
    category: "AI & Embedded",
    shortDescription:
      "Embedded attendance system interface rendered directly via VGA on an ESP32 microcontroller with real-time client-server synchronization over MQTT.",
    extendedDescription: [
      "Developed an embedded attendance management interface rendered directly to a VGA monitor using an ESP32 microcontroller and the Bitluni VGA driver.",
      "Built a responsive embedded GUI using LVGL in C++/Arduino and implemented real-time bidirectional synchronization with a central server over MQTT."
    ],
    tags: ["ESP32", "Bitluni", "LVGL", "MQTT", "Arduino", "C++"],
    ghLink: "https://github.com/lAmiR1HosseiNl/VGA-ESP32",
    mainImage: vgaESP32Img,
    media: [
      { type: "image", url: vgaESP32Img, caption: "VGA Interface Render" },
      { type: "image", url: vgaESP32HardwareImg, caption: "ESP32 Hardware & VGA Setup" },
      { type: "image", url: vgaESP32PosterImg, caption: "Project Poster & Architecture" }
    ]
  },
  {
    id: "reactivities",
    title: "Reactivities",
    subtitle: "Real-Time Social Event Platform",
    category: "Production & Web",
    shortDescription:
      "Full-stack social networking platform enabling event-based interactions with real-time SignalR messaging, JWT auth, and Cloudinary media.",
    extendedDescription: [
      "Reactivities is a full-stack social networking application focused on event-based community interactions.",
      "Implements real-time messaging using SignalR, JWT authentication, and direct image uploads to Cloudinary.",
      "Built with C# / .NET Core, Entity Framework Core, and PostgreSQL on the backend, and React + TypeScript + Semantic UI on the frontend."
    ],
    tags: ["C#", ".NET", "Entity Framework", "PostgreSQL", "React.js", "TypeScript", "Semantic UI"],
    ghLink: "https://github.com/AliShokoohi23/Reactivities",
    mainImage: reactivitiesImg,
    media: [{ type: "image", url: reactivitiesImg, caption: "Reactivities Platform" }]
  },
  {
    id: "trading-algorithm",
    title: "Trading Algorithm",
    subtitle: "Crypto Portfolio Optimization & Volatility Prediction",
    category: "AI & Embedded",
    shortDescription:
      "Cryptocurrency portfolio optimization algorithm using time series analysis, Black-Litterman allocation, and volatility prediction.",
    extendedDescription: [
      "Developed a quantitative cryptocurrency portfolio optimization algorithm leveraging time series analysis and machine learning.",
      "Implements the Black-Litterman model for dynamic asset allocation, enhanced with volatility prediction techniques and backtested with Backtrader and Pine Script."
    ],
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Backtrader", "TradingView", "Pine Script", "Matplotlib"],
    ghLink: "https://github.com/AliShokoohi23/Trading-Algorithm",
    mainImage: tradingAlgorithmImg,
    media: [{ type: "image", url: tradingAlgorithmImg, caption: "Portfolio Performance & Backtest" }]
  },
  {
    id: "dsl",
    title: "Data Analysis DSL",
    subtitle: "ANTLR-Powered Domain-Specific Language",
    category: "AI & Embedded",
    shortDescription:
      "Designed a Domain-Specific Language (DSL) for automated data analysis with custom ANTLR grammar, AST parsing, and Pandas execution.",
    extendedDescription: [
      "Designed and implemented a custom Domain-Specific Language (DSL) tailored for automated data analysis pipelines.",
      "Built formal syntax rules and AST parsing logic using ANTLR, translating high-level analytical scripts into optimized Python + Pandas operations."
    ],
    tags: ["Python", "ANTLR", "Pandas", "AST Parsing"],
    ghLink: "https://github.com/AliShokoohi23/DSL",
    mainImage: dslImg,
    media: [{ type: "image", url: dslImg, caption: "DSL Grammar & Execution" }]
  },
  {
    id: "movie-predictor",
    title: "Box Office Revenue Predictor",
    subtitle: "Data Science & ML Forecasting",
    category: "AI & Embedded",
    shortDescription:
      "Machine learning pipeline performing exploratory data analysis and predicting movie box office revenue using Random Forest and Linear Regression.",
    extendedDescription: [
      "Conducted comprehensive Exploratory Data Analysis (EDA) on movie metadata datasets with Seaborn, Matplotlib, and Plotly.",
      "Trained and compared Random Forest Regressor and Linear Regression models using Scikit-learn to forecast box office performance."
    ],
    tags: ["Python", "Pandas", "NumPy", "Seaborn", "Scikit-learn", "Matplotlib", "Plotly"],
    ghLink: "https://github.com/lAmiR1HosseiNl/Data_Science_Final_Project",
    mainImage: dataScienceFinalProjectImg,
    media: [{ type: "image", url: dataScienceFinalProjectImg, caption: "EDA & Model Visualization" }]
  },
  {
    id: "gpt3-landing",
    title: "GPT3-Landing-Page",
    subtitle: "Modern AI Product Showcase UI",
    category: "Production & Web",
    shortDescription:
      "Modern, responsive landing page showcasing AI-powered GPT-3 capabilities with sleek gradients and mobile-first SCSS architecture.",
    extendedDescription: [
      "A responsive landing page crafted to showcase AI-powered GPT-3 features with modern UI/UX principles, rich gradients, and smooth animations."
    ],
    tags: ["React.js", "Bootstrap", "SCSS"],
    ghLink: "https://github.com/AliShokoohi23/GPT3-Landing-Page",
    demoLink: "https://gpt3-official-landing.vercel.app/",
    mainImage: gpt3LiveImg,
    media: [{ type: "image", url: gpt3LiveImg, caption: "Live Deployed Landing Page" }]
  },
  {
    id: "expenses-management",
    title: "Expenses-Management",
    subtitle: "Personal & Business Finance Tracker",
    category: "Production & Web",
    shortDescription:
      "Web-based expense tracking application with budget forecasting and visual spending analytics built in React and TypeScript.",
    extendedDescription: [
      "A clean, reliable personal and business finance tracker built with React and TypeScript, featuring budget forecasting and interactive spending visualizations."
    ],
    tags: ["React", "TypeScript", "CSS3"],
    ghLink: "https://github.com/AliShokoohi23/Expenses-Management",
    demoLink: "https://smart-expenses-management.vercel.app/",
    mainImage: expensesLiveImg,
    media: [{ type: "image", url: expensesLiveImg, caption: "Live Expense Tracker" }]
  },
  {
    id: "iust-lc",
    title: "IUST-LC-Final-Project",
    subtitle: "Digital Logic Library Management Circuit",
    category: "AI & Embedded",
    shortDescription:
      "Designed and simulated a Library Management System digital logic circuit in Proteus using sequential and combinational state machines.",
    extendedDescription: [
      "Designed a complete digital logic circuit for a Library Management System using flip-flops, combinational gates, and finite state machines, fully simulated in Proteus."
    ],
    tags: ["Proteus", "Logical Circuits"],
    ghLink: "https://github.com/AliShokoohi23/IUST-LC-Final-Project",
    mainImage: iustlcCover,
    media: [{ type: "image", url: iustlcCover, caption: "Proteus Circuit Simulation" }]
  },
  {
    id: "common-followers",
    title: "Find Common Followers",
    subtitle: "GitHub Graph Overlap Analyzer",
    category: "Networks & Security",
    shortDescription:
      "Python utility leveraging the GitHub API to analyze and discover overlapping followers across multiple developer profiles.",
    extendedDescription: [
      "A Python CLI utility that queries the GitHub REST API to compute follower intersections and community overlap across multiple GitHub accounts."
    ],
    tags: ["GitHub API", "Python"],
    ghLink: "https://github.com/AliShokoohi23/Find-Common-Followers",
    mainImage: findCommonFollowersImg,
    media: [{ type: "image", url: findCommonFollowersImg, caption: "CLI Output" }]
  }
];
