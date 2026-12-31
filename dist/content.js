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
      "summary": "CUESG helps reporting teams verify energy data. I built a dashboard that flags unusual readings and compares monthly figures with scanned utility bills.",
      "problem": "A monthly reading can be unusual even when it matches the bill. Reporting teams need to distinguish changes in consumption from data entry errors.",
      "action": "I combined optical character recognition, anomaly detection and a Streamlit dashboard to review monthly readings by building.",
      "result": "Reviewers can check discrepancies against the source document before preparing an environmental report.",
      "tools": "Python · Streamlit · scikit-learn · Tesseract",
      "caption": "Electricity bill verification for environmental reporting"
    },
    "quality": {
      "title": "QualiFlow AI",
      "topic": "Complaint triage",
      "context": "Technical assessment",
      "summary": "QualiFlow AI turns pharmaceutical complaints into editable records. Reviewers can verify batch numbers, quantities and suggested risk levels against the source.",
      "problem": "Batch codes, quantities and packaging details can be difficult to distinguish in a complaint submitted by email or PDF.",
      "action": "I connected a React interface to a FastAPI and LangGraph workflow that extracts key details and suggests a risk level and possible causes.",
      "result": "Quality analysts can correct the extracted fields, review the proposed classification and trace changes to the record.",
      "tools": "React · FastAPI · LangGraph",
      "caption": "Verification of AI-generated pharmaceutical complaint reports"
    },
    "network": {
      "title": "Network research",
      "topic": "Congestion control",
      "context": "Simulation study",
      "summary": "I simulated how wireless sensors share bandwidth. Cooperation improved fairness and reduced buffer use, while throughput fell by 5.6 packets per second.",
      "problem": "Total throughput can conceal differences in access to a shared channel.",
      "action": "I compared independent and cooperative transmission strategies using Python, SimPy and NetworkX.",
      "result": "In the simulations, the cooperative strategy raised Jain’s fairness index from 0.61 to 0.79 and reduced average buffer use by 8.6 percentage points.",
      "tools": "Python · SimPy · NetworkX",
      "caption": "Bandwidth allocation in wireless sensor networks"
    },
    "community": {
      "title": "Community Q&A",
      "topic": "Full-stack development",
      "context": "NullClass EdTech  ·  Web development internship",
      "summary": "At NullClass EdTech, I developed a full-stack Q&A platform where users can search technical questions, contribute answers and vote on posts.",
      "problem": "A discussion can involve several contributors. Each answer needs to remain linked to the right question and author, and votes must be associated with signed-in users.",
      "action": "I built the React interface and connected it to ten REST API routes in Node.js and Express. I used JSON Web Tokens for authentication and MongoDB to store profiles, posts and votes.",
      "result": "The deployed application supports the full discussion process, from finding an existing question to publishing an answer and voting on contributions.",
      "tools": "React · Node.js · Express · MongoDB · JWT",
      "caption": "A Stack Overflow clone for technical discussions"
    },
    "portfolio": {
      "title": "Santoryu",
      "topic": "Interactive portfolio",
      "context": "Independent project",
      "summary": "Santoryu is my interactive portfolio. A narrated 3D character guides visitors through chapters on my background, technical projects and experience.",
      "problem": "A guided introduction can help visitors understand the connections between projects. Recruiters may prefer to open a specific case study immediately. I designed Santoryu to support both ways of exploring my work.",
      "action": "I built the portfolio with Next.js, TypeScript and Three.js. As visitors move between chapters, the camera and character change position within a single 3D scene. I synchronised the character’s facial movements with recorded narration and added keyboard navigation.",
      "result": "Visitors can skip the introduction, browse individual chapters or use Ask Govind to find answers about my work. Reduced motion and an illustrated alternative keep the content accessible without the 3D sequence.",
      "tools": "Next.js · TypeScript · Three.js",
      "caption": "A narrated 3D tour of my background and technical projects"
    },
    "galaxy": {
      "title": "Graduation Galaxy",
      "topic": "Private web pages",
      "context": "Independent project",
      "summary": "Graduation Galaxy is a collection of six interactive graduation pages. Each recipient solves a personal riddle to reveal a message written for them.",
      "problem": "I wanted each graduate to have an individual experience while keeping the other recipients’ messages private.",
      "action": "I designed six riddles, built the visual experience with JavaScript and Canvas, and encrypted each message separately using AES-GCM.",
      "result": "Each recipient could reveal their own graduation message. The public exhibit illustrates the six pages without displaying any personal messages.",
      "tools": "JavaScript · Canvas · AES-GCM",
      "caption": "Six personalised graduation messages with individual access"
    },
    "matcher": {
      "title": "Resume screener",
      "topic": "Skill matching",
      "context": "Technical assessment",
      "summary": "I developed a Python application that compares a resume with a job description and identifies which required skills appear in the document.",
      "problem": "Resume formats vary widely. A reviewer needs to know which requirements are supported by the text and which need further clarification.",
      "action": "I used pypdf to extract resume text and Streamlit to present matches alongside the job requirements. I manually checked seven resumes across five evaluation fields against the original documents.",
      "result": "The comparison shows which requirements are explicitly documented and which warrant follow-up. An unlisted skill may still be part of a candidate’s experience. Seven test documents are insufficient to estimate accuracy across applicants.",
      "tools": "Python · Streamlit · pypdf",
      "caption": "Resume analysis against the requirements of a specific role"
    },
    "dataquest": {
      "title": "DataQuest",
      "topic": "Power BI dashboard",
      "context": "Xactitude 2025  ·  Kristu Jayanti College",
      "summary": "I created an interactive Power BI dashboard for DataQuest at Xactitude 2025. It earned first place in the data visualisation competition.",
      "problem": "Participants received a common dataset and had to design a dashboard that made comparisons easy to interpret.",
      "action": "I organised the Power BI report into related views so a viewer could start with an overview and examine individual comparisons in more detail.",
      "result": "My entry won first place at DataQuest, hosted by Kristu Jayanti College.",
      "tools": "Power BI · Data visualisation",
      "caption": "First place in the DataQuest dashboard competition"
    },
    "forms": {
      "title": "Wedding invitations",
      "topic": "Event invitations",
      "context": "Independent project",
      "summary": "I designed two wedding websites with distinct visual identities and direct links to each event, so guests can find the details they need on any screen.",
      "problem": "Guests attending different events needed a quick way to find the information relevant to their plans, particularly on a phone.",
      "action": "I created custom monograms and artwork in Canva, then built responsive layouts with animated introductions and direct navigation to each event.",
      "result": "Guests can return directly to a specific event without scrolling through the full itinerary.",
      "tools": "Responsive design · Canva",
      "caption": "Two responsive invitations with direct links to each event"
    },
    "docs": {
      "title": "CUESG",
      "topic": "Bill validation",
      "context": "Green Computing Foundation  ·  AI internship",
      "summary": "I used Tesseract to extract readings from scanned bills and compare them with reported figures, flagging discrepancies for manual review.",
      "problem": "Values in a monthly report can differ from the source document.",
      "action": "I used Tesseract to read utility bills and compared those readings with the reported values.",
      "result": "The dashboard flags mismatches for manual review.",
      "tools": "Python · Tesseract",
      "caption": "Source verification for monthly utility readings"
    },
    "app": {
      "title": "CUESG",
      "topic": "Dashboard design",
      "context": "Green Computing Foundation  ·  AI internship",
      "summary": "I designed the CUESG dashboard so reviewers can select a building, identify an unusual month and inspect the corresponding utility bill.",
      "problem": "The team needed a way to move from a building’s overall energy trend to an individual bill.",
      "action": "I designed views for selecting a building, exploring monthly readings and reviewing anomalies.",
      "result": "Reviewers can see which readings need attention and check them against the source.",
      "tools": "Streamlit · UI design",
      "caption": "From building trends to individual utility bills"
    },
    "lines": {
      "title": "Network research",
      "topic": "Bandwidth sharing",
      "context": "Simulation study",
      "summary": "I applied game theory to compare how individual and cooperative transmission decisions affect bandwidth allocation across wireless sensors.",
      "problem": "A high total throughput can hide unequal access to bandwidth.",
      "action": "I compared cooperative and non-cooperative approaches in simulated wireless networks.",
      "result": "I measured throughput and Jain’s fairness index together to examine the trade-off.",
      "tools": "Game theory · Python",
      "caption": "A game theory study of competing transmission strategies"
    },
    "qa": {
      "title": "Resume screener",
      "topic": "Software testing",
      "context": "Technical assessment",
      "summary": "I evaluated a resume screening tool on seven documents, checking five fields in each result against the original resume and job requirements.",
      "problem": "A skill can be missed when the same information appears in a different part of a resume.",
      "action": "I ran seven resumes through the matcher and reviewed the comparisons across five fields.",
      "result": "I checked the listed matches and gaps against the source documents.",
      "tools": "Python · Streamlit",
      "caption": "Manual validation across seven resumes"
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
        "all": "As part of a four-person team, I developed features for CUESG, an environmental reporting system. My work focused on validating utility bills, identifying unusual consumption and presenting the results to reviewers.",
        "code": "I integrated a Streamlit dashboard with Python services for utility bill verification and anomaly detection. Reviewers can investigate a flagged entry alongside the original bill.",
        "ai": "I used Tesseract to extract readings from scanned bills and trained an Isolation Forest model to identify unusual patterns in monthly energy consumption.",
        "data": "I built a dashboard for comparing monthly electricity use by building. Reviewers can trace an unexpected change to the original bill before including it in a report.",
        "design": "I designed a review process that connects building-level consumption trends to individual bills. Reviewers can investigate a specific month without losing sight of the annual pattern.",
        "test": "I compared readings extracted from utility bills with reported figures and flagged discrepancies for manual verification.",
        "math": "I analysed monthly energy consumption and used anomaly detection to identify readings that departed from the usual pattern for a building."
      },
      "details": {
        "bills": [
          "Bill verification",
          "I used Tesseract to extract readings from scanned utility bills and checked them against the submitted figures."
        ],
        "model": [
          "Anomaly detection",
          "I trained an Isolation Forest model in scikit-learn to identify unusual monthly consumption patterns."
        ],
        "interface": [
          "Dashboard design",
          "I organised the Streamlit dashboard around building selection, monthly comparisons and review of flagged readings."
        ],
        "chat": [
          "Document-based assistance",
          "I built a chatbot that answers questions using only the uploaded dataset and supporting bills."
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
        "all": "I developed a full-stack question-and-answer platform modelled on Stack Overflow. The application supports account management, question search, answers and voting.",
        "code": "I built a React application backed by ten Express API routes and a MongoDB database. Users can manage profiles, search technical questions, contribute answers and vote.",
        "design": "I designed and implemented React interfaces for finding technical questions, contributing answers, voting and reviewing author profiles.",
        "security": "I implemented token-based authentication and associated each question, answer and vote with the corresponding user account.",
        "net": "I connected a React client to a Node.js server through ten REST API routes for account management, questions, answers and voting."
      },
      "details": {
        "api": [
          "API development",
          "I implemented ten REST API routes in Express to handle accounts, questions, answers and voting."
        ],
        "auth": [
          "Authentication",
          "I used JSON Web Tokens to identify signed-in users when they submitted content or voted."
        ],
        "interface": [
          "User interface",
          "I built React views for searching questions, reading discussions and submitting answers."
        ],
        "storage": [
          "Data modelling",
          "I linked each answer in MongoDB to its parent question and the profile of its author."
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
      "lead": "CUESG helps teams validate monthly energy data before preparing environmental reports. I developed the dashboard and the checks that help reviewers distinguish unusual consumption from a reporting error.",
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
          "The sample includes a March spike. Compare the reported figure with the electricity bill to determine whether the entry needs correction."
        ],
        [
          "BLD-MUM-002",
          "Mumbai",
          "L",
          1200,
          "Diesel consumption peaked in February. Check the source record to establish whether the change reflects actual usage."
        ]
      ],
      "sections": [
        [
          "My contribution",
          "As part of a four-person team, I built a Streamlit dashboard for comparing energy use across months. I also developed bill verification and anomaly detection features, along with a chatbot that answers questions using the uploaded records."
        ],
        [
          "How the checks work",
          "The system checks for two distinct issues. A mismatch may indicate a reporting error, while a verified reading can still represent an unusual change in consumption.",
          [
            "Extract readings from scanned bills with Tesseract and compare them with the submitted figures.",
            "Use Isolation Forest to identify readings that depart from the building’s consumption patterns.",
            "Display flagged entries alongside the monthly trend and the source bill for review."
          ],
          "Python · Streamlit · pandas · scikit-learn · Tesseract"
        ],
        [
          "Outcome and limitations",
          "Reviewers can investigate discrepancies before including a figure in an environmental report. The example uses illustrative data, so it cannot establish cost savings or a reduction in review time."
        ],
        [
          "Further evaluation",
          "I would measure how many flagged readings correspond to confirmed discrepancies and how much time reviewers spend investigating valid exceptions."
        ]
      ],
      "resource": "Public project · CUESG",
      "next": "quality"
    },
    "quality": {
      "kind": "UI/UX & software development",
      "title": "QualiFlow AI",
      "lead": "QualiFlow AI helps quality analysts review pharmaceutical complaints. I designed the interface so analysts can compare extracted information with the original complaint, correct errors and assess the suggested risk level before saving a record.",
      "credit": "Technical assessment · Interface design and full-stack development",
      "figure": "Source verification",
      "views": [
        "Batch",
        "Quantity",
        "Packaging"
      ],
      "figures": [
        [
          "Batch number",
          "MTF240611",
          "Batch identification",
          "Compare the extracted batch code with the original email. A single incorrect character could link the complaint to the wrong batch."
        ],
        [
          "Quantity affected",
          "18 tablets",
          "Quantity and unit",
          "The email refers to both tablets and packs. The affected quantity is measured in tablets, so the record must retain that unit."
        ],
        [
          "Packaging detail",
          "3 blister packs",
          "Packaging details",
          "The number of blister packs describes the packaging involved. Recording this separately preserves the distinction between packs and affected tablets."
        ]
      ],
      "sections": [
        [
          "Design rationale",
          "A summary can read naturally even when it contains an incorrect batch number or unit. I placed the original complaint alongside editable fields so analysts can verify each detail in context."
        ],
        [
          "From intake to review",
          "I connected the React interface to a FastAPI service that uses LangGraph to organise the review process.",
          [
            "Accept a complaint by email, PDF, text file or pasted text.",
            "Extract the relevant details and propose a risk level and potential causes.",
            "Allow an analyst to amend the record, save the reviewed version and inspect its revision history."
          ],
          "React · Redux · FastAPI · LangGraph"
        ],
        [
          "Outcome and limitations",
          "Analysts retain responsibility for the final classification. This example demonstrates how they can review and correct a record. Estimating extraction accuracy would require a larger set of labelled complaints."
        ],
        [
          "Further evaluation",
          "I would compare review time and error detection rates with and without source highlighting, focusing on incorrect batch codes and units."
        ]
      ],
      "resource": "Public project · QualiFlow AI",
      "next": "network"
    },
    "network": {
      "kind": "Networks & mathematics",
      "title": "Network congestion",
      "lead": "I compared independent and cooperative transmission strategies in simulated wireless sensor networks, measuring fairness, congestion and throughput.",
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
          "Cooperation reduced average throughput from 74.5 to 68.9 packets per second. The network distributed capacity more evenly but delivered fewer packets overall."
        ]
      ],
      "sections": [
        [
          "My contribution",
          "I modelled the network in Python and simulated packet traffic under both strategies. I analysed how each affected the distribution of bandwidth, the load on sensor buffers and the number of packets delivered per second."
        ],
        [
          "Experimental design",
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
          "Further evaluation",
          "I would repeat the simulations with different random seeds and traffic patterns, report the variation between runs and validate the results on physical sensors."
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
      "Each panel shows one month of sample electricity use.",
      "Monthly electricity use",
      "Explore data",
      "Twelve teal glass panels show monthly electricity use in 2024. The third panel, March, is the tallest.",
      "CUESG helps reporting teams verify energy data. I built a dashboard that flags unusual readings and compares monthly figures with scanned utility bills."
    ],
    "quality": [
      "QualiFlow AI",
      "Follow a batch number from the source email to the review form.",
      "Source verification",
      "Trace field",
      "Three layered documents trace batch MTF240611 from a sample email to a review checklist.",
      "QualiFlow AI turns pharmaceutical complaints into editable records. Reviewers can verify batch numbers, quantities and suggested risk levels against the source."
    ],
    "network": [
      "Networks",
      "Each strand represents traffic on a shared wireless channel.",
      "A shared channel",
      "View results",
      "Fine teal threads pass through a shared channel between two metal rings. The shape illustrates the research question.",
      "I simulated how wireless sensors share bandwidth. Cooperation improved fairness and reduced buffer use, while throughput fell by 5.6 packets per second."
    ],
    "community": [
      "Q&A",
      "A question and its answers form a single discussion.",
      "Questions and answers",
      "View demo",
      "Two offset speech forms represent a question and its replies."
    ],
    "portfolio": [
      "Santoryu",
      "Three strands form the visual signature of Santoryu.",
      "Santoryu in 3D",
      "Explore design",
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
      "Each panel represents one of the seven resumes I reviewed.",
      "Seven test resumes",
      "Compare skills",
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
