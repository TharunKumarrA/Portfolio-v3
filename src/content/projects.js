export const projects = [
  {
    slug: "sustain",
    title: "SustAIn",
    headline: "Making the footprint of AI visible.",
    summary: "A Chrome extension that estimates energy use, carbon emissions, and water consumption associated with AI queries.",
    role: "Co-developer",
    category: "AI & sustainability",
    year: "2025",
    technologies: [
      "React",
      "Flask",
      "Vertex AI",
      "AutoML",
      "ExpressJS"
    ],
    featuredOrder: 1,
    proof: "Co-developed a Chrome extension released on the Chrome Web Store.",
    image: {
      src: "/projects/sustain.webp",
      alt: "SustAIn application interface"
    },
    links: {
      repository: "https://github.com/SustAIn-GDG/SustAIn-Chrome-Extension",
      live: "https://chromewebstore.google.com/detail/sustain/bhjkhbmcamcpeebfobejnhnkghkfhegp?utm_source=item-share-cb"
    },
    caseStudy: {
      situation: "What does a fraction of a gram of carbon dioxide mean to someone writing a prompt? We wanted people to see the estimated cost of a conversation while they were still in the browser, with enough context to make sense of the numbers.",
      task: "I migrated the popup to React and built the comparisons and cumulative view. Our backend supplied estimates of energy use, carbon emissions and water consumption. The extension cannot measure the resources a data centre used for an individual prompt.",
      flow: [
        "Conversation",
        "Footprint estimate",
        "Browser storage",
        "Usage cards"
      ],
      decisions: [
        {
          title: "Choose a comparison that fits the scale",
          body: "A car journey makes a poor reference for a tiny emission estimate. I grouped everyday activities by metric and gave each a threshold and conversion factor. The formatter selects a comparison for the value, then divides by its factor. This keeps the conversion rules in one place while the same card can describe a short walk or a longer trip.",
          source: "https://github.com/SustAIn-GDG/SustAIn-Chrome-Extension/commit/c7bc9d6797b35a54e1975a1293e80cff27a0aa17"
        },
        {
          title: "Combine two storage APIs",
          body: "The popup could read localStorage immediately, but Chrome returned extension records through a callback. I wrapped both reads in one promise and summed the three metrics separately. Converting stored strings to numbers before addition prevented a pair of values like 2 and 3 from displaying as 23.",
          source: "https://github.com/SustAIn-GDG/SustAIn-Chrome-Extension/commit/0f2705554f42318ad8153ecf3f08f46ab0b7b62f"
        },
        {
          title: "Give totals their own view",
          body: "I added a separate summary for saved conversations. Opening it requests the aggregate and shows the conversation count alongside the estimates. A user can check the current chat first, then explore their accumulated usage without adding another set of figures to every card.",
          source: "https://github.com/SustAIn-GDG/SustAIn-Chrome-Extension/commit/ea68a319a40a2f359355f416b134837cd21d4601"
        }
      ],
      result: "We released SustAIn on the Chrome Web Store. The popup gives users two ways to interpret an estimate, through a familiar activity and through their own history.",
      lesson: "Building the totals view taught me to ask what each number includes. The original counter reads one store while the totals read two, so the figures can describe different sets of chats.",
      considerations: [
        "Merge records by conversation ID before calculating both totals and counts. Test a chat present in both stores, an empty history and malformed numbers.",
        "Show the assumptions and uncertainty behind each comparison."
      ]
    }
  },
  {
    slug: "pragati-2025",
    title: "Pragati ’25",
    headline: "From event discovery to registration.",
    summary: "A business festival platform bringing event information, registration, payments, and a chatbot into one experience.",
    role: "Frontend lead & project coordinator",
    category: "Event platform",
    year: "2025",
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "GSAP",
      "Node.js"
    ],
    featuredOrder: 2,
    proof: "Led frontend development and coordinated a 14-member delivery team.",
    image: {
      src: "/projects/pragati-2025.webp",
      alt: "Pragati ’25 application interface"
    },
    links: {
      repository: "https://github.com/Pragati-2025/pragati-web",
      live: "https://pragati-frontend-2025.vercel.app/"
    },
    caseStudy: {
      situation: "A festival attendee could browse an event while the last seat was taken. Another might reach registration after their session had expired. Both situations could leave someone staring at an apparently usable form that could never succeed.",
      task: "As frontend co-lead and project coordinator, I coordinated a 14-person team, worked with the organizers and built shared request handling and event availability logic.",
      flow: [
        "Event catalogue",
        "Capacity check",
        "Session check",
        "Registration"
      ],
      decisions: [
        {
          title: "Move endpoint details out of the catalogue",
          body: "I moved the event-list request behind getEvents. The page could work with the returned events while a shared helper supplied the URL and HTTP method. That gave our team one place to update the endpoint as the frontend and backend evolved.",
          source: "https://github.com/Pragati-2025/pragati-web/commit/eb3e69d9874f9d4d2b3066f41240ca0821c9687f"
        },
        {
          title: "Handle an expired session consistently",
          body: "I added handling for HTTP 401 responses in the API layer. The helper clears saved session data and redirects to login. That avoids leaving different screens to interpret an expired session independently. The trade-off is losing the user’s current page during the redirect.",
          source: "https://github.com/Pragati-2025/pragati-web/commit/3b5ccab592bf69d6a391080162b9e7fbe8233eb9"
        },
        {
          title: "Treat capacity as a second closing condition",
          body: "An organizer can close registration manually, but a full event should also stop accepting sign-ups. I passed registration counts and seat limits into the UI and disabled registration when the count reached or exceeded the limit. The server still needs to settle simultaneous requests for the last seat.",
          source: "https://github.com/Pragati-2025/pragati-web/commit/fcfb39f1009a2b811036a316c31b2d0a777d7a7e"
        }
      ],
      result: "The festival site brought discovery, registration and payment into one participant journey. The frontend could explain when registration had closed and send an expired session back through login.",
      lesson: "Coordinating the rollout made me more precise about ownership. The UI can explain availability, while the registration service has the final say on a seat.",
      considerations: [
        "Preserve the intended event through sign-in and test two participants trying for the last seat at the same time."
      ]
    }
  },
  {
    slug: "raga-classifier",
    title: "Raga Classifier",
    headline: "Finding patterns in Indian classical music.",
    summary: "An audio-classification application using a hybrid CNN-LSTM model to identify Indian classical ragas.",
    role: "Project contributor",
    category: "Machine learning",
    year: "2025",
    technologies: [
      "Python",
      "TensorFlow",
      "Streamlit"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/raga-classifier.webp",
      alt: "Raga Classifier application interface"
    },
    links: {
      repository: "https://github.com/ananthakrishna7/dl-raga-classifier"
    },
    caseStudy: {
      situation: "An audio-classification application using a hybrid CNN-LSTM model to identify Indian classical ragas.",
      task: "Contribute to the project through project contributor work.",
      actions: [
        "An audio-classification application using a hybrid CNN-LSTM model to identify Indian classical ragas."
      ],
      result: "The implementation is available in the linked repository.",
      considerations: []
    }
  },
  {
    slug: "anokha-2026",
    title: "Anokha ’26",
    headline: "A connected platform for a tech festival.",
    summary: "A tech festival platform spanning event registration, payments, administrative tools, and support applications.",
    role: "Development team lead",
    category: "Event platform",
    year: "2026",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
    featuredOrder: null,
    image: null,
    links: {
      reference: "https://www.linkedin.com/in/tharun-kumarr/",
      repository: "https://github.com/Infinite-Sum-Games/Am.Anokha-26"
    },
    caseStudy: {
      situation: "Anokha’s participant site had to coexist with registration, payment and organizer tools. On the frontend, several contributors were building screens that needed to look coherent even while their data was loading.",
      task: "I led development across the festival platform. My own frontend work included reusable loading components, examples for other contributors and shared styling rules.",
      flow: [
        "Data request",
        "Card placeholder",
        "Loaded event",
        "Participant action"
      ],
      decisions: [
        {
          title: "Build a placeholder from the card’s shape",
          body: "I introduced a SkeletonBlock component with a common background, rounded corners and pulse animation. Callers supply dimensions through a class name. An event card can combine these blocks into an outline that resembles the content people are waiting for.",
          source: "https://github.com/Infinite-Sum-Games/Am.Anokha-26/commit/002ac8a5ecbe28b0d835173c26a2b986aea1e599"
        },
        {
          title: "Show the pattern in use",
          body: "A shared block still leaves each developer to decide how to compose it. I added an example skeleton with different line widths alongside the data-loading example. Contributors could see where a placeholder belonged and how to adapt it to a different layout.",
          source: "https://github.com/Infinite-Sum-Games/Am.Anokha-26/commit/6a9805fb3e66919ae70e90161db105e382a80cef"
        },
        {
          title: "Limit the reach of global styles",
          body: "A shared border rule applied to every element. I narrowed it to containers and cards so controls and nested components could keep their own border treatment. This was a small change with consequences across independently built pages.",
          source: "https://github.com/Infinite-Sum-Games/Am.Anokha-26/commit/ce9c9ba301f76e0223f0ca916ee8bc0bce54d37b"
        }
      ],
      result: "The team delivered a participant frontend covering events, profiles and festival activities. The shared loading components gave contributors a starting point for new screens.",
      lesson: "Leading this work showed me how much a working example can clarify. It communicates where to use a component as well as how to render it.",
      considerations: [
        "Test loading, failure and empty states under slow connections. Check reduced-motion preferences and announce loading status to screen readers."
      ]
    }
  },
  {
    slug: "amritotsavam-2025",
    title: "Amritotsavam 2025",
    headline: "A shared stage for a campus festival.",
    summary: "A cultural festival website with registration workflows and an internal dashboard for organizers.",
    role: "Lead developer",
    category: "Full-stack application",
    year: "2025",
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "Node.js"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/amritotsavam-2025.webp",
      alt: "Amritotsavam 2025 application interface"
    },
    links: {
      repository: "https://github.com/TharunKumarrA/Amritotsavam_Frontend_2025",
      live: "https://amritotsavam.cb.amrita.edu/"
    },
    caseStudy: {
      situation: "Amrita’s annual cultural festival needed a website for participants and practical tools for its organizers.",
      task: "Lead development of the festival website and support its registration and administrative workflows.",
      actions: [
        "Built the site with Next.js, Tailwind CSS, and Node.js.",
        "Developed registration workflows and an internal administrative dashboard.",
        "Created responsive interfaces for participants and festival organizers."
      ],
      result: "Delivered the official Amritotsavam 2025 website with participant registration and organizer tools.",
      considerations: [
        "A public event page and an internal dashboard have different information priorities.",
        "Registration clarity and maintainable content are central to a time-sensitive event platform."
      ]
    }
  },
  {
    slug: "portfolio-v2",
    title: "Portfolio v2",
    headline: "An exploration of digital identity.",
    summary: "The previous version of this portfolio: a study in typography, grids, and motion built with Next.js.",
    role: "Designer & developer",
    category: "Personal project",
    year: "2025",
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/portfolio-v2.webp",
      alt: "Portfolio v2 application interface"
    },
    links: {
      repository: "https://github.com/TharunKumarrA/Portfolio-v2",
      live: "https://tharunkumarra.vercel.app/"
    },
    caseStudy: {
      situation: "The previous version of this portfolio: a study in typography, grids, and motion built with Next.js.",
      task: "Build the application as a personal project project.",
      actions: [
        "The previous version of this portfolio: a study in typography, grids, and motion built with Next.js."
      ],
      result: "The implementation is available in the linked repository.",
      considerations: []
    }
  },
  {
    slug: "mediclined",
    title: "Mediclined",
    headline: "Connecting campus healthcare workflows.",
    summary: "A hackathon prototype exploring doctor availability, pharmacy workflows, and medical records in a university setting.",
    role: "Team contributor",
    category: "Hackathon prototype",
    year: "2024",
    technologies: [
      "Next.js",
      "Node.js",
      "MongoDB",
      "MySQL",
      "ESP32"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/mediclined.webp",
      alt: "Mediclined application interface"
    },
    links: {
      repository: "https://github.com/Project-Mediclined"
    },
    caseStudy: {
      situation: "A hackathon prototype exploring doctor availability, pharmacy workflows, and medical records in a university setting.",
      task: "Contribute to the project through team contributor work.",
      actions: [
        "A hackathon prototype exploring doctor availability, pharmacy workflows, and medical records in a university setting."
      ],
      result: "A working prototype was developed during the hackathon; the team reached the top 10.",
      considerations: []
    }
  },
  {
    slug: "anokha-2024",
    title: "Anokha 2024",
    headline: "A home for a university tech fest.",
    summary: "An event-registration website built collaboratively for Amrita’s national technical festival.",
    role: "Frontend developer",
    category: "Event platform",
    year: "2024",
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "GSAP"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/anokha-2024.webp",
      alt: "Anokha 2024 application interface"
    },
    links: {
      repository: "https://github.com/anokha-24/anokha_web"
    },
    caseStudy: {
      situation: "An event-registration website built collaboratively for Amrita’s national technical festival.",
      task: "Build the application as a event platform project.",
      actions: [
        "An event-registration website built collaboratively for Amrita’s national technical festival."
      ],
      result: "The implementation is available in the linked repository.",
      considerations: []
    }
  },
  {
    slug: "molecule-visualizer",
    title: "Molecule Visualizer",
    headline: "Making molecular geometry tangible.",
    summary: "An interactive application for constructing molecules, exploring bonds, and visualizing molecular geometry in 3D.",
    role: "Frontend & algorithm contributor",
    category: "Interactive visualization",
    year: "2024",
    technologies: [
      "React",
      "PlotlyJS",
      "Gemini API",
      "MUI"
    ],
    featuredOrder: 3,
    proof: "Contributed the frontend and algorithms behind interactive 3D molecule exploration.",
    image: {
      src: "/projects/molecule-visualizer.webp",
      alt: "Molecule Visualizer application interface"
    },
    links: {
      repository: "https://github.com/TharunKumarrA/Molecule-Visualiser"
    },
    caseStudy: {
      situation: "A molecular formula tells a student which atoms are present. It leaves a harder question open. Which atoms connect to one another, and what happens to the 3D view when a bond changes?",
      task: "I contributed to the graph model and the React interface, connecting molecule construction to a Plotly scene and a panel for compound information.",
      flow: [
        "Atoms and bonds",
        "Graph neighbours",
        "3D scene",
        "Compound details"
      ],
      decisions: [
        {
          title: "Build the molecule independently of the plot",
          body: "I worked on constructing a molecule from atom nodes and bonds. The early implementation built a small example, drew it and identified central atoms. Keeping connectivity separate from drawing gave us a way to check the structure before investigating a misplaced point in the scene.",
          source: "https://github.com/TharunKumarrA/Molecule-Visualiser/commit/f97921ad9ab6ae166ed78dc6a266359790cba7d8"
        },
        {
          title: "Inspect one atom at a time",
          body: "I added neighbour lookup for central atoms. In a small example with several hydrogens, the lookup exposes which atoms attach directly to the centre. This is useful when two points look close in a projection but have no bond between them.",
          source: "https://github.com/TharunKumarrA/Molecule-Visualiser/commit/dc27bd39a52a9cc1144fb2612e464206d086701e"
        },
        {
          title: "Reset the information panel with the scene",
          body: "Clearing a molecule also invalidates its compound information. I adjusted the React state that controls whether details have been displayed. When a new formula exists without a response, the interface offers the lookup again instead of treating the previous result as current.",
          source: "https://github.com/TharunKumarrA/Molecule-Visualiser/commit/b8049c58b10b9e0fe91a53b8965ca7fe886be8bf"
        }
      ],
      result: "Students can construct a molecule, inspect its connections in 3D and start again with a different structure. The graph gives the editor and plot a common description of the molecule.",
      lesson: "I learned to debug connectivity, coordinates and interface state separately. Each can produce a visually wrong result for a different reason.",
      considerations: [
        "Add reference structures with expected neighbours and bond angles, then test clearing the scene while a lookup is in flight."
      ]
    }
  },
  {
    slug: "library-management-v2",
    title: "Library Management V2",
    headline: "A more usable digital library.",
    summary: "A multi-user e-book application with a Vue frontend, search, administrator workflows, and caching.",
    role: "Developer",
    category: "Full-stack coursework",
    year: "2024",
    technologies: [
      "Vue.js",
      "Flask",
      "SQLite",
      "Tailwind CSS"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/library-management-v2.webp",
      alt: "Library Management V2 application interface"
    },
    links: {
      repository: "https://github.com/TharunKumarrA/Library-Mgmt-V2"
    },
    caseStudy: {
      situation: "A multi-user e-book application with a Vue frontend, search, administrator workflows, and caching.",
      task: "Build the application as a full-stack coursework project.",
      actions: [
        "A multi-user e-book application with a Vue frontend, search, administrator workflows, and caching."
      ],
      result: "The implementation is available in the linked repository.",
      considerations: []
    }
  },
  {
    slug: "library-management",
    title: "Library Management",
    headline: "The foundations of a digital library.",
    summary: "A Flask and Jinja application for managing books, sections, and reader requests.",
    role: "Developer",
    category: "Backend coursework",
    year: "2024",
    technologies: [
      "HTML",
      "CSS",
      "Jinja2",
      "Flask"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/library-management.webp",
      alt: "Library Management application interface"
    },
    links: {
      repository: "https://github.com/TharunKumarrA/Library-Mgmt-System"
    },
    caseStudy: {
      situation: "A Flask and Jinja application for managing books, sections, and reader requests.",
      task: "Build the application as a backend coursework project.",
      actions: [
        "A Flask and Jinja application for managing books, sections, and reader requests."
      ],
      result: "The implementation is available in the linked repository.",
      considerations: []
    }
  },
  {
    slug: "fc-team-forge",
    title: "FC Team Forge",
    headline: "Less organizing. More football.",
    summary: "A team-selection application using player positions and statistics to help organize football matches.",
    role: "Developer",
    category: "Algorithm & application",
    year: "2024",
    technologies: [
      "Vue.js",
      "Tailwind CSS",
      "Ngrok",
      "MySQL"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/fc-team-forge.webp",
      alt: "FC Team Forge application interface"
    },
    links: {
      repository: "https://github.com/TharunKumarrA/FC-TeamForge"
    },
    caseStudy: {
      situation: "A team-selection application using player positions and statistics to help organize football matches.",
      task: "Build the application as a algorithm & application project.",
      actions: [
        "A team-selection application using player positions and statistics to help organize football matches."
      ],
      result: "The implementation is available in the linked repository.",
      considerations: []
    }
  },
  {
    slug: "ai-study-mate",
    title: "AI Study Mate",
    headline: "A companion for focused study.",
    summary: "A learning application combining AI explanations, study resources, a chatbot, and planning tools.",
    role: "Frontend contributor",
    category: "Learning application",
    year: "2024",
    technologies: [
      "Vue.js",
      "Tailwind CSS",
      "Gemini API"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/ai-study-mate.webp",
      alt: "AI Study Mate application interface"
    },
    links: {
      repository: "https://github.com/Thanus-Kumaar/AI-Study-Mate"
    },
    caseStudy: {
      situation: "A learning application combining AI explanations, study resources, a chatbot, and planning tools.",
      task: "Contribute to the project through frontend contributor work.",
      actions: [
        "A learning application combining AI explanations, study resources, a chatbot, and planning tools."
      ],
      result: "The application is no longer actively maintained; the repository preserves the implementation.",
      considerations: []
    }
  },
  {
    slug: "union-budget-explorer",
    title: "Union Budget Explorer",
    headline: "Making revenue records explorable.",
    summary: "A database course project for storing, querying, and analyzing non-tax revenue records.",
    role: "Team contributor",
    category: "Database coursework",
    year: "2024",
    technologies: [
      "Vue.js",
      "MySQL",
      "Node.js"
    ],
    featuredOrder: null,
    image: {
      src: "/projects/union-budget-explorer.webp",
      alt: "Union Budget Explorer application interface"
    },
    links: {
      repository: "https://github.com/TharunKumarrA/Union-Budget-Explorer"
    },
    caseStudy: {
      situation: "A database course project for storing, querying, and analyzing non-tax revenue records.",
      task: "Contribute to the project through team contributor work.",
      actions: [
        "A database course project for storing, querying, and analyzing non-tax revenue records."
      ],
      result: "The implementation is available in the linked repository.",
      considerations: []
    }
  }
];
