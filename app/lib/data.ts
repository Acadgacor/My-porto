// app/lib/data.ts

export interface Experience {
    company: string;
    role: string;
    period: string;
    responsibilities: string[];
}

export interface Achievement {
    title: string;
    date: string;
    description?: string[];
}

export interface CVData {
    name: string;
    about: string[];
    swot: {
        strengths: string[];
        weaknesses: string[];
        opportunities: string[];
        threats: string[];
    };
    experiences: Experience[];
    achievements: Achievement[];
    skills: string[];
}

export interface WebProject {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    link?: string;
    github?: string;
}

export interface Dictionary {
    hero: {
        greeting: string;
        role: string;
        contactBtn: string;
        workBtn: string;
    };
    about: {
        sectionLabel: string;
        title: string;
        titleHighlight: string;
        skillsLabel: string;
        strengthsLabel: string;
        weaknessesLabel: string;
        opportunitiesLabel: string;
        threatsLabel: string;
    };
    work: {
        titlePrefix: string;
        titleHighlight: string;
        expTab: string;
        achTab: string;
        present: string;
    };
    projects: {
        subTitle: string;
        title: string;
    };
    footer: {
        build: string;
        extraordinary: string;
        desc: string;
        btnText: string;
        available: string;
        crafted: string;
        whatsappMessage: string;
        socialLinks: {
            github: string;
            linkedin: string;
            instagram: string;
        };
    };
    cvData: CVData;
    webProjects: WebProject[];
}

const cvDataId: CVData = {
    name: "Muhammad Rasyad Azizan",
    about: [
        "Saya adalah mahasiswa Rekayasa Perangkat Lunak di Telkom University yang fokus pada eksekusi cepat dan efektif dalam mengubah ide menjadi solusi nyata. Berpengalaman dalam memimpin tim dan mengelola proyek teknologi maupun kreatif. Saya dikenal sebagai pribadi yang asertif, solutif, adaptif, serta bekerja secara terstruktur."
    ],
    swot: {
        strengths: [
            "Mampu menyampaikan ide, perasaan, dan pendapat dengan jelas kepada orang lain tanpa mengabaikan sikap menghargai.",
            "Memiliki kemampuan persuasi untuk mempengaruhi orang lain dalam mencapai tujuan bersama.",
            "Terbiasa bekerja secara rapi, terstruktur, dan sistematis dalam menyelesaikan tugas."
        ],
        weaknesses: [
            "Masih kurang percaya diri dalam menghadapi atau mencoba hal-hal baru.",
            "Membutuhkan waktu lebih untuk beradaptasi dengan lingkungan dan orang-orang baru."
        ],
        opportunities: [
            "Memiliki lingkungan yang mendukung, baik dari keluarga maupun sekitar, yang dapat membantu dalam pengembangan diri.",
            "Adanya motivasi eksternal yang mendorong untuk terus memperbaiki kekurangan dan meningkatkan kemampuan."
        ],
        threats: [
            "Adanya distraksi dari penggunaan handphone, game, dan media sosial yang dapat mengganggu fokus.",
            "Keterbatasan waktu akibat tuntutan sekolah dan aktivitas lainnya."
        ]
    },
    experiences: [
        {
            company: "Beaulytics",
            role: "CTO & Software Engineer",
            period: "2025 – Sekarang",
            responsibilities: [
                "Mengembangkan platform berbasis web untuk edukasi dan analisis skincare.",
                "Mengintegrasikan teknologi AI untuk membantu analisis produk dan kebutuhan pengguna.",
                "Mendesain dan mengimplementasikan frontend menggunakan React.js serta mengelola backend system.",
                "Mengelola pengembangan produk dari tahap ideasi hingga implementasi."
            ]
        },
        {
            company: "Assyifa Boarding School Wanareja",
            role: "Ketua Divisi Videografi & Fotografi (Media Sekolah)",
            period: "2023 – 2024",
            responsibilities: [
                "Memimpin dan mengoordinasikan tim dalam produksi konten visual (foto dan video) untuk kebutuhan media sekolah.",
                "Mengatur proses produksi mulai dari perencanaan, pengambilan gambar, hingga editing.",
                "Menjaga kualitas visual konten agar sesuai dengan standar publikasi media sekolah.",
                "Mendokumentasikan berbagai kegiatan sekolah untuk keperluan publikasi dan arsip."
            ]
        },
        {
            company: "Assyifa Festival Raya 2024 – Kampus Asyifa (Wanareja)",
            role: "Ketua Divisi Media Kreatif (Live Streaming)",
            period: "Juli 2023 – Maret 2024",
            responsibilities: [
                "Memimpin dan mengoordinasikan tim media kreatif dalam pelaksanaan live streaming event tingkat kampus.",
                "Mengelola seluruh aspek teknis produksi live streaming, termasuk setup dan koordinasi kamera, audio, serta software streaming.",
                "Menjaga stabilitas dan kualitas siaran secara real-time, serta melakukan troubleshooting cepat terhadap kendala teknis selama acara berlangsung.",
                "Berkolaborasi dengan panitia lintas divisi untuk memastikan kelancaran alur acara sesuai dengan rundown."
            ]
        },
        {
            company: "Sekolah Kerja Nyata 2023 – Assyifa Boarding School Wanareja",
            role: "Anggota Divisi Media Kreatif",
            period: "Agustus 2022 – September 2023",
            responsibilities: [
                "Mendukung produksi konten kreatif, termasuk fotografi dan videografi untuk dokumentasi kegiatan.",
                "Melakukan pengambilan foto dan video sesuai kebutuhan publikasi dan arsip acara.",
                "Bekerja sama dengan tim dalam menjaga kualitas dan konsistensi konten media.",
                "Membantu pengelolaan dan seleksi hasil dokumentasi untuk keperluan publikasi."
            ]
        }
    ],
    achievements: [
        {
            title: "Finalis Lomba UI/UX – Universitas Udayana",
            date: "Oktober 2023",
            description: [
                "Terpilih sebagai finalis dalam kompetisi UI/UX dengan konsep aplikasi “Ambulanku”, platform pemesanan ambulans berbasis digital.",
                "Merancang solusi untuk meningkatkan akses layanan ambulans selama pandemi COVID-19 dengan pendekatan user-centered design.",
                "Mengembangkan alur pengguna (user flow) dan desain antarmuka yang berfokus pada kemudahan akses dalam kondisi darurat."
            ]
        }
    ],
    skills: [
        "Web Development (React.js, JavaScript, API Integration)",
        "AI Integration & Automation (LangChain, n8n)",
        "UI/UX Design & Product Thinking",
        "Media Production (Videography & Photography)",
        "Leadership & Team Management"
    ]
};

