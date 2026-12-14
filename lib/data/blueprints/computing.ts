import { DepartmentGuide } from "./types";

export const computingGuides: Record<string, DepartmentGuide> = {
  "computer-science": {
    degreeTitle: "Bachelor of Science Degree in Computer Science",
    blueprintSource: "official-moe",
    totalCoreCourses: 16,
    totalCreditHours: "49 Credit Hours",
    overview:
      "The Ethiopian Ministry of Education National Exit Exam for the BSc in Computer Science evaluates whether graduating students have mastered both the theoretical foundations of computation and the practical engineering skills needed to design reliable software systems. Built around 16 core courses totaling 49 credit hours across six thematic areas, the blueprint balances software development, algorithmic problem-solving, networking, systems architecture, formal theory, and artificial intelligence.\n\nRather than rewarding rote memorization, the exam specification emphasizes understanding, application, analysis, and evaluation across real-world computing scenarios. More than half of the 100-item exam comes from System Development (27%) and Programming and Algorithms (25%), making hands-on fluency in coding, databases, web technologies, and data structures the decisive factor in passing.",
    themes: [
      {
        name: "System Development",
        weightPercent: 27,
        creditHours: "13 Credit Hours",
        courses: [
          "Software Engineering",
          "Web Programming",
          "Fundamentals of Database Systems",
          "Advanced Database Systems",
        ],
        focusSummary:
          "Covers end-to-end software analysis and UML use-case modeling, client-server web development, relational database design, query optimization, and distributed database recovery.",
      },
      {
        name: "Programming and Algorithms",
        weightPercent: 25,
        creditHours: "12 Credit Hours",
        courses: [
          "Computer Programming",
          "Object Oriented Programming",
          "Design and Analysis of Algorithms",
          "Data Structure and Algorithms",
        ],
        focusSummary:
          "Tests structured and object-oriented programming principles, core data structures (stacks, queues, linked lists, trees), sorting and searching, and asymptotic algorithm analysis.",
      },
      {
        name: "Computer Networking and Security",
        weightPercent: 18,
        creditHours: "9 Credit Hours",
        courses: [
          "Data Communication and Computer Networking",
          "Computer Security",
          "Network and System Administration",
        ],
        focusSummary:
          "Focuses on TCP/IP and OSI reference models, IP subnetting, program and database security controls, trusted operating systems, and server administration scripting.",
      },
      {
        name: "Computer Architecture and Operating Systems",
        weightPercent: 12,
        creditHours: "6 Credit Hours",
        courses: [
          "Operating System",
          "Computer Organization and Architecture",
        ],
        focusSummary:
          "Assesses CPU organization, I/O interfaces, process and thread management, CPU scheduling algorithms, deadlock conditions, memory management, and file systems.",
      },
      {
        name: "Compiler and Complexity",
        weightPercent: 12,
        creditHours: "6 Credit Hours",
        courses: [
          "Automata and Complexity Theory",
          "Compiler Design",
        ],
        focusSummary:
          "Examines formal languages, grammars, finite automata, P/NP/PSPACE complexity classes, lexical and syntax analysis, and syntax-directed translation.",
      },
      {
        name: "Intelligent Systems",
        weightPercent: 6,
        creditHours: "3 Credit Hours",
        courses: ["Introduction to Artificial Intelligence"],
        focusSummary:
          "Evaluates knowledge representation, reasoning, heuristic search strategies in games and problem solving, and foundational machine learning concepts.",
      },
    ],
    coreCompetencies: [
      "Apply core principles of computation, discrete structures, and algorithm analysis to evaluate correctness and running time.",
      "Design, code, debug, and maintain software solutions using structured, object-oriented, and web programming paradigms.",
      "Model, normalize, optimize, and secure relational and distributed database systems for organizational workloads.",
      "Configure IP-based networks, administer system services, and defend software and data assets against security vulnerabilities.",
      "Analyze how CPU architecture, memory hierarchies, process scheduling, and compilers interact to execute programs efficiently.",
      "Collaborate effectively in software teams while upholding professional, social, and ethical computing standards.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Prioritize System Development (27 items) and Programming & Algorithms (25 items) first—mastering these two themes alone covers 52% of the entire exam.",
      "Practice tracing code snippets, OOP inheritance/polymorphism outputs, and Big-O time complexity rather than only reading definitions, as over 60% of items test application and analysis.",
      "Drill IPv4 subnetting calculations, OSI/TCP-IP layer mappings, and OS CPU scheduling/deadlock scenarios—these are predictable, high-yield calculation questions in Networking (18%) and OS (12%).",
      "Do not skip Compiler & Complexity (12%): review finite automata conversions, context-free grammars, lexical vs. syntax analysis phases, and NP-completeness fundamentals for quick points.",
    ],
    faqs: [
      {
        question: "Which themes carry the highest weight in the Computer Science exit exam?",
        answer:
          "System Development is the heaviest theme at 27% (27 questions across Software Engineering, Web Programming, and Fundamentals & Advanced Database Systems), followed closely by Programming and Algorithms at 25% (25 questions). Together, these two themes make up 52% of the exam.",
      },
      {
        question: "How many courses and credit hours are covered in the Computer Science MoE blueprint?",
        answer:
          "The official MoE blueprint selects 16 core courses (listed as 15 entries in the credit summary table with Fundamentals and Advanced Database Systems paired as 6 credit hours) totaling 49 credit hours.",
      },
      {
        question: "Why does Web Programming have more questions than other individual courses?",
        answer:
          "Web Programming carries 4 credit hours—the highest single-course weight in the blueprint—giving it 9 out of the 100 test items, compared to 6–7 items for most 3-credit-hour courses.",
      },
      {
        question: "Are theoretical courses like Automata and Compiler Design heavily tested?",
        answer:
          "Yes. Compiler and Complexity accounts for 12% of the exam (6 questions from Automata and Complexity Theory and 6 from Compiler Design), matching the weight of Operating Systems and Computer Architecture combined.",
      },
    ],
  },

  "information-science": {
    degreeTitle: "Bachelor of Science Degree in Information Science",
    blueprintSource: "official-moe",
    totalCoreCourses: 12,
    totalCreditHours: "36 Credit Hours / 62 ECTS",
    overview:
      "The Ministry of Education National Exit Exam for the BSc in Information Science assesses graduates' readiness to organize, retrieve, automate, and manage information and knowledge resources across modern institutions. Spanning 12 core courses totaling 36 credit hours (62 ECTS) grouped into five themes, the blueprint bridges information organization with practical software development and networking.\n\nUnlike purely theoretical library programs, the Ethiopian MoE blueprint places its largest exam share on Programming (33%) alongside Knowledge Management (28%), while allocating 17% each to Foundation of Information Science and Data Management & Networking. Candidates need balanced strength in both coding fundamentals and cataloging, metadata, retrieval models, and library automation.",
    themes: [
      {
        name: "Programming",
        weightPercent: 33,
        creditHours: "12 Credit Hours",
        courses: [
          "Fundamentals of Programming I",
          "Fundamentals of Programming II",
          "Visual Basic Programming",
          "Internet Programming",
        ],
        focusSummary:
          "Evaluates problem decomposition, C++ syntax and basic data structures, visual GUI application development, and client-side web design using HTML, CSS, and JavaScript.",
      },
      {
        name: "Knowledge Management",
        weightPercent: 28,
        creditHours: "10 Credit Hours",
        courses: [
          "Knowledge Organization and Management",
          "Automation of Library and Information Systems",
          "Multimedia Systems",
        ],
        focusSummary:
          "Covers subject analysis, classification schemes, cataloging and metadata extraction, library automation modules and software, and multimedia color models and compression.",
      },
      {
        name: "Foundation of Information Science",
        weightPercent: 17,
        creditHours: "6 Credit Hours",
        courses: [
          "Introduction to Information Science",
          "Information Storage & Retrieval System",
        ],
        focusSummary:
          "Tests the information life cycle, information policy and society, indexing and document classification, Boolean/vector/probabilistic retrieval models, and search algorithms.",
      },
      {
        name: "Data Management and Networking",
        weightPercent: 17,
        creditHours: "6 Credit Hours",
        courses: [
          "Fundamentals of Database",
          "Data Communication and Networking",
        ],
        focusSummary:
          "Focuses on conceptual database modeling, DBMS design and administration, OSI/TCP-IP network layers, protocols, subnetting, and small-to-medium network setup.",
      },
      {
        name: "Scientific Studies and Communication",
        weightPercent: 5,
        creditHours: "2 Credit Hours",
        courses: ["Scholarly Communication"],
        focusSummary:
          "Assesses how scholarly literature is produced, disseminated, and evaluated across print and digital channels, including foundational bibliometric techniques.",
      },
    ],
    coreCompetencies: [
      "Organize, catalog, classify, and curate data, information, and organizational knowledge using standardized metadata schemes.",
      "Design and evaluate information storage and retrieval systems using Boolean, vector-space, and probabilistic models.",
      "Develop structured, visual, and web-based software applications to automate information workflows and digital resource centers.",
      "Model and implement relational databases and configure reliable computer networks for organizational information services.",
      "Plan, automate, and manage modern libraries, archives, multimedia repositories, and information resource centers.",
      "Apply bibliometric analysis, intellectual property standards, and ethical frameworks in scholarly communication and research.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Dedicate a third of your study schedule to the Programming theme (33%): review C++ control structures and arrays, Visual Basic/C# GUI controls, and HTML/CSS/JavaScript fundamentals.",
      "Focus heavily on Knowledge Organization and Management—at 4 credit hours (12 questions), it is the single highest-weighted course on the Information Science exit exam.",
      "Compare Boolean, vector-space, and probabilistic retrieval models alongside indexing and query operations to lock down the Foundation of Information Science theme (17%).",
      "Pair ER modeling and SQL fundamentals with OSI vs. TCP/IP layer distinctions and subnetting basics to efficiently capture the 17% Data Management and Networking share.",
    ],
    faqs: [
      {
        question: "What is the biggest theme on the Information Science national exit exam?",
        answer:
          "Programming carries the largest share at 33% (33 of 100 questions across four 3-credit-hour courses), followed by Knowledge Management at 28% (28 questions).",
      },
      {
        question: "Which single course has the most questions in the Information Science blueprint?",
        answer:
          "Knowledge Organization and Management (4 credit hours / 7 ECTS) accounts for 12 out of 100 exam items—the highest allocation of any individual course in the blueprint.",
      },
      {
        question: "How many core courses are tested in the Information Science exit exam?",
        answer:
          "The official MoE blueprint selects 12 core courses totaling 36 credit hours (62 ECTS) organized across five thematic areas.",
      },
      {
        question: "Does the Information Science exit exam include Scholarly Communication?",
        answer:
          "Yes. Scholarly Communication is the sole course in the Scientific Studies and Communication theme, contributing 5% (5 questions) focused on academic publishing, digital dissemination, and bibliometrics.",
      },
    ],
  },

  "information-systems": {
    degreeTitle: "Bachelor of Science Degree in Information Systems",
    blueprintSource: "official-moe",
    totalCoreCourses: 15,
    totalCreditHours: "46 Credit Hours",
    overview:
      "The Ministry of Education National Exit Exam for the BSc in Information Systems measures a graduate's ability to bridge business strategy with modern computing infrastructure. Covering 15 core courses totaling 46 credit hours across five themes, the blueprint spans software and web engineering, enterprise systems, database and retrieval management, intelligent systems, and information security.\n\nThe official specification allocates 120 proposed test items proportionally across the five themes, led by Information Systems Development and Management (26%) and Computer Programming and Web-Technology (22%). Candidates are evaluated across cognitive, affective, and psychomotor learning outcomes, requiring both technical fluency and organizational systems thinking.",
    themes: [
      {
        name: "Information Systems Development and Management",
        weightPercent: 26,
        creditHours: "12 Credit Hours",
        courses: [
          "Management of Information Systems and Services",
          "Information Systems Project Management",
          "Enterprise Systems",
          "System Analysis and Design",
        ],
        focusSummary:
          "Covers strategic MIS planning, IT project lifecycle management, ERP and enterprise-wide functional integration, and object-oriented UML systems analysis and design.",
      },
      {
        name: "Computer Programming and Web-Technology",
        weightPercent: 22,
        creditHours: "10 Credit Hours",
        courses: [
          "Basic Computer Programming",
          "Object Oriented Programming",
          "Internet Programming",
        ],
        focusSummary:
          "Tests C++ fundamentals (arrays, structures, pointers, file I/O), Java OOP principles (abstraction, encapsulation, inheritance, polymorphism), and dynamic PHP/MySQL web applications.",
      },
      {
        name: "Data and Information Management",
        weightPercent: 20,
        creditHours: "9 Credit Hours",
        courses: [
          "Database Systems",
          "Introduction to Information Storage and Retrieval",
          "Multimedia Information Systems",
        ],
        focusSummary:
          "Assesses ER modeling, normalization, query optimization and transactions, information retrieval models and evaluation metrics, and multimedia representation and compression.",
      },
      {
        name: "Intelligent Systems",
        weightPercent: 19,
        creditHours: "9 Credit Hours",
        courses: [
          "Fundamentals of Artificial Intelligence",
          "Knowledge Management",
          "Introduction to Machine Learning",
        ],
        focusSummary:
          "Examines intelligent agents, organizational knowledge creation and sharing systems, supervised/unsupervised machine learning algorithms, and model performance evaluation.",
      },
      {
        name: "Computer Network and Information Security",
        weightPercent: 13,
        creditHours: "6 Credit Hours",
        courses: [
          "Data Communication and Computer Networks",
          "Information System Security",
        ],
        focusSummary:
          "Focuses on network topologies, OSI/TCP-IP reference models, IP addressing and subnetting, troubleshooting, and analyzing contemporary information security risks and threats.",
      },
    ],
    coreCompetencies: [
      "Analyze business processes and design, implement, and test enterprise-grade information systems using UML and SDLC methodologies.",
      "Develop structured, object-oriented, and dynamic data-driven web applications to solve organizational information challenges.",
      "Design, normalize, optimize, and administer relational databases, information retrieval engines, and multimedia repositories.",
      "Plan, execute, and coordinate IS/IT projects, enterprise resource planning (ERP) deployments, and strategic MIS operations.",
      "Configure and troubleshoot computer networks while identifying, assessing, and mitigating information security threats.",
      "Apply artificial intelligence, machine learning, and knowledge management frameworks to support data-driven business decisions.",
    ],
    examFormat: {
      totalQuestions: 120,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Start with Information Systems Development and Management (26%)—master UML diagrams, SDLC phases, ERP integration concepts, and project planning tools like WBS and critical path.",
      "Give extra review time to Object Oriented Programming (4 credit hours, 8.8% share), the single highest-weighted course in the Information Systems blueprint.",
      "Connect database normalization (1NF–BCNF), ER-to-relational mapping, and transaction ACID properties with information retrieval evaluation metrics (precision/recall) to dominate the 20% Data Management theme.",
      "Do not underestimate Intelligent Systems (19%): review intelligent agent types, knowledge management lifecycles, and core machine learning classification/evaluation concepts.",
    ],
    faqs: [
      {
        question: "How many questions are proposed in the official Information Systems MoE blueprint?",
        answer:
          "The official BSc in Information Systems blueprint specifies 120 test items drawn from 15 core courses totaling 46 credit hours across five themes.",
      },
      {
        question: "Which theme carries the highest weight for Information Systems students?",
        answer:
          "Information Systems Development and Management has the largest share at 26% (12 credit hours), covering MIS, IS Project Management, Enterprise Systems, and System Analysis and Design.",
      },
      {
        question: "How does the Information Systems exam differ from Computer Science?",
        answer:
          "While both test programming, databases, and networking, Information Systems places much stronger emphasis on Enterprise Systems (ERP), MIS strategy, IS Project Management, Knowledge Management, and Machine Learning rather than Compilers or Computer Architecture.",
      },
      {
        question: "Which individual course has the largest credit-hour share in Information Systems?",
        answer:
          "Object Oriented Programming carries 4 credit hours (8.8% of the exam), whereas the other 14 selected courses each carry 3 credit hours.",
      },
    ],
  },

  "information-technology": {
    degreeTitle: "Bachelor of Science Degree in Information Technology",
    blueprintSource: "official-moe",
    totalCoreCourses: 15,
    totalCreditHours: "45 Credit Hours",
    overview:
      "The Ministry of Education National Exit Exam for the BSc in Information Technology tests a graduate's practical capacity to build, integrate, administer, and secure computing systems within user environments. Drawn from 15 core courses totaling 45 credit hours across five thematic areas, the blueprint reflects IT's hands-on focus on enterprise application development, mobile/web engineering, network administration, and technical support.\n\nThe official specification models 120 test items weighted proportionally by course credit hours, with System and Software Development (33.3%) and Networking and Information Security (24.4%) together representing nearly 58% of the examination. Candidates are assessed on both foundational theory and applied troubleshooting, configuration, and coding skills.",
    themes: [
      {
        name: "System and Software Development",
        weightPercent: 33.3,
        creditHours: "15 Credit Hours",
        courses: [
          "Object-Oriented Programming in Java",
          "Advanced Programming",
          "Event-Driven Programming",
          "System Analysis and Design",
          "IT Project Management",
        ],
        focusSummary:
          "Covers Java OOP, collections, exception handling, multithreading, GUI event-driven design, UML object-oriented analysis and design, and IT project quality and risk planning.",
      },
      {
        name: "Networking and Information Security",
        weightPercent: 24.4,
        creditHours: "11 Credit Hours",
        courses: [
          "Data Communications and Computer Networks",
          "System and Network Administration",
          "Network Device and Configuration",
          "Information Assurance and Security",
        ],
        focusSummary:
          "Tests OSI/TCP-IP layering, user/disk/backup administration, VLAN and router/switch configuration, and identifying security threats, vulnerabilities, and security policies.",
      },
      {
        name: "Mobile Application and Web Development",
        weightPercent: 20,
        creditHours: "9 Credit Hours",
        courses: [
          "Internet Programming I",
          "Internet Programming II",
          "Mobile Application Development",
        ],
        focusSummary:
          "Evaluates client-side HTML/CSS/JavaScript, server-side PHP/JSP/Servlets with database connectivity and e-commerce forms, and Android component lifecycles and event handling.",
      },
      {
        name: "Database System and Information Management",
        weightPercent: 13.3,
        creditHours: "6 Credit Hours",
        courses: [
          "Fundamentals of Database System",
          "Advanced Database System",
        ],
        focusSummary:
          "Focuses on database schema design, SQL queries, views and triggers, query processing and optimization, transaction management, failure recovery, and distributed databases.",
      },
      {
        name: "Computer Maintenance and Technical Support",
        weightPercent: 8.9,
        creditHours: "4 Credit Hours",
        courses: ["Computer Maintenance and Technical Support"],
        focusSummary:
          "Assesses hardware and software fault diagnosis, component identification, and systematic computer maintenance and repair procedures.",
      },
    ],
    coreCompetencies: [
      "Diagnose hardware and software failures and apply standard maintenance and repair procedures for computer systems.",
      "Design, code, debug, and document object-oriented, multithreaded, and event-driven applications in Java and visual environments.",
      "Model organizational requirements using UML and manage IT projects with structured quality and risk management plans.",
      "Build full-stack web applications and native Android mobile applications backed by relational and distributed databases.",
      "Configure routers, switches, and VLANs, administer network operating systems, and enforce backup and remote management policies.",
      "Identify information system threats and vulnerabilities and implement data security policies in line with professional ethics.",
    ],
    examFormat: {
      totalQuestions: 120,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Focus heavily on System and Software Development (33.3%, 40 of 120 items): practice Java exception handling, multithreading, event-driven GUI concepts, and UML diagrams.",
      "Master practical networking for the 24.4% Networking & Security theme—know OSI/TCP-IP protocols, VLAN setup, router/switch CLI concepts, and Linux/Windows system administration tasks.",
      "Review Android activity/component lifecycles and server-side web scripting (PHP, JSP, Servlets, database connections) to score well in Mobile & Web Development (20%).",
      "Do not overlook Computer Maintenance and Technical Support—at 4 credit hours (8.9%, ~10 items), it is the highest-credit single course and offers straightforward diagnostic questions.",
    ],
    faqs: [
      {
        question: "What are the highest-weighted themes in the Information Technology exit exam?",
        answer:
          "System and Software Development leads at 33.3% (15 credit hours / 40 of 120 items), followed by Networking and Information Security at 24.4% (11 credit hours / 29 items) and Mobile Application and Web Development at 20% (9 credit hours / 24 items).",
      },
      {
        question: "How many courses and credit hours are included in the IT exit exam blueprint?",
        answer:
          "The official MoE BSc in Information Technology blueprint covers 15 core courses totaling 45 credit hours across five thematic areas, with 120 test items specified in the blueprint table.",
      },
      {
        question: "Is Mobile Application Development tested on the IT exit exam?",
        answer:
          "Yes. Mobile Application Development is a 3-credit-hour core course under the Mobile Application and Web Development theme, specifically focusing on Android components, lifecycles, event handling, and Android Studio/SDK basics.",
      },
      {
        question: "Does the IT exit exam include hardware troubleshooting?",
        answer:
          "Yes. Computer Maintenance and Technical Support is a dedicated 4-credit-hour theme (8.9% of the exam) assessing hardware/software failure identification and standard repair procedures.",
      },
    ],
  },

  "software-engineering": {
    degreeTitle: "Bachelor of Science Degree in Software Engineering",
    blueprintSource: "official-moe",
    totalCoreCourses: 15,
    overview:
      "The Ministry of Education National Exit Exam for the BSc in Software Engineering evaluates whether graduates can engineer, verify, secure, and maintain industrial-standard software systems. Organized into six thematic areas spanning 15 core courses, the blueprint tests both deep programming competence and disciplined engineering practices across the software lifecycle.\n\nProblem Analysis and Programming stands out as the largest thematic block at 41.38% of the exam, anchored by foundational programming, data structures, and object-oriented development. The remaining themes evaluate software design and construction, project management and quality assurance, networking and software security, operating systems, and specialized software engineering topics.",
    themes: [
      {
        name: "Problem Analysis and Programming",
        weightPercent: 41.38,
        courses: [
          "Computer Programming",
          "Fundamentals of Data Structures and Algorithms",
          "Object-Oriented Programming",
        ],
        focusSummary:
          "Tests program structure, algorithmic problem solving, data storage and manipulation, object-oriented principles, and core application development.",
      },
      {
        name: "Networking and Software Security",
        courses: [
          "Computer Networking",
          "Software Security",
        ],
        focusSummary:
          "Covers network communication protocols, secure software coding practices, vulnerability analysis, and protecting software systems against security threats.",
      },
      {
        name: "Software Design and Construction",
        courses: [
          "Fundamentals of Software Engineering",
          "Software Architecture and Design",
        ],
        focusSummary:
          "Evaluates software process models, requirements engineering, architectural patterns, modular design principles, and maintainable code construction.",
      },
      {
        name: "Software Project Management and Quality Assurance",
        courses: [
          "Software Project Management",
          "Software Quality Assurance and Testing",
        ],
        focusSummary:
          "Focuses on software project planning and estimation, manual and automated test case design, verification and validation, and quality assurance standards.",
      },
      {
        name: "Operating Systems and Computer Organization",
        courses: [
          "Operating Systems and Systems Programming",
        ],
        focusSummary:
          "Assesses how hardware architecture, memory, concurrency, and operating system services support low-level and high-performance software execution.",
      },
      {
        name: "Miscellaneous Software Engineering Topics",
        courses: [
          "Selected Core Software Engineering Electives (2 Blueprint Courses)",
        ],
        focusSummary:
          "Covers complementary advanced engineering topics integrating database, web, and emerging software technologies into end-user environments.",
      },
    ],
    coreCompetencies: [
      "Select and justify appropriate software process models, tools, and engineering methods for diverse application domains.",
      "Design, implement, and maintain industrial-grade software systems using sound algorithmic, object-oriented, and architectural principles.",
      "Create comprehensive test cases and perform manual and automated software testing to enforce high software quality.",
      "Build full-stack web and database-backed software applications that integrate cleanly into end-user environments.",
      "Develop realistic software project plans, manage schedules and risks, and apply software security best practices.",
      "Communicate technical tradeoffs clearly and collaborate effectively within multidisciplinary software engineering teams.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Prioritize Problem Analysis and Programming (41.38% of the exam): master data structures, algorithm complexity, file I/O, and object-oriented design patterns thoroughly.",
      "Review software process models (Waterfall, Agile, Spiral, Incremental) and architectural design patterns so you can justify the best model for scenario-based exam questions.",
      "Practice software testing concepts—black-box vs. white-box testing, boundary value analysis, equivalence partitioning, and unit/integration/system testing levels.",
      "Strengthen your grasp of database design, client/server web scripting, and secure coding practices, as these appear across both core and applied software engineering competencies.",
    ],
    faqs: [
      {
        question: "What is the largest thematic area in the Software Engineering exit exam?",
        answer:
          "Problem Analysis and Programming is by far the largest theme, accounting for 41.38% of the total exam weight in the official MoE blueprint.",
      },
      {
        question: "How many themes and courses are in the Software Engineering MoE blueprint?",
        answer:
          "The official BSc in Software Engineering blueprint organizes 15 core courses into six thematic areas: Problem Analysis and Programming, Networking and Software Security, Software Design and Construction, Project Management and Quality Assurance, Operating Systems and Computer Organization, and Miscellaneous.",
      },
      {
        question: "How does Software Engineering differ from Computer Science on the exit exam?",
        answer:
          "Software Engineering places heavier emphasis on software lifecycle models, architecture and construction, software testing and quality assurance, and project management, whereas Computer Science allocates dedicated themes to Automata/Complexity and Compiler Design.",
      },
      {
        question: "What practical skills should Software Engineering students emphasize while revising?",
        answer:
          "Focus on selecting appropriate SDLC models, tracing data structures and OOP code, designing manual and automated test cases, applying quality assurance metrics, and integrating databases with web applications.",
      },
    ],
  },
};
