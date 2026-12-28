const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "finder",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
];

const navIcons = [
    {
        id: 1,
        img: "/icons/wifi.svg",
    },
    {
        id: 2,
        img: "/icons/search.svg",
    },
    {
        id: 3,
        img: "/icons/user.svg",
    },
];

const dockApps = [
    {
        id: "finder",
        name: "Portfolio", // was "Finder"
        icon: "finder.png",
        canOpen: true,
    },
    {
        id: "safari",
        name: "Research & Certifications", // was "Safari"
        icon: "safari.png",
        canOpen: true,
    },
    {
        id: "photos",
        name: "Gallery", // was "Photos"
        icon: "photos.png",
        canOpen: true,
    },
    {
        id: "contact",
        name: "Contact", // or "Get in touch"
        icon: "contact.png",
        canOpen: true,
    },
    {
        id: "terminal",
        name: "Skills", // was "Terminal"
        icon: "terminal.png",
        canOpen: true,
    },
    {
        id: "resume",
        name: "Resume.pdf",
        icon: "pdf.png",
        canOpen: true,
        showWhenOpen: true,
    },
    {
        id: "txtfile",
        name: "Text Preview",
        icon: "txt.png",
        canOpen: true,
        showWhenOpen: true,
    },
    {
        id: "imgfile",
        name: "Image Preview",
        icon: "image.png",
        canOpen: true,
        showWhenOpen: true,
    },
    {
        id: "trash",
        name: "Archive", // was "Trash"
        icon: "trash.png",
        canOpen: false,
    },
];

const blogPosts = [
    {
        id: 1,
        image: "/images/txt.png",
        title: "Implementation of K-Means Clustering Algorithm with Technical Indicators to Identify Profitable Stocks",
        date: "First author · STM Journals · 25 April 2024",
        action: "Read paper",
        link: "https://engineeringjournals.stmjournals.in/index.php/CTSP/article/view/7805",
    },
    // {
    //     id: 2,
    //     image: "/images/txt.png",
    //     title: "Full Stack Web Development",
    //     date: "Devtown · 5-month programme",
    //     action: "View certificate",
    //     link: null,
    // },
    {
        id: 3,
        image: "/images/txt.png",
        title: "Foundations of Project Management",
        date: "Google · Coursera",
        action: "Verify certificate",
        link: "https://coursera.org/share/026bbfee037eee595f6c15891dc85743",
    },
];

const techStack = [
    {
        category: "Frontend",
        items: ["React.js", "TypeScript"],
    },
    {
        category: "Styling",
        items: ["Tailwind CSS", "Bootstrap CSS", "CSS"],
    },
    {
        category: "Backend",
        items: ["Node.js", "Express"],
    },
    {
        category: "Database",
        items: ["MSSQL", "MySQL"],
    },
    {
        category: "Delivery",
        items: ["Git", "GitHub", "Docker", "Linux VPS"],
    },
];

const socials = [
    {
        id: 1,
        text: "Github",
        icon: "/icons/github.svg",
        bg: "#181717",
        link: "https://github.com/Dhwaj-Sharma/",
    },
    {
        id: 2,
        text: "Instagram",
        icon: "/icons/instagram.svg",
        bg: "#E4405F",
        link: "https://www.instagram.com/s.dhwaj",
    },
    // {
    //     id: 3,
    //     text: "Twitter/X",
    //     icon: "/icons/twitter.svg",
    //     bg: "#ff866b",
    //     link: "https://x.com/jsmasterypro",
    // },
    {
        id: 4,
        text: "LinkedIn",
        icon: "/icons/linkedin.svg",
        bg: "#05b6f6",
        link: "https://linkedin.com/in/dhwaj-sharma",
    },
];

const photosLinks = [
    {
        id: 1,
        icon: "/icons/gicon1.svg",
        title: "Library",
    },
    {
        id: 2,
        icon: "/icons/gicon2.svg",
        title: "Memories",
    },
    {
        id: 3,
        icon: "/icons/file.svg",
        title: "Places",
    },
    {
        id: 4,
        icon: "/icons/gicon4.svg",
        title: "People",
    },
    {
        id: 5,
        icon: "/icons/gicon5.svg",
        title: "Favorites",
    },
];