const cvDataEn: CVData = {
    name: "Muhammad Rasyad Azizan",
    about: [
        "I am a Software Engineering student at Telkom University, focusing on rapid and effective execution to turn ideas into tangible solutions. I have a proven track record of leading teams and managing both technical and creative projects. Recognized as an assertive, adaptive, and solution-oriented individual who operates with a highly structured approach."
    ],
    swot: {
        strengths: [
            "Capable of clearly articulating ideas, feelings, and opinions to others while maintaining a respectful attitude.",
            "Possesses strong persuasive skills to influence others towards achieving common goals.",
            "Accustomed to working in a neat, structured, and systematic manner to accomplish tasks effectively."
        ],
        weaknesses: [
            "Sometimes struggle with self-confidence when facing or trying entirely new things.",
            "Require additional time to fully adapt to new environments and unfamiliar people.",
        ],
        opportunities: [
            "Blessed with a highly supportive environment, both from family and peers, which aids continuous personal development.",
            "Driven by external motivation that encourages constant improvement and skill enhancement."
        ],
        threats: [
            "Potential distractions from mobile device usage, gaming, and social media that may disrupt focus.",
            "Time constraints due to demanding academic requirements and other extracurricular activities."
        ]
    },
    experiences: [
        {
            company: "Beaulytics",
            role: "CTO & Software Engineer",
            period: "2025 – Present",
            responsibilities: [
                "Developed an e-commerce web platform for skincare education and analysis.",
                "Integrated AI technologies to assist with product analysis and to identify user-specific needs.",
                "Designed and implemented the frontend utilizing React.js and managed the backend systems.",
                "Oversaw product development comprehensively, from the initial ideation phase through to full implementation."
            ]
        },
        {
            company: "Assyifa Boarding School Wanareja",
            role: "Head of Videography & Photography Division (School Media)",
            period: "2023 – 2024",
            responsibilities: [
                "Led and coordinated a team in producing visual content (photos and videos) for school media publications.",
                "Managed the entire production process, encompassing planning, shooting, and video editing.",
                "Maintained the visual quality of content to consistently align with the school's publication standards.",
                "Documented various school events and activities for both promotional and archival purposes."
            ]
        },
        {
            company: "Assyifa Festival Raya 2024 – Assyifa Campus (Wanareja)",
            role: "Head of Creative Media Division (Live Streaming)",
            period: "July 2023 – March 2024",
            responsibilities: [
                "Led and coordinated the creative media team in executing live streaming for a major campus-level event.",
                "Managed all technical aspects of live streaming production, including camera setups, audio coordination, and streaming software configuration.",
                "Ensured real-time broadcast stability and visual quality, while performing rapid troubleshooting for any technical issues during the event.",
                "Collaborated cross-functionally with other committees to guarantee the event followed the predetermined schedule seamlessly."
            ]
        },
        {
            company: "Sekolah Kerja Nyata 2023 – Assyifa Boarding School Wanareja",
            role: "Member of Creative Media Division",
            period: "August 2022 – September 2023",
            responsibilities: [
                "Supported the production of creative multimedia content, specifically photography and videography, for event documentation.",
                "Conducted photo and video shoots in accordance with publication and archival needs.",
                "Collaborated with team members to ensure media content quality and stylistic consistency.",
                "Assisted in the organization and curation of documented media for public release."
            ]
        }
    ],
    achievements: [
        {
            title: "UI/UX Competition Finalist – Udayana University",
            date: "October 2023",
            description: [
                "Selected as a finalist in a national UI/UX competition with the application concept 'Ambulanku', a digital ambulance booking platform.",
                "Designed a solution aimed at improving emergency ambulance access during the COVID-19 pandemic through a user-centered design approach.",
                "Developed intuitive user flows and user interfaces focused on accessibility and ease of use in critical emergency situations."
            ]
        }
    ],
    skills: [
        "Web Development (React.js, JavaScript, API Integration)",
        "AI Integration & Automation (LangChain, n8n)",
        "UI/UX Design & Product Thinking",
        "Media Production (Videography & Photography)",
        "Leadership & Team Management"
    ]
};

