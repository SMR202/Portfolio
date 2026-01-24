export interface Project {
    id: string;
    title: string;
    category: "featured" | "web" | "automation" | "tool" | "coming-soon" | "game" | "mobile" | "desktop";
    shortDesc: string;
    thumbnail: string;
    tech: string[];
    // Case study content
    problem: string;
    solution: string;
    impact: string;
    features: string[];
    demoUrl?: string;
    githubUrl?: string;
    gallery: string[];
    year: string;
}

export const projects: Project[] = [
    {
        id: "ai-resume-tailor",
        title: "AI Resume Tailor",
        category: "web",
        shortDesc: "AI-powered resume customizer for job descriptions.",
        thumbnail: "/media/AIResumeTailorThumbnail.png",
        tech: [
            "Next.js",
            "TypeScript",
            "TailwindCSS",
            "n8n",
            "MongoDB",
            "Supabase",
            "Gemini AI"
        ],
        
        // Case study content
        problem: "Job seekers often struggle to customize their resumes for different job applications, and manually tailoring content to match specific job descriptions is time-consuming and tedious.",
        
        solution: "I built a multi-step web application where users input their experience, education, skills, and projects once.  When they're ready to apply for a job, they paste in the job description, and the app uses Gemini AI (via n8n workflow automation) to rewrite and optimize their resume to match that specific role.  The tailored resume is generated as a downloadable PDF.",
        
        impact: "Reduces resume customization time from 20-30 minutes per application to under 2 minutes. This enables users to apply to 10+ jobs in the time it would normally take to tailor one resume manually, increasing application volume by roughly 10x and improving chances of landing interviews through better keyword matching.",
        
        features: [
            "8-step guided form to collect resume information (education, experience, skills, projects, certifications)",
            "Authentication with Supabase magic links and data persistence in MongoDB",
            "Job description input that triggers AI-powered resume tailoring via n8n webhook",
            "PDF generation and automatic download of customized resumes",
            "Dark mode support and responsive design",
            "Auto-save functionality to preserve user progress"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/SMR202/AiResumeTailor",
        gallery: [],
        year: "2025"
    },
    {
        id: "safenest",
        title: "SafeNest",
        category: "desktop",
        shortDesc: "A desktop home security management system.",
        thumbnail: "/media/SafeNestThumbnail.png",
        tech: [
            "Java",
            "JavaFX",
            "SQL Server",
            "FXML",
            "CSS",
            "Maven"
        ],
        
        // Case study content
        problem: "Managing home security devices like cameras and sensors typically requires multiple apps or complex interfaces, making it hard to monitor everything in one place.",
        
        solution: "I built a full-stack desktop application using JavaFX that provides a central dashboard for home security.  Users can log in, view live camera feeds, monitor sensor status across different zones, track alerts in real-time, and switch between security modes (Armed, Away, Disarmed). All data is stored in a SQL Server database with full authentication and session management.",
        
        impact: "The system features 15+ interconnected database tables with proper foreign key relationships and cascade rules, a secure authentication layer with SHA-256 password hashing and PIN verification, and real-time dashboard updates showing active devices, alerts, and system events. The architecture integrates JavaFX frontend, JDBC database access layer, and SQL Server backend into a cohesive desktop application. Custom CSS theming and responsive layouts provide a polished user experience, while the complete implementation—from database schema design through UI components—demonstrates end-to-end system architecture and full-stack development capabilities.",

        features: [
            "User authentication with hashed passwords and session management",
            "Real-time dashboard showing active devices, alerts, and daily events",
            "Multi-camera live feed display with organized grid layout",
            "Security mode switching (Armed Home, Armed Away, Disarmed) with PIN verification",
            "Device management for cameras, sensors, and alarms organized by zones",
            "Alert system with severity levels and real-time notifications",
            "User profile management and activity history tracking"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/SMR202/SafeNest",
        gallery: [],
        year: "2025"
    },
    {
        id: "integrity-verification-system",
        title: "Integrity Verification",
        category: "tool",
        shortDesc: "A Merkle tree-based system for verifying data integrity.",
        thumbnail: "/media/IntegrityVerificationSystemThumbnail.png",
        tech: [
            "Python",
            "SHA-256",
            "Merkle Trees",
            "CustomTkinter (GUI)",
            "Matplotlib",
            "JSON"
        ],
        
        // Case study content
        problem: "Large review systems (like Amazon with millions of reviews) need a way to prove that data hasn't been tampered with, but checking every record individually is too slow and inefficient.",
        
        solution: "I built a Merkle tree implementation that creates a single hash fingerprint (root) representing an entire dataset.   Users can load review data, build the tree, and save the root hash as a baseline.   Later, they can rebuild the tree and compare roots to instantly detect if any data was modified, deleted, or inserted.   The system also generates cryptographic proofs to verify specific reviews exist in the dataset without checking all records.",
        
        impact: "The system successfully handles datasets over 1 million records while maintaining proof generation and verification under 100ms, meeting blockchain-grade performance requirements.  Comprehensive testing across 9 different dataset sizes (100 to 1M records) confirmed 100% accuracy in detecting all tampering types—modifications, deletions, and insertions—with O(n log n) time complexity. The implementation demonstrates practical application of cryptographic hashing and tree-based data structures for real-world integrity verification, similar to technologies used in Git version control and blockchain systems." ,

        features: [
            "Merkle tree construction using SHA-256 for datasets containing over 1M records",
            "Tamper detection system that identifies modifications, deletions, and insertions",
            "Cryptographic existence proofs generated and verified in under 100ms",
            "Both CLI and GUI interfaces with visualization of tree structure",
            "Automated experiment suite for performance benchmarking across dataset sizes",
            "Root hash storage and integrity verification against saved baselines"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/SMR202/IntegrityVerificationSystem",
        gallery: [],
        year: "2025"
    },
    {
        id: "reddit-content-automation",
        title: "Content Automation",
        category: "automation",
        shortDesc: "An automated workflow that scrapes Reddit stories, generates voiceovers, and publishes YouTube videos",
        thumbnail: "/media/YTAutomationThumbnail.png",
        tech: [
            "n8n",
            "Python",
            "Node.js",
            "Google Gemini API",
            "Azure Text-to-Speech",
            "Google Sheets API",
            "YouTube API",
            "Google Drive API",
            "Apify (Reddit scraping)",
            "SSML (Speech Synthesis)"
        ],
        
        // Case study content
        problem: "Creating YouTube content from Reddit stories manually is time-consuming, requiring scraping posts, writing scripts, generating voiceovers, editing videos, and uploading—all repetitive tasks that could be automated.",
        
        solution: "I built an automated content pipeline using n8n that scrapes top Reddit posts from specific subreddits, enhances the text with AI, generates natural-sounding voiceovers using Azure TTS with SSML formatting, overlays the audio on background videos using Remotion, and automatically uploads the finished videos to YouTube with SEO-optimized titles, descriptions, and tags. The workflow runs on a schedule and tracks processed stories in Google Sheets to avoid duplicates.",
        
        impact: "The automation completely eliminates manual work in the content creation process, handling everything from story selection to YouTube publication without human intervention. The pipeline demonstrates integration of multiple APIs and services (Reddit scraping, AI enhancement, text-to-speech, video rendering, cloud storage) orchestrated through n8n's visual workflow builder.     By using AI for text enhancement and SEO optimization, plus SSML for natural speech patterns with pauses and prosody, the system produces content that sounds human-narrated rather than robotic. The workflow showcases practical automation architecture including scheduled triggers, API rate limiting handling, file management across cloud storage, and error recovery.",
        
        features: [
            "Automated Reddit scraping using Apify API with configurable subreddit, time range, and post count",
            "AI-powered story enhancement and SEO optimization (titles, descriptions, tags) using Google Gemini and OpenRouter",
            "Azure Text-to-Speech with SSML formatting for natural voiceovers including prosody, pauses, and chunking",
            "Automated video rendering using Remotion with background video selection from Google Drive library",
            "Direct YouTube upload with metadata, thumbnails, and privacy settings configured automatically",
            "Google Sheets tracking system to manage processed stories and prevent duplicate uploads",
            "Scheduled execution (daily/monthly) with complete end-to-end automation requiring no manual intervention"
        ],
        
        demoUrl: "",
        githubUrl: "",
        gallery: [],
        year: "2025"
    },
    {
        id: "busin",
        title: "BUSIN",
        category: "coming-soon",
        shortDesc: "A mobile app for Real-Time Bus Tracking.",
        thumbnail: "/media/BUSINThumbnail.png",
        tech: [
            "React Native",
            "Expo",
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "React Query",
            "WebSockets"
        ],
        
        // Case study content
        problem: "Students and commuters frequently miss buses due to unpredictable delays, driver route deviations, and lack of real-time location information, forcing them to wait indefinitely at stops without knowing when the next bus will actually arrive.",
        
        solution: "I'm building a React Native mobile app that shows live bus locations on an interactive map using GPS tracking and WebSocket connections. Users can see buses moving in real-time, get estimated arrival times at their stops, and track specific routes.  The system uses Supabase for real-time database subscriptions that push location updates to users' phones instantly, similar to how Uber shows car locations.",
        
        impact: "When deployed, the system will eliminate the uncertainty of bus waiting times by providing live ETAs and real-time tracking, potentially reducing average wait times by 40-60% as students can time their arrival at stops precisely.  The app will help thousands of daily commuters avoid missing buses due to early departures or unexpected delays, while giving drivers accountability for staying on route.  Real-time visibility addresses a major pain point in campus and urban transportation where unpredictable schedules cause significant time waste and missed classes or appointments.",
        
        features: [
            "Live GPS tracking with bus locations updating every 2 seconds via WebSocket",
            "Interactive map showing multiple buses, routes, and user location simultaneously",
            "Route visualization with polyline paths and designated bus stops",
            "Real-time ETA predictions for each stop along active routes",
            "Bus details including driver information, plate number, and current speed",
            "Smooth animations and haptic feedback for professional user experience"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/SMR202/Busin",
        gallery: [],
        year: "2025"
    },
    {
        id: "skill-link",
        title: "Skill-Link",
        category: "mobile",
        shortDesc: "A mobile marketplace for local services.",
        thumbnail: "/media/SkillLinkThumbnail.png",
        tech: [
            "Kotlin",
            "Android",
            "Firebase (FCM)",
            "Node.js",
            "MySQL",
            "JWT"
        ],
        
        // Case study content
        problem: "Finding reliable local service providers like electricians, plumbers, or tutors is difficult, and skilled workers struggle to find consistent clients without expensive advertising or middlemen.",
        
        solution: "I built an Android marketplace app where customers post service requests with details like budget, location, and timing, and providers browse available jobs and send proposals. The app includes real-time messaging between customers and providers, push notifications for new requests and responses, and a complete profile system with user roles and authentication.   The backend API manages job postings, provider responses, and handles acceptance/rejection workflows.",
        
        impact: "The platform streamlines the service hiring process by eliminating phone call chains and unclear pricing negotiations, creating a transparent system where providers can showcase their skills and customers can compare multiple offers in one place.   The bidirectional messaging and notification system ensures both parties stay informed throughout the job lifecycle, from initial posting to provider selection.   This architecture demonstrates full-stack mobile development including REST API design, real-time communication, role-based access control, and push notification integration using Firebase Cloud Messaging.",
        
        features: [
            "Dual user roles (customer/provider) with role-specific interfaces and workflows",
            "Service post creation with categories, budget, location, and timing details",
            "Provider response system where skilled workers can submit proposals with bids",
            "Real-time messaging with support for text, images, voice notes, and location sharing",
            "Push notifications using Firebase Cloud Messaging for new jobs, responses, and messages",
            "Search and filtering for jobs by category, location, and keywords"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/SMR202/Skill-Link",
        gallery: [],
        year: "2025"
    },
    {
        id: "git-lite",
        title: "Git-Lite",
        category: "tool",
        shortDesc: "A simplified version control system built from scratch.",
        thumbnail: "/media/gitliteThumbnail.png",
        tech: [
            "C++",
            "AVL Trees",
            "Red-Black Trees",
            "B-Trees",
            "Merkle Trees",
            "SHA-256",
            "File I/O"
        ],
        
        // Case study content
        problem: "Understanding how Git actually works internally is difficult without building the core version control concepts from the ground up.",
        
        solution: "Our team built a command-line version control system in C++ that mimics Git's core functionality using tree-based data structures.   Users can initialize repositories with their choice of AVL, Red-Black, or B-Tree structures, create and switch between branches, commit changes with messages, and merge branches.   The system uses Merkle Trees to track file changes and SHA-256 hashing to ensure data integrity, with each tree node stored in a separate file to minimize memory usage.",
        
        impact: "The system successfully implements fundamental version control operations including branching, merging, and commit history tracking, demonstrating how Git's internal mechanics work with tree structures and cryptographic hashing.   The architecture allows users to choose between three different balanced tree implementations (AVL, Red-Black, B-Tree), providing hands-on experience with trade-offs in tree performance and structure.   By building this from scratch, the project showcases low-level systems programming including file I/O management, command parsing, tree algorithm implementation, and data integrity verification through hashing—core computer science concepts that underpin real version control systems.",
        
        features: [
            "Repository initialization with choice of AVL, Red-Black, or B-Tree data structures",
            "Git-like commands:  init, commit, branch, checkout, merge, log, save/load",
            "Merkle Tree implementation for efficient change tracking and data integrity",
            "SHA-256 hashing for commit verification and content addressing",
            "Branch management with create, switch, delete, and merge operations",
            "SQL-like query interface for manipulating CSV data within the repository"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/FatimaSohailll/Git-Lite",
        gallery: [],
        year: "2024"
    },
    {
        id: "travel-ease",
        title: "TravelEase",
        category: "desktop",
        shortDesc: "A desktop travel booking platform connecting travelers with tour operators and service providers",
        thumbnail: "/media/TravelEaseThumbnail.png",
        tech: [
            "C#",
            "Windows Forms",
            "SQL Server",
            "ADO.NET",
            "T-SQL"
        ],
        
        // Case study content
        problem: "Travelers struggle to find and book complete travel packages that match their preferences, budget, and interests all in one place.",
        
        solution: "I built a Windows desktop application where travelers can browse trips, filter by budget and duration, book complete packages including hotels and transport, and leave reviews for operators and services. The app includes user profiles with travel preferences, a wishlist feature, booking management, and digital travel passes.    Tour operators and service providers can also register to manage their offerings through the same system.",
        
        impact: "The application demonstrates a complete travel booking workflow with role-based access (travelers, operators, service providers), complex database relationships between 20+ interconnected tables, and CRUD operations across the entire booking lifecycle.    Features like preference-based filtering, wishlist management, and review systems show practical implementation of common e-commerce patterns, while the database architecture handles many-to-many relationships between trips, services, and bookings with proper normalization and foreign key constraints.",
        
        features: [
            "User registration and authentication with role-based access (traveler, operator, provider)",
            "Trip browsing with filtering by budget, duration, destination, and group size",
            "Complete booking system with payment tracking and cancellation support",
            "Travel preference selection for personalized trip recommendations",
            "Wishlist functionality to save trips for later",
            "Review and rating system for trips and service providers",
            "Digital travel pass generation for confirmed bookings"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/SMR202/TravelEase",
        gallery: [],
        year: "2025"
    },
    {
        id: "air-control-x",
        title: "AirControlX",
        category: "desktop",
        shortDesc: "Automated Air Traffic Control Simulation.",
        thumbnail: "/media/AirControlXThumbnail.png",
        tech: [
            "C++",
            "POSIX Threads",
            "Unix Pipes (IPC)",
            "SFML (Graphics)",
            "Shell Scripting"
        ],
        
        // Case study content
        problem: "Managing multiple aircraft arrivals, departures, and emergencies simultaneously while coordinating runway access requires understanding concurrent programming and process synchronization.",
        
        solution: "I built a multi-threaded air traffic control simulation that manages flight states from holding to landing to takeoff using four concurrent threads (flight generator, processor, display, and radar). The system uses mutex locks to coordinate access to three runways and prevent conflicts, while Unix pipes enable inter-process communication between separate processes for the ATC controller, AVN (Air Vehicle Notice) generator, airline portal, and payment system.    Flights are prioritized based on emergency status, aircraft type, and fuel levels, with automatic speed violation detection.",
        
        impact: "The simulation successfully handles concurrent flight operations with proper thread synchronization using pthreads and mutexes, preventing race conditions when multiple flights compete for runway access.    The architecture demonstrates core OS concepts including multi-threading, mutual exclusion, inter-process communication via pipes, and process forking.    Features like priority-based scheduling, real-time state transitions, and coordinated resource allocation (runways) showcase practical applications of concurrency control and synchronization primitives taught in operating systems courses.",
        
        features: [
            "Multi-threaded simulation with 4 concurrent threads managing flight generation, processing, display, and radar",
            "Mutex-protected runway allocation preventing conflicts between competing flights",
            "Priority-based flight scheduling considering emergency status, aircraft type, and fuel",
            "Inter-process communication using Unix pipes between ATC, AVN generator, airline portal, and payment processes",
            "Real-time state machine for flights progressing through holding, approach, landing, taxi, and departure",
            "SFML graphical interface showing live flight positions, runway status, and AVN issuance"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/SMR202/AirControlX",
        gallery: [],
        year: "2025"
    },
    {
        id: "plants-vs-zombies",
        title: "Plants vs Zombies",
        category: "game",
        shortDesc: "A C++ recreation of the classic tower defense game.",
        thumbnail: "/media/PvZThumbnail.png",
        tech: [
            "C++",
            "SFML (Graphics)",
            "Object-Oriented Design",
        ],
        
        // Case study content
        problem: "Recreating a complex tower defense game requires managing many moving objects, collision detection, and game state while learning C++ and game development patterns.",
        
        solution: "I built a Plants vs Zombies clone using C++ and SFML where players place different plant types on a grid to defend against waves of zombies. The game uses object-oriented design with base Plant and Zombie classes, factory patterns for creating different types (Peashooter, Sunflower, Walnut vs Simple, Football, Dancing zombies), and a grid-based collision system.     Players collect sun currency to buy plants, and zombies attack plants in their path until they're destroyed or reach the end.",
        
        impact: "The project demonstrates core OOP concepts including inheritance (plant/zombie hierarchies), polymorphism (different attack behaviors), and design patterns (factory pattern for object creation).  The collision detection system handles pixel-perfect interactions between projectiles, plants, and zombies across a 5x9 grid, while separate classes manage game state, levels, and scoring.   Building a complete game from scratch reinforced understanding of C++ memory management, SFML graphics rendering, and structuring larger codebases with multiple interdependent classes.",
        
        features: [
            "Multiple plant types:  Peashooter (shooter), Sunflower (currency), Walnut (defense), Cherry Bomb (explosion)",
            "Diverse zombie types with different health, speed, and abilities (Simple, Football, Dancing, Flying, Dolphin)",
            "Grid-based tile system for plant placement and zombie pathways",
            "Sun collection mechanic for purchasing and placing plants",
            "Wave-based zombie spawning with increasing difficulty",
            "Collision detection between plants, zombies, projectiles, and lawnmowers"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/SMR202/PlantsVsZombies",
        gallery: [],
        year: "2024"
    },
    {
        id: "atari-centipede",
        title: "ATARI Centipede",
        category: "game",
        shortDesc: "A C++ recreation of the classic arcade game, Centipede.",
        thumbnail: "/media/centipedeThumbnail.png",
        tech: [
            "C++",
            "SFML (Graphics & Audio)",
            "Game Development"
        ],
        
        // Case study content
        problem: "Recreating a classic arcade game requires managing multiple moving entities, collision detection, scoring, and game state while learning C++ game development.",
        
        solution: "I built a Centipede arcade game clone using C++ and SFML where players shoot at a descending centipede that zigzags down the screen. The game includes multiple enemies (fleas, spiders, scorpions), mushroom obstacles that affect movement, and a level progression system. When the centipede is hit, it splits into multiple independent heads that each move separately, increasing difficulty.",
        
        impact: "The project demonstrates classic game development patterns including game state management (menu, playing, paused, game over), delta-time based movement for smooth animations, collision detection between bullets and multiple enemy types, and score tracking with persistent high scores.     Managing the centipede's segmented body movement, handling splits when segments are destroyed, and coordinating multiple independent enemies required understanding arrays, state machines, and real-time game loops.   The implementation showcases fundamental arcade game mechanics like lives, levels, invulnerability frames, and progressive difficulty.",
        
        features: [
            "Multi-segment centipede that zigzags down the screen and splits into independent heads when shot",
            "Multiple enemy types:  fleas that drop mushrooms, spiders that move unpredictably, scorpions that poison mushrooms",
            "Mushroom obstacles that require multiple hits to destroy and affect enemy movement patterns",
            "Level progression system with increasing centipede length and enemy spawn rates",
            "Menu system with instructions, high score tracking, and game state management",
            "Player lives, invulnerability frames after hits, and delta-time based smooth movement"
        ],
        
        demoUrl: "",
        githubUrl: "https://github.com/SMR202/ATARI-Centipede",
        gallery: [],
        year: "2023"
    },
];
