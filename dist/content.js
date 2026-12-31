window.portfolio = {
  "areas": {
    "all": [
      "All interests",
      [
        "energy",
        "quality",
        "network"
      ]
    ],
    "code": [
      "Software development",
      [
        "community",
        "quality",
        "portfolio"
      ]
    ],
    "ai": [
      "AI & ML",
      [
        "quality",
        "energy",
        "matcher"
      ]
    ],
    "data": [
      "Data analytics",
      [
        "energy",
        "dataquest",
        "network"
      ]
    ],
    "design": [
      "UI/UX design",
      [
        "app",
        "portfolio",
        "forms"
      ]
    ],
    "security": [
      "Cybersecurity",
      [
        "galaxy",
        "community",
        "network"
      ]
    ],
    "net": [
      "Networks",
      [
        "network",
        "community",
        "quality"
      ]
    ],
    "test": [
      "Testing",
      [
        "qa",
        "docs",
        "quality"
      ]
    ],
    "math": [
      "Mathematics",
      [
        "lines",
        "dataquest",
        "energy"
      ]
    ]
  },
  "nav": {
    "home": "Overview",
    "projects": "Projects",
    "experience": "Experience",
    "research": "Research",
    "skills": "Skills",
    "about": "About",
    "contact": "Contact"
  },
  "work": {
    "energy": {
      "title": "CUESG",
      "topic": "Energy analytics",
      "context": "Green Computing Foundation  ·  AI internship",
      "summary": "I built a dashboard that flags unusual energy readings so reviewers can check them against the original bills.",
      "problem": "A monthly electricity figure can look plausible even when it differs from the bill. The reporting team needed a way to find readings worth checking.",
      "action": "In a team of four, I built a dashboard for monthly energy use. I used optical character recognition to read scanned bills and trained an anomaly detection model to highlight unusual readings.",
      "result": "A reviewer can compare a flagged entry with the original bill before including it in an environmental report.",
      "tools": "Python · Streamlit · scikit-learn · Tesseract"
    },
    "quality": {
      "title": "QualiFlow AI",
      "topic": "Complaint triage",
      "context": "Technical assessment",
      "summary": "I built a tool that helps reviewers check AI-generated complaint records against the original email.",
      "problem": "The same information can arrive in an email, a text file or a PDF. Reviewers need to see the relevant details together.",
      "action": "I built a workflow that extracts the complaint details, suggests a risk level and lists possible causes. I connected a React interface to the workflow through FastAPI.",
      "result": "Reviewers can inspect the suggestions alongside the original complaint and make the final decision.",
      "tools": "React · FastAPI · LangGraph"
    },
    "network": {
      "title": "Network research",
      "topic": "Congestion control",
      "context": "Simulation study",
      "summary": "I simulated how wireless sensors share bandwidth and measured the cost of making access fairer.",
      "problem": "When several devices transmit at once, reducing congestion can still leave some devices with very little bandwidth.",
      "action": "I modelled wireless sensor networks in Python and compared cooperative and competitive strategies. I measured throughput and used Jain’s fairness index to compare how bandwidth was shared.",
      "result": "The simulations let me compare how much data got through with how evenly the network distributed capacity.",
      "tools": "Python · SimPy · NetworkX"
    },
    "community": {
      "title": "Community Q&A",
      "topic": "Full-stack development",
      "context": "NullClass EdTech  ·  Web development internship",
      "summary": "I built a Stack Overflow clone where people can search questions, post answers and vote.",
      "problem": "A question, its answers and the votes on each post need to stay consistent across user accounts.",
      "action": "I connected a React interface to ten Express routes for sign-in, profiles, questions, answers and votes. MongoDB stores posts and links them to their authors.",
      "result": "Users can sign in, find relevant posts and contribute answers under their own profiles.",
      "tools": "React · Node.js · Express · MongoDB · JWT"
    },
    "portfolio": {
      "title": "Santoryu",
      "topic": "Interactive portfolio",
      "context": "Independent project",
      "summary": "I designed and built an interactive portfolio with a 3D introduction, narration and keyboard navigation.",
      "problem": "Visitors need to be able to explore the portfolio even when they prefer less motion.",
      "action": "I built a 3D scene in Three.js and added keyboard controls, a reduced-motion option and an illustrated alternative.",
      "result": "The same work can be explored with different levels of motion.",
      "tools": "Next.js · TypeScript · Three.js"
    },
    "galaxy": {
      "title": "Graduation Galaxy",
      "topic": "Private web pages",
      "context": "Independent project",
      "summary": "I built six personalised graduation pages with a separate riddle and encrypted content for each recipient.",
      "problem": "Each recipient needed a personal page without revealing the messages intended for everyone else.",
      "action": "I designed a riddle for each page and encrypted the personal content using AES-GCM.",
      "result": "Each recipient could solve a personal riddle to reveal their page. The original messages remain private.",
      "tools": "JavaScript · Canvas · AES-GCM"
    },
    "matcher": {
      "title": "Resume screener",
      "topic": "Skill matching",
      "context": "Technical assessment",
      "summary": "I built a tool to compare a resume with a job description and highlight missing skills.",
      "problem": "It can be hard to compare skills across resumes that use different layouts.",
      "action": "I built a Python tool that extracts text from a resume, compares it with a job description and highlights missing skills. I reviewed the output across five fields.",
      "result": "I tested seven resumes and checked how the tool identified skill gaps. The sample is too small to establish how well it works across applicants.",
      "tools": "Python · Streamlit · pypdf"
    },
    "dataquest": {
      "title": "DataQuest",
      "topic": "Power BI dashboard",
      "context": "Xactitude 2025  ·  Kristu Jayanti College",
      "summary": "I won first place at DataQuest with a Power BI dashboard that let people explore the competition dataset.",
      "problem": "The challenge was to turn the supplied data into a dashboard that people could explore.",
      "action": "I used Power BI to organise the data into views that make comparisons easy to follow.",
      "result": "My dashboard won first place at DataQuest.",
      "tools": "Power BI · Data visualisation"
    },
    "forms": {
      "title": "Wedding invitations",
      "topic": "Event invitations",
      "context": "Independent project",
      "summary": "I designed two responsive wedding invitations with custom monograms and event navigation.",
      "problem": "Guests needed to find the right event quickly on a phone.",
      "action": "I designed a monogram and invitation artwork in Canva, then built two responsive sites with animated introductions and direct navigation to each event.",
      "result": "Guests can move directly to the section for the event they plan to attend.",
      "tools": "Responsive design · Canva"
    },
    "docs": {
      "title": "CUESG",
      "topic": "Bill validation",
      "context": "Green Computing Foundation  ·  AI internship",
      "summary": "I compared readings extracted from scanned utility bills with reported values and flagged mismatches for review.",
      "problem": "Values in a monthly report can differ from the source document.",
      "action": "I used Tesseract to read utility bills and compared those readings with the reported values.",
      "result": "The dashboard flags mismatches for manual review.",
      "tools": "Python · Tesseract"
    },
    "app": {
      "title": "CUESG",
      "topic": "Dashboard design",
      "context": "Green Computing Foundation  ·  AI internship",
      "summary": "I designed a dashboard that helps reviewers follow an unusual reading back to the original bill.",
      "problem": "The team needed a way to move from a building’s overall energy trend to an individual bill.",
      "action": "I designed views for selecting a building, exploring monthly readings and reviewing anomalies.",
      "result": "Reviewers can see which readings need attention and check them against the source.",
      "tools": "Streamlit · UI design"
    },
    "lines": {
      "title": "Network research",
      "topic": "Bandwidth sharing",
      "context": "Simulation study",
      "summary": "I used game theory to study how competing devices share a limited amount of bandwidth.",
      "problem": "A high total throughput can hide unequal access to bandwidth.",
      "action": "I compared cooperative and non-cooperative approaches in simulated wireless networks.",
      "result": "I measured throughput and Jain’s fairness index together to examine the trade-off.",
      "tools": "Game theory · Python"
    },
    "qa": {
      "title": "Resume screener",
      "topic": "Software testing",
      "context": "Technical assessment",
      "summary": "I tested a resume screener on seven resumes and checked how it matched each one to a job description.",
      "problem": "A skill can be missed when the same information appears in a different part of a resume.",
      "action": "I ran seven resumes through the matcher and reviewed the comparisons across five fields.",
      "result": "I checked the listed matches and gaps against the source documents.",
      "tools": "Python · Streamlit"
    }
  },
  "order": [
    "energy",
    "quality",
    "network",
    "community",
    "dataquest",
    "matcher",
    "galaxy",
    "portfolio",
    "forms"
  ],
  "skills": {
    "code": [
      "Software development",
      "JavaScript, React, Node.js, FastAPI, REST APIs and MongoDB.",
      "community"
    ],
    "data": [
      "Data analytics",
      "Python, pandas, NumPy, SQL, Excel and Power BI.",
      "dataquest"
    ],
    "ai": [
      "AI & ML",
      "Anomaly detection, language models, scikit-learn and LangGraph.",
      "quality"
    ],
    "design": [
      "UI/UX design",
      "Dashboard design, responsive layouts, keyboard navigation and usability testing.",
      "app"
    ],
    "net": [
      "Networks",
      "Wireless sensor networks, congestion control, SimPy and NetworkX.",
      "network"
    ],
    "security": [
      "Cybersecurity",
      "Account authentication and encryption of private web content.",
      "galaxy"
    ],
    "math": [
      "Mathematics",
      "Game theory, fairness metrics and numerical simulation.",
      "lines"
    ],
    "test": [
      "Testing",
      "Checking extracted data, comparing reports with source files and reviewing test cases.",
      "qa"
    ]
  },
  "jobs": {
    "energy": {
      "role": "AI Intern",
      "employer": "Green Computing Foundation",
      "from": "2026-02",
      "to": "2026-03",
      "project": "CUESG",
      "intro": {
        "all": "I worked with three teammates on CUESG. My code flags unusual energy use and checks readings against scanned bills.",
        "code": "I connected a Streamlit dashboard to Python routines that read utility bills and flag unusual energy readings.",
        "ai": "I used Tesseract to read scanned bills and trained a model to flag unusual energy use for review.",
        "data": "I built a dashboard that lets reviewers spot a spike in electricity use and check that month’s bill.",
        "design": "I designed dashboard views that take a reviewer from a building’s monthly energy trend to the bill behind an unusual reading.",
        "test": "I compared readings from scanned bills with the values in the dataset and flagged mismatches for review.",
        "math": "I worked on anomaly detection for monthly energy data, helping reviewers identify readings that stood out from the pattern."
      },
      "details": {
        "bills": [
          "Bill validation",
          "I used Tesseract to read scanned bills and compared the readings with the reported figures."
        ],
        "model": [
          "Anomaly detection",
          "I trained a model in Python with scikit-learn to flag unusual monthly readings for review."
        ],
        "interface": [
          "Dashboard design",
          "In the Streamlit views I designed, reviewers can select a building and compare its energy use month by month."
        ],
        "chat": [
          "Data questions",
          "I built a chatbot that answered questions using the uploaded dataset and bills."
        ]
      },
      "display": {
        "all": [
          "bills",
          "model",
          "interface"
        ],
        "ai": [
          "model",
          "bills",
          "chat"
        ],
        "data": [
          "interface",
          "bills",
          "model"
        ],
        "design": [
          "interface",
          "bills",
          "chat"
        ],
        "math": [
          "model",
          "interface",
          "bills"
        ],
        "code": [
          "interface",
          "chat",
          "bills"
        ]
      }
    },
    "community": {
      "role": "Web Developer Intern",
      "employer": "NullClass EdTech",
      "from": "2024-06",
      "to": "2024-07",
      "project": "Community Q&A",
      "intro": {
        "all": "I built a Q&A app where people can post answers and vote. The React interface connects to 10 API routes.",
        "code": "I built a full-stack Q&A app with React and 10 Express API routes for sign-in, profiles, posts and voting.",
        "design": "I built the React screens people use to browse questions, post answers, vote and view profiles.",
        "security": "I implemented sign-in with JSON Web Tokens and linked questions, answers and votes to user accounts.",
        "net": "I connected a React client to a Node.js server through 10 REST API routes for accounts, posts and votes."
      },
      "details": {
        "api": [
          "API design",
          "I connected the question and answer forms in React to REST endpoints I wrote in Express on Node.js."
        ],
        "auth": [
          "Authentication",
          "The app uses JSON Web Tokens (JWTs) to identify signed-in users when they post or vote."
        ],
        "interface": [
          "User interface",
          "I built the React views for browsing questions, writing answers and voting on posts."
        ],
        "storage": [
          "Data storage",
          "In MongoDB, I linked each answer to its question and to the user who wrote it."
        ]
      },
      "display": {
        "all": [
          "api",
          "auth",
          "storage"
        ],
        "design": [
          "interface",
          "api",
          "storage"
        ],
        "security": [
          "auth",
          "api",
          "storage"
        ]
      }
    }
  },
  "cases": {
    "energy": {
      "kind": "AI & data analytics",
      "title": "CUESG",
      "lead": "I built a dashboard that flags unusual energy readings and helps reviewers compare them with the original utility bill.",
      "credit": "AI Intern · Green Computing Foundation · Team of four",
      "figure": "Monthly consumption",
      "views": [
        "Electricity",
        "Diesel"
      ],
      "figures": [
        [
          "BLD-BLR-003",
          "Bengaluru",
          "kWh",
          200000,
          "The March spike was deliberately built into the demo. A reviewer can check the bill before deciding whether the reading needs correction."
        ],
        [
          "BLD-MUM-002",
          "Mumbai",
          "L",
          1200,
          "Diesel use peaked in February. The next step is to check the entry against the source record before drawing conclusions."
        ]
      ],
      "sections": [
        [
          "My contribution",
          "I worked on anomaly detection, bill verification, the dashboard and a chatbot that answers questions about the uploaded records. Our four-person team brought those features together in CUESG."
        ],
        [
          "How the checks work",
          "A bill can match a report and still contain an unusual reading. The two checks answer different questions.",
          [
            "Read the utility bill using optical character recognition and compare the reading with the reported value.",
            "Use Isolation Forest to flag patterns that look unusual in the building’s data.",
            "Show the flagged reading in context so a reviewer can investigate before reporting."
          ],
          "Python · Streamlit · pandas · scikit-learn"
        ],
        [
          "Outcome and limits",
          "Reviewers can investigate a reading before it enters the environmental report. The sample data demonstrates that workflow. Measuring savings would require a live deployment."
        ],
        [
          "What I’d test next",
          "I’d measure how often the system flags a genuine discrepancy and how much review time it adds for valid but unusual bills."
        ]
      ],
      "resource": "Public project · CUESG",
      "next": "quality"
    },
    "quality": {
      "kind": "UI/UX & software development",
      "title": "QualiFlow AI",
      "lead": "I designed an editable review flow so a quality analyst can check an AI-generated complaint record against the original email before saving it.",
      "credit": "Technical assessment · Interface design and full-stack development",
      "figure": "Checking the source",
      "views": [
        "Batch",
        "Quantity",
        "Packaging"
      ],
      "figures": [
        [
          "Batch number",
          "MTF240611",
          "Copy the identifier exactly.",
          "A reviewer can compare the batch code character by character and correct it before saving."
        ],
        [
          "Quantity affected",
          "18 tablets",
          "The unit matters.",
          "The email mentions both tablets and packs. Keeping the unit with the quantity helps the reviewer distinguish them."
        ],
        [
          "Packaging detail",
          "3 blister packs",
          "Context for the reviewer.",
          "The pack count describes where the damage appeared. It belongs in the complaint details alongside the affected quantity."
        ]
      ],
      "sections": [
        [
          "The design decision",
          "A polished summary can make an incorrect detail easy to overlook. I kept the proposed fields editable and the original text available for review."
        ],
        [
          "From intake to review",
          "The person reviewing the complaint makes the final decision.",
          [
            "Accept a PDF, email, text file or pasted complaint.",
            "Prepare an editable record and suggest a risk level and possible causes.",
            "Let the reviewer correct the record, save it and inspect its change history."
          ],
          "React · Redux · FastAPI · LangGraph"
        ],
        [
          "Outcome and limits",
          "The reviewer can correct a record and see how it changed. This sample demonstrates the review process. Measuring extraction accuracy would require a larger set of labelled complaints."
        ],
        [
          "What I’d test next",
          "I’d observe whether reviewers catch a wrong batch code or unit faster when the matching source text is highlighted."
        ]
      ],
      "resource": "Public project · QualiFlow AI",
      "next": "network"
    },
    "network": {
      "kind": "Networks & mathematics",
      "title": "Network congestion",
      "lead": "I compared two ways for wireless sensors to share bandwidth. Cooperation distributed capacity more evenly, with a measurable cost in throughput.",
      "credit": "Collaborative research · Wireless sensor network simulation",
      "figure": "Strategy comparison",
      "views": [
        "Fairness",
        "Congestion",
        "Throughput"
      ],
      "figures": [
        [
          "Jain’s fairness index · Higher is fairer",
          0.61,
          0.79,
          1,
          "",
          "The fairness index rose from 0.61 to 0.79. A score closer to 1 means the sensors shared the available capacity more evenly."
        ],
        [
          "Average buffer use · Lower means less congestion",
          38.2,
          29.6,
          100,
          "%",
          "Average buffer use fell by 8.6 percentage points. The sensors had more room in their queues for incoming data."
        ],
        [
          "Average throughput · Packets per second",
          74.5,
          68.9,
          80,
          " packets/s",
          "The network delivered 5.6 fewer packets per second with cooperation. Sharing capacity more evenly came at a cost."
        ]
      ],
      "sections": [
        [
          "My contribution",
          "I modelled a wireless sensor network in Python, simulated packet traffic and compared how the two strategies shared bandwidth. I analysed fairness, buffer use and throughput together."
        ],
        [
          "How the comparison works",
          "In the independent strategy, each sensor tries to maximise its own throughput. In the cooperative strategy, the reward also accounts for congestion and how fairly the sensors share capacity.",
          [
            "Build the network topology in NetworkX.",
            "Simulate packet arrivals, queues and transmissions in SimPy.",
            "Compare both strategies under the same traffic conditions using Jain’s fairness index, average buffer use and delivered packets per second."
          ],
          "Python · NetworkX · SimPy · Game theory · Explainable reinforcement learning"
        ],
        [
          "Limitations",
          "These are averages from simulations. Physical devices can behave differently because of interference, battery limits and changes in radio range. Averages also hide brief periods when individual sensors struggle to transmit."
        ],
        [
          "What I’d test next",
          "I would repeat each run with different random seeds and traffic bursts, report the spread of the results, then test the strategies on physical sensors."
        ]
      ],
      "resource": "Research draft · Simulation study",
      "next": "energy"
    }
  },
  "energy": {
    "BLD-BLR-003": [
      81337.8,
      81973.6,
      191150.2,
      99831.3,
      107018.2,
      110993.4,
      121944.2,
      104154.5,
      106640.7,
      95598.7,
      100204.2,
      81145.4
    ],
    "BLD-MUM-002": [
      196.0,
      1108.2,
      101.3,
      38.0,
      272.1,
      427.3,
      555.9,
      218.2,
      205.2,
      267.7,
      321.4,
      96.5
    ]
  },
  "exhibits": {
    "energy": [
      "CUESG",
      "Each panel represents a month of demo data.",
      "12 months of demo data",
      "See data",
      "Twelve teal glass panels show monthly electricity use in 2024. The third panel, March, is the tallest.",
      "I built a dashboard that flags unusual energy readings so reviewers can check them against the original bills."
    ],
    "quality": [
      "QualiFlow AI",
      "One batch number links the email and the review.",
      "From email to review",
      "Trace field",
      "Three layered documents trace batch MTF240611 from a sample email to a review checklist.",
      "I built a tool that helps reviewers check AI-generated complaint records against the original email."
    ],
    "network": [
      "Networks",
      "The threads represent traffic sharing a channel.",
      "A shared channel",
      "See results",
      "Fine teal threads pass through a shared channel between two metal rings. The shape illustrates the research question.",
      "I simulated how wireless sensors share bandwidth and measured the cost of making access fairer."
    ],
    "community": [
      "Q&A",
      "A question and a reply share the same space.",
      "A question and a reply",
      "See process",
      "Two offset speech forms represent a question and its replies."
    ],
    "portfolio": [
      "Santoryu",
      "Three intertwined strands represent the project’s visual identity.",
      "Three strands",
      "See process",
      "Interlocking teal and silver tubes form a single three-lobed knot."
    ],
    "galaxy": [
      "Graduation",
      "Six orbits represent six personal graduation pages.",
      "Six personal pages",
      "See process",
      "Six spheres orbit a common centre, one for each personalised page."
    ],
    "dataquest": [
      "DataQuest",
      "A folding fan represents the dashboard’s different views.",
      "One dataset, many views",
      "See process",
      "A radial fan illustrates how a single dataset can be seen from different angles."
    ],
    "matcher": [
      "Screener",
      "Seven panels represent the seven resumes I tested.",
      "Seven test resumes",
      "See process",
      "A sequence of seven document panels represents the seven resumes in the test."
    ],
    "forms": [
      "Invitations",
      "Two invitation designs share a geometric motif.",
      "Two invitations",
      "See process",
      "Two folded invitation designs with an abstract geometric motif."
    ]
  }
};

// Shared by the static page generator and the browser.
window.portfolio.slug={energy:'cuesg',quality:'qualiflow-ai',network:'wireless-networks',community:'community-qa',dataquest:'dataquest',matcher:'resume-screener',galaxy:'graduation-galaxy',portfolio:'santoryu',forms:'invitations'};
window.portfolio.paths={all:'',code:'software-development',ai:'ai-ml',data:'data-analytics',design:'ui-ux',net:'networks',math:'mathematics',security:'cybersecurity',test:'testing'};