const webProjectsId: WebProject[] = [
    {
        id: "beaulytics",
        title: "Platform Beaulytics",
        description: "Platform berbasis web e-commerce untuk edukasi dan analisis skincare. Terintegrasi dengan teknologi AI untuk membantu analisis produk dan kebutuhan pengguna.",
        techStack: ["Next.js", "AI Integration", "Tailwind CSS", "TypeScript", "Supabase", "Framer Motion"],
        link: "https://beaulytics.com/",
    },
    {
        id: "acadlabs",
        title: "AcadLabs AI Chat",
        description: "Platform obrolan (chat) berbasis AI yang dirancang untuk berbagai kebutuhan, menyajikan respon cepat dan interaktif.",
        techStack: ["Next.js", "Tailwind CSS", "AI Integration", "TypeScript", "Supabase", "Groq API", "OpenAI API", "Framer Motion"],
        link: "https://www.acadlabs.fun/",
    },
    {
        id: "youtube-clone",
        title: "YouTube Clone",
        description: "Aplikasi web replika YouTube yang menampilkan daftar video, pemutar video, dan antarmuka yang responsif.",
        techStack: ["Next.js", "API Integration", "Tailwind CSS", "TypeScript", "Youtube API", "Supabase", "Framer Motion", "GSAP"],
        link: "https://clone-yt-zeta.vercel.app/login",
    },
    {
        id: "portfolio",
        title: "Personal Portfolio",
        description: "Website portofolio interaktif yang menonjolkan animasi mulus dan desain modern untuk menampilkan pengalaman dan karya.",
        techStack: ["Next.js", "Tailwind CSS", "GSAP", "TypeScript", "Framer Motion"],
        link: "https://my-porto-alpha-beige.vercel.app/",
    }
];

