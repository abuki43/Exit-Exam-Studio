import type { DepartmentGuide } from "./types";

const STANDARD_EXAM_FORMAT = {
  totalQuestions: 100,
  durationMinutes: 180,
  passingScorePercent: 50,
  questionFormat: "Multiple Choice Questions (Single Best Answer)",
};

export const businessGuides: Record<string, DepartmentGuide> = {
  "accounting-and-finance": {
    degreeTitle: "Bachelor of Arts (BA) in Accounting and Finance",
    blueprintSource: "official-moe",
    totalCoreCourses: 15,
    totalCreditHours: "51 Cr. Hrs.",
    overview:
      "The Accounting and Finance exit exam evaluates whether graduating students can accurately record economic transactions, prepare IFRS-compliant financial statements, and deliver reliable financial and managerial insights for decision-makers. Across Ethiopia's public and private universities, the assessment mirrors the national shift toward International Financial Reporting Standards (IFRS), International Public Sector Accounting Standards (IPSAS), and International Standards on Auditing (ISA).\n\nBecause Financial Accounting and Reporting alone accounts for nearly half of the exam, candidates must build rock-solid fluency from double-entry fundamentals all the way to consolidations, foreign-currency translation, and public-enterprise reporting. The remaining half tests cost control, corporate investment appraisal, auditing judgment, and Ethiopian tax proclamations, ensuring graduates are ready for corporate finance, public accounting, and regulatory roles.",
    themes: [
      {
        name: "Financial Accounting and Reporting",
        weightPercent: 44,
        creditHours: "23 Cr. Hrs.",
        courses: [
          "Fundamentals of Accounting I",
          "Fundamentals of Accounting II",
          "Intermediate Financial Accounting I",
          "Intermediate Financial Accounting II",
          "Advanced Financial Accounting I",
          "Advanced Financial Accounting II",
        ],
        focusSummary:
          "Covers the full accounting cycle for service and merchandising firms, cash and receivables, inventory valuation, PPE and intangibles, leases, income taxes, joint arrangements, business combinations, consolidated statements, foreign exchange translation, and interim/segment reporting under IFRS.",
      },
      {
        name: "Cost and Managerial Accounting",
        weightPercent: 12,
        creditHours: "6 Cr. Hrs.",
        courses: [
          "Cost and Management Accounting I",
          "Cost and Management Accounting II",
        ],
        focusSummary:
          "Focuses on cost classification, job-order and process costing, activity-based costing (ABC), cost-volume-profit (CVP) analysis, absorption vs. variable costing, flexible budgeting, standard costing, and variance analysis for managerial control.",
      },
      {
        name: "Corporate Finance and Financial Institutions",
        weightPercent: 20,
        creditHours: "10 Cr. Hrs.",
        courses: [
          "Financial Management I",
          "Financial Management II",
          "Financial Markets and Institutions",
        ],
        focusSummary:
          "Tests financial statement ratio analysis, time value of money, capital budgeting (NPV, IRR, payback), cost of capital, operating and financial leverage, dividend policy, working-capital management, interest-rate structures, and Ethiopia's financial market regulation.",
      },
      {
        name: "Auditing and Assurance Services",
        weightPercent: 12,
        creditHours: "6 Cr. Hrs.",
        courses: [
          "Auditing Principles and Practices I",
          "Auditing Principles and Practices II",
        ],
        focusSummary:
          "Examines ISA frameworks, auditor independence and professional ethics, audit risk and materiality, internal control evaluation, audit sampling, substantive testing across transaction cycles, computerized auditing, and forming audit opinions.",
      },
      {
        name: "Taxation and Public Sector Accounting",
        weightPercent: 12,
        creditHours: "6 Cr. Hrs.",
        courses: [
          "Public Finance and Taxation",
          "Accounting for Public Sector and Civil Society",
        ],
        focusSummary:
          "Assesses Ethiopian income tax schedules (employment, rental, business, and other income), VAT and indirect taxes, public revenue and expenditure principles, fund accounting, and IPSAS-based reporting for government and civil-society entities.",
      },
    ],
    coreCompetencies: [
      "Recognize, measure, and report complex business transactions and consolidated statements in compliance with IFRS.",
      "Design and apply costing, budgeting, and variance-analysis systems to support internal pricing and cost-control decisions.",
      "Evaluate short-term working capital needs and long-term capital investments using discounted cash-flow and risk metrics.",
      "Assess internal controls and execute risk-based financial statement audits in line with ISA and ethical codes.",
      "Compute tax liabilities, prepare returns, and interpret Ethiopian federal tax proclamations and directives.",
      "Maintain fund-based accounts and prepare transparent financial reports for public-sector and civil-society organizations.",
    ],
    examFormat: STANDARD_EXAM_FORMAT,
    studyTips: [
      "Dedicate roughly 40–45% of your revision time to Financial Accounting and Reporting, practicing numerical IFRS adjustments for inventory, depreciation, leases, and eliminations on consolidation.",
      "Build a one-page formula sheet for CVP break-even analysis, standard-cost variances, WACC, NPV/IRR, and financial ratios, and drill timed calculations without hesitation.",
      "Review Ethiopian Income Tax Proclamation schedules (Schedules A–D), allowable deductions, and VAT registration thresholds, as local tax rules frequently appear in scenario items.",
      "Compare audit report modifications (unqualified, qualified, adverse, disclaimer) alongside specific audit-risk and internal-control weakness scenarios.",
    ],
    faqs: [
      {
        question: "Are IFRS standards or legacy US GAAP rules tested on the Ethiopian Accounting and Finance exit exam?",
        answer:
          "The MoE blueprint explicitly aligns financial reporting questions with International Financial Reporting Standards (IFRS) and the IASB Conceptual Framework, reflecting Ethiopia's national adoption of IFRS and IPSAS.",
      },
      {
        question: "How heavy is the quantitative calculation load compared to conceptual questions?",
        answer:
          "Expect a balanced mix: roughly half of the items involve quick computations (inventory valuation, ratios, NPV, CVP, variances, and tax schedules), while the rest test conceptual judgment in IFRS recognition, ISA audit opinions, and ethics.",
      },
      {
        question: "Which single theme carries the highest weight in the blueprint?",
        answer:
          "Financial Accounting and Reporting carries 44% of the total weight (23 of 51 credit hours), spanning six sequential courses from Fundamentals I through Advanced Financial Accounting II.",
      },
      {
        question: "Do I need to memorize Ethiopian tax brackets and public-sector fund categories?",
        answer:
          "Yes. You should know how Ethiopian tax schedules classify employment, rental, and business income, the mechanics of VAT and withholding tax, and the distinction between governmental, proprietary, and fiduciary funds.",
      },
    ],
  },

  "cooperative-business-management": {
    degreeTitle: "Bachelor of Arts (BA) in Cooperative Business Management",
    blueprintSource: "official-moe",
    totalCoreCourses: 17,
    totalCreditHours: "50 Cr. Hrs.",
    overview:
      "The Cooperative Business Management exit exam measures a graduate's readiness to organize, govern, finance, and scale member-owned enterprises across Ethiopia's agricultural, savings-and-credit, consumer, and multipurpose cooperative sectors. Unlike general business programs, this exam blends core commercial management disciplines with cooperative philosophy, democratic governance, and Ethiopian cooperative legal frameworks.\n\nSpread across six well-balanced themes totaling 50 credit hours, the blueprint places its largest weight on Cooperative Organization, Management, and Legal Framework (22%), followed equally by Accounting, Financial and Project Management, and Marketing and Strategic Management (18% each). Graduates must also demonstrate proficiency in business statistics, cooperative research methods, human resources, and organizational behavior.",
    themes: [
      {
        name: "Cooperative Organization, Management and Legal Framework",
        weightPercent: 22,
        creditHours: "11 Cr. Hrs.",
        courses: [
          "Cooperative Theory and Practice",
          "Introduction to Management",
          "Cooperative Organization and Management",
          "Cooperative Legal System",
        ],
        focusSummary:
          "Covers ICA cooperative values and principles, historical evolution, unique features of democratic member-control, feasibility and registration steps for forming cooperatives, core management functions, and Ethiopian cooperative proclamations.",
      },
      {
        name: "Fundamental and Managerial Accounting",
        weightPercent: 18,
        creditHours: "9 Cr. Hrs.",
        courses: [
          "Fundamentals of Accounting I",
          "Fundamentals of Accounting II",
          "Cost and Management Accounting",
        ],
        focusSummary:
          "Tests transaction recording, trial balances, bank reconciliations, financial statement preparation, asset depreciation and amortization, and cost-accounting tools such as CVP and absorption costing for cooperative enterprises.",
      },
      {
        name: "Financial and Project Management",
        weightPercent: 18,
        creditHours: "9 Cr. Hrs.",
        courses: [
          "Financial Management I",
          "Financial Management II",
          "Project Planning, Implementation and Analysis",
        ],
        focusSummary:
          "Focuses on investment, financing, and patronage/dividend decisions, capital structure and leverage, working-capital control, financial forecasting, and the full cycle of project identification, feasibility appraisal, and evaluation.",
      },
      {
        name: "Marketing and Strategic Management",
        weightPercent: 18,
        creditHours: "9 Cr. Hrs.",
        courses: [
          "Principles of Marketing",
          "Advanced Entrepreneurship and Business Development",
          "Strategic Management",
        ],
        focusSummary:
          "Examines the marketing mix (4Ps), consumer and business market analysis, small and micro-enterprise creation, environmental scanning (SWOT/PESTEL), competitive strategy formulation, and strategic control.",
      },
      {
        name: "Statistics and Research Methodology",
        weightPercent: 12,
        creditHours: "6 Cr. Hrs.",
        courses: [
          "Business Statistics",
          "Research Methods in Cooperatives",
        ],
        focusSummary:
          "Assesses sampling techniques and distributions, hypothesis testing, correlation and regression analysis, problem formulation, data collection instruments, and applied research design for solving cooperative challenges.",
      },
      {
        name: "Human Resource and Organization Management",
        weightPercent: 12,
        creditHours: "6 Cr. Hrs.",
        courses: [
          "Human Resource Management",
          "Organizational Behavior",
        ],
        focusSummary:
          "Covers job analysis, HR planning, recruitment, selection, orientation, training and development, individual and group dynamics, motivation, leadership, organizational politics, and conflict-resolution strategies.",
      },
    ],
    coreCompetencies: [
      "Apply ICA cooperative principles, values, and Ethiopian cooperative proclamations to establish and govern compliant societies.",
      "Conduct needs assessments and feasibility studies to form new cooperatives or revitalize existing unions.",
      "Prepare accurate financial statements, bank reconciliations, and managerial cost analyses for member accountability.",
      "Appraise cooperative investment projects, manage working capital, and structure sustainable financing and surplus distribution.",
      "Design competitive marketing strategies, entrepreneurial business plans, and SWOT-based strategic plans.",
      "Lead cooperative staff and committees effectively using sound HR practices, conflict-management skills, and data-driven research.",
    ],
    examFormat: STANDARD_EXAM_FORMAT,
    studyTips: [
      "Master the seven ICA cooperative principles, member rights and duties, and the key provisions of Ethiopia's Cooperative Societies Proclamations, as Theme 1 carries the highest share (22%).",
      "Practice numerical problems in bank reconciliation, straight-line vs. declining-balance depreciation, financial ratios, and project appraisal metrics (NPV, BCR, IRR).",
      "Review statistical formulas for sampling, correlation, and simple regression alongside research design stages (problem definition, sampling frame, reliability, and validity).",
      "Link general management concepts—such as SWOT analysis, 4Ps marketing, and conflict resolution—specifically to member-owned cooperative governance rather than investor-owned corporations.",
    ],
    faqs: [
      {
        question: "How is Cooperative Business Management different from a general Management exit exam?",
        answer:
          "While both share accounting, finance, marketing, and HR foundations, 22% of this exam is dedicated specifically to cooperative philosophy, formation procedures, democratic governance, and Ethiopian cooperative law.",
      },
      {
        question: "Which legal frameworks should I study for Cooperative Legal System?",
        answer:
          "Focus on Ethiopian Cooperative Societies Proclamations (including Proclamation No. 147/1998, its amendments such as 402/2004, and Proclamation No. 985/2016), registration requirements, bylaws, general assembly powers, and audit/dissolution rules.",
      },
      {
        question: "How heavily is accounting and finance weighted in this blueprint?",
        answer:
          "Combined, Fundamental & Managerial Accounting (18%) and Financial & Project Management (18%) account for 36% of the entire exam, making quantitative fluency essential for passing comfortably.",
      },
      {
        question: "Are business statistics questions mostly conceptual or calculation-based?",
        answer:
          "They test both: expect conceptual questions on choosing the right sampling method or interpreting correlation/regression output, alongside straightforward calculations of measures of central tendency, dispersion, and probability.",
      },
    ],
  },

  economics: {
    degreeTitle: "Bachelor of Arts (BA) in Economics",
    blueprintSource: "official-moe",
    totalCoreCourses: 13,
    totalCreditHours: "39 ECTS",
    overview:
      "The Economics exit exam tests whether graduating students have mastered core economic theory, macroeconomic policy analysis, development frameworks, and quantitative modeling. Grounded in the Ministry of Education's 13-course, 39-ECTS blueprint, the exam emphasizes analytical rigor—requiring candidates to connect theoretical models to real-world Ethiopian and global policy challenges.\n\nBasic Macroeconomics is the dominant pillar of the exam, representing over half of the total credit weight (21 of 39 ECTS) because it encompasses macro theory, development economics, international trade, and monetary economics. Basic Microeconomics and Quantitative Methods each account for 9 ECTS, ensuring every graduate can optimize decisions at the firm/household level and test empirical hypotheses using mathematical economics and econometrics.",
    themes: [
      {
        name: "Basic Microeconomics",
        weightPercent: 23,
        creditHours: "9 ECTS",
        courses: [
          "Microeconomics I",
          "Microeconomics II",
          "Development Planning and Project Analysis II",
        ],
        focusSummary:
          "Covers consumer utility maximization, demand elasticities, production and cost theory, market structures (perfect competition, monopoly, oligopoly), general equilibrium, welfare economics, market failures, and economic/social project appraisal.",
      },
      {
        name: "Basic Macroeconomics",
        weightPercent: 54,
        creditHours: "21 ECTS",
        courses: [
          "Macroeconomics I",
          "Macroeconomics II",
          "Development Economics I",
          "Development Economics II",
          "International Economics I",
          "International Economics II",
          "Monetary Economics",
        ],
        focusSummary:
          "Examines national income accounting, IS-LM and AD-AS frameworks, inflation and unemployment trade-offs, monetary and fiscal policy, growth and structural-change theories, poverty and inequality, trade theories, balance of payments, exchange-rate regimes, and central banking.",
      },
      {
        name: "Quantitative Methods in Economics with Application",
        weightPercent: 23,
        creditHours: "9 ECTS",
        courses: [
          "Mathematical Economics",
          "Econometrics I",
          "Econometrics II",
        ],
        focusSummary:
          "Tests constrained optimization (Lagrangians), matrix algebra and comparative statics, ordinary least squares (OLS) estimation and Gauss-Markov assumptions, hypothesis testing, multicollinearity, heteroscedasticity, autocorrelation, time-series stationarity, and simultaneous-equation models.",
      },
    ],
    coreCompetencies: [
      "Analyze consumer behavior, firm cost structures, market structures, and welfare implications of market failures.",
      "Evaluate national income dynamics, business cycles, and the transmission of fiscal and monetary policy using IS-LM and AD-AS models.",
      "Apply trade theories, exchange-rate mechanics, and balance-of-payments analysis to open-economy policy questions.",
      "Assess economic growth models, structural transformation, and poverty-reduction strategies in developing economies.",
      "Formulate constrained optimization problems and conduct comparative statics using mathematical economics tools.",
      "Specify, estimate, diagnose, and interpret econometric models while addressing classical linear regression violations.",
    ],
    examFormat: STANDARD_EXAM_FORMAT,
    studyTips: [
      "Prioritize Basic Macroeconomics (54% of the blueprint), making sure you can trace shifts in IS-LM, AD-AS, and Mundell-Fleming graphs under both fixed and flexible exchange rates.",
      "Memorize the Gauss-Markov assumptions and know the exact consequences, detection tests (e.g., VIF, Breusch-Pagan, Durbin-Watson), and remedies for heteroscedasticity, autocorrelation, and multicollinearity.",
      "Drill microeconomic equilibrium calculations—MR = MC for monopoly, Cournot/Bertrand reaction functions, and elasticity formulas—so you can solve them in under a minute.",
      "Review Development Planning & Project Analysis II carefully, especially shadow pricing, economic vs. financial cost-benefit analysis, NPV, IRR, and sensitivity analysis.",
    ],
    faqs: [
      {
        question: "Why does Basic Macroeconomics carry over half of the Economics exit exam weight?",
        answer:
          "In the MoE blueprint, the Basic Macroeconomics theme groups seven 3-ECTS courses together (Macroeconomics I & II, Development Economics I & II, International Economics I & II, and Monetary Economics), totaling 21 of the 39 core ECTS.",
      },
      {
        question: "Will I have to perform heavy calculus or matrix inversions during the exam?",
        answer:
          "Questions focus on concise, exam-friendly optimization—such as setting up a Lagrangian, taking first-order partial derivatives to find profit-maximizing output, or interpreting elasticities and Jacobian/matrix conditions—rather than lengthy hand calculations.",
      },
      {
        question: "What econometric topics appear most frequently on the exit exam?",
        answer:
          "OLS estimator properties (BLUE), R-squared vs. adjusted R-squared, t- and F-tests, dummy variable traps, violations of CLRM assumptions (heteroscedasticity, autocorrelation, multicollinearity), and basic time-series concepts like unit roots and cointegration.",
      },
      {
        question: "Why is Development Planning and Project Analysis II placed under Basic Microeconomics?",
        answer:
          "The official MoE table of specification places project analysis under the microeconomics theme because economic appraisal relies on microeconomic welfare theory, opportunity costs, shadow prices, and resource allocation efficiency.",
      },
    ],
  },

  management: {
    degreeTitle: "Bachelor of Arts (BA) in Management",
    blueprintSource: "official-moe",
    overview:
      "The Management exit exam assesses a graduate's ability to plan, organize, staff, lead, and control modern enterprises across Ethiopia's private, public, and non-governmental sectors. Following the Ministry of Education's competency framework, the exam integrates behavioral sciences, functional business operations, quantitative decision tools, and strategic thinking into a single comprehensive test.\n\nCandidates are evaluated not only on classical and contemporary management theories—such as Henri Fayol's principles, organizational change models, and leadership styles—but also on practical execution across human resources, marketing, finance, operations, and entrepreneurship. Strong performance requires connecting conceptual frameworks to realistic workplace dilemmas.",
    themes: [
      {
        name: "Principles of Management and Organizational Behavior",
        courses: [
          "Introduction to Management",
          "Organizational Behavior",
          "Leadership and Change Management",
          "Business Ethics and Corporate Governance",
        ],
        focusSummary:
          "Covers the core management functions (planning, organizing, staffing, directing, controlling), classical and modern management schools, motivation and perception, group dynamics, withdrawal behavior, organizational culture, and managing internal and external pressures for change.",
      },
      {
        name: "Human Resource Management and Industrial Relations",
        courses: [
          "Human Resource Management",
          "Manpower Planning and Staffing",
          "Performance Appraisal and Compensation",
          "Labor Relations",
        ],
        focusSummary:
          "Tests manpower forecasting techniques (such as managerial judgment and trend analysis), job analysis, recruitment and selection processes, training and development, performance management, employee separation, and the role of employers, unions, and the state in labor relations.",
      },
      {
        name: "Marketing, Entrepreneurship and International Business",
        courses: [
          "Principles of Marketing",
          "Entrepreneurship and Enterprise Development",
          "International Business Management",
        ],
        focusSummary:
          "Focuses on consumer behavior, segmentation-targeting-positioning (STP), new product development, branding, promotional mixes (personal selling vs. advertising), entrepreneurial venture creation, and trade barriers or entry strategies in global markets.",
      },
      {
        name: "Financial Management and Operations",
        courses: [
          "Financial Management",
          "Operations Management",
          "Project Management",
        ],
        focusSummary:
          "Examines capital budgeting metrics (payback period, NPV, IRR), working-capital and cash-flow management, production layout and capacity planning, inventory control (EOQ), quality assurance, and project scheduling (PERT/CPM).",
      },
      {
        name: "Quantitative Analysis, Strategy and Research",
        courses: [
          "Business Statistics",
          "Operations Research / Management Science",
          "Strategic Management",
          "Business Research Methods",
        ],
        focusSummary:
          "Assesses frequency distributions and inferential statistics, linear programming and decision theory, SWOT and Porter's Five Forces analysis, corporate/business-level strategies, and research design, sampling, and data interpretation.",
      },
    ],
    coreCompetencies: [
      "Apply planning, organizing, leading, and controlling principles to structure efficient and ethical organizations.",
      "Forecast workforce requirements and manage recruitment, selection, performance appraisal, compensation, and labor relations.",
      "Interpret individual and group behavior to improve employee motivation, reduce turnover, and lead organizational change.",
      "Design customer-focused marketing strategies, evaluate new ventures, and navigate international trade environments.",
      "Evaluate investment projects, optimize operational workflows, and enforce feedforward, concurrent, and feedback controls.",
      "Use statistical tools, strategic analysis frameworks, and empirical research to make evidence-based managerial decisions.",
    ],
    examFormat: STANDARD_EXAM_FORMAT,
    studyTips: [
      "Pay close attention to terminology distinctions in HR and OB—such as recruitment vs. selection, training vs. development, and feedforward vs. concurrent vs. feedback control—which are frequent exam favorites.",
      "Review the exact stages of key processes: the new product development cycle, the strategic management process, Kotter's/Lewin's change steps, and the consumer buying process.",
      "Practice short quantitative problems in payback period, NPV, EOQ, break-even analysis, and descriptive/inferential statistics so you don't lose easy marks.",
      "Study Ethiopian and general labor-relations roles (state, unions, management) alongside international trade instruments (tariffs, quotas, embargoes, subsidies).",
    ],
    faqs: [
      {
        question: "How broad is the Management exit exam compared to specialized business degrees?",
        answer:
          "Management is the broadest business exam: it spans organizational behavior, HR, marketing, finance, operations, entrepreneurship, international business, statistics, and strategy, testing how well you integrate all business functions.",
      },
      {
        question: "Which management theorists and frameworks are most important to review?",
        answer:
          "Make sure you know Henri Fayol's 14 principles, Maslow/Herzberg/Vroom motivation theories, Porter's Five Forces and generic strategies, SWOT/BCG matrix, and classic leadership styles (transformational, transactional, situational).",
      },
      {
        question: "Are there heavy accounting or finance calculations on the Management exam?",
        answer:
          "Calculations are moderate and managerial in focus—expect payback period, NPV, basic financial ratios, EOQ, and descriptive/inferential statistics rather than complex IFRS consolidation entries.",
      },
      {
        question: "How should I approach 'except' and scenario-based questions in Management?",
        answer:
          "Many Management MCQs use negative stems ('all of the following except' or 'is not a role of'). Read every qualifier carefully and eliminate options that clearly belong to the standard textbook definition.",
      },
    ],
  },

  "marketing-management": {
    degreeTitle: "Bachelor of Arts (BA) in Marketing Management",
    blueprintSource: "official-moe",
    totalCoreCourses: 13,
    totalCreditHours: "42 Cr. Hrs.",
    overview:
      "The Marketing Management exit exam evaluates whether graduating students can analyze customer behavior, design competitive value propositions, build strong brands, and execute integrated go-to-market strategies in both domestic and global arenas. Based on the Ministry of Education's 13-course, 42-credit-hour specification, the assessment balances foundational theory with contemporary digital, service, B2B, and agricultural commodity contexts.\n\nStrategic and International Marketing holds the largest weight (31%) because it integrates strategic planning, global market entry, industrial B2B marketing, and Ethiopia's vital agricultural commodity markets. Fundamentals of Marketing follows at 24%, while Promotion & Brand Management, Services & E-Marketing, and Sales & Channel Management ensure graduates can manage every touchpoint from product launch to last-mile distribution.",
    themes: [
      {
        name: "Fundamentals of Marketing",
        weightPercent: 24,
        creditHours: "10 Cr. Hrs.",
        courses: [
          "Principles of Marketing",
          "Consumer Behavior",
          "Marketing Research",
        ],
        focusSummary:
          "Covers the marketing environment, segmentation-targeting-positioning (STP), the 4Ps marketing mix, consumer motivation, perception, learning, attitude formation, purchase decision stages, and end-to-end marketing research design and analytics.",
      },
      {
        name: "Promotion and Brand Management",
        weightPercent: 14,
        creditHours: "6 Cr. Hrs.",
        courses: [
          "Integrated Marketing Communication",
          "Product and Brand Management",
        ],
        focusSummary:
          "Focuses on IMC campaign planning (advertising, sales promotion, PR, direct and digital promotion), message and media selection, new product development, product life-cycle management, brand equity, positioning, and brand extensions.",
      },
      {
        name: "Services and E-Marketing",
        weightPercent: 14,
        creditHours: "6 Cr. Hrs.",
        courses: [
          "Services Marketing",
          "E-Marketing",
        ],
        focusSummary:
          "Tests the extended 7Ps of services (people, process, physical evidence), service characteristics (intangibility, inseparability, variability, perishability), SERVQUAL gap models, e-commerce business models, digital customer acquisition, and online security/controls.",
      },
      {
        name: "Sales and Channel Management",
        weightPercent: 17,
        creditHours: "7 Cr. Hrs.",
        courses: [
          "Marketing Channel and Logistics Management",
          "Sales Management",
        ],
        focusSummary:
          "Examines distribution channel design, wholesaling and retailing intermediaries, channel conflict and power, physical logistics and supply coordination, sales-force organization, territory/quota setting, personal selling steps, and relationship selling.",
      },
      {
        name: "Strategic and International Marketing",
        weightPercent: 31,
        creditHours: "13 Cr. Hrs.",
        courses: [
          "Strategic Marketing Management",
          "International Marketing",
          "Business Marketing",
          "Agricultural and Commodity Marketing",
        ],
        focusSummary:
          "Integrates corporate and marketing strategy, competitive positioning, global market entry modes and standardization vs. adaptation, B2B organizational buying behavior, and Ethiopian agricultural value chains, grading, storage, and commodity exchanges.",
      },
    ],
    coreCompetencies: [
      "Analyze macro/micro marketing environments and consumer psychology to segment markets and position offerings effectively.",
      "Design and execute marketing research studies to turn market data into actionable campaign and pricing decisions.",
      "Develop new products, build brand equity, and coordinate cohesive Integrated Marketing Communication (IMC) campaigns.",
      "Manage service quality using the 7Ps and deploy digital/e-marketing tools responsibly in online marketplaces.",
      "Structure efficient distribution channels, manage logistics partners, and lead high-performing sales teams.",
      "Formulate strategic marketing plans for B2B, international, and Ethiopian agricultural commodity markets.",
    ],
    examFormat: STANDARD_EXAM_FORMAT,
    studyTips: [
      "Give extra focus to Strategic & International Marketing (31%), especially global entry modes (exporting, licensing, joint ventures, FDI), B2B buying centers, and agricultural commodity marketing margins.",
      "Master the differences between consumer (B2C) and business (B2B) buying behavior, as well as the four unique characteristics of services and how the 7Ps address each.",
      "Know the exact steps of Marketing Research, Consumer Decision-Making, New Product Development, and Personal Selling—sequence and stage-identification questions are very common.",
      "Review pricing strategies (skimming, penetration, value-based, psychological, cost-plus) and channel-intensity options (intensive, selective, exclusive) with concrete product examples.",
    ],
    faqs: [
      {
        question: "Why is Agricultural and Commodity Marketing included in the Marketing Management exam?",
        answer:
          "Because agriculture is the backbone of Ethiopia's economy, the MoE blueprint includes Agricultural & Commodity Marketing under Theme 5 to ensure graduates understand smallholder value chains, commodity grading, price volatility, and institutions like the Ethiopian Commodity Exchange (ECX).",
      },
      {
        question: "Which themes carry the most weight in the Marketing Management blueprint?",
        answer:
          "Strategic and International Marketing (31%, 13 credit hours) and Fundamentals of Marketing (24%, 10 credit hours) together make up 55% of the exam.",
      },
      {
        question: "What digital marketing topics are tested under E-Marketing?",
        answer:
          "Expect questions on e-commerce models (B2B, B2C, C2C), online value propositions, digital promotion channels, customer privacy, online payment/security controls, and measuring digital campaign effectiveness.",
      },
      {
        question: "How much math is required on the Marketing Management exit exam?",
        answer:
          "Math is light and applied: you should be comfortable with markup and margin pricing, break-even volume, marketing margin percentages in agricultural channels, and basic market-research sampling concepts.",
      },
    ],
  },

  "tourism-and-hotel-management": {
    degreeTitle: "Bachelor of Arts (BA) in Tourism and Hotel Management",
    blueprintSource: "official-moe",
    overview:
      "The Tourism and Hotel Management exit exam evaluates whether graduates possess the operational, managerial, cultural, and sustainability competencies needed to grow Ethiopia's hospitality and travel sectors. Rooted in the Ministry of Education's 2016 E.C. blueprint manual, the assessment reflects the industry's dual focus on international service-quality standards and responsible stewardship of Ethiopia's rich cultural and natural heritage.\n\nCandidates are tested across the entire visitor value chain—from destination planning, UNESCO heritage conservation, and tour-operator packaging to front-office management, housekeeping, food-and-beverage cost control, and MICE (meetings, incentives, conferences, and exhibitions) management. Graduates must also demonstrate entrepreneurial thinking, hospitality service strategy, and ethical awareness.",
    themes: [
      {
        name: "Tourism Fundamentals, Heritage and Sustainable Development",
        courses: [
          "Introduction to Tourism",
          "Cultural and Natural Heritage Conservation",
          "Sustainable Tourism and Ecotourism",
          "Tourism Impacts and Community Empowerment",
        ],
        focusSummary:
          "Covers tourism systems and visitor motivations, economic, sociocultural, and physical impacts of planned vs. unplanned tourism, UNESCO World Heritage listing criteria, green-hotel practices, ecotourism principles, and community-based tourism governance.",
      },
      {
        name: "Hotel Operations and Hospitality Management",
        courses: [
          "Front Office Operations",
          "Housekeeping Management",
          "Food and Beverage Operations and Cost Control",
          "Hotel Classification and Service Quality",
        ],
        focusSummary:
          "Tests hotel star-rating and property classifications, guest-cycle front-office workflows, housekeeping standards, food-and-beverage inventory control, food-cost percentage calculations, menu engineering, and service-business management strategies.",
      },
      {
        name: "Travel Agency, Tour Operations and MICE Management",
        courses: [
          "Tour Operations and Tour Guiding",
          "Travel Agency and Ticketing Management",
          "Air Transport and International Aviation Organizations",
          "Conventions, Events and MICE Management",
        ],
        focusSummary:
          "Focuses on differences between travel agencies and tour operators, pre-tour preparation and itinerary design, escorted vs. independent package tours, international aviation frameworks (such as ICAO and IATA), and planning conventions, conferences, and events.",
      },
      {
        name: "Tourism Destination Planning, Marketing and Policy",
        courses: [
          "Destination Planning and Management",
          "Hospitality and Tourism Marketing",
          "Tourism Policy, Law and Governance",
        ],
        focusSummary:
          "Examines why destinations are complex multi-stakeholder systems, destination visioning and positioning, attraction typologies, service marketing strategies, national and regional tourism policies, and legal/ethical duties in heritage protection.",
      },
      {
        name: "Hospitality Finance, Entrepreneurship and Research",
        courses: [
          "Financial Management in Hospitality",
          "Tourism and Hospitality Entrepreneurship",
          "Research Methods in Tourism and Hospitality",
        ],
        focusSummary:
          "Assesses revenue and cost-control metrics (RevPAR, occupancy rate, food-cost percentage), MSME venture creation in travel and lodging, operational and marketing research design, and evidence-based advisory skills.",
      },
    ],
    coreCompetencies: [
      "Plan, develop, and position tourism destinations and hospitality products in alignment with multi-stakeholder goals.",
      "Manage core hotel departments—front office, housekeeping, and food & beverage—to meet international service standards.",
      "Design, cost, and execute tour packages, travel facilitation, and MICE events while complying with aviation and travel rules.",
      "Apply sustainable tourism principles, green-hotel practices, and UNESCO heritage conservation criteria to protect Ethiopia's assets.",
      "Calculate and control hospitality operating metrics such as food-cost percentage, inventory turnover, and room revenue.",
      "Launch entrepreneurial tourism ventures and conduct operational or market research to support sector policy and growth.",
    ],
    examFormat: STANDARD_EXAM_FORMAT,
    studyTips: [
      "Practice hospitality cost-control formulas—especially food cost percentage (Food Cost / Food Revenue × 100), occupancy rate, ADR, and RevPAR—as straightforward calculation items appear regularly.",
      "Memorize key international institutions and standards, including UNESCO World Heritage cultural/natural criteria, UNWTO frameworks, and aviation bodies like ICAO (established in 1944) and IATA.",
      "Clearly distinguish the operational roles of travel agencies vs. tour operators, types of tour packages (escorted, hosted, independent), and the stages of pre-tour, on-tour, and post-tour operations.",
      "Study destination management and sustainability concepts carefully, focusing on stakeholder alignment, carrying capacity, and the physical, social, and economic impacts of unplanned tourism.",
    ],
    faqs: [
      {
        question: "Does the Tourism and Hotel Management exam test both hotel operations and broader tourism management?",
        answer:
          "Yes. The exam is evenly balanced between hospitality operations (hotel classification, front office, housekeeping, F&B cost control) and broader tourism management (tour operations, travel agencies, destination positioning, heritage conservation, and MICE).",
      },
      {
        question: "Are Ethiopian heritage sites and national tourism policies covered?",
        answer:
          "Yes. You should understand UNESCO World Heritage criteria as applied to Ethiopia's cultural and natural sites, as well as community empowerment and national/regional tourism governance principles.",
      },
      {
        question: "What kind of numerical questions appear in Food and Beverage Operations?",
        answer:
          "Expect practical operational math such as computing food cost percentage, inventory valuation/control metrics, recipe costing, and basic hotel performance ratios like occupancy and RevPAR.",
      },
      {
        question: "How important is sustainable tourism and green hospitality on the exam?",
        answer:
          "Very important. The MoE 2016 E.C. blueprint specifically highlights green hotels, sustainable tourism, and cultural/natural resource protection as core competencies required of modern Ethiopian graduates.",
      },
    ],
  },

  "developmental-economics": {
    degreeTitle: "Bachelor of Arts (BA) in Development Economics",
    blueprintSource: "curriculum-aligned",
    overview:
      "The Development Economics exit exam assesses a graduate's understanding of why economies grow, why poverty traps persist, and how domestic policies and global forces shape long-term structural transformation. Aligned with Ethiopia's undergraduate Development Economics curriculum, the assessment emphasizes both classical growth theory and multidimensional human development.\n\nCandidates must be able to move seamlessly from formal growth models—such as Harrod-Domar, Solow, and Nurkse's vicious circle of poverty—to practical policy debates around education, gender equality, foreign direct investment (FDI), technology adoption, climate resilience, and globalization. Strong answers distinguish narrow GDP growth from inclusive, sustainable economic development.",
    themes: [
      {
        name: "Theories of Economic Growth and Development",
        courses: [
          "Development Economics I",
          "Classical and Modern Growth Models",
          "Structural Change and Dual-Sector Models",
        ],
        focusSummary:
          "Covers core values of development (sustenance, self-esteem, freedom), economic growth vs. development, Nurkse's vicious circle of poverty, Rostow's stages, the Harrod-Domar capital-output model, Solow exogenous growth, Lewis dual-sector transition, and Kuznets's characteristics of modern economic growth.",
      },
      {
        name: "Development Measurement, Poverty and Human Capital",
        courses: [
          "Welfare Economics and Development Indicators",
          "Poverty and Inequality Analysis",
          "Education, Health and Gender in Development",
        ],
        focusSummary:
          "Examines limitations of GDP per capita, Human Development Index (HDI), Lorenz curves and Gini coefficients, multidimensional poverty indices, returns to education and health investments, and the macroeconomic and social costs of gender inequality.",
      },
      {
        name: "Macroeconomic Policy, Planning and Project Appraisal",
        courses: [
          "Macroeconomics for Developing Economies",
          "Development Planning and Policy Analysis",
          "Project Planning and Cost-Benefit Analysis",
        ],
        focusSummary:
          "Tests fiscal and monetary stabilization, domestic savings mobilization, market vs. planned economic systems, public investment prioritization, shadow pricing, and financial vs. economic project appraisal.",
      },
      {
        name: "Trade, Globalization and Foreign Capital",
        courses: [
          "International Trade and Development",
          "Foreign Direct Investment and Development Finance",
          "Globalization and Regional Integration",
        ],
        focusSummary:
          "Focuses on comparative advantage and terms of trade, import substitution vs. export promotion, benefits and risks of FDI (technology transfer, job creation, capital inflows), foreign aid effectiveness, external debt sustainability, and globalization dynamics.",
      },
      {
        name: "Sustainable Development, Technology and Quantitative Methods",
        courses: [
          "Environmental and Climate Economics",
          "Agricultural and Rural Transformation",
          "Econometrics and Applied Development Research",
        ],
        focusSummary:
          "Assesses climate-change impacts on agricultural and developing economies, green growth and resource sustainability, the role of technological innovation in productivity, and empirical econometric tools used to evaluate development interventions.",
      },
    ],
    coreCompetencies: [
      "Distinguish economic growth from multidimensional economic development using GDP, HDI, and inequality indicators.",
      "Compare classical, neoclassical, and structural-change growth models—including Harrod-Domar, Lewis, and Nurkse's poverty-trap theory.",
      "Evaluate the development impacts of human-capital investments in education, healthcare, and gender equality.",
      "Assess the trade-offs and benefits of foreign direct investment, international trade, technological innovation, and globalization.",
      "Analyze how climate change and environmental degradation threaten long-term growth and design resilient policy responses.",
      "Apply development planning, cost-benefit appraisal, and empirical research methods to guide national and regional policy.",
    ],
    examFormat: STANDARD_EXAM_FORMAT,
    studyTips: [
      "Know the exact assumptions and equations of the Harrod-Domar model (g = s/k), Solow steady-state growth, and Nurkse's supply- and demand-side vicious circles of poverty.",
      "Create a comparison table of development indicators (GDP, GNI, PPP, HDI, Gini, MPI) and memorize the key limitations of GDP (income distribution, informal economy, environmental depletion, non-market work).",
      "Review Kuznets's six characteristics of modern economic growth and Todaro & Smith's three core values and three objectives of development—they appear frequently in conceptual MCQs.",
      "Practice linking contemporary policy drivers—gender inclusion, education, FDI, technology transfer, and climate adaptation—to concrete productivity and welfare channels.",
    ],
    faqs: [
      {
        question: "How does Development Economics differ from the general BA in Economics exit exam?",
        answer:
          "While both share macroeconomic and quantitative foundations, Development Economics focuses far more heavily on growth theories, poverty traps, human capital (education, health, gender), FDI, globalization, and climate impacts in developing countries.",
      },
      {
        question: "Which textbook frameworks are most closely aligned with the exam questions?",
        answer:
          "Standard Ethiopian undergraduate courses draw heavily on Todaro & Smith's Economic Development—especially the core values of development, Harrod-Domar, Lewis, Nurkse, Kuznets, and human-capital chapters.",
      },
      {
        question: "Should I expect heavy mathematical derivations in Development Economics?",
        answer:
          "Most questions are conceptual and analytical rather than derivation-heavy, though you should understand the intuition and basic algebraic relationships behind Harrod-Domar, savings rates, capital-output ratios, and Gini/poverty measures.",
      },
      {
        question: "How are globalization and climate change tested on the exam?",
        answer:
          "Questions typically ask you to evaluate specific channels—such as how FDI transfers technology and capital, how globalization expands market access while creating competitive pressures, and how climate shocks disrupt agriculture and infrastructure.",
      },
    ],
  },

  "economics-and-management": {
    degreeTitle: "Bachelor of Arts (BA) in Economics and Management",
    blueprintSource: "curriculum-aligned",
    overview:
      "The Economics and Management exit exam bridges economic resource-allocation thinking with institutional leadership, human resource management, and public-sector planning. Grounded in Ethiopia's interdisciplinary undergraduate curriculum and historical exit-exam patterns, it tests whether graduates can manage organizations effectively while evaluating the financial and social efficiency of policies, programs, and investments.\n\nCandidates face questions spanning organizational behavior, transformational leadership, Lewin's change model, workforce planning, micro- and macro-level planning, project investment appraisal, and parametric statistical testing. Particular attention is also given to public-service and educational-sector economics—such as the financial cost of school dropouts, institutional supervision, and Ethiopia's national policy frameworks.",
    themes: [
      {
        name: "Organizational Leadership, Behavior and Change Management",
        courses: [
          "Principles of Management",
          "Organizational Behavior",
          "Leadership and Organizational Change",
        ],
        focusSummary:
          "Covers organizations as social entities, employee motivation theories, transformational vs. transactional leadership competencies, advantages and pitfalls of group decision-making, and Kurt Lewin's three-stage force-field change model (unfreezing, changing, refreezing).",
      },
      {
        name: "Human Resource Planning and Institutional Supervision",
        courses: [
          "Human Resource Management",
          "Workforce Planning and Performance Management",
          "Institutional Supervision and Administration",
        ],
        focusSummary:
          "Tests human-resource requirements forecasting, recruitment and capacity alignment, determinants of employee work performance, supportive vs. directive supervisory roles, and managing public or institutional workforces.",
      },
      {
        name: "Applied Economics, Cost-Benefit and Public Policy Analysis",
        courses: [
          "Microeconomics and Resource Allocation",
          "Economics of Education and Public Services",
          "National Policy Analysis and Reform",
        ],
        focusSummary:
          "Focuses on private and social returns to human-capital investment, financial and economic implications of wastage (such as student dropouts), cost-benefit inquiry in public services, and Ethiopia's Education and Training Policy (1994) and institutional reform context.",
      },
      {
        name: "Strategic Planning and Project Management",
        courses: [
          "Micro and Macro Institutional Planning",
          "Globalization and Strategic Management",
          "Project Planning, Investment and Evaluation",
        ],
        focusSummary:
          "Examines micro-level vs. macro-level planning scopes, incorporating globalization trends into strategic plans, distinguishing physical vs. non-physical project investments, and monitoring and evaluating institutional projects.",
      },
      {
        name: "Quantitative Research Methods and Applied Statistics",
        courses: [
          "Research Methodology and Survey Design",
          "Applied and Inferential Statistics",
          "Data-Driven Managerial Decision Making",
        ],
        focusSummary:
          "Assesses research design classifications (descriptive, survey, experimental, correlational), numerical description in survey research, and parametric vs. non-parametric hypothesis testing—including small-sample two-sample t-tests.",
      },
    ],
    coreCompetencies: [
      "Lead public and private institutions using transformational leadership, sound supervision, and group decision-making practices.",
      "Guide organizational change systematically using force-field analysis and employee motivation frameworks.",
      "Conduct human resource planning and performance evaluation to align workforce skills with organizational goals.",
      "Evaluate the financial and economic costs and benefits of public investments, social programs, and human-capital wastage.",
      "Formulate micro- and macro-level strategic plans and appraise physical and operational project investments.",
      "Design survey and empirical studies and select appropriate parametric statistical tests (such as t-tests) for managerial evidence.",
    ],
    examFormat: STANDARD_EXAM_FORMAT,
    studyTips: [
      "Master core organizational models—especially Kurt Lewin's three-stage change process, transformational vs. transactional leadership, and the pros/cons of group decision-making.",
      "Review public-sector and educational economics concepts: private vs. social costs and benefits, internal efficiency, and the financial wastage caused by dropouts and repetition.",
      "Brush up on research methodology terminology and statistical test selection—know when to use a t-test (small samples, unknown population variance) vs. z-test or non-parametric alternatives.",
      "Study the distinction between micro-planning and macro-planning, physical vs. working-capital project investments, and key historical milestones in Ethiopia's 1994 Education and Training Policy.",
    ],
    faqs: [
      {
        question: "Why do Economics and Management questions include public-school and education-policy scenarios?",
        answer:
          "In Ethiopia's higher-education context, Economics and Management exams frequently draw on institutional administration, economics of education (such as dropout cost analysis), and national policy frameworks alongside general management and economics.",
      },
      {
        question: "What statistical concepts are most important for this exam?",
        answer:
          "Focus on survey research principles, research-design naming conventions, sampling methods, and choosing the right parametric test—especially independent and paired t-tests for small samples.",
      },
      {
        question: "How is project management tested in Economics and Management?",
        answer:
          "Expect questions distinguishing physical investments (buildings, equipment, infrastructure) from operating costs, as well as the stages of project identification, planning, implementation, and cost-benefit evaluation.",
      },
      {
        question: "Which leadership and change frameworks should I memorize?",
        answer:
          "Pay special attention to transformational leadership ('empowering followers to live the vision'), Kurt Lewin's unfreeze-change-refreeze force-field model, supervisory duties, and motivational theories.",
      },
    ],
  },
};
