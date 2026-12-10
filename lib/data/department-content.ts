export interface DepartmentGuide {
  overview: string;
  coreCompetencies: string[];
  examFormat: {
    totalQuestions: number;
    durationMinutes: number;
    passingScorePercent: number;
    questionFormat: string;
  };
  studyTips: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

const customDepartmentData: Record<string, Partial<DepartmentGuide>> = {
  "computer-science": {
    overview:
      "The Ethiopian National Exit Examination for Computer Science evaluates graduating students across core computational theory, software design, system architecture, database administration, and networking principles. Designed in alignment with the Ministry of Education (MoE) competency framework, the exam ensures graduates possess the analytical and engineering rigor required by the technology industry and academia.",
    coreCompetencies: [
      "Software Engineering & Agile Development Methodologies",
      "Data Structures & Algorithms (Complexity Analysis, Trees, Graphs)",
      "Database Systems (Relational Design, SQL, Normalization, Transactions)",
      "Operating Systems & Systems Programming (Concurrency, Memory Management)",
      "Computer Networks & Distributed Systems (OSI, TCP/IP, Routing)",
      "Object-Oriented Programming & Web Technologies",
    ],
    studyTips: [
      "Review foundational data structures and algorithm analysis (Big-O notation, searching/sorting routines).",
      "Practice relational algebra and SQL query writing with joins, grouping, and subqueries.",
      "Understand concurrency mechanisms (semaphores, mutexes, deadlock prevention) in Operating Systems.",
      "Take timed mock exams to practice answering 100 questions within the 180-minute window.",
    ],
  },
  "mechanical-engineering": {
    overview:
      "The Mechanical Engineering Exit Exam assesses foundational engineering competencies across thermal-fluid sciences, mechanics, machine design, manufacturing processes, and materials science. The assessment confirms candidate readiness for engineering practice in industrial, manufacturing, automotive, and energy sectors across Ethiopia.",
    coreCompetencies: [
      "Thermodynamics & Heat Transfer (Cycles, Conduction, Convection, Radiation)",
      "Fluid Mechanics & Hydraulics (Bernoulli's Equation, Flow in Pipes)",
      "Engineering Mechanics (Statics, Dynamics, Stress-Strain Analysis)",
      "Machine Design & Kinematics (Gears, Bearings, Shafts, Failure Theories)",
      "Manufacturing Technology & Workshop Processes (Machining, Casting, Welding)",
      "Materials Science & Metallurgy (Phase Diagrams, Heat Treatment)",
    ],
    studyTips: [
      "Master standard thermodynamic cycles (Carnot, Rankine, Otto, Diesel) and efficiency equations.",
      "Review beam shear-force and bending-moment diagrams (SFD & BMD).",
      "Familiarize yourself with Mohr's circle and principal stresses under combined loading.",
      "Practice dimensional analysis and Reynolds number calculations in fluid mechanics.",
    ],
  },
  economics: {
    overview:
      "The National Exit Exam in Economics measures graduate mastery in Microeconomic Theory, Macroeconomic Analysis, Econometrics, Mathematical Economics, and Development Economics. Aligned with national policy priorities, the exam tests quantitative reasoning, economic modeling, and policy evaluation capabilities.",
    coreCompetencies: [
      "Microeconomics (Consumer Theory, Production Functions, Market Structures)",
      "Macroeconomics (IS-LM Framework, Fiscal & Monetary Policies, Inflation, Growth)",
      "Econometrics (OLS Assumptions, Heteroscedasticity, Multicollinearity, Hypothesis Testing)",
      "Mathematical Economics (Optimization, Matrices, Calculus in Economics)",
      "Development Economics & Ethiopian Economy (Agricultural Transformation, Industrial Policy)",
      "International Trade & Finance (Comparative Advantage, Exchange Rates, Balance of Payments)",
    ],
    studyTips: [
      "Review mathematical derivations for utility maximization, cost minimization, and profit maximization.",
      "Understand diagnostic tests for econometric violations (Durbin-Watson, Breusch-Pagan, White test).",
      "Analyze national macroeconomic policy shifts and development frameworks in Ethiopia.",
      "Practice calculating equilibrium prices, elasticities, and multiplier effects.",
    ],
  },
  "accounting-and-finance": {
    overview:
      "The Accounting and Finance Exit Exam benchmarks student proficiency across financial accounting, cost accounting, corporate finance, taxation, auditing, and financial management according to Ethiopian proclamation guidelines and IFRS standards.",
    coreCompetencies: [
      "Financial Accounting & Reporting (IFRS Standards, Statement Analysis)",
      "Cost & Management Accounting (Job Order, Process Costing, Variance Analysis)",
      "Financial Management (Capital Budgeting, Working Capital, WACC)",
      "Auditing Principles & Professional Ethics",
      "Ethiopian Taxation & Commercial Code Regulations",
      "Banking & Financial Institutions",
    ],
    studyTips: [
      "Understand journal entries, adjusting entries, and financial statement consolidation rules under IFRS.",
      "Practice cash flow statement preparation (operating, investing, and financing activities).",
      "Master Net Present Value (NPV), Internal Rate of Return (IRR), and Payback Period calculations.",
      "Review Ethiopian tax categories, VAT calculations, and withholding tax rules.",
    ],
  },
  law: {
    overview:
      "The Law (LL.B.) Exit Exam tests graduating legal candidates on Ethiopian constitutional law, criminal law and procedure, civil code, contracts, commercial law, administrative law, and human rights. It ensures candidates possess the legal reasoning and statutory interpretation skills required for advocacy and public service.",
    coreCompetencies: [
      "Ethiopian Constitutional Law & Federalism",
      "Criminal Law & Criminal Procedure Code",
      "Law of Contracts & Obligations",
      "Civil Procedure & Law of Evidence",
      "Commercial Law & Business Organizations",
      "Property Law & Land Holding Rights in Ethiopia",
    ],
    studyTips: [
      "Review key articles of the FDRE Constitution regarding human rights and division of powers.",
      "Practice case scenario analyses applying the Ethiopian Civil Code and Criminal Code.",
      "Understand jurisdictional boundaries between Federal and Regional courts in Ethiopia.",
      "Review statutory definitions, burden of proof, and evidentiary admissibility rules.",
    ],
  },
  nursing: {
    overview:
      "The Nursing National Exit Examination assesses graduating BSc Nursing students on core clinical nursing competencies across Medical-Surgical Nursing, Maternal and Child Health, Pediatrics, Mental Health, Community Health Nursing, and Nursing Ethics. Aligned with Ministry of Education (MoE) standards, the exam verifies clinical judgment, patient safety, and evidence-based care readiness prior to graduation.",
    coreCompetencies: [
      "Medical-Surgical Nursing (Cardiovascular, Respiratory, Endocrine, and Renal Care)",
      "Maternal, Reproductive & Obstetric Nursing (Antenatal, Intrapartum, Postnatal Care)",
      "Pediatric & Child Health Nursing (IMNCI, Growth & Development, Immunization)",
      "Pharmacology, Fluid & Electrolyte Balance, and Safe Medication Administration",
      "Community Health Nursing, Epidemiology & Disease Prevention",
      "Mental Health, Psychiatric Nursing & Professional Nursing Ethics",
    ],
    studyTips: [
      "Prioritize patient safety frameworks (ABCDE assessment, infection prevention, and triage priorities).",
      "Review Ethiopian national clinical guidelines for common conditions such as malaria, tuberculosis, HIV/AIDS, and maternal emergencies.",
      "Master dosage calculations, IV drip rates, and high-alert medication adverse effects and contraindications.",
      "Practice interpreting clinical case scenarios using the nursing process (Assessment, Diagnosis, Planning, Implementation, Evaluation).",
    ],
  },
};

export function getDepartmentGuide(departmentName: string, departmentSlug: string): DepartmentGuide {
  const custom = customDepartmentData[departmentSlug];

  const defaultOverview = `The Ethiopian National Exit Examination for ${departmentName} is administered across public and private universities under the authority of the Ministry of Education (MoE). The examination provides an objective assessment of core disciplinary knowledge, practical application skills, and analytical problem-solving competencies acquired during the undergraduate degree program. Passing this examination is a mandatory benchmark for degree conferral in Ethiopia.`;

  const defaultCompetencies = [
    `Foundational theoretical principles and methodologies of ${departmentName}`,
    "Applied problem-solving and domain-specific analytical techniques",
    "Research methodology, data interpretation, and quantitative analysis",
    "Professional ethics, safety regulations, and industry standards",
    "Current trends, national policy frameworks, and regional development applications",
  ];

  const defaultTips = [
    `Systematically review the official Ministry of Education curriculum blueprint for ${departmentName}.`,
    "Practice with past model exam papers to master pacing and time management.",
    "Form peer study circles to discuss ambiguous questions and share alternative problem-solving strategies.",
    "Review foundational courses from the second, third, and fourth years of your undergraduate curriculum.",
  ];

  const faqs = [
    {
      question: `What is the format of the ${departmentName} exit exam?`,
      answer: `The exam generally consists of 100 multiple-choice questions administered electronically in English. Candidates typically receive 2.5 to 3 hours (150 to 180 minutes) to complete the session.`,
    },
    {
      question: `What is the passing mark for the ${departmentName} exit exam?`,
      answer: `The standard national passing threshold established by the Ministry of Education is 50% (50 correct answers out of 100). Achieving 50% or higher is required for academic graduation clearance.`,
    },
    {
      question: `Can I practice ${departmentName} model exams on mobile devices?`,
      answer: `Yes. Ethiopian Exit Exam Studio is fully responsive and optimized for both smartphones and desktops. Your answers, exam timer, and review flags are stored locally on your device.`,
    },
    {
      question: `How should I prepare using these ${departmentName} practice exams?`,
      answer: `We recommend starting in Practice Mode with instant answer feedback to identify areas of weakness. As your exam date approaches, switch to timed Test Mode to simulate actual testing room conditions.`,
    },
  ];

  return {
    overview: custom?.overview ?? defaultOverview,
    coreCompetencies: custom?.coreCompetencies ?? defaultCompetencies,
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: custom?.studyTips ?? defaultTips,
    faqs: custom?.faqs ?? faqs,
  };
}

export function getDepartmentFaqSchema(departmentName: string, faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