const webProjectsEn: WebProject[] = [
    {
        id: "beaulytics",
        title: "Beaulytics Platform",
        description: "An e-commerce web platform focused on skincare education and analysis. Embedded with AI technologies to assist users in evaluating products and identifying their specific needs.",
        techStack: ["Next.js", "AI Integration", "Tailwind CSS", "TypeScript", "Supabase", "Framer Motion"],
        link: "https://beaulytics.com/",
    },
    {
        id: "acadlabs",
        title: "AcadLabs AI Chat",
        description: "An AI-powered chatting platform designed to cater to various use cases, delivering highly responsive and interactive conversational experiences.",
        techStack: ["Next.js", "Tailwind CSS", "AI Integration", "TypeScript", "Supabase", "Groq API", "OpenAI API", "Framer Motion"],
        link: "https://www.acadlabs.fun/",
    },
    {
        id: "youtube-clone",
        title: "YouTube Clone",
        description: "A replica YouTube web application featuring a robust video listing, an integrated video player, and a fully responsive user interface.",
        techStack: ["Next.js", "API Integration", "Tailwind CSS", "TypeScript", "Youtube API", "Supabase", "Framer Motion", "GSAP"],
        link: "https://clone-yt-zeta.vercel.app/login",
    },
    {
        id: "portfolio",
        title: "Personal Portfolio",
        description: "An interactive portfolio website highlighting seamless animations and a modern aesthetic design to optimally showcase my professional experiences and projects.",
        techStack: ["Next.js", "Tailwind CSS", "GSAP", "TypeScript", "Framer Motion"],
        link: "https://my-porto-alpha-beige.vercel.app/",
    }
];

export const techStack = [
    "Next.js",
    "React.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "GSAP",
    "Supabase",
    "Python",
    "Java",
    "Ubuntu Server",
    "LangChain",
    "n8n",
    "API Integration",
    "Figma",
    "UI/UX Design"
];

export const dictionaries: Record<"id" | "en", Dictionary> = {
    id: {
        hero: {
            greeting: "Halo, saya",
            role: "Software Engineer",
            contactBtn: "Hubungi Saya",
            workBtn: "Lihat Karya",
        },
        about: {
            sectionLabel: "Tentang Saya",
            title: "Kenali Lebih Dekat",
            titleHighlight: "Siapa Saya.",
            skillsLabel: "Keahlian",
            strengthsLabel: "Kekuatan",
            weaknessesLabel: "Kelemahan",
            opportunitiesLabel: "Peluang",
            threatsLabel: "Tantangan",
        },
        work: {
            titlePrefix: "Perjalanan",
            titleHighlight: "Profesional Saya.",
            expTab: "Pengalaman",
            achTab: "Proyek & Pencapaian",
            present: "Sekarang",
        },
        projects: {
            subTitle: "Karya Unggulan",
            title: "Proyek Web Pilihan.",
        },
        footer: {
            build: "Mari ciptakan sesuatu yang",
            extraordinary: "luar biasa.",
            desc: "Terbuka untuk kolaborasi, proyek *freelance*, serta diskusi menarik tentang AI, teknologi, dan desain.",
            btnText: "Hubungi Saya",
            available: "Tersedia untuk proyek baru",
            crafted: "Dibuat dengan presisi di Indonesia",
            whatsappMessage: "Halo, saya tertarik dengan portofolio Anda!",
            socialLinks: {
                github: "https://github.com/Acadgacor",
                linkedin: "www.linkedin.com/in/rasyad-azizan",
                instagram: "https://www.instagram.com/rasyyadd._/",
            },
        },
        cvData: cvDataId,
        webProjects: webProjectsId,
    },
    en: {
        hero: {
            greeting: "Hello, I'm",
            role: "Software Engineer",
            contactBtn: "Contact Me",
            workBtn: "View Work",
        },
        about: {
            sectionLabel: "About Me",
            title: "Get To Know",
            titleHighlight: "Who I Am.",
            skillsLabel: "Skills",
            strengthsLabel: "Strengths",
            weaknessesLabel: "Weaknesses",
            opportunitiesLabel: "Opportunities",
            threatsLabel: "Threats",
        },
        work: {
            titlePrefix: "My Professional",
            titleHighlight: "Journey.",
            expTab: "Experiences",
            achTab: "Projects & Achievements",
            present: "Present",
        },
        projects: {
            subTitle: "Featured Works",
            title: "Selected Web Projects.",
        },
        footer: {
            build: "Let's build something",
            extraordinary: "extraordinary.",
            desc: "Open for collaborations, freelance projects, and interesting conversations about AI, tech, and design.",
            btnText: "Get in Touch",
            available: "Available for work",
            crafted: "Crafted with precision in Indonesia",
            whatsappMessage: "Hi, I'm interested in your portfolio!",
            socialLinks: {
                github: "https://github.com/Acadgacor",
                linkedin: "www.linkedin.com/in/rasyad-azizan",
                instagram: "https://www.instagram.com/rasyyadd._/",
            },
        },
        cvData: cvDataEn,
        webProjects: webProjectsEn,
    }
};

export const cvData = cvDataId;
export const webProjects = webProjectsId;