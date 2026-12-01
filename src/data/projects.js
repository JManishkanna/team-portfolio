/**
 * DEMONSTRATION PROJECTS
 * `liveDemoUrl` and `githubUrl` are left unset on purpose — the UI never renders a
 * link it cannot vouch for. Add your real deployed URLs and repository links and the
 * buttons appear on the cards and detail pages automatically.
 */
const seedProjects = [
    {
        slug: "ani-concert",
        title: "ani-concert",
        description: "Ani-Concert is a web application that allows users to explore and discover anirudh concerts, view concert details, upcoming shows and purchase tickets online.",
        thumbnail: "/images/projects/ani-concert.png",
        technologies: [ "HTML", "CSS", "JavaScript"  ],
        contributorIds: ["m1", "m2", "m3"],
        categories: ["Web Applications", "Full-Stack Applications"],
        featured: true,
        year: "2026",
        liveDemoUrl : "https://ani-concert.vercel.app/",
        githubUrl : "https://github.com/JManishkanna/ANI-concert",
        detail: {
            overview: "Ani-Concert is a web application that allows users to explore and discover anirudh concerts, view concert details, upcoming shows and purchase tickets online.",
            problem: "The teams we built this for were watching four tabs and a chat channel at the same time. When something broke, the incident narrative was reconstructed from scrollback, and the same failure reappeared a month later because nobody had written down the fix.",
            solution: "One WebSocket stream fans out normalised events; the client keeps a bounded ring buffer so memory stays flat over an eight-hour shift. Alert rules are declarative JSON stored against the project, validated on write, and rendered as plain English in the UI so a non-author can read them.",
            keyFeatures: [
                "Live event stream with a bounded client buffer and automatic resync on reconnect",
                "Declarative alert rules, version-controlled and rendered as human-readable sentences",
                "Incident timeline stitched from deploys, errors and rule triggers",
                "Keyboard-first navigation for every panel, including screen-reader announcements of new alerts",
            ],
            contributions: [
                { memberId: "m1", note: "Helped design the overall architecture and user experience." },
                { memberId: "m2", note: "Designed the backend API and database schema." },
                { memberId: "m3", note: "Built the streaming UI, panel system and live-region announcement layer." },
            ],
        },
    },
    {
        slug: "theater-admin",
        title: "Theater Admin",
        description: "A web application for managing theater operations, including show schedules, ticket sales, parking bookings , screen viewing , and venue management.",
        thumbnail: "/images/projects/cineflow.png",
        technologies: ["React", "Node.js", "Express",],
        contributorIds: ["m1"],
        categories: ["Frontend Systems", "Developer Tools"],
        featured: true,
        year: "2026",
        liveDemoUrl : "https://cineflow-65jnp7x3o-jmanishkannas-projects.vercel.app/",
        githubUrl : "https://github.com/JManishkanna/mj",
        detail: {
            overview: "ShardAPI fronts several customer databases behind one API surface. Requests carry a tenant identity, and the gateway routes, isolates, throttles and audits them without any consumer needing to know where the data physically lives.",
            problem: "Per-customer deployments were multiplying. Every bug fix had to be applied N times, and there was no honest answer to 'show me everything tenant B touched last week'.",
            solution: "Tenant resolution happens in a single filter that binds the identity to the request context, so downstream code cannot accidentally read another tenant. Connection pools are per-tenant and capped, and every access is written to an append-only audit stream.",
            keyFeatures: [
                "Filter-level tenant binding so isolation cannot be bypassed by application code",
                "Per-tenant connection pools with hard ceilings and backpressure",
                "Token-bucket rate limiting backed by Redis",
                "Append-only audit log queryable by tenant, actor and time range",
            ],
            contributions: [

                { memberId: "m1", note:" designed the UI/UX for the admin panel and  built the frontend components" },
            ],
        },
    },

    {
        slug: "ecommerce-application",
        title: "E-Commerce Application",
        description: "A feature-rich e-commerce web application with customer shopping, product management, order processing, wishlist, payment integration, and artist product selling functionality.",
        thumbnail: "/images/projects/ecommerce.jpeg",
        technologies: ["Laravel", "PHP", "MySQL", "HTML", "CSS", "JavaScript", "jQuery"],
        contributorIds: ["m2"],
        categories: ["Backend Development", "Web Applications"],
        featured: true,
        year: "2023",
        liveDemoUrl: "",
        githubUrl: "",
        detail: {
            overview: "An e-commerce web application designed to manage online shopping operations, customer accounts, products, orders, payments, and administrative activities. The application also supports artists who can register, sell their own products, and participate in revenue sharing.",

            problem: "The application required a centralized platform to manage customer shopping activities, product information, order processing, payment functionality, and multiple administrative operations.",

            solution: "Developed and maintained backend modules using Laravel and MySQL. Created RESTful APIs and integrated them with frontend applications. Implemented new features, authentication functionality, and resolved QA-reported issues.",

            keyFeatures: [
                "Customer registration, login, and dashboard",
                "Product listing, search, and wishlist functionality",
                "Admin modules for Product, Category, User, Role, and Order Management",
                "Shipping, Payment, Banner, Theme, and Supplier management",
                "Two-Factor Authentication (2FA)",
                "Stripe payment-related functionality",
                "Order cancellation and region-based pricing",
                "Artist registration, product selling, and revenue sharing"
            ],

            contributions: [
                {
                    memberId: "m2",
                    note: "Developed and maintained Laravel backend modules, created RESTful APIs, integrated APIs with frontend applications, implemented Two-Factor Authentication, and resolved QA-reported and production issues. Worked with MySQL, Postman, and Git."
                }
            ],
        },
    },


    {
        slug: "resume-builder-application",
        title: "Resume Builder Application",
        description: "A web-based resume builder application that allows users to create, customize, and download professional resumes using predefined templates and subscription-based features.",
        thumbnail: "/images/projects/resume.jpeg",
        technologies: ["Laravel", "PHP", "MySQL", "Angular"],
        contributorIds: ["m2"],
        categories: ["Backend Development", "Web Applications"],
        featured: true,
        year: "2023",
        liveDemoUrl: "",
        githubUrl: "",
        detail: {
            overview: "A resume builder platform that enables users to create professional resumes using predefined templates. Users can customize resume sections, modify designs, create cover letters, and download resumes. The application also includes subscription and payment functionality.",

            problem: "Users needed an easy-to-use platform to create professional resumes without designing documents manually. The application required template management, resume customization, user subscriptions, and payment functionality.",

            solution: "Developed and maintained backend modules using Laravel and MySQL. Designed RESTful APIs and integrated them with the Angular frontend. Worked on admin functionalities, subscription modules, and application enhancements.",

            keyFeatures: [
                "User registration and login",
                "Resume template selection",
                "Free one-page resume creation",
                "Resume customization and section management",
                "Resume design, background, and font customization",
                "Cover letter creation",
                "Subscription and payment management",
                "Resume PDF generation and download",
                "Admin management for User, Template, Category, Banner, and Color modules"
            ],

            contributions: [
                {
                    memberId: "m2",
                    note: "Developed and maintained Laravel admin modules, created RESTful APIs, integrated backend APIs with the Angular frontend, implemented new application features, and resolved QA-reported issues. Worked with MySQL, Postman, and Git."
                }
            ],
        },
    },

    {
    slug: "skillsphere-online-learning-platform",
    title: "SkillSphere - Online Learning Management Platform",
    description: "A full-stack online learning platform that enables students to explore courses, enroll in programs, manage their learning activities, and access course information. The platform includes admin management, course reviews, ratings, wishlist, and student dashboard features.",
    thumbnail: "/images/projects/skills.png",
    technologies: ["React.js", "Laravel", "PHP", "MySQL", "Bootstrap", "REST API", "Sanctum"],
    contributorIds: ["m2"],
    categories: ["Full Stack Development", "Web Applications", "Education Technology"],
    featured: true,
    year: "2026",
    liveDemoUrl: "",
    githubUrl: "https://github.com/shivamsccs2024-java/SkillSphere",

    detail: {
        overview: "SkillSphere is a full-stack online learning management platform designed to connect students with educational courses through a user-friendly interface. Students can browse courses, view detailed course information, enroll in courses, manage wishlists, submit reviews and ratings, and track their enrolled courses through a personalized dashboard. Administrators can manage courses, students, enrollments, and contact messages through an admin dashboard.",

        problem: "Students need a centralized platform to discover learning opportunities, explore course details, enroll in courses, and manage their learning activities. Administrators also need an efficient way to manage courses, student accounts, enrollments, and platform activities.",

        solution: "Designed and developed a full-stack web application using React.js for the frontend and Laravel for backend development. Created RESTful APIs, integrated MySQL database operations, implemented authentication using Laravel Sanctum, and developed student and admin functionalities with a responsive user interface.",

        keyFeatures: [
            "User registration and login authentication",
            "Role-based access for Students and Administrators",
            "Course listing and detailed course information",
            "Advanced course search and filtering",
            "Course enrollment management",
            "Student dashboard and enrolled courses",
            "Course wishlist management",
            "Course reviews and ratings",
            "Course image upload and preview",
            "Admin dashboard with statistics and analytics",
            "Admin course creation, editing, and management",
            "Student management and account status control",
            "Enrollment management",
            "Contact message management",
            "Student profile management",
            "Learning progress and roadmap management",
            "Course YouTube videos and PDF learning materials management"
        ],

        contributions: [
            {
                memberId: "m2",
                note: "Designed and developed the SkillSphere application using React.js, Laravel, PHP, and MySQL. Implemented RESTful APIs, user authentication using Laravel Sanctum, course management, student enrollment, wishlist, reviews and ratings, and admin dashboard functionalities. Integrated frontend components with backend APIs using Axios, implemented database operations, handled image uploads, and tested APIs using Postman. Managed source code using Git and GitHub."
            }
        ],
    },
},

    // {
    //     slug: "Ecommerce Project",
    //     title: "Ecommerce Project",
    //     description: "A plant-nursery storefront with an offline-tolerant cart, optimistic checkout and an admin panel small enough to learn in a day.",
    //     thumbnail: "/images/projects/verdant-cart.svg",
    //     technologies: ["React", "JavaScript", "Node.js", "Express", "MongoDB", "Bootstrap"],
    //     contributorIds: ["m3", "m1"],
    //     categories: ["E-Commerce", "Full-Stack Applications"],
    //     featured: true,
    //     year: "2025",
    //     detail: {
    //         overview: "VerdantCart sells live plants to a regional nursery. Stock changes hourly, availability is the whole product, and the owners needed to update it from a phone in a greenhouse rather than a desktop back office.",
    //         problem: "The old site sold plants that did not exist. Two staff edited one spreadsheet, customers discovered the truth at delivery, and refunds ate the margin on the popular items.",
    //         solution: "Availability is the customer-facing field, not a flag on a product record. The cart resolves stock on every navigation and degrades to a cached snapshot offline, then reconciles on reconnect. The admin is a single editable stock sheet sized for thumbs.",
    //         keyFeatures: [
    //             "Stock-first data model with reservation on checkout start",
    //             "Offline-tolerant cart with reconciliation when the connection returns",
    //             "Optimistic UI with honest failure states — nothing claims success it did not get",
    //             "One-screen admin inventory sheet usable on a 360px phone",
    //         ],
    //         contributions: [
    //             { memberId: "m3", note: "Designed the storefront flows, cart state machine and mobile admin sheet." },
    //             { memberId: "m1", note: "Built the Express API, stock reservation logic and Mongo indexes." },
    //         ],
    //     },
    // },
    // {
    //     slug: "code-canvas",
    //     title: "CodeCanvas",
    //     description: "Collaborative code scratchpad for pairing: shared cursors, per-file presence, and a session transcript you can keep after the call.",
    //     thumbnail: "/images/projects/code-canvas.svg",
    //     technologies: ["React", "JavaScript", "Node.js", "WebSockets", "MongoDB", "Framer Motion"],
    //     contributorIds: ["m3", "m2"],
    //     categories: ["Productivity Tools", "Frontend Projects", "Real-Time Applications"],
    //     featured: false,
    //     year: "2025",
    //     detail: {
    //         overview: "CodeCanvas exists for the fifteen minutes at the start of a debugging session where two people need one scratchpad, not a repository. Open a link, paste the code, see each other's cursors.",
    //         problem: "Screen-sharing is a bad medium for reasoning about code. The driver types and the observer watches, and the useful second pair of hands stays silent because there is no way in.",
    //         solution: "Presence is the product. Each participant gets a named cursor and a file-local selection, edits merge per-line so two people can work in the same file without fighting, and the transcript records who proposed what.",
    //         keyFeatures: [
    //             "Per-file presence with named cursors and selections",
    //             "Line-level merge so concurrent edits do not clobber each other",
    //             "Session transcript export with attribution",
    //             "Reduced-motion mode that still communicates presence through labels",
    //         ],
    //         contributions: [
    //             { memberId: "m3", note: "Built the editor surface, presence rendering and merge-conflict UX." },
    //             { memberId: "m2", note: "Wrote the WebSocket relay, session persistence and transcript store." },
    //         ],
    //     },
    // },
    // {
    //     slug: "a11y-radar",
    //     title: "A11yRadar",
    //     description: "An in-browser accessibility auditor that reports keyboard-reachable problems in the order you will actually encounter them.",
    //     thumbnail: "/images/projects/a11y-radar.svg",
    //     technologies: ["JavaScript", "React", "Chrome Extension APIs", "axe-core", "Vite"],
    //     contributorIds: ["m1"],
    //     categories: ["Developer Tools", "Frontend Projects"],
    //     featured: false,
    //     year: "2025",
    //     detail: {
    //         overview: "A11yRadar walks the page the way a keyboard user does and reports what it could not reach, what it could not name, and what moved without warning. Findings are ordered by tab order rather than severity score.",
    //         problem: "Existing audit tools return a 200-item list sorted by rule name. Teams triage by count, fix the easy ones for the score, and the page stays unusable for the person who was never in the room.",
    //         solution: "The extension simulates a tab traversal and reports each stop: focus visible, label computed, role announced. Failures appear in traversal order with the exact key sequence that reached them, so the fix is a concrete reproduction rather than an abstract rule.",
    //         keyFeatures: [
    //             "Tab-order traversal with per-stop focus and label assertions",
    //             "Findings ordered by traversal position, not rule severity",
    //             "Reproduction hint for every failure — the exact keys pressed to reach it",
    //             "Diff view between two scans so regressions in a PR are visible",
    //         ],
    //         contributions: [
    //             { memberId: "m1", note: "Designed the traversal model and built the extension, rules engine and diff view." },
    //         ],
    //     },
    // },
    // {
    //     slug: "migrate-mono",
    //     title: "MigrateMono",
    //     description: "A schema-migration CLI for MySQL projects that refuses to run anything it cannot undo.",
    //     thumbnail: "/images/projects/migrate-mono.svg",
    //     technologies: ["Java", "MySQL", "Maven", "JUnit", "Linux"],
    //     contributorIds: ["m2"],
    //     categories: ["Developer Tools", "Backend Systems"],
    //     featured: false,
    //     year: "2024",
    //     detail: {
    //         overview: "MigrateMono applies versioned SQL migrations with a hard rule: every up script must ship with a down script or a declared, reviewed exception. The tool prints a plan before it touches the database.",
    //         problem: "Our own projects lost staging databases to hand-run SQL. Migrations lived in a notes file, applied order depended on who ran them first, and rollback was an apology.",
    //         solution: "Migrations are numbered files with paired reversals, checksummed so drift is detected before deploy. A dry-run prints the exact statement sequence and estimated locks; applying requires an explicit target environment name.",
    //         keyFeatures: [
    //             "Paired up/down scripts enforced at the file-layout level",
    //             "Drift detection by checksum against the applied history table",
    //             "Dry-run plan output with lock estimates before anything executes",
    //             "Environment name must be typed, so staging never gets 'the prod migration'",
    //         ],
    //         contributions: [
    //             { memberId: "m2", note: "Built the CLI, checksum drift detection and the reversal enforcement rules." },
    //         ],
    //     },
    // },
];
/**
 * The API can replace this storage layer later. Keeping the browser fallback
 * here means the admin editor works in the static deployment too, while every
 * existing public page continues to use the same `projects` export.
 */
const PROJECTS_STORAGE_KEY = "fullstack-crew.projects";
function readStoredProjects() {
    if (typeof window === "undefined")
        return null;
    try {
        if (new URLSearchParams(window.location.search).get("adminPreview") === "1") {
            const preview = JSON.parse(window.sessionStorage.getItem("fullstack-crew.admin-preview") ?? "{}");
            if (Array.isArray(preview.projects)) return preview.projects;
        }
        const value = JSON.parse(window.localStorage.getItem(PROJECTS_STORAGE_KEY) ?? "null");
        return Array.isArray(value) ? value : null;
    }
    catch {
        return null;
    }
}
export const projects = readStoredProjects() ?? seedProjects;
export function saveProjects(nextProjects) {
    if (typeof window === "undefined")
        return;
    window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(nextProjects));
}
export function resetProjects() {
    if (typeof window === "undefined")
        return;
    window.localStorage.removeItem(PROJECTS_STORAGE_KEY);
}
export const projectCategories = Array.from(new Set(projects.flatMap((p) => p.categories))).sort();
