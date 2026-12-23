export const projects = [
  {
    slug: "sustain",
    title: "SustAIn",
    headline: "What does an AI conversation cost?",
    summary: "SustAIn is a Chrome extension that puts estimates of energy use, carbon emissions and water consumption alongside the AI conversations that generate them.",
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
      situation: "When a chatbot answers a question, you can see how long the reply took and decide whether it helped. Almost everything that went into producing that answer happens somewhere else. We wondered what it would take to make a little of that activity visible while someone was still in the conversation.",
      sections: [
        {
          title: "From a prompt to an estimate",
          body: "Two replies of similar length can involve different amounts of computation. Even the same amount of electricity can have a different carbon footprint depending on where and when it was generated. Those differences shaped the way we approached the problem.\nOur team used a lightweight classifier hosted on Vertex AI to categorize queries. The estimation service combined that information with assumptions about data centre efficiency and regional electricity data. The browser could then show a range of environmental indicators without asking a user to look up the infrastructure behind a chatbot."
        },
        {
          title: "Making a small number meaningful",
          body: "An estimate expressed in fractions of a gram is difficult to picture. We kept the quantities visible and paired them with comparisons to familiar activities. The useful comparison changes with scale. A distance that makes sense for a month of activity might be almost imperceptible for a single reply.\nWe also gave people two perspectives on their usage. Opening the popup during a chat shows the current conversation. Switching to the summary brings together the conversations saved in that browser, giving a series of small estimates some context."
        },
        {
          title: "Where the numbers stop",
          body: "The extension has no meter attached to the machine that served a particular prompt. The data centre location and electricity mix are estimates, and a familiar analogy can sound more precise than the underlying calculation. That tension is central to designing a tool like SustAIn."
        }
      ],
      task: "I worked on how people encounter and interpret the estimates. I migrated the popup to React, built the metric cards and developed the comparison logic that chooses a reference activity based on the quantity being shown.\nI also connected the conversation history to the cumulative view. The main design question was how to let someone explore their history without crowding the small window they opened to check one answer.",
      result: "We released the extension on the Chrome Web Store. The wider project also included a reusable React component library for developers who wanted to bring the same environmental information into their own interfaces.",
      lesson: "The feature I keep coming back to is the comparison. It makes a number easier to remember, which also makes it important to explain what went into it.",
      next: "I’d let people open any estimate to see its assumptions and which conversations contributed to it. I’d also reconcile duplicate records across browser stores before calculating totals."
    }
  },
  {
    slug: "pragati-2025",
    title: "Pragati ’25",
    headline: "Telling the story of a business festival",
    summary: "For Pragati ’25, we designed a digital introduction to Amrita School of Business, its annual competition and the people who bring it to life.",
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
    proof: "Designed the homepage narrative and coordinated a 14-member team.",
    image: {
      src: "/projects/pragati-2025.webp",
      alt: "Pragati ’25 application interface"
    },
    links: {
      repository: "https://github.com/Pragati-2025/pragati-web",
      live: "https://pragati-frontend-2025.vercel.app/"
    },
    caseStudy: {
      situation: "Imagine hearing about Pragati from a classmate. You know it’s a business festival, but a list of competitions in finance, marketing and operations tells you very little about what it feels like to be there. We wanted the website to give a first-time visitor a reason to picture themselves competing.",
      sections: [
        {
          title: "A story told through scrolling",
          body: "We opened with the festival identity, then introduced Pragati and the school behind it. A recap of the previous edition gave the invitation some substance. Visitors could see what earlier participants had experienced before deciding where they might fit in.\nOn larger screens, the copy moved through a series of short passages while the accompanying photographs changed alongside it. The timing mattered. A photograph of the campus belongs with the introduction to the school. A photograph from the previous festival means more once you know what the teams were competing for. Further down, the animated sequences and film gallery let the images carry more of the story."
        },
        {
          title: "When a visitor becomes a participant",
          body: "The same person who enjoyed exploring the homepage might return the next day with teammates and a deadline. They needed to compare events, check schedules and find out whether a place was still available. We gave those tasks their own routes through the site, with registration, payment and a chatbot to help visitors find answers.\nThat change of pace shaped our design. The homepage could take its time revealing the festival. An event page needed to put the next decision within reach, especially when a competition filled up or registration closed."
        }
      ],
      task: "I started as a frontend developer and grew into the frontend co-lead and project coordinator for a 14-member team. I worked directly with the organizers to understand what they wanted a visitor to remember, then helped translate that into the homepage’s visual sequence, imagery and transitions. I built responsive interfaces with Next.js, Tailwind and GSAP and worked on how that sequence read on smaller screens.\nI also coordinated reviews and frontend–backend integration. Shared request handling gave the team a consistent way to deal with interruptions, like a participant needing to sign in again halfway through registration.",
      result: "We delivered a festival website where a prospective participant could discover the school, see the previous edition, choose a management game and register. The schedule, payment flow and support tools kept the site useful after that first visit.",
      lesson: "The part I’d carry into another festival is the shift in pace. Motion helped people understand the story when they were exploring. Once they chose an event, the most valuable design decision was often how quickly we could get out of their way.",
      next: "I’d test the site with first-time visitors and returning team captains separately. I’d ask one group what they remembered about Pragati and the other to find a competition and check whether their team could still enter."
    }
  },
  {
    slug: "raga-classifier",
    title: "Raga Classifier",
    headline: "Can a model recognize a raga?",
    summary: "An audio classification project that lets listeners try a recording and explore how a CNN-LSTM model distinguishes Indian classical ragas.",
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
      situation: "A raga has a character that emerges as a performance unfolds. A listener hears which notes a musician returns to, how a phrase rises or falls and what came before it. Our project explored how much of that identity an audio model could learn from recorded examples.",
      sections: [
        {
          title: "Listening across time",
          body: "We used a hybrid model to look at two scales of a recording. The convolutional part learns local patterns in the audio representation. The recurrent part considers how those patterns unfold in sequence. Together they produce a prediction among the ragas the model learned during training.\nThe application makes that experiment accessible from a browser. Someone can upload a recording and examine the prediction without needing to set up a training run or work through a notebook."
        },
        {
          title: "Reading the results",
          body: "A single correct prediction can be persuasive. To understand how much trust to place in it, a listener needs to see where the classifier struggles. The evaluation screens let readers compare individual classes and explore how training and validation performance changed over time.\nOne useful question is whether the model kept improving on its training examples after progress on validation recordings slowed. Seeing both curves makes that turning point easier to discuss."
        }
      ],
      task: "I focused on the Streamlit experience around the team’s model. I worked on the home and metrics pages, built interactive learning curves and organized category results into charts and tables. I also wrote guidance for people who wanted to train the model or try an existing one.",
      result: "The project brought prediction and evaluation into the same application. A listener could start with a recording, then inspect the evidence behind the classifier’s performance across the dataset.",
      lesson: "What interested me most was the gap between recognizing a recording and recognizing a musical idea. The evaluation depends on which recordings the model has already encountered.",
      next: "I’d hold out entire performers for evaluation and let listeners compare clips from commonly confused ragas alongside the predictions."
    }
  },
  {
    slug: "anokha-2026",
    title: "Anokha ’26",
    headline: "How do you make a festival feel like one experience?",
    summary: "Anokha ’26 brought the public face of Amrita’s national technology festival together with the tools people needed to attend and run it.",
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
      situation: "A student discovering Anokha for the first time might start with the festival gallery, wander through Techfair and find a workshop worth attending. The next time they open the website, they may have a much more urgent question. Did my registration go through?",
      sections: [
        {
          title: "Two sides of the festival",
          body: "On the public site, we had room to be playful. A continuous background, motion as you scroll and a gallery arranged in an orbit gave visitors a sense of the festival before they had chosen an event. The event catalogue and participant profile had a different job. Someone coming back to check a registration needed a familiar place to go and a clear answer when they got there.\nThe organizers saw the same festival from another angle. Registration and payment created questions that the administrative and support teams had to resolve. We had to think through what happened after someone left the public website, including the moments when they needed another person to help."
        },
        {
          title: "Consistency across a growing team",
          body: "The more parts of the platform we developed in parallel, the easier it became for small differences to accumulate. A loading screen might look like an empty list on one page and a work in progress on another. To a participant, those states mean very different things.\nWe gave contributors shared patterns to build from. An event card could reserve space for its image and details while the data arrived. Another screen could use the same building blocks in a different arrangement. That left room for distinct designs while giving visitors familiar cues about what was happening."
        }
      ],
      task: "I headed the development team across registration, payments, administration and support. A large part of my role was deciding which problems we should solve once for everyone and where individual teams needed freedom to design their own experience.\nI built reusable loading patterns, provided working examples and refined shared styling conventions. Alongside the team’s onboarding guide and project setup, those examples helped explain how a new page could fit into the existing platform. I wanted a contributor to be able to start with a working pattern and understand why it was there.",
      result: "The festival had a public home for events, Techfair, Eventide and participant profiles, backed by registration, payment and organizer tools. Visitors could explore the programme and return to manage their participation as the festival approached.",
      lesson: "The most useful test of a shared system was whether another developer could use it to build something I hadn’t anticipated. Seeing a familiar pattern work in a different screen told me more than seeing it repeated exactly.",
      next: "I’d bring support staff into the design process earlier and walk through a few difficult registrations together, especially what a student and an organizer each see when a payment is still pending."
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
      sections: [
        {
          title: "Design for long venue names",
          body: "Date, venue and time shared one row with icons. A long name could push the time out of view. I regrouped each label with its icon and changed how the row wraps so that narrow screens could accommodate real event details."
        },
        {
          title: "Return to the right transaction",
          body: "Several registration paths built their own verification links. I corrected the destination in each path and included the transaction ID returned by the service. The verification page could then look up the specific attempt when a participant returned from payment."
        },
        {
          title: "Keep the HTTP status",
          body: "A parsed JSON body alone left callers guessing how a request ended. I changed the shared helper to retain status codes on successful and failed responses and provide a fallback for unexpected errors. The notifications screen could use that same response format."
        }
      ],
      task: "I led development of the festival site and worked on event cards, shared request handling and payment verification.",
      result: "Participants could move from a schedule entry to a transaction-specific verification page. Organizers also had an internal dashboard for festival operations.",
      lesson: "I learned to follow a payment all the way back from the provider. A redirect tells us where the browser landed. Settlement still needs verification.",
      next: "Build verification URLs in one place and test delayed confirmations, repeated callbacks and reopened links."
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
      sections: [
        {
          title: "Turn projects into structured content",
          body: "I defined entries with a name, number, tags and technology stack and passed the records into a project card container. The same presentation could accommodate a team festival project and an individual application without writing a new layout for each one."
        },
        {
          title: "Reconsider the full-height introduction",
          body: "A hero sized to the viewport can push featured work into an awkward position on smaller devices. I restricted the full-screen height to larger layouts and adjusted spacing around featured projects by breakpoint. This let me tune the transition between the introduction and the work."
        }
      ],
      task: "I designed and developed the second version in Next.js, using Tailwind for responsive layout and Framer Motion for transitions.",
      result: "The site gave visitors a curated home page and a larger collection to explore. Its structured project records informed how I approached the next version.",
      lesson: "A consistent card makes projects easy to compare, but a list of technologies leaves the most interesting question unanswered. What did I actually decide to build?",
      next: "Keep each project in one canonical record and give it a dedicated page with examples of the engineering decisions behind it."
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
      sections: [
        {
          title: "Separate typing from selection",
          body: "I built an autocomplete component that requests strengths and forms alongside medicine names. It holds the query and results locally, passes a selection to its parent through a callback and clears the search for the next item. This keeps a partial name from becoming a cart entry."
        },
        {
          title: "Identify the right queue entry",
          body: "The patient card and the removal handler disagreed on how to identify a queue entry. I changed the callback to pass the email used by the prototype and kept a confirmation before removal. I also separated the form errors so editing a roll number cleared the relevant message."
        }
      ],
      task: "I contributed to the Next.js frontend, working on medicine search, cart selection and the reception queue.",
      result: "We demonstrated a medicine search and selection flow alongside a reception queue that was still under development.",
      lesson: "I learned how easily two components can agree on an action and disagree on the record it applies to. That distinction matters particularly in a clinical setting.",
      next: "Use opaque visit IDs, remove patient data from logs and test access controls with synthetic records before any real deployment."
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
      sections: [
        {
          title: "Follow the group path separately",
          body: "I updated the event flow to account for the group flag and worked on the Lumiere page. In the payment path the interface asks the participant to confirm before requesting the PayU form. This gives someone a chance to review their details before leaving the festival site."
        },
        {
          title: "Explain the redirect",
          body: "I introduced a dialog explaining that payment continues on another site. The same change revisited a member-role check that only accepted letters and spaces. A role containing punctuation is a good example of meaningful input that could fail that rule."
        }
      ],
      task: "I worked on the Next.js frontend for Anokha 2024, including group registration, member validation and the handoff to PayU.",
      result: "Participants gained an explicit decision before leaving for payment. The registration flow could distinguish group entries from individual ones.",
      lesson: "Working on the handoff showed me when a confirmation earns its place. Here it tells people that the next screen belongs to a different service.",
      next: "Test cancellation and retry for individual and team entries, including whether the intended event is preserved on return."
    }
  },
  {
    slug: "molecule-visualizer",
    title: "Molecule Visualizer",
    headline: "From a formula to a structure you can explore",
    summary: "Molecule Visualizer gives students a 3D workspace to build molecules, examine bonds and connect a chemical formula to its shape.",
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
      situation: "A formula tells you that methane contains one carbon atom and four hydrogen atoms. Draw it on paper and it is easy to imagine all five atoms lying flat. The interesting part starts when you can turn the structure around and see how those bonds extend into space.",
      sections: [
        {
          title: "Learning by building",
          body: "We wanted the learner to participate in constructing the model. Starting with an empty scene, a student adds atoms and bonds, inspects the arrangement and changes the structure. Rotating the view can reveal a connection that was hidden behind another atom. Starting again makes it possible to compare two different arrangements.\nAlongside the model, the application brings in information about the compound and its properties. A student can move between a spatial question about shape and a chemical question about the substance they have built."
        },
        {
          title: "What the picture cannot tell you",
          body: "Two atoms can look adjacent from one angle even when there is no bond between them. We represented a molecule as a graph, with atoms as nodes and bonds as edges. This gives the application a way to ask which neighbours surround an atom regardless of the camera angle.\nThe graph also gives the team a way to explore rings and connected groups of atoms. The 3D plot translates the resulting geometry into something a learner can inspect. Keeping those representations distinct helps explain why changing the view leaves the chemistry alone."
        }
      ],
      task: "I contributed to both the graph algorithms and the React interface. I worked on building molecular structures and finding the neighbours of central atoms, then helped connect that model to the interactive plot.\nI also worked on the moments between experiments. When someone clears the scene and starts a new compound, the old property information needs to leave with the old model.",
      result: "The resulting application combines a molecule editor, an interactive Plotly scene and compound information in one learning environment. A student can build a structure and return to the same workspace to try a different one.",
      lesson: "This project gave me a practical way to explain graph traversal. A neighbour list becomes a much more interesting idea when you can point to the bonds it represents.",
      next: "I’d add guided comparisons between molecules with similar formulas and different shapes, with reference bond angles so students could check the model against known structures."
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
      sections: [
        {
          title: "Connect a catalogue record to a file",
          body: "I configured an uploads folder relative to the Flask application and created it when absent. The upload and reading paths then shared a location. This introduced a second resource to manage alongside every database row."
        },
        {
          title: "Delete both parts of a book",
          body: "Removing a row could leave the ebook on disk. I changed the handler to check the ID and retrieve the title before deleting the record, while it still had enough information to derive the filename. It could then remove the corresponding file."
        },
        {
          title: "Distinguish searches in the cache",
          body: "I added a 60-second cache to the search endpoint with query strings included in the key. Two different searches need different entries. The short lifetime limits how long stale catalogue results can persist after an edit, at the cost of more frequent refreshes."
        }
      ],
      task: "I built a Vue client backed by Flask and SQLite. I worked on file uploads, reader access, search caching and the lifecycle of a book after an administrator removes it.",
      result: "The second version connected catalogue search to upload, borrowing and reading workflows. Repeated requests could reuse a cached response within its lifetime.",
      lesson: "A book now existed in the database, on disk and in cached results. Deleting it made the cost of keeping those representations consistent particularly clear.",
      next: "Invalidate affected searches on edits and test recovery when a database change succeeds but file removal fails."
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
      sections: [
        {
          title: "Let readers start with partial information",
          body: "A reader might remember the beginning of a title or an author’s name. I built search patterns for title, author and section using a trailing wildcard. Prefix matching makes the interaction predictable, although typing a word from the middle of a title can miss a relevant book."
        },
        {
          title: "Model the loan separately from the book",
          body: "Issuing a book updates the borrowing record. Revocation identifies the reader and book together. This distinction lets an administrator change one reader’s access while keeping the title available in the catalogue for everyone else."
        }
      ],
      task: "I built the original library application with Flask, Jinja and SQLite. I worked on catalogue search and the operations readers and administrators use to manage loans.",
      result: "The application connected search, reader requests and librarian decisions in one server-rendered workflow. It became the starting point for my Vue-based second version.",
      lesson: "Writing the issue and revoke handlers helped me separate catalogue data from the relationship between a reader and a book.",
      next: "Test repeated issue requests and attempts to revoke a loan that has already ended. Give each state a descriptive name in the data model."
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
      sections: [
        {
          title: "Reserve specialists before filling gaps",
          body: "I copied the list of available players and open slots. The first pass looks for exact positions across the whole formation. The second accepts players from the same category, such as another defender for an open centre-back slot. Each match removes one player and one slot from consideration. A final pass handles remaining gaps."
        },
        {
          title: "Fit player entry onto a phone",
          body: "I revised the mobile layout of the add-player controls, adjusting their dimensions, spacing and alignment. That part of the interface matters to the algorithm because the roster and preferred positions entered before a game determine which exact matches are possible."
        }
      ],
      task: "I worked on the Vue player-entry experience and implemented the formation assignment algorithm. I wanted the selection rules to be easy for a match organizer to explain.",
      result: "The application produces a proposed lineup using explicit priorities. When multiple players qualify for a position, the first eligible player can win the slot.",
      lesson: "The algorithm is easy to trace, but its result depends on input order. A plausible lineup does not establish that two teams are evenly matched.",
      next: "Compare results across shuffled rosters. Flag out-of-position assignments and allow an organizer to override them."
    }
  },
  {
    slug: "ai-study-mate",
    title: "AI Study Mate",
    headline: "Turning a question into a study session",
    summary: "AI Study Mate brings topic discovery, explanations, reference material and lesson planning into a workspace students can return to.",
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
      situation: "A student looking up one unfamiliar concept can quickly end up with a dozen tabs. One explains the concept, another introduces a prerequisite and a third might be useful before an exam. We wanted to help a student turn those detours into a lesson they could actually revisit.",
      sections: [
        {
          title: "Finding a starting point",
          body: "The workspace organizes a subject into topics and subtopics. A learner can choose a starting point, explore an explanation and follow a suggested prerequisite if the material assumes something unfamiliar. Reference links give them a way to check a claim or read a different account.\nThe topic list stays useful throughout this process. It gives the learner a way back to the original question after following an interesting tangent."
        },
        {
          title: "Building something to return to",
          body: "Students can group topics into a lesson, return through their history or download a PDF for later revision. The chat, quiz and focus timer support different parts of a session. A learner reading an explanation can pause to ask a question or try recalling what they have just read."
        }
      ],
      task: "I worked on the Vue frontend, especially the transition from the landing page into the study workspace and the interaction between topic navigation and the main panel. I separated the individual topic controls from the wider lesson view so a student’s selection could guide what the workspace displayed.",
      result: "The team built a study application where an initial question can grow into an organized lesson with explanations and supplementary resources. The saved lesson gives students something they can take away from the session.",
      lesson: "The most interesting design question was how someone would find their way back after exploring a prerequisite. A useful explanation can still interrupt a learner if it makes them lose their place.",
      next: "I’d add a visible trail of visited topics and let students mark the sources they relied on when saving a lesson."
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
      sections: [
        {
          title: "Keep the underlying rows searchable",
          body: "I bound the search input to a Vue value and used the input event to trigger sector search. Clearing the field fetches the original records again, so readers can return to the full table after looking up a sector."
        },
        {
          title: "Aggregate before plotting",
          body: "A revenue source can appear in several rows. I used a reduction keyed by source name to add the amounts before plotting the distribution in crores. A chart with one value per source answers a different question from a chart with one bar per record."
        },
        {
          title: "Connect entries to a fiscal year",
          body: "I contributed to the expense form and the allocation query. The insert carries an allocation ID, scheme ID, fiscal year and amount as separate parameters. Keeping the fiscal year explicit makes it possible to distinguish allocations to a scheme over time."
        }
      ],
      task: "For our database course project I worked on the Vue interface, including search and grouped charts. I also contributed to the data-entry flow backed by Node.js and PostgreSQL.",
      result: "The project gave readers a searchable record view and a grouped view of revenue sources, with separate work on how budget allocations enter the database.",
      lesson: "I learned to specify exactly what a bar represents before building a chart. Grouping by label is convenient but relies on consistent spelling in every row.",
      next: "Group by stable source IDs and reconcile chart totals with a database sum for the same fiscal year and filters."
    }
  }
];
