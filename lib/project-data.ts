export interface Project {
    id: string;
    title: string;
    category: "featured" | "web" | "automation" | "tool";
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
        id: "project-1",
        title: "E-Commerce Platform",
        category: "featured",
        shortDesc: "Full-stack e-commerce solution with real-time inventory",
        thumbnail: "https://i.ytimg.com/vi_webp/gWw23EYM9VM/maxresdefault.webp",
        tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Redis"],
        problem: "Small businesses struggle with managing online sales, inventory, and customer data across multiple platforms, leading to inefficiencies and lost revenue.",
        solution: "Built a unified platform with real-time inventory tracking, integrated payment processing, automated email notifications, and a responsive admin dashboard.",
        impact: "Reduced order processing time by 60%, increased conversion rate by 35%, and enabled businesses to scale from 100 to 10,000+ orders/month.",
        features: [
            "Real-time inventory synchronization",
            "Stripe payment integration with webhook handling",
            "Admin dashboard with analytics",
            "Automated order fulfillment pipeline",
            "Customer portal with order tracking",
            "Multi-vendor marketplace support"
        ],
        demoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        githubUrl: "https://github.com/yourusername/project",
        gallery: [
            "/projects/ecommerce-1.jpg",
            "/projects/ecommerce-2.jpg",
            "/projects/ecommerce-3.jpg",
        ],
        year: "2025"
    },
    {
        id: "project-2",
        title: "AI Content Generator",
        category: "featured",
        shortDesc: "GPT-powered content creation tool for marketers",
        thumbnail: "/projects/ai-tool.jpg",
        tech: ["React", "Node.js", "OpenAI", "MongoDB", "AWS"],
        problem: "Content creators spend hours writing blog posts, social media captions, and marketing copy, leading to burnout and inconsistent output quality.",
        solution: "Developed an AI-powered platform that generates high-quality, SEO-optimized content in seconds with customizable tone, style, and length parameters.",
        impact: "Users generate 10x more content in the same time, with 85% satisfaction rate. Platform serves 5,000+ active users creating 100,000+ pieces monthly.",
        features: [
            "Multi-format content generation (blogs, ads, emails)",
            "SEO optimization with keyword analysis",
            "Tone and style customization",
            "Content calendar integration",
            "Team collaboration features",
            "Analytics dashboard for content performance"
        ],
        demoUrl: "https://demo.example.com",
        githubUrl: "https://github.com/yourusername/project",
        gallery: [
            "/projects/ai-1.jpg",
            "/projects/ai-2.jpg",
        ],
        year: "2025"
    },
    {
        id: "project-3",
        title: "Task Automation Suite",
        category: "automation",
        shortDesc: "Python-based workflow automation for businesses",
        thumbnail: "/projects/automation.jpg",
        tech: ["Python", "Selenium", "Pandas", "FastAPI", "Docker"],
        problem: "Teams waste 20+ hours weekly on repetitive tasks like data entry, report generation, and file management, reducing productivity and morale.",
        solution: "Created a suite of automation scripts with a web interface for scheduling, monitoring, and managing automated workflows without coding knowledge.",
        impact: "Saved clients 100+ hours monthly, eliminated human error in data processing, and freed teams to focus on strategic work. Deployed across 15+ companies.",
        features: [
            "Web scraping and data extraction",
            "Automated report generation",
            "Email automation with templates",
            "File processing and organization",
            "API integrations (Slack, Google Sheets, etc.)",
            "Visual workflow builder"
        ],
        githubUrl: "https://github.com/yourusername/project",
        gallery: [
            "/projects/automation-1.jpg",
        ],
        year: "2024"
    },
    {
        id: "project-4",
        title: "Real-Time Analytics Dashboard",
        category: "web",
        shortDesc: "Live data visualization for business metrics",
        thumbnail: "/projects/dashboard.jpg",
        tech: ["Vue.js", "D3.js", "WebSockets", "Express", "PostgreSQL"],
        problem: "Executives need real-time insights into KPIs but existing solutions are slow, expensive, and require technical expertise to set up and maintain.",
        solution: "Built a customizable dashboard with drag-and-drop widgets, real-time data streams, and pre-built integrations for popular data sources.",
        impact: "Reduced decision-making time from days to minutes. Users save $50K+ annually by replacing enterprise solutions. 98% uptime with <100ms latency.",
        features: [
            "Real-time data streaming via WebSockets",
            "Customizable widget library (charts, tables, KPIs)",
            "Drag-and-drop dashboard builder",
            "Data source integrations (SQL, APIs, CSV)",
            "Automated alerting and notifications",
            "Role-based access control"
        ],
        demoUrl: "https://demo.example.com",
        githubUrl: "https://github.com/yourusername/project",
        gallery: [
            "/projects/dashboard-1.jpg",
            "/projects/dashboard-2.jpg",
        ],
        year: "2024"
    },
    {
        id: "project-5",
        title: "Developer Portfolio Template",
        category: "tool",
        shortDesc: "Modern, customizable portfolio for developers",
        thumbnail: "/projects/portfolio.jpg",
        tech: ["Next.js", "Tailwind", "Framer Motion", "MDX"],
        problem: "Developers struggle to showcase their work effectively, often using outdated templates or spending weeks building from scratch.",
        solution: "Created a modern, fully customizable portfolio template with built-in animations, dark mode, blog support, and easy content management via MDX.",
        impact: "Downloaded 10,000+ times, featured on Product Hunt (Top 5 of the day), helped developers land jobs at FAANG companies.",
        features: [
            "One-click dark mode toggle",
            "MDX-powered blog with syntax highlighting",
            "Responsive design with smooth animations",
            "SEO optimized with meta tags",
            "Contact form with email integration",
            "Analytics integration (Google, Plausible)"
        ],
        demoUrl: "https://demo.example.com",
        githubUrl: "https://github.com/yourusername/project",
        gallery: [
            "/projects/portfolio-1.jpg",
        ],
        year: "2024"
    },
    {
        id: "project-6",
        title: "Social Media Scheduler",
        category: "web",
        shortDesc: "Multi-platform content scheduling and analytics",
        thumbnail: "/projects/social.jpg",
        tech: ["React", "Node.js", "MongoDB", "Twitter API", "Bull Queue"],
        problem: "Managing multiple social media accounts is time-consuming and inefficient, with content creators juggling various platforms and missing optimal posting times.",
        solution: "Developed a unified platform for scheduling posts across Twitter, LinkedIn, and Facebook with AI-powered best time recommendations and performance tracking.",
        impact: "Users save 15 hours weekly, increase engagement by 40% through optimized posting times, and manage 50+ accounts from one dashboard.",
        features: [
            "Multi-platform post scheduling",
            "AI-powered optimal time suggestions",
            "Content calendar with drag-and-drop",
            "Analytics and engagement tracking",
            "Bulk upload with CSV import",
            "Team collaboration and approval workflow"
        ],
        githubUrl: "https://github.com/yourusername/project",
        gallery: [
            "/projects/social-1.jpg",
        ],
        year: "2024"
    }
];