const gallery = [
    {
        id: 1,
        name: "NCC Parade Commander · 15 August 2024",
        img: "/images/gal1.webp",
    },
    {
        id: 2,
        name: "MP Tech Growth Conclave 3 · 13 July 2026",
        img: "/images/gal2.webp",
    },
    {
        id: 3,
        name: "India AI Impact Summit · 19 January 2026",
        img: "/images/gal3.webp",
    },
    // {
    //     id: 4,
    //     img: "/images/gal4.png",
    // },
];

export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    socials,
    photosLinks,
    gallery,
};

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        // ▶ Project 1
        {
            id: 5,
            name: "Friendly Tour and Travels",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-5", // icon position inside Finder
            windowPosition: "top-[5vh] left-5", // optional: Finder window position
            children: [
                {
                    id: 1,
                    name: "Project Overview.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    subtitle: "Friendly Tour and Travels",
                    description: [
                        "Planning a trip can mean calling one person for a taxi, another for a place to stay and someone else to arrange a pooja. I built a website for a travel client that brings all three bookings together. 🚕",
                        "The taxi booking flow changes depending on the trip. Customers can book a single day, plan a multi-day journey or arrange a simple pickup and drop-off.",
                        "On the other side of the booking, the client has an admin panel where they can update listings, manage reservations and review customer feedback.",
                        "I built the platform independently, from the React and Tailwind CSS interface to the Node.js backend and MySQL database. I also deployed it on a Linux VPS and automated updates with GitHub Actions and Docker Compose. 🚀",
                    ],
                },
                {
                    id: 2,
                    name: "website.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://friendlytourandtravels.cloud",
                    position: "top-10 right-20",
                },
                {
                    id: 4,
                    name: "website.png",
                    icon: "/images/image.png",
                    kind: "file",
                    fileType: "img",
                    position: "top-52 right-80",
                    imageUrl: "/images/project-1.webp",
                },
                // {
                //     id: 5,
                //     name: "Design.fig",
                //     icon: "/images/plain.png",
                //     kind: "file",
                //     fileType: "fig",
                //     href: "https://google.com",
                //     position: "top-60 right-20",
                // },
            ],
        },

        // ▶ Project 2
        {
            id: 6,
            name: "ProMoT Dashboard",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 right-80",
            windowPosition: "top-[20vh] left-5",
            children: [
                {
                    id: 1,
                    name: "Project Overview.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    subtitle: "Project monitoring at MPSeDC 📊",
                    description: [
                        "I built a dashboard for MPSeDC’s leadership to answer two questions: How are projects progressing across the organisation? And which projects does each person own?",
                        "The main view brings all of MPSeDC’s projects together in one place. When leadership wants to review one person’s responsibilities, they can open a report grouped by project owner.",
                        "🔍 Behind each view, I mapped the information leadership wanted to see to the tables and columns where it lives in Microsoft SQL Server. I then built the interface in Angular so colleagues could explore the data without writing SQL queries.",
                    ],
                },
                // {
                //     id: 2,
                //     name: "ai-resume-analyzer.com",
                //     icon: "/images/safari.png",
                //     kind: "file",
                //     fileType: "url",
                //     href: "",
                //     position: "top-20 left-20",
                // },
                // {
                //     id: 4,
                //     name: "ai-resume-analyzer.png",
                //     icon: "/images/image.png",
                //     kind: "file",
                //     fileType: "img",
                //     position: "top-52 left-80",
                //     imageUrl: "/images/project-2.png",
                // },
                // {
                //     id: 5,
                //     name: "Design.fig",
                //     icon: "/images/plain.png",
                //     kind: "file",
                //     fileType: "fig",
                //     href: "https://google.com",
                //     position: "top-60 left-5",
                // },
            ],
        },

        // ▶ Project 3
        // {
        //     id: 7,
        //     name: "Samvaad.AI",
        //     icon: "/images/folder.png",
        //     kind: "folder",
        //     position: "top-10 left-80",
        //     windowPosition: "top-[33vh] left-7",
        //     children: [
        //         {
        //             id: 1,
        //             name: "Project Overview.txt",
        //             icon: "/images/txt.png",
        //             kind: "file",
        //             fileType: "txt",
        //             position: "top-5 left-10",
        //             subtitle:
        //                 "Samvaad.AI · Indian Sign Language Alphabet Recognition",
        //             description: [
        //                 "For my final-year project, I wanted to see if a computer could recognise the letters of the Indian Sign Language alphabet as someone signed them in front of a camera. 📷",
        //                 "I used MediaPipe to track key points on the hands, such as the fingertips and knuckles. An LSTM model then looked at how those points moved across consecutive video frames to identify the letter.",
        //                 "The prototype displayed its prediction in real time and achieved about 92% accuracy during testing. 🎯",
        //                 "Built with Python, OpenCV, MediaPipe and TensorFlow.",
        //             ],
        //         },
        //         {
        //             id: 2,
        //             name: "Github.com",
        //             icon: "/images/safari.png",
        //             kind: "file",
        //             fileType: "url",
        //             href: "https://github.com/Dhwaj-Sharma/samvaad.ai",
        //             position: "top-10 right-20",
        //         },
        //     ],
        // },
    ],
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: 4,
            name: "about-me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-60 left-5",
            subtitle: "Dhwaj Sharma · Associate Engineer at MPSeDC",
            image: "/images/Dhwaj.webp",
            description: [
                "Hey, I’m Dhwaj! 👋 I’m based in Bhopal and work as an Associate Engineer in the Project Management Office at MPSeDC. I track state e-governance projects and help match teams with people who have the right skills and time available.",
                "I built an Angular dashboard for MPSeDC’s leadership. It gives them an overview of every project across the organisation, with reports grouped by project owner so they can see who’s responsible for what.",
                "Outside work, I built a travel booking platform for a client, from the booking forms and database to getting it live on a Linux server. 🚕",
                "I studied Computer Science with a specialisation in AI and Machine Learning. For my final-year project, I built Samvaad.AI. Hold up a hand sign in front of the camera 🤟 and the prototype recognises the corresponding letter of the Indian Sign Language alphabet.",
            ],
        },
        {
            id: 1,
            name: "me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-5",
            imageUrl: "/images/Dhwaj.webp",
        },
        {
            id: 2,
            name: "casual-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-28 right-72",
            imageUrl: "/images/Dhwaj-3.webp",
        },
        {
            id: 5,
            name: "experience.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            subtitle: "Where I’ve worked",
            description: [
                "MPSeDC · Associate Engineer, Project Management Office\nJune 2026 – Present",
                "I track state e-governance projects and help teams plan staffing. When a team needs someone, I look at the skills they need, who’s available and what’s already on each person’s calendar 🗓️.",
                "I built an Angular dashboard for MPSeDC’s leadership 📊. It gives them an overview of all projects and lets them see which projects each person owns.",
                "MPSeDC · PMO Trainee, Managing Director’s Office\nMay 2025 – June 2026",
                "I prepared project reports for management reviews, recorded decisions during meetings and followed up with teams on pending work.",
                "🎙️ I also helped build an AI tool that turns meeting recordings into minutes. We saved the recordings so the team could generate the minutes later if the Gemini API was unavailable.",
                "Prodigy InfoTech · Machine Learning Intern\nNovember 2023",
                "I completed four machine learning projects, from preparing the data to building models and checking how well they performed.",
            ],
        },
        {
            id: 6,
            name: "education.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            subtitle: "My time at LNCT Bhopal 🎓",
            description: [
                "B.Tech in Computer Science and Engineering\nSpecialisation in Artificial Intelligence and Machine Learning",
                "Lakshmi Narain College of Technology, Bhopal\nAffiliated with RGPV · 2021–2025 · CGPA 8.47/10",
                "For my final-year project, I worked on Samvaad.AI. The idea was simple: could a camera recognise which letter someone was signing? 📷 Our prototype recognised Indian Sign Language letters in real time with about 92% accuracy.",
                "I also qualified GATE 2025 in Data Science and Artificial Intelligence, earning an All India Rank of 5,246 and a score of 401.",
            ],
        },
        {
            id: 3,
            name: "conference-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 left-80",
            imageUrl: "/images/Dhwaj-2.webp",
        },
    ],
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "Resume.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
            windowPosition: "top-[35vh] left-5",
            // you can add `href` if you want to open a hosted resume
            // href: "/your/resume/path.pdf",
        },
    ],
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "trash1.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-10",
            imageUrl: "/images/trash-1.png",
        },
        {
            id: 2,
            name: "trash2.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-40 left-80",
            imageUrl: "/images/trash-2.png",
        },
    ],
};

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
    finder: {
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
    },
    contact: {
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
    },
    resume: {
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
    },
    safari: {
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
    },
    photos: {
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
    },
    terminal: {
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
    },
    txtfile: {
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
    },
    imgfile: {
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
        zIndex: INITIAL_Z_INDEX,
        data: null,
    },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
