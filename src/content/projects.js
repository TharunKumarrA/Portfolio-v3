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
      alt: "Pragati’s opening scene with a sunlit colonnade, statues and a gold registration button"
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
          body: "The first screen put visitors in a sunlit hall lined with statues. The columns drew the eye towards the centre, where the festival’s theme sat beneath its name. “Where ancient wisdom meets modern innovation” was an invitation to bring the spirit of an ancient competition into a modern business school. We kept the registration button in that same opening scene for visitors who already knew why they were there.\nAs the page unfolded, we introduced the school behind the festival. A recap of the previous edition gave the invitation some substance. Visitors could see what earlier participants had experienced before deciding where they might fit in.\nOn larger screens, the copy moved through a series of short passages while the accompanying photographs changed alongside it. The timing mattered. A photograph of the campus belongs with the introduction to the school. A photograph from the previous festival means more once you know what the teams were competing for. Further down, the animated sequences and film gallery let the images carry more of the story."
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
    headline: "A programme for the people on both sides of the stage",
    summary: "Amritotsavam’s cultural festival website gave students a place to discover events and sign up, and organizers a dashboard to manage the programme.",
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
      situation: "A festival programme looks different depending on who’s holding it. A performer wants to know where to report and when to be there. The person running that event needs to know who has signed up. We built the public site and the internal dashboard around those two views of the same event.",
      sections: [
        {
          title: "Before the performance",
          body: "For a student browsing the programme, the first question might be which events look interesting. Once they have chosen one, practical details take over. The rules determine whether they can enter. The time and venue determine whether they can fit it into their day.\nWe treated the event card as something someone might consult repeatedly on a phone. Keeping time, venue and date legible mattered as much on the morning of the festival as it did when registration opened."
        },
        {
          title: "Behind the programme",
          body: "The internal dashboard gave organizers a place to manage events and signups. A registration involving payment also needed a way back from the payment provider. The verification screen connected a returning student to their transaction, giving them a specific registration to check."
        }
      ],
      task: "I led development of the cultural festival website and built the internal dashboard. My work spanned the public registration journey, the way schedules appeared on smaller screens and the handoff between payment and verification.\nWorking on both views helped me spot where an organizer’s shorthand could leave a participant unsure what to do next.",
      result: "The festival team had a place to manage its programme and entries. Students could use the public site to find an event, review the rules, sign up and return for the details they needed on the day.",
      lesson: "The event page had a second life after registration. Information that felt secondary while browsing became the first thing someone looked for on their way to a venue.",
      next: "I’d give participants a personal day-of schedule with prominent venue changes and a direct route back to registration status."
    }
  },
  {
    slug: "portfolio-v2",
    title: "Portfolio v2",
    headline: "Designing a portfolio for two kinds of visits",
    summary: "My second portfolio explored how typography, layout and motion could give a growing collection of work a personal voice.",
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
      situation: "The people visiting my site had very different amounts of time. Someone following a résumé link might give the homepage a few seconds. A developer interested in a particular project might spend several minutes comparing it with another. I wanted both visits to feel worthwhile.",
      sections: [
        {
          title: "The first impression",
          body: "I spent about two months iterating on the design. The opening screen gave the introduction room to breathe, with typography and motion setting the pace before the featured projects came into view. The challenge was deciding how much of that introduction someone should have to scroll through on a smaller screen.\nI adjusted the spacing and height of the opening section by screen size so the transition into the work could feel natural on a phone as well as a desktop."
        },
        {
          title: "The longer visit",
          body: "The homepage offered a small selection. A separate projects page gave visitors a wider view of my work, with consistent names, tags and technology lists. The repeated structure made it easier to compare a university festival built with a team and an application I had built on my own."
        }
      ],
      task: "I designed and developed the site in Next.js, using Tailwind for the layout and Framer Motion for transitions. I organized projects as structured records and built reusable cards so I could keep adding work without redesigning the page each time.",
      result: "The site gave me a personal home for my work and a structure that could grow with it. It also exposed a gap that shaped the next version of this portfolio.",
      lesson: "A card could tell someone I used React. It was much harder for it to explain who the project was for, what my teammates and I tried, or why we settled on a particular design.",
      next: "That became my starting point for the next portfolio. Keep the quick introduction, then give each project enough space to tell its own story."
    }
  },
  {
    slug: "mediclined",
    title: "Mediclined",
    headline: "Following a student through the campus clinic",
    summary: "Mediclined was a hackathon prototype exploring how students, reception staff, doctors and pharmacists could coordinate a campus clinic visit.",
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
      situation: "For a student feeling unwell, a simple question like whether a doctor is available can determine whether they make the trip to the clinic. Once there, the same visit passes through several people. Our team wanted to understand which details each person needed to carry it forward.",
      sections: [
        {
          title: "One visit, several perspectives",
          body: "We sketched a journey that began with checking availability and joining a waiting queue. Reception staff needed a view of who was waiting. A doctor needed the patient’s clinical context and a way to write a prescription. The pharmacy needed to know exactly what had been prescribed.\nWe explored separate workspaces for these roles, including health records and medical leave forms. Each screen had a different audience, even when it referred to the same student."
        },
        {
          title: "Why a medicine name is only a start",
          body: "A medicine can be available in several strengths and forms. A search box that returns a familiar name can still leave a pharmacist with a decision to make. The prototype used the RxTerms service to bring the available options into the selection process so that a specific item could be chosen for the cart."
        }
      ],
      task: "I worked on the Next.js frontend for reception and pharmacy. I built the medicine search and selection interaction and contributed to the waiting queue and forms. The shared challenge was making it clear which patient or medicine an action would affect before someone committed to it.",
      result: "We built a prototype of connected clinic workflows, including medicine selection and parts of the reception queue. It was an exploration of how the roles could work together. Clinical deployment and validation were outside the hackathon.",
      lesson: "The most important design question I took away was what each person actually needs to see. The pharmacy and reception desk can coordinate a visit without sharing every detail of a patient’s history.",
      next: "Before a real pilot, I’d map access with clinic staff, test the handoffs using synthetic records and review privacy, audit trails and failure recovery with the people responsible for patient safety."
    }
  },
  {
    slug: "anokha-2024",
    title: "Anokha 2024",
    headline: "From a festival wish list to a confirmed place",
    summary: "Anokha 2024 helped visitors discover Amrita’s technical festival, shortlist workshops and competitions, and manage their registrations.",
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
      situation: "A student can be interested in several workshops before they know which ones fit their schedule or whether their friends want to form a team. The festival site needed to leave room for that period of indecision.",
      sections: [
        {
          title: "A place to come back to",
          body: "The home page introduced the festival and campus. From there, visitors could explore events and workshops and save interesting ones as favourites. That shortlist gave them something concrete to come back to after checking dates or speaking to friends.\nThe profile served a different purpose. It showed what someone had actually registered for, alongside their personal details. Keeping those views separate made it possible to browse enthusiastically without losing track of commitments."
        },
        {
          title: "Entering as a team",
          body: "A workshop might only need the attendee’s own details. A group event could involve a team name, several people and their roles. The person completing the form was making a decision on behalf of everyone else.\nBefore moving to the payment gateway, the site explained the handoff and gave participants a chance to stop. Afterwards, a transactions view offered a place to check payment activity."
        }
      ],
      task: "I contributed to the participant-facing frontend, particularly the group entry and payment experience. I worked on how the interface collected team details, how it handled different event types and the moment someone chose to leave the festival site for payment. I also contributed to the Lumiere event experience.",
      result: "The team delivered a festival site that visitors could use across multiple visits, from their first shortlist through registration and checking their profile.",
      lesson: "I took a lesson from this edition into Anokha ’26. People remember the festival as one experience even when different developers build its pages. The transitions between them deserve as much attention as the pages themselves.",
      next: "I’d make it easier for a team captain to review a complete entry with teammates before proceeding to payment."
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
    headline: "Taking a digital library from search to reading",
    summary: "The second version of my library project connected a searchable catalogue to the ebook files, borrowing controls and reading experience behind it.",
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
      situation: "In the first version, I concentrated on how a reader asks for a book and how a librarian approves the loan. For the second, I followed the reader one step further. What happens when they open their borrowed books and choose something to read?",
      sections: [
        {
          title: "A shelf that leads somewhere",
          body: "Readers can search the collection, request a title and return to their borrowed books to open the file. A Vue interface handles the reader experience while Flask serves catalogue data and manages the book files.\nThe administrator now has two things to maintain for each title. The catalogue description helps people find it. The file is what they actually came for. Removing a title needs to account for both."
        },
        {
          title: "The cost of a faster search",
          body: "Someone comparing several books may repeat the same search as they move between titles. I introduced short-lived caching so the application could reuse recent search results. Each set of search terms has its own entry.\nThat convenience creates a timing problem. A librarian can remove a book while a recent search still remembers it. From the reader’s perspective, the catalogue has just offered a book that cannot be opened."
        }
      ],
      task: "I built the Vue and Flask application, connected uploads to the reading experience and worked on search and borrowing. I also revisited deletion so removing a book would account for its stored file. That work connected the administrator’s view of the collection to what a reader could actually reach.",
      result: "The second version extended the original lending workflow into a digital shelf. A reader could follow a title from discovery to an open ebook, while an administrator could manage the underlying collection.",
      lesson: "The two versions changed the way I think about a feature being complete. For a reader, the real finish line was the first readable page.",
      next: "I’d make catalogue edits invalidate affected searches immediately and give librarians a way to identify a missing file before a reader encounters it."
    }
  },
  {
    slug: "library-management",
    title: "Library Management",
    headline: "What happens between finding a book and borrowing it?",
    summary: "My first digital library brought readers and librarians into a shared catalogue, with a request and approval process for borrowing ebooks.",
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
      situation: "A book can appear on a library shelf long before a reader has permission to take it home. Building an online library for my IIT Madras coursework made me think about how much of that familiar exchange a website needs to explain.",
      sections: [
        {
          title: "The reader’s side",
          body: "Sometimes a reader arrives with a title in mind. Other times they remember part of an author’s name or simply want to browse a section. I organized the catalogue around those starting points, with book details to help readers decide what to request.\nOnce a request is made, the reader has a different question. Can I open the book yet? The answer depends on a decision made elsewhere in the application."
        },
        {
          title: "The librarian’s side",
          body: "A librarian maintains the collection by organizing sections and updating book records. Lending introduces a separate responsibility. Issuing a book gives a particular reader access, and revoking that loan should leave the book available to everyone else.\nThat distinction shaped the data model. The library keeps one description of the book and records the relationships between that book and its readers separately."
        }
      ],
      task: "I designed and built the application with Flask, Jinja and SQLite. Working across the rendered pages and the database let me follow the same request from the reader’s search through the librarian’s decision and back to the reader.",
      result: "The first version supported browsing, requests and loan management in a single application. It also gave me a concrete starting point for a second question. How would the experience change if the library also managed the files people read?",
      lesson: "The most helpful design exercise was to describe a loan from both sides of the desk. That revealed which information belonged to the catalogue and which belonged to a particular reader.",
      next: "I’d make the progress of a request easier to follow with a short history showing when it was submitted, approved and returned."
    }
  },
  {
    slug: "fc-team-forge",
    title: "FC Team Forge",
    headline: "Who’s playing where?",
    summary: "FC Team Forge helps a group of football players turn a list of available friends into teams, formations and substitutes for a match.",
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
      situation: "A group chat can tell you who’s free for football. It rarely tells you how to split the players when both regular goalkeepers are on the same side or everyone wants to play up front. We wanted to give the organizer a starting lineup the group could discuss.",
      sections: [
        {
          title: "Start with the people who turned up",
          body: "The player database keeps familiar names, preferred positions and playing statistics available between games. For a particular match, the organizer can choose who is available, select a formation and account for substitutes.\nThat puts a practical constraint on the team generator. A formation describes the positions a side needs. The players who turn up determine how closely either side can match it."
        },
        {
          title: "When the formation meets the roster",
          body: "Suppose a team needs two centre-backs but only one player has listed that position. The selection logic gives specialists their preferred roles first, then considers another defender for the open place. Players left without a close match can fill remaining gaps.\nThe ordering matters. Assigning the first versatile player too early can leave a harder position empty. It also means that two plausible lineups can emerge from the same roster."
        }
      ],
      task: "I worked on the Vue player-entry interface and wrote the position assignment algorithm. I wanted the organizer to be able to explain a choice in football terms, including when somebody was being asked to play outside their preferred role.",
      result: "The application produces a proposed team arrangement from a roster and formation. It gives players a concrete lineup to adjust before kickoff while leaving the final judgment about fairness with the group.",
      lesson: "A team can have every position covered and still be badly matched against its opponent. Position coverage and competitive balance need different ways of assessing them.",
      next: "I’d show the trade-offs behind a proposed swap and let captains lock in a few positions before generating the rest of the lineup."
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
    headline: "Where does the money come from, and where does it go?",
    summary: "Union Budget Explorer turns India’s 2023–24 budget records into searchable tables and visual comparisons of revenue and expenditure.",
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
      situation: "A budget contains answers at very different scales. Someone might want to compare the largest sources of non-tax revenue, then ask which entries explain a particular total. A chart alone makes the second question difficult. A table alone makes the first one slow.",
      sections: [
        {
          title: "Seeing the distribution",
          body: "Our team organized the experience around an overview, non-tax revenue and expenditure. The overview establishes the scale of the budget. The more focused views give the reader room to compare sources of income and examine how money is allocated across sectors.\nFor non-tax revenue, the same source can appear in many records. Grouping those entries before plotting gives a reader one amount per source, expressed in crores. The resulting chart tells a different story from a ranking of individual transactions."
        },
        {
          title: "Going back to the records",
          body: "Searchable tables make it possible to follow a question back to the data. A reader can look up a sector, inspect its entries and return to the broader distribution. On the data-entry side, each allocation needs to retain its connection to a scheme and fiscal year so that amounts keep their meaning."
        }
      ],
      task: "I worked on the Vue pages for non-tax revenue and expenditure. I built the searchable table, grouped the data for the charts and contributed to the forms and queries that record allocations in PostgreSQL through the Node.js backend.",
      result: "Our database course project became an interactive way to explore a fiscal year. Readers could use charts to find a question worth asking and tables to investigate the records behind it.",
      lesson: "I learned to ask what a single bar represents before deciding how to draw it. Two ways of grouping the same data can lead a reader to very different conclusions.",
      next: "I’d let readers select a chart segment to reveal the exact records behind it, with the total and units visible as they explore."
    }
  }
];
