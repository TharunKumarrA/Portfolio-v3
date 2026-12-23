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
      situation: "A predicted raga tells a listener what the model chose. It leaves two questions open. Which ragas does the classifier struggle with, and how well did training transfer to unseen examples?",
      task: "I worked on the Streamlit application for our team’s CNN-LSTM audio classifier. I focused on making the evaluation results understandable to people who had never run the training code.",
      flow: [
        "Audio sample",
        "Prediction",
        "Category metrics",
        "Learning curves"
      ],
      decisions: [
        {
          title: "Look beyond average accuracy",
          body: "I worked on the home and metrics screens, including a table and a bar chart for category performance. The chart reveals differences between classes at a glance. The table lets a reader check exact values without estimating the height of a bar.",
          source: "https://github.com/ananthakrishna7/dl-raga-classifier/commit/9ac71bef7cf7f0e2cd24e78006ca1f48797dab6e"
        },
        {
          title: "Inspect the training run by epoch",
          body: "I added interactive Plotly curves for training and validation history. If training accuracy rises while validation loss climbs, a reader can inspect where the curves diverge. I also summarized the change in validation loss over the final five epochs to show how the run ended.",
          source: "https://github.com/ananthakrishna7/dl-raga-classifier/commit/1aa7d980847d6af9a294bb8006bbf105c2b565d4"
        },
        {
          title: "Separate training from inference",
          body: "I expanded the instructions with commands for training, launching Streamlit and predicting a raga from a file. Someone with a trained model can try a recording without repeating the training run.",
          source: "https://github.com/ananthakrishna7/dl-raga-classifier/commit/0fd8a379efb93d5e3a561111406b7593bb7ad7c1"
        }
      ],
      result: "The application connects individual predictions with evidence about the classifier’s performance across categories and over time.",
      lesson: "Learning curves can suggest overfitting. They leave open the question of how well the model handles a new artist or recording environment.",
      considerations: [
        "Evaluate recordings split by performer and display sample counts beside each raga’s score."
      ]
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
      situation: "A participant checking a festival schedule needs the venue and time at a glance. After paying, that same person needs to know whether the registration went through. Both tasks are easy to interrupt on a phone.",
      task: "I led development of the festival site and worked on event cards, shared request handling and payment verification.",
      flow: [
        "Event card",
        "Registration",
        "Payment",
        "Verification"
      ],
      decisions: [
        {
          title: "Design for long venue names",
          body: "Date, venue and time shared one row with icons. A long name could push the time out of view. I regrouped each label with its icon and changed how the row wraps so that narrow screens could accommodate real event details.",
          source: "https://github.com/TharunKumarrA/Amritotsavam_Frontend_2025/commit/4f649f31edcbc054bb7d374ddfed6879509da8eb"
        },
        {
          title: "Return to the right transaction",
          body: "Several registration paths built their own verification links. I corrected the destination in each path and included the transaction ID returned by the service. The verification page could then look up the specific attempt when a participant returned from payment.",
          source: "https://github.com/TharunKumarrA/Amritotsavam_Frontend_2025/commit/27d681eff9a416e837f0b850a339f42d1e3760b4"
        },
        {
          title: "Keep the HTTP status",
          body: "A parsed JSON body alone left callers guessing how a request ended. I changed the shared helper to retain status codes on successful and failed responses and provide a fallback for unexpected errors. The notifications screen could use that same response format.",
          source: "https://github.com/TharunKumarrA/Amritotsavam_Frontend_2025/commit/5f99ad9be38ad544ed4c12b93905339b570f8962"
        }
      ],
      result: "Participants could move from a schedule entry to a transaction-specific verification page. Organizers also had an internal dashboard for festival operations.",
      lesson: "I learned to follow a payment all the way back from the provider. A redirect tells us where the browser landed. Settlement still needs verification.",
      considerations: [
        "Build verification URLs in one place and test delayed confirmations, repeated callbacks and reopened links."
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
      situation: "My portfolio had to serve two reading speeds. Someone visiting the home page might scan a few highlights, while a technical reader might want to compare stacks and responsibilities across several projects.",
      task: "I designed and developed the second version in Next.js, using Tailwind for responsive layout and Framer Motion for transitions.",
      flow: [
        "Home page",
        "Featured work",
        "Project collection",
        "Project details"
      ],
      decisions: [
        {
          title: "Turn projects into structured content",
          body: "I defined entries with a name, number, tags and technology stack and passed the records into a project card container. The same presentation could accommodate a team festival project and an individual application without writing a new layout for each one.",
          source: "https://github.com/TharunKumarrA/Portfolio-v2/commit/bf8b6af65da53b590dcac5aaafc2d70450f50306"
        },
        {
          title: "Reconsider the full-height introduction",
          body: "A hero sized to the viewport can push featured work into an awkward position on smaller devices. I restricted the full-screen height to larger layouts and adjusted spacing around featured projects by breakpoint. This let me tune the transition between the introduction and the work.",
          source: "https://github.com/TharunKumarrA/Portfolio-v2/commit/a0940843ad792716242a9d8850f077e8af32b31a"
        }
      ],
      result: "The site gave visitors a curated home page and a larger collection to explore. Its structured project records informed how I approached the next version.",
      lesson: "A consistent card makes projects easy to compare, but a list of technologies leaves the most interesting question unanswered. What did I actually decide to build?",
      considerations: [
        "Keep each project in one canonical record and give it a dedicated page with examples of the engineering decisions behind it."
      ]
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
      situation: "Our university healthcare hackathon prototype brought reception and pharmacy tasks together. A receptionist needed to manage a queue while pharmacy staff needed to distinguish medicines with similar names and different strengths.",
      task: "I contributed to the Next.js frontend, working on medicine search, cart selection and the reception queue.",
      flow: [
        "Search term",
        "Medicine options",
        "Strength and form",
        "Cart selection"
      ],
      decisions: [
        {
          title: "Separate typing from selection",
          body: "I built an autocomplete component that requests strengths and forms alongside medicine names. It holds the query and results locally, passes a selection to its parent through a callback and clears the search for the next item. This keeps a partial name from becoming a cart entry.",
          source: "https://github.com/Project-Mediclined/Mediclined-Frontend/commit/eba229b26899a2354e10488f23ef0d985d52cbb4"
        },
        {
          title: "Identify the right queue entry",
          body: "The patient card and the removal handler disagreed on how to identify a queue entry. I changed the callback to pass the email used by the prototype and kept a confirmation before removal. I also separated the form errors so editing a roll number cleared the relevant message.",
          source: "https://github.com/Project-Mediclined/Mediclined-Frontend/commit/4395b093967ad2c6e2a4fd97e24481dcb934fd3a"
        }
      ],
      result: "We demonstrated a medicine search and selection flow alongside a reception queue that was still under development.",
      lesson: "I learned how easily two components can agree on an action and disagree on the record it applies to. That distinction matters particularly in a clinical setting.",
      considerations: [
        "Use opaque visit IDs, remove patient data from logs and test access controls with synthetic records before any real deployment."
      ]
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
      situation: "A festival registration button can start several journeys. An individual may be ready to pay while a group still needs to supply member details. The interface has to explain what the next click will do.",
      task: "I worked on the Next.js frontend for Anokha 2024, including group registration, member validation and the handoff to PayU.",
      flow: [
        "Event selection",
        "Registration type",
        "Member details",
        "Payment confirmation"
      ],
      decisions: [
        {
          title: "Follow the group path separately",
          body: "I updated the event flow to account for the group flag and worked on the Lumiere page. In the payment path the interface asks the participant to confirm before requesting the PayU form. This gives someone a chance to review their details before leaving the festival site.",
          source: "https://github.com/anokha-24/anokha_web/commit/e00da66a09599761b78d779bd92dd9cdfa044735"
        },
        {
          title: "Explain the redirect",
          body: "I introduced a dialog explaining that payment continues on another site. The same change revisited a member-role check that only accepted letters and spaces. A role containing punctuation is a good example of meaningful input that could fail that rule.",
          source: "https://github.com/anokha-24/anokha_web/commit/f553e642fb346c51e527898e8050666d41b1fb43"
        }
      ],
      result: "Participants gained an explicit decision before leaving for payment. The registration flow could distinguish group entries from individual ones.",
      lesson: "Working on the handoff showed me when a confirmation earns its place. Here it tells people that the next screen belongs to a different service.",
      considerations: [
        "Test cancellation and retry for individual and team entries, including whether the intended event is preserved on return."
      ]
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
      "Plotly.js",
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
      situation: "A library search is often repetitive. A reader tries a title, checks the results and returns to the same query. The second version of my library project also had to handle the actual book files behind those results.",
      task: "I built a Vue client backed by Flask and SQLite. I worked on file uploads, reader access, search caching and the lifecycle of a book after an administrator removes it.",
      flow: [
        "Search parameters",
        "Cache lookup",
        "Catalogue results",
        "Book file"
      ],
      decisions: [
        {
          title: "Connect a catalogue record to a file",
          body: "I configured an uploads folder relative to the Flask application and created it when absent. The upload and reading paths then shared a location. This introduced a second resource to manage alongside every database row.",
          source: "https://github.com/TharunKumarrA/Library-Mgmt-V2/commit/08604802a81efb1416b8435f5980f4fa15e3ba66"
        },
        {
          title: "Delete both parts of a book",
          body: "Removing a row could leave the ebook on disk. I changed the handler to check the ID and retrieve the title before deleting the record, while it still had enough information to derive the filename. It could then remove the corresponding file.",
          source: "https://github.com/TharunKumarrA/Library-Mgmt-V2/commit/eb5573bcf59aa6d48a9645b36ac0d4017cba564f"
        },
        {
          title: "Distinguish searches in the cache",
          body: "I added a 60-second cache to the search endpoint with query strings included in the key. Two different searches need different entries. The short lifetime limits how long stale catalogue results can persist after an edit, at the cost of more frequent refreshes.",
          source: "https://github.com/TharunKumarrA/Library-Mgmt-V2/commit/3170b7e45f26ae07a6c447c88ee02df910153c83"
        }
      ],
      result: "The second version connected catalogue search to upload, borrowing and reading workflows. Repeated requests could reuse a cached response within its lifetime.",
      lesson: "A book now existed in the database, on disk and in cached results. Deleting it made the cost of keeping those representations consistent particularly clear.",
      considerations: [
        "Invalidate affected searches on edits and test recovery when a database change succeeds but file removal fails."
      ]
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
      situation: "In a shared library, finding a book and obtaining permission to read it are separate steps. A librarian needs to know whether a request is pending, issued or withdrawn.",
      task: "I built the original library application with Flask, Jinja and SQLite. I worked on catalogue search and the operations readers and administrators use to manage loans.",
      flow: [
        "Catalogue search",
        "Reader request",
        "Issue",
        "Revoke"
      ],
      decisions: [
        {
          title: "Let readers start with partial information",
          body: "A reader might remember the beginning of a title or an author’s name. I built search patterns for title, author and section using a trailing wildcard. Prefix matching makes the interaction predictable, although typing a word from the middle of a title can miss a relevant book.",
          source: "https://github.com/TharunKumarrA/Library-Mgmt-System/commit/704a3375c642a443ff58c23403a70b9f716dcb5b"
        },
        {
          title: "Model the loan separately from the book",
          body: "Issuing a book updates the borrowing record. Revocation identifies the reader and book together. This distinction lets an administrator change one reader’s access while keeping the title available in the catalogue for everyone else.",
          source: "https://github.com/TharunKumarrA/Library-Mgmt-System/commit/556e435d115cfe0d804c37fc67a84b2910895762"
        }
      ],
      result: "The application connected search, reader requests and librarian decisions in one server-rendered workflow. It became the starting point for my Vue-based second version.",
      lesson: "Writing the issue and revoke handlers helped me separate catalogue data from the relationship between a reader and a book.",
      considerations: [
        "Test repeated issue requests and attempts to revoke a loan that has already ended. Give each state a descriptive name in the data model."
      ]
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
      situation: "A football formation might need two centre-backs even when only one available player lists that exact role. Filling slots in arrival order can waste the only specialist available for a later position.",
      task: "I worked on the Vue player-entry experience and implemented the formation assignment algorithm. I wanted the selection rules to be easy for a match organizer to explain.",
      flow: [
        "Available players",
        "Exact positions",
        "Related roles",
        "Remaining slots"
      ],
      decisions: [
        {
          title: "Reserve specialists before filling gaps",
          body: "I copied the list of available players and open slots. The first pass looks for exact positions across the whole formation. The second accepts players from the same category, such as another defender for an open centre-back slot. Each match removes one player and one slot from consideration. A final pass handles remaining gaps.",
          source: "https://github.com/TharunKumarrA/FC-TeamForge/commit/52f2ae826ee953160d9930af3d61da1c8e066506"
        },
        {
          title: "Fit player entry onto a phone",
          body: "I revised the mobile layout of the add-player controls, adjusting their dimensions, spacing and alignment. That part of the interface matters to the algorithm because the roster and preferred positions entered before a game determine which exact matches are possible.",
          source: "https://github.com/TharunKumarrA/FC-TeamForge/commit/95d1a747193bb00970f7857ab171f1b38e675d2c"
        }
      ],
      result: "The application produces a proposed lineup using explicit priorities. When multiple players qualify for a position, the first eligible player can win the slot.",
      lesson: "The algorithm is easy to trace, but its result depends on input order. A plausible lineup does not establish that two teams are evenly matched.",
      considerations: [
        "Compare results across shuffled rosters. Flag out-of-position assignments and allow an organizer to override them."
      ]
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
      situation: "A student exploring a subject moves between a topic list, an explanation and follow-up questions. The interface needs to carry the selected topic across those interactions.",
      task: "I contributed to the Vue frontend, working on navigation, the topic list and communication between the list and its parent view.",
      flow: [
        "Study workspace",
        "Topic list",
        "Selection event",
        "Parent view"
      ],
      decisions: [
        {
          title: "Give the workspace its own route",
          body: "I wired the landing page and study application to separate routes and registered the chat, timer, quiz and panel components. The workspace could compose those tools while the landing page introduced the application.",
          source: "https://github.com/Thanus-Kumaar/AI-Study-Mate/commit/cbcb32177e8a31b4732c065542a9a735da3984e3"
        },
        {
          title: "Trace one topic selection",
          body: "I extracted a Topic component and rendered one instance per entry. Each receives a topic as a prop and emits a selection event. The list forwards that selection to the application, so the individual item can remain independent of the panel displaying the explanation.",
          source: "https://github.com/Thanus-Kumaar/AI-Study-Mate/commit/912709f8020999cdd1f9af8f75ac139c886b874d"
        }
      ],
      result: "The study interface gained a reusable topic list and a clear path for a selection to reach the wider workspace. The team integrated study resources and AI assistance around that interface.",
      lesson: "Tracing a click through Vue helped me decide which component should own the selected topic and which should only display it.",
      considerations: [
        "Keep the selected topic in the route. Test changing topics while a previous explanation is still loading."
      ]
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
      "PostgreSQL",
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
      situation: "A budget table can tell a reader how much a particular entry contributes. To understand the distribution of non-tax revenue, the reader also needs to see how entries from the same source add up.",
      task: "For our database course project I worked on the Vue interface, including search and grouped charts. I also contributed to the data-entry flow backed by Node.js and PostgreSQL.",
      flow: [
        "Revenue records",
        "Source grouping",
        "Amount totals",
        "Distribution chart"
      ],
      decisions: [
        {
          title: "Keep the underlying rows searchable",
          body: "I bound the search input to a Vue value and used the input event to trigger sector search. Clearing the field fetches the original records again, so readers can return to the full table after looking up a sector.",
          source: "https://github.com/TharunKumarrA/Union-Budget-Explorer/commit/446828c2651ee8dcfe5df67115299bcbbc238352"
        },
        {
          title: "Aggregate before plotting",
          body: "A revenue source can appear in several rows. I used a reduction keyed by source name to add the amounts before plotting the distribution in crores. A chart with one value per source answers a different question from a chart with one bar per record.",
          source: "https://github.com/TharunKumarrA/Union-Budget-Explorer/commit/fc33a7c8503c24196a8f95e17d205831bcc41e7f"
        },
        {
          title: "Connect entries to a fiscal year",
          body: "I contributed to the expense form and the allocation query. The insert carries an allocation ID, scheme ID, fiscal year and amount as separate parameters. Keeping the fiscal year explicit makes it possible to distinguish allocations to a scheme over time.",
          source: "https://github.com/TharunKumarrA/Union-Budget-Explorer/commit/0ee632960eb28def59a87b2c7e02e249d7bc3404"
        }
      ],
      result: "The project gave readers a searchable record view and a grouped view of revenue sources, with separate work on how budget allocations enter the database.",
      lesson: "I learned to specify exactly what a bar represents before building a chart. Grouping by label is convenient but relies on consistent spelling in every row.",
      considerations: [
        "Group by stable source IDs and reconcile chart totals with a database sum for the same fiscal year and filters."
      ]
    }
  }
];
