import type { DepartmentGuide } from "./types";

export const engineeringGuides: Record<string, DepartmentGuide> = {
  "chemical-engineering": {
    degreeTitle: "Bachelor of Science (B.Sc.) in Chemical Engineering",
    blueprintSource: "official-moe",
    totalCoreCourses: 17,
    totalCreditHours: "51 Credit Hours (91 ECTS)",
    overview:
      "The Ethiopian Ministry of Education exit exam for Chemical Engineering evaluates whether graduating engineers can translate chemistry, physics, and mathematics into safe, economical industrial processes. Anchored in the harmonized 17-course national curriculum, the blueprint balances foundational conservation laws and thermodynamics with reactor design, separation operations, process control, and plant economics.\n\nRather than testing isolated memorization, exam items emphasize interpreting process flowsheets, sizing core equipment, diagnosing unit-operation bottlenecks, and making sound engineering decisions across chemical, biochemical, and manufacturing sectors.",
    themes: [
      {
        name: "Chemical Engineering Basics",
        weightPercent: 35,
        creditHours: "18 Cr. Hrs (31 ECTS)",
        courses: [
          "Introduction to Chemical Engineering",
          "Chemical Engineering Thermodynamics I",
          "Chemical Engineering Thermodynamics II",
          "Mechanical Unit Operations",
          "Fluid Mechanics for Chemical Engineers",
          "Fluid Machines in Chemical Engineering",
        ],
        focusSummary:
          "Material and energy balances, phase and chemical reaction equilibria, fluid statics and pipe-flow losses, pumps and compressors, and particulate operations such as size reduction, filtration, and settling.",
      },
      {
        name: "Reaction Engineering and Biochemical Engineering",
        weightPercent: 18,
        creditHours: "9 Cr. Hrs (16 ECTS)",
        courses: [
          "Reaction Engineering I (Kinetics)",
          "Reaction Engineering II (Reactor Design)",
          "Introduction to Biochemical Engineering",
        ],
        focusSummary:
          "Rate laws, heterogeneous catalysis, isothermal and non-isothermal sizing of batch, CSTR, and PFR reactors, enzyme kinetics, and microbial fermentation processes.",
      },
      {
        name: "Transport Phenomena and Separation Processes",
        weightPercent: 18,
        creditHours: "9 Cr. Hrs (16 ECTS)",
        courses: [
          "Thermal Unit Operations",
          "Heat and Mass Transfer",
          "Mass Transfer Unit Operation",
        ],
        focusSummary:
          "Conduction, convection, and radiation heat transfer, heat exchanger design, evaporation, molecular diffusion, distillation, gas absorption, extraction, and drying.",
      },
      {
        name: "Process Industries and Control",
        weightPercent: 17,
        creditHours: "9 Cr. Hrs (16 ECTS)",
        courses: [
          "Process Industry I",
          "Process Industry II",
          "Process Dynamics and Control",
        ],
        focusSummary:
          "Inorganic and organic industrial synthesis routes relevant to Ethiopian industry (cement, sugar, fertilizers, leather, textiles), dynamic process modeling, Laplace transforms, and feedback PID control stability.",
      },
      {
        name: "Chemical Engineering Design",
        weightPercent: 12,
        creditHours: "6 Cr. Hrs (12 ECTS)",
        courses: [
          "Chemical Engineering Apparatus Design",
          "Plant Design and Engineering Economics",
        ],
        focusSummary:
          "Mechanical design of pressure vessels and storage tanks, plant layout and site selection, capital and operating cost estimation, profitability metrics, and industrial safety.",
      },
    ],
    coreCompetencies: [
      "Formulate and solve steady-state and transient material and energy balances across multi-unit chemical processes.",
      "Apply thermodynamic laws and phase-equilibrium models to predict fluid behavior and separation feasibility.",
      "Size ideal and non-ideal chemical reactors and bioreactors using kinetic and thermal data.",
      "Design and troubleshoot heat-transfer and mass-transfer separation equipment including heat exchangers and distillation columns.",
      "Analyze process dynamics, select instrumentation, and tune feedback control loops for safe, stable plant operation.",
      "Evaluate technical and economic feasibility of industrial chemical plants while adhering to safety and environmental standards.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Prioritize Chemical Engineering Basics first—at 35% of the exam, mastering material/energy balances, thermodynamics, and fluid mechanics builds the foundation for every other theme.",
      "Keep a single-page formula sheet of dimensionless numbers (Re, Pr, Nu, Sc, Sh) and reactor design equations (Batch, CSTR, PFR) so you can quickly distinguish regimes under exam time pressure.",
      "Practice interpreting McCabe-Thiele distillation diagrams, pump curves, and PID step-response plots; conceptual graphical questions appear frequently.",
      "Review Ethiopian industrial process flowsheets (such as cement, sugar, caustic soda, and fertilizer production) alongside economic indicators like NPV, IRR, and payback period.",
    ],
    faqs: [
      {
        question: "Which theme carries the highest weight in the Chemical Engineering exit exam?",
        answer:
          "Chemical Engineering Basics carries the largest share at 35% (roughly 35 questions), covering mass/energy balances, Thermodynamics I & II, Fluid Mechanics, Fluid Machines, and Mechanical Unit Operations.",
      },
      {
        question: "Are biochemical engineering topics mandatory even if I focused on traditional process engineering?",
        answer:
          "Yes. Introduction to Biochemical Engineering accounts for about 6% of the exam under the Reaction Engineering and Biochemical Engineering theme, focusing on enzyme kinetics, cell growth, and bioreactor basics.",
      },
      {
        question: "Do I need to memorize complex chemical plant flow diagrams for Process Industry I & II?",
        answer:
          "Focus on key raw materials, main chemical reactions, operating conditions, catalysts, and environmental controls for major inorganic and organic industries rather than memorizing minor piping details.",
      },
      {
        question: "How heavily are calculations tested compared to conceptual questions?",
        answer:
          "Expect a blend of conceptual diagnostics and short, calculator-friendly calculations—especially in stoichiometry, Carnot/Rankine efficiency, Bernoulli head loss, LMTD heat transfer, and reactor conversion.",
      },
    ],
  },

  "civil-engineering": {
    degreeTitle: "Bachelor of Science (B.Sc.) in Civil Engineering",
    blueprintSource: "official-moe",
    totalCoreCourses: 17,
    overview:
      "The national exit examination for Civil Engineering assesses a graduate's readiness to plan, analyze, design, and supervise safe infrastructure across Ethiopia. Following the Ministry of Education blueprint, the exam spans 17 core courses organized into five pillars: construction materials and management, structural analysis and design, geotechnical engineering, road and transport engineering, and hydraulic engineering.\n\nRoughly 90% of the blueprint emphasizes applied technical knowledge—such as Ethiopian Building Code Standards (ES EN), soil bearing capacity, geometric highway alignment, and hydraulic structures—paired with 10% focused on professional ethics, safety, and responsible engineering judgment.",
    themes: [
      {
        name: "Construction Materials, Building Construction, and Construction Management",
        courses: [
          "Construction Materials",
          "Building Construction",
          "Contract, Specification & Quantity Surveying",
          "Construction Management",
        ],
        focusSummary:
          "Properties and testing of concrete, steel, timber, and masonry; building components and working drawings; take-off sheets, bills of quantities, tendering, CPM/PERT scheduling, and contract administration.",
      },
      {
        name: "Structural Analysis and Design",
        courses: [
          "Reinforced Concrete Structures I",
          "Reinforced Concrete Structures II",
          "Steel and Timber Structures",
          "Bridge Design",
          "Structural Design",
        ],
        focusSummary:
          "Limit-state design of RC beams, slabs, columns, and shear walls; steel tension, compression, flexural members, and bolted/welded connections; bridge load models and superstructure design under Ethiopian standards.",
      },
      {
        name: "Geotechnical Engineering",
        courses: [
          "Soil Mechanics I",
          "Soil Mechanics II",
          "Foundation Engineering I",
          "Foundation Engineering II",
        ],
        focusSummary:
          "Index properties, soil classification, permeability and seepage, consolidation settlement, shear strength (Mohr-Coulomb), lateral earth pressure, retaining walls, and shallow and deep foundation design.",
      },
      {
        name: "Road and Transport Engineering",
        courses: [
          "Transport Engineering",
          "Highway Engineering I",
          "Highway Engineering II",
        ],
        focusSummary:
          "Traffic flow fundamentals, level of service, intersection control, horizontal and vertical highway geometric alignment, sight distances, asphalt/concrete pavement materials, and flexible/rigid pavement design.",
      },
      {
        name: "Hydraulic Engineering",
        courses: [
          "Hydraulic Structures I",
        ],
        focusSummary:
          "Analysis and design of diversion headworks, dams, spillways, energy dissipators, canal regulators, and basic hydropower conveyance components.",
      },
    ],
    coreCompetencies: [
      "Specify and evaluate construction materials and interpret architectural and structural working drawings.",
      "Prepare bills of quantities, administer construction contracts, and schedule projects using network analysis.",
      "Analyze and design reinforced concrete, steel, timber, and bridge structures in compliance with Ethiopian (ES EN) and international codes.",
      "Characterize soil behavior, compute consolidation and shear strength, and design safe shallow and deep foundations.",
      "Conduct traffic studies and design safe, durable highway alignments and pavement structures.",
      "Plan and evaluate hydraulic structures for water conveyance, storage, and flood protection.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Master the limit-state design rules and partial safety factors in ES EN 1992 (concrete) and ES EN 1993 (steel), as structural design is the largest course cluster.",
      "Drill geotechnical phase-relationship formulas, Terzaghi bearing capacity factors, and Rankine/Coulomb earth pressure equations until you can solve them without hesitation.",
      "Practice sight distance (SSD/OSD), superelevation, and vertical curve length calculations from Highway Engineering—these are classic high-yield numerical items.",
      "Do not overlook Contract, Specification & Quantity Surveying and Construction Management; they offer quick, reliable points on procurement types, float calculations, and standard measurement rules.",
    ],
    faqs: [
      {
        question: "Which structural design codes are referenced in the Ethiopian Civil Engineering exit exam?",
        answer:
          "Questions primarily align with the Ethiopian Building Code Standards (ES EN / Eurocode-based standards) used across Ethiopian universities, particularly ES EN 1990, 1991, 1992 (RC), and 1993 (Steel).",
      },
      {
        question: "How does the blueprint divide items between knowledge, skill, and attitude?",
        answer:
          "According to the MoE Civil Engineering blueprint, 90% of exam items assess technical knowledge and analytical problem-solving, while 10% assess professional attitude, ethics, and safety awareness.",
      },
      {
        question: "Are Fluid Mechanics and Hydrology tested separately in Civil Engineering?",
        answer:
          "The 17 selected core courses focus directly on Hydraulic Structures I under the Hydraulic Engineering theme, though foundational open-channel and hydrostatic concepts are assumed when solving dam and spillway problems.",
      },
      {
        question: "What kind of Bridge Design questions should I expect?",
        answer:
          "Focus on bridge typology selection, standard live-load models, load distribution on decks, bearing and abutment functions, and scour protection rather than lengthy finite-element calculations.",
      },
    ],
  },

  "construction-technology-and-management": {
    degreeTitle: "Bachelor of Science (B.Sc.) in Construction Technology and Management",
    blueprintSource: "official-moe",
    totalCoreCourses: 16,
    totalCreditHours: "58 Credit Hours",
    overview:
      "The Construction Technology and Management (CoTM) national exit exam evaluates your ability to bridge civil engineering fundamentals with on-site construction execution and project delivery. Built from 16 core courses totaling 58 credit hours, the MoE blueprint places its heaviest emphasis (34.5%) on planning, cost estimating, and project control, backed by equal 25.8% shares in Construction Engineering and Construction Technology.\n\nGraduates are tested on real-world construction competencies: preparing accurate quantities and cost estimates, scheduling labor and equipment, interpreting modern BIM workflows, supervising site quality, enforcing occupational safety, and administering FIDIC and PPA construction contracts.",
    themes: [
      {
        name: "Construction Planning, Estimating, and Controlling",
        weightPercent: 34.5,
        creditHours: "20 Cr. Hrs",
        courses: [
          "Construction Specifications and Quantity Surveying",
          "Financial Management in Construction",
          "Construction Equipment and Plant Management",
          "Cost Engineering",
          "Construction Planning and Scheduling",
          "Construction Performance and Resource Optimization",
        ],
        focusSummary:
          "Standard methods of measurement, take-off and BOQ preparation, rate analysis, CPM/PERT scheduling, earned value management (EVM), equipment productivity and owning/operating costs, cash-flow forecasting, and resource leveling.",
      },
      {
        name: "Construction Engineering",
        weightPercent: 25.8,
        creditHours: "15 Cr. Hrs",
        courses: [
          "Design of Reinforced Concrete Structures",
          "Design and Construction of Water Works",
          "Highway Engineering I & II",
          "Foundation Engineering",
        ],
        focusSummary:
          "Behavior and detailing of reinforced concrete elements, earthwork and highway geometric/pavement construction, shallow and deep foundation execution, and water supply/hydraulic works construction.",
      },
      {
        name: "Construction Technology",
        weightPercent: 25.8,
        creditHours: "15 Cr. Hrs",
        courses: [
          "Construction Materials I & II",
          "Building Construction I & II",
          "Modern Construction Technology and BIM",
        ],
        focusSummary:
          "Concrete mix design and material testing, substructure and superstructure construction methods, formwork and scaffolding systems, prefabrication, and Building Information Modeling (BIM) coordination.",
      },
      {
        name: "Construction Supervision and Contract Administration",
        weightPercent: 13.7,
        creditHours: "8 Cr. Hrs",
        courses: [
          "Health and Safety Management in Construction",
          "Construction Procurement and Contract Management",
          "Construction Site Supervision",
        ],
        focusSummary:
          "Ethiopian Public Procurement Agency (PPA) and FIDIC contract conditions, tendering procedures, claims and dispute resolution, site quality assurance, and occupational health and safety (OHS) compliance.",
      },
    ],
    coreCompetencies: [
      "Prepare technical specifications, take-off sheets, bills of quantities, and detailed unit-rate cost estimates.",
      "Develop baseline project schedules, identify critical paths, optimize resources, and monitor cost/schedule variance using Earned Value Management.",
      "Select and manage construction materials, building assemblies, heavy equipment, and BIM-enabled construction workflows.",
      "Apply reinforced concrete, foundation, highway, and water-works engineering principles during field execution.",
      "Administer procurement processes, evaluate bids, manage contract variations and claims, and resolve disputes ethically.",
      "Supervise construction sites to enforce structural quality standards and occupational health and safety regulations.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Dedicate roughly one-third of your revision time to Theme 3 (Planning, Estimating, and Controlling)—Quantity Surveying and Planning/Scheduling alone contribute 14 of the 100 items.",
      "Practice Earned Value Management (CPI, SPI, EAC, CV, SV) and CPM forward/backward pass problems until you can solve a network diagram in under two minutes.",
      "Compare Ethiopian PPA standard bidding documents with FIDIC Red/Yellow Book clauses, especially regarding liquidated damages, variation orders, interim payment certificates, and retention money.",
      "Review concrete technology (water-cement ratio, slump test, curing) and highway construction layers (subgrade, subbase, base course, wearing course), as Construction Materials, Building Construction, and Highway Engineering each carry 10 items.",
    ],
    faqs: [
      {
        question: "How is the CoTM exit exam different from the Civil Engineering exit exam?",
        answer:
          "While both cover core materials, RC structures, foundations, and highways, CoTM allocates nearly half of its items (48.2%) to project planning, cost engineering, quantity surveying, equipment management, BIM, site supervision, and contract administration.",
      },
      {
        question: "Which individual courses carry the most questions in the CoTM blueprint?",
        answer:
          "Highway Engineering I & II, Construction Materials I & II, and Building Construction I & II each contribute 10 items, followed by Quantity Surveying (7 items) and Planning & Scheduling (7 items).",
      },
      {
        question: "Are Modern Construction Technology and BIM actually tested on the exam?",
        answer:
          "Yes. Modern Construction Technology and BIM is allocated 5 items in the official blueprint, covering BIM dimensions (3D–7D), clash detection, industrialized/prefabricated building systems, and lean construction concepts.",
      },
      {
        question: "What contract frameworks should I study for Procurement and Contract Management?",
        answer:
          "Focus on Ethiopian Public Procurement Agency (PPA) procedures, delivery systems (DBB, DB, CM, BOT), contract pricing types (lump-sum, unit-rate, cost-plus), and standard FIDIC conditions of contract.",
      },
    ],
  },

  "electrical-and-computer-engineering": {
    degreeTitle: "Bachelor of Science (B.Sc.) in Electrical and Computer Engineering",
    blueprintSource: "official-moe",
    totalCoreCourses: 12,
    totalCreditHours: "60 ECTS (30 ECTS Common Core + 30 ECTS Stream)",
    overview:
      "Because Electrical and Computer Engineering (ECE) spans five distinct specialization tracks across Ethiopian universities, the Ministry of Education exit exam uses a two-part structure. Every candidate is assessed on 6 common core courses (50% of the exam) that verify universal mastery of circuits, electronics, programming, digital logic, signals, and network analysis.\n\nThe remaining 50% tests 6 courses from the student's chosen specialization stream—Computer Engineering, Electronic Communication, Electronics, Industrial Control, or Electrical Power Engineering. Questions prioritize long-term analytical thinking and transferable design skills over rote formula recall.",
    themes: [
      {
        name: "Common Core Electrical and Computer Engineering",
        weightPercent: 50,
        creditHours: "30 ECTS",
        courses: [
          "Fundamentals of Electrical Engineering (Circuits)",
          "Computer Programming (Introduction to Computing)",
          "Applied Electronics I (Electronic Circuits I)",
          "Signals and System Analysis",
          "Digital Logic Design",
          "Network Analysis and Synthesis",
        ],
        focusSummary:
          "DC/AC circuit theorems, transient and steady-state network response, semiconductor diodes and BJT/FET amplifiers, Boolean algebra and sequential logic, Fourier/Laplace signal analysis, and structured programming fundamentals.",
      },
      {
        name: "Computer Engineering Stream",
        creditHours: "30 ECTS (50% stream track)",
        courses: [
          "Object-Oriented Programming",
          "Computer Architecture and Organization",
          "Microcomputers and Interfacing",
          "Data Communication and Computer Networks",
          "Embedded Systems",
          "Data Structures",
        ],
        focusSummary:
          "OOP principles, CPU datapath/pipelining and memory hierarchy, microcontroller peripherals and assembly interfacing, TCP/IP networking layers, real-time embedded design, and core data structures and algorithms.",
      },
      {
        name: "Electronic Communication Engineering Stream",
        creditHours: "30 ECTS (50% stream track)",
        courses: [
          "Introduction to Communication Systems",
          "Communication Systems (Digital Communication)",
          "Data Communication and Computer Networks",
          "Microwave Devices and Systems",
          "Antennas and Radio Wave Propagation",
          "Wireless and Mobile Communication",
        ],
        focusSummary:
          "Analog and digital modulation schemes, noise and channel capacity, waveguides and microwave components, antenna radiation patterns and link budgets, and cellular/wireless network architectures.",
      },
      {
        name: "Electronics Engineering Stream",
        creditHours: "30 ECTS (50% stream track)",
        courses: [
          "Computer Architecture and Organization",
          "Principles of Electronic Design",
          "Microelectronic Devices and Circuits",
          "Microcomputers and Interfacing",
          "VLSI Design",
          "Analog System Design",
        ],
        focusSummary:
          "CMOS fabrication and VLSI layout, op-amp and analog integrated circuit design, high-frequency transistor models, digital-analog interfacing, and system-level electronic product design.",
      },
      {
        name: "Industrial Control Engineering Stream",
        creditHours: "30 ECTS (50% stream track)",
        courses: [
          "Introduction to Control Engineering",
          "Electrical Measurement and Instrumentation",
          "Electrical Machines",
          "Modern Control Systems",
          "Electrical Installation",
          "Power Electronics and Drives",
        ],
        focusSummary:
          "Transfer functions, Routh-Hurwitz and root-locus stability, state-space controllability/observability, sensors and signal conditioning, AC/DC machines, power converters, and industrial wiring standards.",
      },
      {
        name: "Electrical Power Engineering Stream",
        creditHours: "30 ECTS (50% stream track)",
        courses: [
          "Introduction to Power Systems",
          "Electrical Machines",
          "Power Electronics",
          "Electrical Installation",
          "Energy Conversion and Rural Electrification",
          "Power System Protection and Control",
        ],
        focusSummary:
          "Per-unit system modeling, load flow and fault analysis, transformers and synchronous/induction machines, power semiconductor converters, protective relaying, and renewable/rural electrification systems.",
      },
    ],
    coreCompetencies: [
      "Analyze linear DC, AC, and transient electrical networks using nodal, mesh, Thevenin/Norton, and Laplace-domain methods.",
      "Design and evaluate analog semiconductor circuits and combinational/sequential digital logic systems.",
      "Model continuous- and discrete-time signals and linear time-invariant (LTI) systems in time and frequency domains.",
      "Write structured, bug-free programs to solve engineering computation and hardware-interfacing problems.",
      "Design, analyze, and troubleshoot specialized systems in computing, telecommunications, microelectronics, industrial automation, or electric power.",
      "Apply safety standards, engineering economics, and professional ethics when commissioning electrical and electronic installations.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Lock in the 50% Common Core first—Circuits (18% of core) and Applied Electronics I (18% of core) carry the highest share among the six shared courses.",
      "Practice quick Laplace transform pairs, Bode plot asymptotes, and Karnaugh-map simplifications; these show up repeatedly across both core and stream sections.",
      "Tailor the second half of your study schedule strictly to your registered specialization stream (e.g., Power, Control, Computer, Communication, or Electronics) rather than spreading across streams you will not be examined on.",
      "Work through circuit and logic tracing problems by hand without a simulator—exit exam items often ask for node voltages, transistor operating regions, or output bit sequences from compact schematics.",
    ],
    faqs: [
      {
        question: "Do all ECE students take the exact same exit exam paper?",
        answer:
          "Every ECE candidate takes the same 50% Common Core section (6 courses), while the remaining 50% (6 courses) corresponds to their specific specialization stream or dedicated degree track (such as Power & Control or Electronics & Communication).",
      },
      {
        question: "Which common core courses carry the most weight?",
        answer:
          "Within the 50% common core, Fundamentals of Electrical Engineering (Circuits) and Applied Electronics I each represent 18% of the core, while Computer Programming, Signals & Systems, Digital Logic Design, and Network Analysis each represent 16%.",
      },
      {
        question: "I am studying Electrical Power and Control Engineering (e.g., at ASTU/AASTU)—which courses apply to me?",
        answer:
          "The MoE blueprint explicitly covers combined Electrical Power and Control tracks using Introduction to Electrical Machines, Introduction to Power Systems, Power System Analysis, Introduction to Control Engineering, Modern Control Systems, and Intelligent Controllers alongside the 6 common core courses.",
      },
      {
        question: "How much programming is tested for non-Computer Engineering streams?",
        answer:
          "All ECE students are tested on Computer Programming (Introduction to Computing) as part of the common core (about 8 questions), covering control flow, functions, arrays, pointers, and basic algorithm tracing.",
      },
    ],
  },

  "mechanical-engineering": {
    degreeTitle: "Bachelor of Science (B.Sc.) in Mechanical Engineering",
    blueprintSource: "official-moe",
    totalCoreCourses: 15,
    totalCreditHours: "61 Credit Hours (102 ECTS)",
    overview:
      "The revised Ministry of Education exit exam blueprint for Mechanical Engineering covers 15 core courses (61 credit hours) grouped into six thematic areas. The exam evaluates a graduate's ability to analyze forces, thermal-fluid systems, machine elements, energy conversion machinery, mechatronic controls, and manufacturing operations.\n\nThermo-Fluid Systems (26%), Mechanics and Materials (20%), Machinery Design (20%), and Manufacturing & Industrial Management (19%) together account for 85% of all questions, reflecting the hands-on analytical and industrial competencies Ethiopian mechanical engineers need in energy, transport, and production sectors.",
    themes: [
      {
        name: "Engineering Thermo-Fluid Systems",
        weightPercent: 26,
        creditHours: "16 Cr. Hrs (27 ECTS)",
        courses: [
          "Engineering Thermodynamics I & II",
          "Fluid Mechanics",
          "Heat Transfer",
          "Refrigeration and Air Conditioning",
        ],
        focusSummary:
          "First and second laws of thermodynamics, vapor/gas power cycles, laminar and turbulent pipe flow, head losses, conduction/convection/radiation heat transfer, psychrometrics, and vapor-compression refrigeration.",
      },
      {
        name: "Engineering Mechanics and Materials",
        weightPercent: 20,
        creditHours: "12 Cr. Hrs (20 ECTS)",
        courses: [
          "Engineering Mechanics",
          "Engineering Materials",
          "Strength of Materials I & II",
        ],
        focusSummary:
          "Statics, dynamics, stress-strain behavior under axial, torsional, bending, and combined loading, Mohr's circle, column buckling, crystal structures, iron-carbon phase diagrams, and heat treatment of alloys.",
      },
      {
        name: "Machinery Design and Mechanisms",
        weightPercent: 20,
        creditHours: "12 Cr. Hrs (20 ECTS)",
        courses: [
          "Mechanism of Machinery",
          "Machine Elements I & II",
          "Materials Handling Equipment",
        ],
        focusSummary:
          "Kinematics of linkages, cams, and gear trains; static and fatigue failure theories; design of shafts, fasteners, springs, bearings, clutches, and brakes; and selection of cranes, conveyors, and hoists.",
      },
      {
        name: "Manufacturing, Maintenance, and Industrial Management",
        weightPercent: 19,
        creditHours: "12 Cr. Hrs (20 ECTS)",
        courses: [
          "Manufacturing Engineering I & II",
          "Maintenance of Machinery",
          "Industrial Management and Engineering Economy",
        ],
        focusSummary:
          "Casting, metal forming, machining, welding, and metrology; preventive, predictive, and reliability-centered maintenance; production planning, quality control, and time-value-of-money economic analysis.",
      },
      {
        name: "Energy Conversion Machines",
        weightPercent: 10,
        creditHours: "6 Cr. Hrs (10 ECTS)",
        courses: [
          "Internal Combustion Engines and Reciprocating Machines",
          "Turbomachinery",
        ],
        focusSummary:
          "Spark-ignition and compression-ignition engine cycles, combustion efficiency, reciprocating compressors, velocity triangles, and performance of centrifugal pumps, turbines, and blowers.",
      },
      {
        name: "Control Engineering",
        weightPercent: 5,
        creditHours: "3 Cr. Hrs (5 ECTS)",
        courses: [
          "Introduction to Mechatronics",
        ],
        focusSummary:
          "Sensors, actuators, signal conditioning, PLC basics, and closed-loop electromechanical system modeling.",
      },
    ],
    coreCompetencies: [
      "Perform stress, deflection, and fatigue failure analyses on mechanical components under combined loading.",
      "Analyze thermodynamic cycles, fluid flow networks, heat exchangers, and HVAC/refrigeration systems.",
      "Design machine elements, power transmission systems, mechanisms, and industrial material-handling equipment.",
      "Evaluate performance and operating characteristics of internal combustion engines, pumps, and turbines.",
      "Select appropriate manufacturing processes, engineering alloys, and heat treatments for industrial parts.",
      "Plan machinery maintenance strategies and apply engineering economics to manage industrial operations.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Focus heavily on the four powerhouse courses that each carry 10 items: Engineering Thermodynamics (I & II), Strength of Materials (I & II), Machine Elements (I & II), and Manufacturing Engineering (I & II).",
      "Memorize key failure theories (Maximum Shear Stress/Tresca, Distortion Energy/von Mises, Goodman/Soderberg fatigue criteria) and know when to apply them to ductile versus brittle materials.",
      "Practice reading T-s, P-v, and psychrometric charts alongside Fe-C phase diagrams—visual interpretation questions are fast wins when you know the regions and critical temperatures.",
      "Don't neglect the smaller 5-item courses (Mechatronics, Turbomachinery, IC Engines, Maintenance, Engineering Economy); they test straightforward core concepts that can easily push your score well above passing.",
    ],
    faqs: [
      {
        question: "Which thematic area has the highest share in the Mechanical Engineering exit exam?",
        answer:
          "Engineering Thermo-Fluid Systems leads with 26% of the exam (26 items), combining Thermodynamics I & II, Fluid Mechanics, Heat Transfer, and Refrigeration & Air Conditioning.",
      },
      {
        question: "Are CAD drawing tasks or hands-on workshop skills tested in the exam?",
        answer:
          "The national exit exam is a computer-based multiple-choice test, so CAD and manufacturing are assessed through engineering drawing interpretation, tolerance/fit questions, process selection, and machining calculations.",
      },
      {
        question: "How much weight does Mechatronics / Control Engineering carry?",
        answer:
          "Control Engineering (Introduction to Mechatronics) carries 5% (5 items), focusing on sensors, actuators, microcontroller/PLC fundamentals, and basic feedback system behavior.",
      },
      {
        question: "What Engineering Economy formulas should I review?",
        answer:
          "Review present worth, annual worth, rate of return, depreciation methods (straight-line, declining balance), and break-even analysis under the Industrial Management and Engineering Economy course.",
      },
    ],
  },

  "water-resource-and-irrigation-engineering": {
    degreeTitle: "Bachelor of Science (B.Sc.) in Water Resource and Irrigation Engineering",
    blueprintSource: "official-moe",
    overview:
      "The national exit exam blueprint for Water Resource and Irrigation Engineering evaluates graduates on their capacity to assess, develop, and sustainably manage surface and groundwater systems for agriculture, hydropower, flood mitigation, and community supply. Organized across six thematic domains—Hydrology, Hydraulics, Hydraulic Structures, Irrigation and Drainage, Water Resources Management, and Environmental Engineering—the exam mirrors Ethiopia's water-sector priorities.\n\nCandidates are tested on practical hydraulic and agricultural engineering judgment, from estimating catchment runoff and designing gravity dams or diversion headworks to calculating crop water requirements and evaluating sprinkler, drip, and surface irrigation efficiency.",
    themes: [
      {
        name: "Hydrology",
        courses: [
          "Engineering Hydrology",
          "Surface Water Hydrology",
          "Groundwater Hydrology",
          "Flood Frequency and Watershed Analysis",
        ],
        focusSummary:
          "Hydrologic cycle components, precipitation and evapotranspiration estimation, unit hydrographs, flood routing, aquifer properties (porosity, transmissivity, storage coefficient), and well hydraulics.",
      },
      {
        name: "Hydraulics",
        courses: [
          "Fluid Mechanics",
          "Open Channel Hydraulics",
          "Pipe Network Hydraulics",
          "Sediment Transport and River Engineering",
        ],
        focusSummary:
          "Energy and hydraulic grade lines, head losses in pipes, uniform and gradually varied open-channel flow (Manning's equation, specific energy, hydraulic jump), bed forms, and river training principles.",
      },
      {
        name: "Hydraulic Structures",
        courses: [
          "Diversion Headworks",
          "Dam Engineering (Gravity and Embankment Dams)",
          "Spillways and Energy Dissipators",
          "Cross-Drainage and Canal Structures",
        ],
        focusSummary:
          "Stability criteria for gravity dams (no-tension/middle-third rule, sliding, overturning), seepage control under weirs (Bligh's and Khosla's theories), intake trash racks, spillways, and river-stage siting of headworks.",
      },
      {
        name: "Irrigation and Drainage Engineering",
        courses: [
          "Soil-Plant-Water Relationships",
          "Surface Irrigation Systems",
          "Pressurized Irrigation (Sprinkler and Drip)",
          "Agricultural Drainage Engineering",
        ],
        focusSummary:
          "Crop evapotranspiration (ETc), irrigation scheduling, conveyance and application efficiencies, furrow/border/basin design, sprinkler and drip system components and losses, and subsurface drainage for salinity control.",
      },
      {
        name: "Water Resources Planning and Management",
        courses: [
          "Integrated Water Resources Management (IWRM)",
          "Reservoir Planning and Operation",
          "Water Supply Source Selection",
          "Hydropower Engineering Fundamentals",
        ],
        focusSummary:
          "Multi-purpose reservoir storage sizing, river basin allocation, water source selection criteria, drought and flood risk management, and sustainable water governance.",
      },
      {
        name: "Water Quality and Environmental Engineering",
        courses: [
          "Water Quality Analysis",
          "Water and Wastewater Treatment Basics",
          "Environmental Impact of Water Projects",
        ],
        focusSummary:
          "Physical, chemical, and biological water quality parameters, irrigation water salinity/sodicity hazards (SAR, EC), treatment unit processes, and mitigating ecological impacts of dams and diversions.",
      },
    ],
    coreCompetencies: [
      "Quantify catchment rainfall-runoff relationships, design floods, and sustainable groundwater yields.",
      "Analyze closed-conduit and open-channel flow regimes, energy losses, and alluvial sediment transport.",
      "Design and check the structural and hydraulic stability of diversion headworks, dams, spillways, and canal structures.",
      "Determine crop water requirements and design efficient surface, sprinkler, and drip irrigation and drainage schemes.",
      "Plan multi-purpose water storage and river-basin allocation strategies under competing demands and climate variability.",
      "Evaluate water quality standards and environmental safeguards for drinking-water and agricultural water projects.",
    ],
    examFormat: {
      totalQuestions: 88,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Master gravity dam stability checks (middle-third no-tension criterion, uplift pressure, sliding factor) and diversion headwork siting across river stages—these are recurring exam staples.",
      "Drill open-channel equations (Manning's formula, Froude number, specific energy, conjugate depths in a hydraulic jump) and distinguish Hydraulic Grade Line (HGL) from Total Energy Line (TEL).",
      "Know the exact components, operating pressures, and water-loss mechanisms (wind drift, evaporation, runoff) for sprinkler versus drip and surface irrigation systems.",
      "Review aquifer terminology (confined vs. unconfined, aquiclude, aquitard, specific yield) alongside basic crop water equations (ETo, Kc, net vs. gross irrigation requirement).",
    ],
    faqs: [
      {
        question: "Why does the official blueprint list 88 items instead of 100?",
        answer:
          "The Ministry of Education test specification for Water Resources Engineering allocates 88 core blueprint items proportionally across its six themes based on course credit hours, though national exam sittings and practice mocks may run 88 to 100 questions.",
      },
      {
        question: "How much of the exam focuses on irrigation versus dams and hydraulics?",
        answer:
          "Both areas are central: Hydraulics and Hydraulic Structures test flow mechanics, dams, spillways, and river training, while Irrigation and Drainage tests crop water demand, diversion schemes, and pressurized systems.",
      },
      {
        question: "Should I study construction materials like mortar and concrete for this exam?",
        answer:
          "Yes—basic hydraulic construction material requirements (such as sand quality for mortar and concrete durability in hydraulic structures) appear alongside structural design questions.",
      },
      {
        question: "Are Ethiopian river basin case scenarios used in exam questions?",
        answer:
          "Yes. Applied questions frequently frame flood-mitigation, diversion, or catchment-management problems around Ethiopian river conditions and seasonal highland rainfall.",
      },
    ],
  },

architecture: {
    degreeTitle: "Bachelor of Science (B.Sc.) in Architecture",
    blueprintSource: "curriculum-aligned",
    overview:
      "Aligned with Ethiopia's five-year harmonized B.Sc. in Architecture curriculum and our exit exam question bank, this guide prepares graduating architects for the national exit examination. Because architecture blends creative spatial design with technical building science, the exam assesses theoretical fluency, Ethiopian and world architectural history, construction detailing, structural behavior, urban planning, and professional practice.\n\nInstead of studio jury critiques, the multiple-choice exam tests your command of architectural terminology, building assembly anatomy, human ergonomics, climate-responsive design, and pre-construction administration.",
    themes: [
      {
        name: "Architectural Design, Theory, and History",
        courses: [
          "Architectural Design Studio Fundamentals",
          "History of Ethiopian Architecture",
          "History of World Architecture",
          "Theory of Architecture",
          "Anthropometry and Ergonomics",
        ],
        focusSummary:
          "Principles of 3D spatial composition and proportion, mathematical and conceptual design analogies, Ethiopian vernacular and heritage typologies (e.g., Lalibela rock-hewn churches, Harar traditional houses), and ergonomic space standards.",
      },
      {
        name: "Building Construction, Materials, and Working Drawings",
        courses: [
          "Building Construction I & II",
          "Building Materials and Technology",
          "Architectural Working Drawings",
          "Interior Design and Detailing",
        ],
        focusSummary:
          "Timber, masonry, concrete, and composite materials (such as plywood properties), stair anatomy (fliers, treads, risers, landings), roof framing (ridge pieces, trusses), and site plan/working drawing conventions.",
      },
      {
        name: "Structural Systems and Building Services",
        courses: [
          "Strength of Materials for Architects",
          "Theory of Structures",
          "Building Environmental Science (Lighting, Acoustics & Thermal Comfort)",
          "Sanitary and Electrical Building Services",
        ],
        focusSummary:
          "Shear force and bending moment fundamentals, load paths in structural frames, daylighting and human psychological/physiological comfort, passive thermal control, and mechanical/plumbing integration.",
      },
      {
        name: "Urban Planning, Landscape, and Environmental Design",
        courses: [
          "Introduction to Urban Planning",
          "Urban Design",
          "Landscape Architecture",
          "Sustainable and Climate-Responsive Architecture",
        ],
        focusSummary:
          "Modernist and contemporary urban theories (e.g., Le Corbusier's Radiant City, Garden City), zoning and site planning, microclimate design, and ecological landscape integration.",
      },
      {
        name: "Professional Practice, Construction Administration, and Research",
        courses: [
          "Professional Practice and Ethics",
          "Specification and Quantity Surveying",
          "Construction Project Management",
          "Architectural Research Methods",
        ],
        focusSummary:
          "Design-to-construction transition steps (bidding, tendering, permitting, mobilization), architect's legal responsibilities, building codes, and quantitative/qualitative research sampling methods.",
      },
    ],
    coreCompetencies: [
      "Analyze Ethiopian vernacular, historical, and global architectural movements and connect theory to spatial form.",
      "Detail building envelopes, stairs, roofs, and material assemblies accurately on site plans and working drawings.",
      "Apply anthropometry, ergonomics, daylighting, and thermal comfort principles to human-centered building design.",
      "Evaluate basic structural behavior (shear, bending, stability) and coordinate structural and MEP systems.",
      "Interpret urban planning theories, zoning regulations, and sustainable site-planning strategies.",
      "Navigate pre-construction tendering, contract administration, professional ethics, and architectural research methods.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Review Ethiopian architectural heritage closely—questions regularly cover traditional residential typologies (Harar, Aksum, Gondar, Gurage, Dorze) and rock-hewn church theories.",
      "Create a visual glossary of building construction terms (stair components like fliers and winders, roof members like ridge boards and purlins, foundation types) so terminology questions are effortless.",
      "Study landmark urban planning manifestos (Le Corbusier, Ebenezer Howard, Jane Jacobs, Kevin Lynch) and know the core principles that distinguish each movement.",
      "Brush up on basic statics (shear force, bending moment definitions) and the exact sequence of steps between completing schematic/working drawings and starting site construction.",
    ],
    faqs: [
      {
        question: "Does the Architecture exit exam include a drawing or studio design component?",
        answer:
          "No. The national exit examination is a computer-based multiple-choice test, so design competence is assessed through architectural theory, spatial ergonomics, working-drawing conventions, and construction detailing questions.",
      },
      {
        question: "How much Ethiopian architectural history is tested?",
        answer:
          "Ethiopian vernacular and historical architecture is a distinctive and well-represented part of the exam, covering regional housing typologies, Aksumite and Gondarine construction, and rock-hewn churches.",
      },
      {
        question: "Are structural engineering calculations heavy on the Architecture exam?",
        answer:
          "Structural questions are mostly conceptual and foundational—focusing on equilibrium, shear force, bending moment, load-bearing vs. framed systems, and structural logic rather than complex reinforcement calculations.",
      },
      {
        question: "Why do research methods questions appear in Architecture practice exams?",
        answer:
          "Architectural Research Methods is a core senior-level course in Ethiopia's five-year curriculum, so expect questions on sampling techniques, survey design, and post-occupancy evaluation.",
      },
    ],
  },

  "manufacturing-engineering": {
    degreeTitle: "Bachelor of Science (B.Sc.) in Manufacturing Engineering",
    blueprintSource: "curriculum-aligned",
    overview:
      "Structured around Ethiopia's undergraduate Manufacturing Engineering curriculum and our curated exit exam bank, this guide prepares graduates for assessment across materials science, conventional and non-traditional manufacturing, CNC automation, and production systems. Manufacturing engineers turn raw metals, polymers, and composites into precision components at competitive cost and quality.\n\nExam questions test both shop-floor technical judgment—such as diagnosing arc-welding defects, selecting cutting-tool materials, or sequencing process-planning steps—and analytical foundations in metallurgy, machine elements, and modern additive/digital manufacturing.",
    themes: [
      {
        name: "Engineering Materials and Metallurgy",
        courses: [
          "Engineering Materials Science",
          "Physical Metallurgy and Heat Treatment",
          "Polymer and Composite Processing",
        ],
        focusSummary:
          "Atomic bonding, crystal structures, ferrous and non-ferrous alloys, recrystallization temperatures, phase transformations, heat-treatment cycles, and plastic shaping methods such as blow molding, injection molding, and extrusion.",
      },
      {
        name: "Metal Casting, Forming, and Joining Processes",
        courses: [
          "Foundry and Metal Casting Technology",
          "Metal Forming and Sheet Metal Working",
          "Welding and Joining Technology",
        ],
        focusSummary:
          "Pattern and gating-system design, solidification and casting defects, rolling mill configurations (e.g., four-high and cluster mills), forging, extrusion, and arc/resistance welding parameters and defect prevention.",
      },
      {
        name: "Machining, Tooling, and Non-Traditional Manufacturing",
        courses: [
          "Metal Cutting and Machine Tools",
          "Jigs, Fixtures, and Tool Design",
          "Non-Traditional Manufacturing Processes",
          "Metrology and Instrumentation",
        ],
        focusSummary:
          "Mechanics of chip formation, cutting-tool materials (HSS, carbides, ceramics, CBN), tool wear and Taylor's tool-life equation, workholding design, and ultrasonic, chemical, EDM, and laser machining.",
      },
      {
        name: "CAD/CAM, CNC, and Additive Manufacturing",
        courses: [
          "Computer-Aided Design and Manufacturing (CAD/CAM)",
          "CNC Programming and Automation",
          "Rapid Prototyping and Additive Manufacturing",
        ],
        focusSummary:
          "Components of numerical control (NC/CNC) systems, G/M-code motion logic, flexible manufacturing systems (FMS), and additive manufacturing / rapid prototyping processes (SLA, SLS, FDM).",
      },
      {
        name: "Production Planning, Quality Control, and Machine Design",
        courses: [
          "Process Planning and Cost Estimation",
          "Machine Elements and Mechanics of Materials",
          "Statistical Quality Control and Lean Manufacturing",
          "Industrial Management and Maintenance",
        ],
        focusSummary:
          "Logical sequencing of process-planning activities, spring and shaft stress analysis, tolerance stacks, control charts and process capability, and lean production/maintenance fundamentals.",
      },
    ],
    coreCompetencies: [
      "Select ferrous, non-ferrous, and polymeric materials and specify heat treatments based on service and recrystallization properties.",
      "Design foundry gating systems, metal-forming operations, and welding procedures while diagnosing process defects.",
      "Optimize material removal rates, cutting-tool selection, and non-traditional machining processes for hard or complex parts.",
      "Configure CNC machine systems, CAD/CAM toolpaths, and additive manufacturing workflows for precision production.",
      "Develop structured process plans, estimate manufacturing costs, and apply statistical quality control to minimize scrap.",
      "Analyze mechanical stresses in machine elements such as helical springs, shafts, and tooling components.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Build a comparison matrix of non-traditional machining processes (USM, CHM, ECM, EDM, LBM) listing energy source, material removal mechanism, workpiece compatibility, and limitations.",
      "Review common manufacturing defects and their root causes—especially casting shrinkage/gating flaws and welding defects caused by low/high current or improper travel speed.",
      "Practice polymer processing selection (blow molding for hollow parts, injection molding for high-volume solid parts, thermoforming for sheets) alongside rolling-mill and forging classifications.",
      "Refresh core machine-element formulas (helical spring shear stress and deflection, gear ratios, cutting speed/feed/MRR) to handle numerical questions swiftly.",
    ],
    faqs: [
      {
        question: "How does Manufacturing Engineering differ from Mechanical Engineering on the exit exam?",
        answer:
          "Manufacturing Engineering places much deeper emphasis on foundry/casting, metal forming, welding, cutting-tool mechanics, non-traditional machining, polymer processing, CNC/CAM, additive manufacturing, and process planning, with less emphasis on thermo-fluids and power cycles.",
      },
      {
        question: "Are modern topics like Rapid Prototyping and CNC heavily tested?",
        answer:
          "Yes. Numerical control system components, CAD/CAM integration, and additive/rapid prototyping processes appear regularly alongside conventional machining.",
      },
      {
        question: "What kind of metallurgy questions should I expect?",
        answer:
          "Expect questions on atomic bonding, crystal lattices, hot vs. cold working (recrystallization temperature), non-ferrous alloys (aluminum, copper, titanium, magnesium), and heat-treatment microstructures.",
      },
      {
        question: "How important is Process Planning on the exam?",
        answer:
          "Very important—questions often test the logical sequence of process-planning steps from part-drawing interpretation and material/machine selection through operation routing, tooling, and cost estimation.",
      },
    ],
  }
};
