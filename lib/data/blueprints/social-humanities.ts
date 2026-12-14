import type { DepartmentGuide } from "./types";

const STANDARD_EXAM_FORMAT = {
  totalQuestions: 100,
  durationMinutes: 180,
  passingScorePercent: 50,
  questionFormat: "Multiple Choice Questions (Single Best Answer)",
} as const;

export const socialHumanitiesGuides: Record<string, DepartmentGuide> = {
  "afaan-oromo-and-literature-exit-exam": {
    degreeTitle:
      "Bachelor of Arts (BA) in Afan Oromo, Literature and Communication",
    blueprintSource: "official-moe",
    totalCoreCourses: 14,
    totalCreditHours: "43 Credit Hours",
    overview:
      "The national exit examination for Afan Oromo, Literature and Communication evaluates graduating students across four core pillars: academic language skills and research, structural and applied linguistics, Oromo literary genres, and professional communication. Grounded in Ethiopia's Ministry of Education test blueprint, the exam checks whether candidates can move smoothly from analyzing speech sounds and sentence structures to interpreting Oromo prose, poetry, and drama.\n\nBeyond classroom mastery, the assessment measures practical readiness for careers in secondary teaching, regional and national media, publishing, translation, and public relations. Candidates should expect scenario-based and analytical questions that test how well they apply linguistic standardization, critical reading, ethical journalism, and organizational communication in real Ethiopian contexts.",
    themes: [
      {
        name: "Language Skills and Research",
        weightPercent: 23.25,
        creditHours: "10 Credit Hours",
        courses: [
          "Afan Oromo Writing II",
          "Reading Skills",
          "Language Research Methodology",
        ],
        focusSummary:
          "Assesses advanced paragraph and essay composition, critical reading strategies for coherence and style, and designing language research proposals and reports.",
      },
      {
        name: "Linguistics",
        weightPercent: 34.88,
        creditHours: "15 Credit Hours",
        courses: [
          "Phonetics and Afan Oromo Phonology",
          "Afan Oromo Morphology",
          "Afan Oromo Syntax",
          "Afan Oromo Semantics and Pragmatics",
          "Language Planning and Standardization",
        ],
        focusSummary:
          "The largest share of the exam, covering Afaan Oromoo articulatory phonetics, phonemes and allophones, inflectional and derivational morphology, phrase structure and relative clauses, lexical/pragmatic meaning, and language policy models.",
      },
      {
        name: "Literature",
        weightPercent: 20.93,
        creditHours: "9 Credit Hours",
        courses: ["Oromo Novel", "Oromo Poetry", "Oromo Drama"],
        focusSummary:
          "Tests critical appreciation and genre analysis across Oromo prose fiction, poetic devices and forms, and dramatic structure and performance elements.",
      },
      {
        name: "Communication",
        weightPercent: 20.93,
        creditHours: "9 Credit Hours",
        courses: [
          "Fundamentals of Journalism",
          "Introduction to Communication",
          "Public Relations",
        ],
        focusSummary:
          "Evaluates news gathering and interviewing techniques, journalistic ethics, human communication models, and ethical public relations campaign planning.",
      },
    ],
    coreCompetencies: [
      "Analyze Afaan Oromoo phonological, morphological, syntactic, and semantic structures using standard linguistic frameworks.",
      "Critically interpret and evaluate Oromo novels, poetry, drama, and oral literary traditions.",
      "Compose coherent, stylistically appropriate essays, reports, and professional texts in Afaan Oromoo.",
      "Design and execute small-scale research proposals and reports on language, literature, and sociolinguistic issues.",
      "Apply journalistic interviewing, editing, and ethical standards for print and broadcast media.",
      "Plan and manage ethical public relations and institutional communication strategies for public and private organizations.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Prioritize the Linguistics theme first: at nearly 35% of the blueprint, solid command of Afaan Oromoo phonology, morpheme segmentation, and phrase structure rules yields the highest score return.",
      "Practice distinguishing inflectional from derivational morphemes and analyzing relative clause constructions directly on Afaan Oromoo sentences rather than memorizing English definitions alone.",
      "Review the structural elements of Oromo novel, poetry, and drama side by side so you can quickly identify narrative techniques, poetic figures, and dramatic genres in short excerpt questions.",
      "Drill Language Research Methodology (9.3% on its own) alongside Journalism and PR ethics, paying special attention to proposal structure, research methods, and PR communication models.",
    ],
    faqs: [
      {
        question:
          "Which single course carries the highest weight in the Afan Oromo exit exam blueprint?",
        answer:
          "Language Research Methodology carries 4 credit hours (9.3% of the exam), making it the single highest-weighted course, while each of the other 13 core courses carries 3 credit hours (about 6.97% each).",
      },
      {
        question:
          "Does the exam focus more on literature or linguistics for Afan Oromo graduates?",
        answer:
          "Linguistics carries the largest theme weight at 34.88% across five courses, whereas Literature accounts for 20.93% across three courses (Oromo Novel, Poetry, and Drama).",
      },
      {
        question:
          "Are journalism and public relations really tested in an Afan Oromo language degree?",
        answer:
          "Yes. The Communication theme makes up 20.93% of the blueprint, covering Fundamentals of Journalism, Introduction to Communication, and Public Relations to prepare graduates for media and institutional roles.",
      },
      {
        question:
          "What aspects of Language Planning and Standardization are most commonly assessed?",
        answer:
          "Expect questions on corpus, status, and acquisition planning, standardization models, language policy theories, and how these frameworks apply to the development of local languages like Afaan Oromoo.",
      },
    ],
  },

  "amharic-language-and-literature": {
    degreeTitle:
      "Bachelor of Arts (BA) in Ethiopian Languages and Literature — Amharic",
    blueprintSource: "official-moe",
    totalCoreCourses: 14,
    totalCreditHours: "42 Credit Hours",
    overview:
      "The national exit exam for Ethiopian Languages and Literature — Amharic measures graduates' mastery of Amharic linguistics, literary analysis, and practical communication skills. Designed around the Ministry of Education's Band 6 specification, it ensures candidates can analyze language structure, interpret Ethiopia's rich written and oral literary heritage, and produce clear, accurate professional writing.\n\nBecause graduates enter teaching, media, translation, publishing, and public communication roles across Ethiopia, the exam balances theoretical linguistic knowledge with applied skills. Questions span everything from Amharic phonology, morphology, and syntax to translation theory, poetic critique, technical writing, and public relations.",
    themes: [
      {
        name: "Language and Linguistics",
        weightPercent: 35.71,
        creditHours: "15 Credit Hours",
        courses: [
          "Amharic Syntax",
          "Amharic Phonology and Morphology",
          "Language and Society",
          "Translation Theory and Practice",
          "Survey of Ethiopian Languages",
        ],
        focusSummary:
          "Covers Amharic sound systems, root-and-pattern morphology, clause and sentence syntax, sociolinguistic variation, translation principles, and Ethiopia's Afroasiatic and Nilo-Saharan language families.",
      },
      {
        name: "Literature",
        weightPercent: 35.71,
        creditHours: "15 Credit Hours",
        courses: [
          "Literary Readings and Human Concern",
          "Fundamentals of Literature",
          "Amharic Poetry",
          "Survey of Ethiopian Literature",
          "Amharic Oral Literature",
        ],
        focusSummary:
          "Assesses core literary elements and genres, Amharic poetic forms and qene/imagery traditions, historical eras of Ethiopian literature, and the functions and classification of oral literature.",
      },
      {
        name: "Language Skills",
        weightPercent: 28.57,
        creditHours: "12 Credit Hours",
        courses: [
          "Basic Writing Skills",
          "Technical Writing",
          "Critical Reading and Text Analysis",
          "Introduction to Public Relations",
        ],
        focusSummary:
          "Focuses on effective paragraph and formal letter/report writing, technical documentation standards, critical text evaluation, and foundational public relations principles.",
      },
    ],
    coreCompetencies: [
      "Analyze Amharic phonological, morphological, and syntactic structures accurately.",
      "Classify Ethiopian language families and explain sociolinguistic dynamics in multilingual settings.",
      "Apply translation theories and equivalence strategies to render texts faithfully across languages.",
      "Interpret and critique Amharic poetry, prose, oral literature, and major periods of Ethiopian literary history.",
      "Produce clear, well-structured formal letters, technical reports, and analytical texts in Amharic.",
      "Apply foundational public relations and organizational communication principles ethically.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Give equal anchor time to Language & Linguistics (35.71%) and Literature (35.71%)—together they represent over 71% of the entire exam.",
      "Create a comparison chart of Ethiopia's four major language super-families (Semitic, Cushitic, Omotic, Nilo-Saharan) and their key features for Survey of Ethiopian Languages.",
      "Practice analyzing Amharic poetic devices, rhyme schemes, and oral genres (proverbs, folktales, war chants, and work songs) using concrete examples rather than abstract definitions.",
      "Do not overlook Language Skills (28.57%): review formal business letter formats, technical report components, critical reading inference techniques, and PR stakeholder tools.",
    ],
    faqs: [
      {
        question:
          "How are exam items distributed across the 14 core courses in the Amharic blueprint?",
        answer:
          "Each of the 14 selected core courses carries equal weight (3 credit hours, or approximately 7.14% of the exam), giving Linguistics 35.71%, Literature 35.71%, and Language Skills 28.57%.",
      },
      {
        question:
          "What kind of questions appear from Translation Theory and Practice?",
        answer:
          "Questions typically test translation methods (literal, semantic, communicative), cultural equivalence challenges, handling idioms and proverbs, and evaluating translated passages for accuracy and naturalness.",
      },
      {
        question:
          "Why is Survey of Ethiopian Languages included in an Amharic program exit exam?",
        answer:
          "Amharic graduates work in Ethiopia's multilingual education, media, and cultural sectors, so understanding genetic classification, language contact, and sociolinguistic diversity across Ethiopia is a core competency.",
      },
      {
        question:
          "How can I prepare effectively for Technical Writing and Basic Writing Skills in an MCQ format?",
        answer:
          "Focus on identifying sentence errors, paragraph unity and coherence, appropriate tone for formal applications and memos, and the exact sequence and purpose of technical report sections.",
      },
    ],
  },

  "educational-planning-and-management": {
    degreeTitle:
      "Bachelor of Arts (BA) in Educational Planning and Management",
    blueprintSource: "official-moe",
    overview:
      "The national exit examination for Educational Planning and Management (EdPM) assesses whether graduating students can plan, lead, supervise, and evaluate schools and regional education systems effectively. Anchored in the Ministry of Education's five-theme Band 6 blueprint, it connects macro-level education policy and economics of education with day-to-day school leadership and resource stewardship.\n\nCandidates are tested on practical administrative decision-making as well as foundational theory. Expect scenario-based questions involving dropout cost analysis, micro-planning and school mapping, participative versus contingency leadership, resistance to organizational change, instructional supervision, and educational research design.",
    themes: [
      {
        name: "Planning in Education",
        courses: [
          "Educational Planning",
          "Micro-Planning and School Mapping",
          "Economics of Education",
          "Policy Analysis in Education",
        ],
        focusSummary:
          "Covers macro and micro educational planning, school mapping, human capital theory, internal efficiency and financial implications of dropout/repetition, and policy-making models including incrementalism and impact assessment.",
      },
      {
        name: "Leadership in Education",
        courses: [
          "Educational Leadership and Organization",
          "Organizational Behavior in Education",
          "Change Management in Education",
          "Managerial Communication",
        ],
        focusSummary:
          "Tests trait, behavioral, participative, and contingency leadership theories, McGregor's Theory X and Y, group dynamics, Kurt Lewin's force-field change model, managing resistance to change, and organizational communication flows.",
      },
      {
        name: "Resource Management in Education",
        courses: [
          "Human Resource Management in Education",
          "Educational Finance and Material Management",
          "Staff Training and Professional Development",
        ],
        focusSummary:
          "Focuses on job analysis and job descriptions, recruitment and appraisal, identifying individual and institutional training needs, budgeting, and equitable allocation of school finances and facilities.",
      },
      {
        name: "Supervision in Education",
        courses: [
          "Instructional Supervision",
          "Quality Assurance in Education",
          "School Improvement Programs",
        ],
        focusSummary:
          "Evaluates clinical and collaborative supervision models, classroom observation and teacher mentoring, ethical responsibilities of supervisors, and school-based quality improvement cycles.",
      },
      {
        name: "Research in Education",
        courses: [
          "Educational Research Methods",
          "Action Research in Education",
          "Educational Project Monitoring and Evaluation",
        ],
        focusSummary:
          "Assesses formulating educational research problems, quantitative and qualitative designs, school-based action research, data interpretation, and evaluating educational interventions.",
      },
    ],
    coreCompetencies: [
      "Formulate strategic, operational, and micro-level educational plans using demographic and efficiency indicators.",
      "Analyze educational policies and evaluate the economic returns and internal efficiency of schooling.",
      "Apply appropriate leadership styles, change management frameworks, and managerial communication strategies in school settings.",
      "Manage human, financial, and material educational resources transparently, including staffing and training needs assessment.",
      "Conduct supportive instructional supervision and quality assurance practices that improve classroom teaching.",
      "Design and execute educational and action research to inform evidence-based institutional decisions.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Master classical leadership and motivation theories (Trait, Behavioral, Contingency/Situational, Participative, McGregor's Theory X/Y) through school-principal scenarios rather than rote lists.",
      "Review Economics of Education concepts closely—especially human capital theory, private vs. social rates of return, and how student dropout and repetition create educational wastage.",
      "Contrast educational policy models (rational-comprehensive, incremental, mixed-scanning) and memorize Kurt Lewin's three-stage change model (unfreezing, changing, refreezing) alongside sources of resistance.",
      "Distinguish administrative inspection from supportive instructional supervision, focusing on how supervisors improve teacher performance and student learning outcomes.",
    ],
    faqs: [
      {
        question:
          "What are the five official themes in the EdPM national exit exam blueprint?",
        answer:
          "The MoE blueprint organizes EdPM competencies into five themes: Planning in Education, Leadership in Education, Resource Management in Education, Supervision in Education, and Research in Education.",
      },
      {
        question:
          "Are questions in EdPM mostly theoretical or scenario-based?",
        answer:
          "A large share of questions use short school or woreda education office scenarios—such as diagnosing a principal's leadership assumption, assessing the financial impact of high school dropouts, or selecting a staff training needs question.",
      },
      {
        question:
          "How heavily is Economics of Education tested under Planning in Education?",
        answer:
          "It is a recurring anchor topic, testing human capital theory, cost-benefit analysis, internal efficiency indicators (dropout, repetition, survival rates), and education financing.",
      },
      {
        question:
          "What should I focus on in Supervision in Education?",
        answer:
          "Focus on the primary goal of instructional supervision (improving teaching and learning), clinical supervision stages, collegial coaching, and how supervisors build trust rather than merely policing teachers.",
      },
    ],
  },

  english: {
    degreeTitle:
      "Bachelor of Arts (BA) in English Language and Literature",
    blueprintSource: "official-moe",
    totalCoreCourses: 15,
    totalCreditHours: "46 Credit Hours",
    overview:
      "The national exit exam for English Language and Literature measures graduates' linguistic accuracy, fluency, analytical reading, and professional communication across five MoE blueprint themes. Given English's central role as a medium of instruction in Ethiopian secondary and higher education as well as diplomacy, commerce, and media, the exam places its heaviest emphasis on core language skills alongside linguistics, literature, communication, and research.\n\nCandidates should prepare for a mix of applied language tasks and conceptual questions. From identifying paragraph structure, tense usage, and discourse markers to critiquing literary texts, evaluating translations, copy-editing drafts, and extracting research variables, the exam tests practical competence across 15 core undergraduate courses.",
    themes: [
      {
        name: "Major Language Skills and Associated Proficiencies",
        weightPercent: 45.65,
        creditHours: "21 Credit Hours",
        courses: [
          "Listening Skills",
          "Spoken English II",
          "Advanced Speech",
          "Reading Skills",
          "Sophomore English",
          "Advanced Writing II",
          "English Grammar in Use",
        ],
        focusSummary:
          "Nearly half the exam, testing main-idea and inference comprehension in listening/dialogues and academic reading, paragraph and essay modes, punctuation, error identification, prepositions, tenses, and relative clauses.",
      },
      {
        name: "Language and Linguistics",
        weightPercent: 19.56,
        creditHours: "9 Credit Hours",
        courses: [
          "Introduction to Language and Linguistics",
          "Translation and Interpretation",
          "Discourse Analysis",
        ],
        focusSummary:
          "Assesses human language origins and linguistic subsystems, phrase structure rules, translation theories and evaluation, discourse markers, textual cohesion, and contextual language critique.",
      },
      {
        name: "Literature",
        weightPercent: 13.04,
        creditHours: "6 Credit Hours",
        courses: [
          "Fundamentals of Literature",
          "Literary Theory and Criticism",
        ],
        focusSummary:
          "Covers major literary genres, narrative and poetic elements, figurative techniques, and applying formalist, Marxist, feminist, and reader-response critical theories to literary texts.",
      },
      {
        name: "Journalism and Communication",
        weightPercent: 13.04,
        creditHours: "6 Credit Hours",
        courses: ["Editing and Proofreading", "Public Relations"],
        focusSummary:
          "Evaluates copy-editing and proofreading accuracy, revising sentences and paragraphs for clarity, writing headlines and captions, and managing organizational public relations channels.",
      },
      {
        name: "Research and Report Writing",
        weightPercent: 8.69,
        creditHours: "4 Credit Hours",
        courses: ["Fundamentals of Research and Report Writing"],
        focusSummary:
          "Tests the stages of conducting small-scale language or literary research, identifying research variables from a title, applying research ethics and methods, and structuring formal research reports.",
      },
    ],
    coreCompetencies: [
      "Demonstrate high grammatical accuracy and fluency across spoken and written English contexts.",
      "Comprehend, summarize, and draw logical inferences from complex academic reading and dialogue texts.",
      "Describe English and human language structures using core linguistic and discourse analysis frameworks.",
      "Translate and evaluate texts to and from English using established translation principles.",
      "Analyze and critique literary works using genre conventions and major literary criticism theories.",
      "Edit, proofread, and manage clear organizational and public relations communications, as well as structured research reports.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Spend almost half your revision time on Theme 1 (45.65%): drill academic reading inference, dialogue pragmatics, modes of writing (narrative, descriptive, expository, argumentative), tenses, prepositions, and relative clauses.",
      "Practice copy-editing short passages—spotting agreement errors, misplaced modifiers, punctuation mistakes, and weak headlines—to score easily in Editing and Proofreading.",
      "Build a one-page summary of major literary theories (Formalism, Structuralism, Feminism, Marxism, Postcolonialism) and discourse markers so you can apply them quickly to unseen excerpts.",
      "Do not neglect Fundamentals of Research and Report Writing: as a 4-credit course (8.69%), it carries more weight than any other individual course in the blueprint.",
    ],
    faqs: [
      {
        question:
          "How is Listening Skills tested on a computer-based multiple-choice exit exam?",
        answer:
          "In the written MCQ format, Listening and Spoken English competencies are tested through short dialogue transcripts and communicative scenarios where you identify main ideas, speaker intent, inferences, and appropriate functional expressions.",
      },
      {
        question:
          "Which theme has the biggest impact on my English exit exam score?",
        answer:
          "Major Language Skills and Associated Proficiencies dominates the blueprint at 45.65% (21 of 46 credit hours), spanning seven courses from Reading and Writing to English Grammar in Use.",
      },
      {
        question:
          "What specific grammar topics are highlighted in the official MoE blueprint?",
        answer:
          "The blueprint explicitly highlights prepositions in context, tense application, relative clauses, punctuation usage, and locating common structural errors in written paragraphs.",
      },
      {
        question:
          "How detailed are the Literature questions on the English exit exam?",
        answer:
          "Literature accounts for 13.04% across two courses and emphasizes identifying literary genres, elements, and techniques as well as applying literary criticism frameworks rather than memorizing obscure plot trivia.",
      },
    ],
  },

  law: {
    degreeTitle: "Bachelor of Laws (LL.B)",
    blueprintSource: "official-moe",
    totalCoreCourses: 17,
    totalCreditHours: "70 Credit Hours",
    overview:
      "Ethiopia's LL.B national exit examination is a rigorous, comprehensive assessment spanning 17 core courses and 70 credit hours across four legal domains: Private Law, Public Law, Laws of Procedure and Skills, and Miscellaneous Courses. Building on Ethiopia's long tradition of national law exit exams, the MoE blueprint tests both doctrinal mastery of Ethiopian codes and proclamations and the ability to resolve hypothetical legal disputes.\n\nGraduates are expected to think like practicing jurists—interpreting provisions of the FDRE Constitution, the Civil Code, the Revised Family Code, the Criminal Code, the Commercial Code, and procedural laws. Rather than pure memorization, questions frequently present fact patterns requiring issue spotting, statutory application, jurisdictional analysis, and ethical judgment.",
    themes: [
      {
        name: "Private Law",
        weightPercent: 34,
        creditHours: "24 Credit Hours",
        courses: [
          "Law of Successions",
          "Family Law",
          "Law of Contracts",
          "Law of Extra-Contractual Liabilities",
          "General Property Law",
          "Law of Traders and Business Organizations",
        ],
        focusSummary:
          "Covers intestate and testate succession, marriage and irregular unions, contract formation, non-performance, remedies and extinction, fault and strict tort liability, property regimes under Ethiopian law, and commercial entities, bankruptcy, and winding up.",
      },
      {
        name: "Public Law",
        weightPercent: 34,
        creditHours: "24 Credit Hours",
        courses: [
          "Constitutional Law",
          "Criminal Law I & II",
          "Tax Law",
          "Public International Law",
          "Human Rights Law",
        ],
        focusSummary:
          "Assesses FDRE constitutionalism and federalism, criminal liability, defenses and special offenses, Ethiopian tax categories and administration, treaties, customary international law and use of force, and domestic/international human rights protections.",
      },
      {
        name: "Laws of Procedure and Skills",
        weightPercent: 17,
        creditHours: "12 Credit Hours",
        courses: [
          "Law of Evidence",
          "Law of Criminal Procedure",
          "Law of Civil Procedure",
        ],
        focusSummary:
          "Tests jurisdiction, joinder and representative suits, framing pleadings, pre-trial objections, burden and admissibility of evidence, arrest/bail/trial stages in criminal cases, and appellate review.",
      },
      {
        name: "Miscellaneous Courses",
        weightPercent: 15,
        creditHours: "10 Credit Hours",
        courses: ["Employment Law", "Legal Ethics", "Jurisprudence"],
        focusSummary:
          "Evaluates individual and collective labor relations, collective bargaining and industrial dispute organs, lawyers' duties of confidentiality, impartiality and discipline, and major schools of legal philosophy.",
      },
    ],
    coreCompetencies: [
      "Interpret and apply Ethiopian substantive private law codes (Contracts, Torts, Property, Family, Successions, and Commercial Law) to hypothetical cases.",
      "Analyze constitutional federalism, criminal responsibility, tax obligations, human rights norms, and public international law rules.",
      "Determine proper court jurisdiction, draft/evaluate pleadings, and apply Ethiopian civil and criminal procedural and evidentiary rules.",
      "Resolve employment and collective labor disputes in line with Ethiopian labor proclamation standards.",
      "Uphold judicial and advocate professional ethics, confidentiality, independence, and anti-corruption norms.",
      "Critically compare major jurisprudential schools of thought and connect legal theory to Ethiopia's legal system.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Anchor your schedule around Private Law (34%) and Public Law (34%), which together account for 68% of the exam—paying extra attention to high-credit courses like Contracts, Criminal Law, and Traders & Business Organizations.",
      "Always study with the updated Ethiopian statutes in mind, especially the 2021 Commercial Code revisions, the Revised Family Code, the Labor Proclamation, and FDRE Federal Supreme Court Cassation decisions.",
      "Practice IRAC-style issue spotting on short hypothetical scenarios: identify the exact legal issue (e.g., non-joinder, void vs. voidable contract, strict liability, or jurisdictional defect) before looking at the options.",
      "Do not underestimate Procedure (17%) and Miscellaneous Courses (15%)—Evidence, Civil/Criminal Procedure, Employment Law, and Legal Ethics offer high-yield, rule-bound points.",
    ],
    faqs: [
      {
        question:
          "How are the four themes weighted in the official LL.B exit exam blueprint?",
        answer:
          "Private Law and Public Law each carry 34% (24 credit hours each), Laws of Procedure and Skills carries 17% (12 credit hours), and Miscellaneous Courses (Employment Law, Legal Ethics, Jurisprudence) carries 15% (10 credit hours).",
      },
      {
        question:
          "Do I need to memorize exact article numbers from Ethiopian codes?",
        answer:
          "Exact article numbers are rarely the focus; instead, questions test whether you know the substantive rule, legal elements, exceptions, and outcomes under Ethiopian codes and the FDRE Constitution.",
      },
      {
        question:
          "Which procedural issues are most frequently tested in Civil and Criminal Procedure?",
        answer:
          "Commonly tested areas include material and local jurisdiction, joinder of parties and causes of action, preliminary objections, bail and arrest procedures, burden of proof, and grounds for appeal or review.",
      },
      {
        question:
          "What makes Legal Ethics and Jurisprudence important on the LL.B exit exam?",
        answer:
          "Together with Employment Law they account for 15% of the exam, testing ethical dilemmas (confidentiality, conflict of interest, impartiality) and distinctions among natural law, legal positivism, realism, and sociological jurisprudence.",
      },
    ],
  },

  sociology: {
    degreeTitle: "Bachelor of Arts (BA) in Sociology",
    blueprintSource: "official-moe",
    totalCoreCourses: 15,
    totalCreditHours: "53 Credit Hours",
    overview:
      "The national exit examination for Sociology evaluates graduates' ability to apply the sociological imagination to Ethiopia's diverse social institutions, development challenges, and policy environments. Structured across six themes and 15 core courses totaling 53 credit hours, the MoE blueprint integrates classical and contemporary social theory with qualitative and quantitative research methods, project planning, and rural-urban transformation.\n\nGraduates are expected to move beyond textbook definitions to analyze real-world Ethiopian realities—including family and religious change, ethnic and class identities, poverty and social intervention, crime and corrections, and rapid urbanization. The exam tests conceptual mastery, empirical research literacy, and compassionate, evidence-based approaches to social development.",
    themes: [
      {
        name: "Social Institutions",
        weightPercent: 20.75,
        creditHours: "11 Credit Hours",
        courses: [
          "Social Institutions I: Sociology of Family, Education and Religion",
          "Social Institutions II: Political Sociology and Sociology of Law",
          "Sociology of Work, Industry and Organizations",
        ],
        focusSummary:
          "Examines the structure and transformation of family, education, religion, political power, legal systems, and modern labor markets including employment, underemployment, and organizational behavior.",
      },
      {
        name: "Sociological Theory",
        weightPercent: 15.09,
        creditHours: "8 Credit Hours",
        courses: [
          "Sociological Theories I: Classical Perspectives",
          "Sociological Theories II: Contemporary Perspectives",
        ],
        focusSummary:
          "Tests foundational thinkers (Comte, Marx, Durkheim, Weber, Simmel) alongside contemporary frameworks such as structural functionalism, conflict theory, symbolic interactionism, feminism, and postmodernism.",
      },
      {
        name: "Social Research Methods",
        weightPercent: 11.32,
        creditHours: "6 Credit Hours",
        courses: [
          "Social Research Methods I: Qualitative Research Methods",
          "Social Research Methods II: Quantitative Research Methods",
        ],
        focusSummary:
          "Assesses research design, sampling strategies, ethnography and in-depth interviewing, survey instrumentation, measurement levels, statistical software literacy, and ethical data analysis.",
      },
      {
        name: "Social Policy, Planning and Project Administration",
        weightPercent: 11.32,
        creditHours: "6 Credit Hours",
        courses: [
          "Social Policy and Planning",
          "Project Design and Management",
        ],
        focusSummary:
          "Focuses on social policy formulation and welfare regimes, participatory planning, project cycle management (identification, logical framework, monitoring, and evaluation).",
      },
      {
        name: "Social Problems, Issues, and Intervention Methods",
        weightPercent: 20.75,
        creditHours: "11 Credit Hours",
        courses: [
          "Social Problems and Methods of Intervention I",
          "Social Identities: Class, Ethnicity and Nationalism",
          "Criminology and Correctional Administration",
        ],
        focusSummary:
          "Covers root causes and interventions for poverty and vulnerability, theoretical perspectives on social class, ethnicity and nationalism, criminological theories of deviance, and correctional/rehabilitation systems.",
      },
      {
        name: "Social Change and Development",
        weightPercent: 20.75,
        creditHours: "11 Credit Hours",
        courses: [
          "Sociology of Modernization and Development",
          "Rural Sociology and Rural Development",
          "Urban Sociology",
        ],
        focusSummary:
          "Evaluates modernization, dependency and world-systems theories, rural land tenure, indigenous institutions and livelihoods, and phases and challenges of urbanization in Ethiopia.",
      },
    ],
    coreCompetencies: [
      "Critically apply classical and contemporary sociological theories to explain social structures and cultural change.",
      "Design and execute qualitative and quantitative sociological research projects ethically and accurately.",
      "Analyze the workings of core social institutions including family, religion, education, politics, law, and work.",
      "Formulate, monitor, and evaluate social policies and community development projects.",
      "Diagnose social problems, identity dynamics, and criminological issues to recommend culturally sensitive interventions.",
      "Evaluate rural and urban development processes and advocate for vulnerable populations in Ethiopia.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Build a master comparison matrix of Classical (Marx, Weber, Durkheim) and Contemporary theories (Functionalism, Symbolic Interactionism, Conflict, Exchange, Feminist) and practice applying each lens to Ethiopian social issues.",
      "Give balanced focus to the three 11-credit themes—Social Institutions, Social Problems & Intervention, and Social Change & Development—which together represent over 62% of the blueprint.",
      "Review the exact differences between qualitative designs (ethnography, phenomenology, grounded theory) and quantitative designs (surveys, probability sampling, variables, validity/reliability).",
      "Connect Rural and Urban Sociology directly to Ethiopian contexts such as agrarian land tenure, indigenous self-help associations (idir/iqub), rural-urban migration, and informal settlements.",
    ],
    faqs: [
      {
        question:
          "Why does the official Sociology blueprint PDF mention 120 items while the exit exam has 100 questions?",
        answer:
          "The original 2015 E.C. Sociology blueprint manual allocated 120 items proportionally across 53 credit hours, but the standardized national exit exam administration delivers 100 multiple-choice questions in 180 minutes using the same theme proportions.",
      },
      {
        question:
          "Which Sociology themes carry the largest share of questions?",
        answer:
          "Three themes tie for the largest credit share at 11 credit hours (~20.75%) each: Social Institutions, Social Problems/Issues/Intervention Methods, and Social Change and Development.",
      },
      {
        question:
          "Are statistics and software concepts tested in Social Research Methods?",
        answer:
          "Yes. Expect conceptual questions on levels of measurement, probability vs. non-probability sampling, hypothesis testing, qualitative coding, and the role of statistical software in social research rather than heavy hand calculations.",
      },
      {
        question:
          "How is Criminology and Correctional Administration tested in a Sociology exam?",
        answer:
          "Questions emphasize sociological theories of deviance and crime (strain, labeling, differential association, social control) along with rehabilitation, restorative justice, and correctional administration principles.",
      },
    ],
  },

  "adult-education-and-community-development": {
    degreeTitle:
      "Bachelor of Arts (BA) in Adult Education and Community Development",
    blueprintSource: "curriculum-aligned",
    overview:
      "This curriculum-aligned study guide prepares graduates of Adult Education and Community Development (AECD) for Ethiopia's national exit examination by mapping the core undergraduate courses and competency areas emphasized across Ethiopian universities. It centers on Ethiopia's National Adult Education Strategy, functional literacy programming, participatory community development, and gender-responsive empowerment.\n\nCandidates should prepare for both conceptual questions and applied community-work scenarios. Exam items regularly assess adult learning models, multicultural education dimensions, indigenous knowledge transmission, community needs assessment, instructional supervision in non-formal settings, and strategies for empowering marginalized groups.",
    themes: [
      {
        name: "Foundations of Adult Education and Literacy",
        courses: [
          "Foundations of Adult and Non-Formal Education",
          "Adult Literacy Planning and Implementation",
          "Ethiopia's National Adult Education Strategy",
        ],
        focusSummary:
          "Covers andragogy and lifelong learning principles, stages of literacy progression, functional literacy planning tied to learners' livelihoods, and Ethiopia's Integrated Functional Adult Education (IFAE) strategy.",
      },
      {
        name: "Instructional Models, Supervision and Multicultural Education",
        courses: [
          "Methods and Materials in Adult Education",
          "Supervision in Adult Education Programs",
          "Multicultural Education and Indigenous Knowledge",
        ],
        focusSummary:
          "Tests behavioral, systemic, and participatory instructional models, principles of adult education supervision, James Banks' dimensions of multicultural education (such as content integration), and intergenerational transmission of indigenous knowledge.",
      },
      {
        name: "Community Development Theory and Practice",
        courses: [
          "Theories and Principles of Community Development",
          "Community Needs Assessment and Mobilization",
          "Participatory Rural and Urban Development",
        ],
        focusSummary:
          "Evaluates community development theories (empowerment, personal growth, social capital, modernization), secondary vs. firsthand community needs assessments, and participatory grassroots mobilization.",
      },
      {
        name: "Gender, Social Inclusion and Development",
        courses: [
          "Gender and Development",
          "Gender Mainstreaming and Women's Empowerment",
          "Social Change and Development Sociology",
        ],
        focusSummary:
          "Focuses on distinguishing sex from gender, economic/social/political dimensions of empowerment, gender mainstreaming strategies in development programs, and classical theories of societal development.",
      },
    ],
    coreCompetencies: [
      "Apply Ethiopia's National Adult Education Strategy and functional literacy principles to design locally relevant adult learning programs.",
      "Select appropriate adult instructional models and participatory facilitation techniques for diverse learner groups.",
      "Conduct systematic community needs assessments combining secondary records with firsthand participatory data.",
      "Implement gender mainstreaming strategies and empowerment frameworks that address structural inequalities.",
      "Integrate multicultural education principles and Ethiopian indigenous knowledge systems into community initiatives.",
      "Provide supportive, goal-oriented supervision for adult educators and community development facilitators.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Review Ethiopia's National Adult Education Strategy and Integrated Functional Adult Education (IFAE) principles, focusing on how literacy links directly to agriculture, health, and civic livelihoods.",
      "Memorize the five dimensions of multicultural education (content integration, knowledge construction, prejudice reduction, equity pedagogy, empowering culture) and distinguish them clearly.",
      "Contrast different types of community needs assessments (existing-data review, key informant, participatory rapid appraisal) and know when each is best suited.",
      "Study Gender and Development terminology carefully—sex vs. gender, practical vs. strategic gender needs, types of empowerment, and gender mainstreaming steps.",
    ],
    faqs: [
      {
        question:
          "Does Adult Education and Community Development have an official MoE blueprint PDF yet?",
        answer:
          "Not yet published in our official PDF collection; this guide is curriculum-aligned with Ethiopia's harmonized undergraduate AECD curriculum and calibrated against real exit exam practice questions.",
      },
      {
        question:
          "What literacy concepts are most frequently tested on the AECD exit exam?",
        answer:
          "Expect questions on stages of literacy development, functional literacy planning principles (linking skills and attitudes to learners' real life situations), and Ethiopia's adult education strategy.",
      },
      {
        question:
          "How are indigenous knowledge and multicultural education tested?",
        answer:
          "Questions typically examine how indigenous knowledge is preserved and transmitted across generations through oral tradition and practice, and how facilitators apply multicultural education dimensions inclusively.",
      },
      {
        question:
          "What distinguishes supervision in adult education from general management?",
        answer:
          "Supervision in adult education centers on purposeful, supportive guidance of facilitators to improve program quality and learner outcomes—grounded in the principle that supervision must serve a clear, worthy educational task.",
      },
    ],
  },

  "geography-and-environmental": {
    degreeTitle:
      "Bachelor of Arts (BA) in Geography and Environmental Studies",
    blueprintSource: "curriculum-aligned",
    overview:
      "This curriculum-aligned exit exam guide for Geography and Environmental Studies integrates physical geography, geospatial technologies, human and economic geography, and regional studies of Ethiopia and Africa. Reflecting Ethiopia's undergraduate curriculum and practice exam patterns, it prepares candidates to analyze spatial systems from river basin geomorphology to satellite remote sensing and food security.\n\nCandidates should expect questions that bridge natural earth processes with socioeconomic analysis. Key focus areas include projected coordinate systems and raster/vector GIS data, electromagnetic radiation in remote sensing, demographic vital registration, economic growth models, African drainage and climatic zones, and livelihood vulnerability.",
    themes: [
      {
        name: "Physical Geography and Geomorphology",
        courses: [
          "Geomorphology and Landform Evolution",
          "Climatology and Agro-Ecology",
          "Hydrology and Drainage Basin Analysis",
        ],
        focusSummary:
          "Covers terrain-form relationships, fluvial drainage patterns and river basins, atmospheric processes, climatic classifications of Africa and Ethiopia, and landform dynamics.",
      },
      {
        name: "Cartography, GIS and Remote Sensing",
        courses: [
          "Cartography and Map Projections",
          "Geographic Information Systems (GIS)",
          "Principles of Remote Sensing",
        ],
        focusSummary:
          "Tests projected vs. geographic coordinate systems, GIS hardware/software/data components, raster vs. vector data structures, spectral reflectance, blackbody radiation, and emissivity.",
      },
      {
        name: "Human, Population and Economic Geography",
        courses: [
          "Population Geography and Demography",
          "Economic Geography and Development",
          "Food Security and Livelihood Studies",
        ],
        focusSummary:
          "Assesses demographic data sources (censuses, vital registration of births/deaths/marriages), Rostow's stages of growth, Solow-Swan growth drivers, chronic vs. transitory food insecurity, and idiosyncratic vs. covariate livelihood shocks.",
      },
      {
        name: "Regional Geography of Ethiopia and Africa",
        courses: [
          "Geography of Ethiopia and the Horn",
          "Geography of Africa",
          "Environmental Resource Management",
        ],
        focusSummary:
          "Evaluates Ethiopia's astronomical and relative location, Africa's compact shape and major drainage systems (Congo, Nile, Zambezi), regional climate belts, and sustainable watershed and land management.",
      },
      {
        name: "Geographic Research and Quantitative Methods",
        courses: [
          "Research Methods in Geography",
          "Quantitative Methods and Spatial Statistics",
        ],
        focusSummary:
          "Focuses on levels of measurement (nominal, ordinal, interval, ratio), spatial sampling, survey design, and interpreting geographic datasets.",
      },
    ],
    coreCompetencies: [
      "Analyze geomorphic processes, drainage basin patterns, and climatic regimes across Ethiopia and Africa.",
      "Apply cartographic projection principles, GIS data models (raster and vector), and remote sensing physics to spatial problems.",
      "Interpret demographic indicators, vital registration data, and spatial patterns of population dynamics.",
      "Evaluate economic development models, food security classifications, and household livelihood vulnerability.",
      "Design geographic research studies and classify spatial and statistical data accurately.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Master GIS and Remote Sensing fundamentals—especially map projections, UTM/projected coordinate systems, raster vs. vector formats, and electromagnetic concepts like emissivity and spectral resolution.",
      "Create a quick-reference map of Africa's major drainage basins (Nile, Congo, Niger, Zambezi) and climatic regions alongside Ethiopia's astronomical boundaries and agro-ecological zones.",
      "Review Economic and Livelihood Geography distinctions: chronic vs. transitory food insecurity, idiosyncratic vs. covariate shocks, and key assumptions of Rostow's stages and the Solow-Swan model.",
      "Drill data classification scales (nominal, ordinal, interval, ratio) and demographic data sources (census, vital registration, sample surveys) for easy quantitative points.",
    ],
    faqs: [
      {
        question:
          "How technical are the GIS and Remote Sensing questions on the Geography exit exam?",
        answer:
          "They are conceptual rather than software-click tests—focusing on coordinate systems, raster vs. vector data types, GIS hardware/software components, and remote sensing physics such as blackbody radiation and emissivity.",
      },
      {
        question:
          "Why do economic growth models like Rostow and Solow-Swan appear in Geography?",
        answer:
          "Economic Geography is a major pillar of Ethiopian Geography and Environmental Studies degrees, linking spatial development disparities to classical and neoclassical growth theories.",
      },
      {
        question:
          "What topics from Geography of Ethiopia and Africa are highest yield?",
        answer:
          "Focus on Ethiopia's exact astronomical and relative location, Africa's continental shape advantages/disadvantages, major river drainage systems (discharge and catchment area), and equatorial vs. savanna climatic regimes.",
      },
      {
        question:
          "How are food security and livelihood shocks tested?",
        answer:
          "Questions commonly ask you to classify real household scenarios—for example, identifying the death of a breadwinner as an idiosyncratic shock or persistent seasonal hunger as chronic food insecurity.",
      },
    ],
  },

  history: {
    degreeTitle: "Bachelor of Arts (BA) in History and Heritage Management",
    blueprintSource: "curriculum-aligned",
    overview:
      "This curriculum-aligned study guide for History and Heritage Management covers the core historical periods, geopolitical developments, heritage conservation principles, and historiographical methods taught in Ethiopian universities. It spans Ethiopia's medieval and modern eras, African liberation and colonial history, global turning points, and Ethiopia's growing heritage and tourism sector.\n\nCandidates should prepare for chronological, analytical, and source-criticism questions. Exam items regularly examine Christian-Muslim interactions in medieval Ethiopia, the Gondar period, the patriotic resistance against Italian occupation, the Berlin Conference and African nationalism, Nile hydro-politics, Cold War geopolitics, heritage management mechanisms, and historical citation standards.",
    themes: [
      {
        name: "History of Ethiopia and the Horn",
        courses: [
          "Ancient and Medieval History of Ethiopia and the Horn",
          "Modern History of Ethiopia (1527–1941)",
          "Contemporary Ethiopian History (1941–Present)",
        ],
        focusSummary:
          "Covers medieval Christian-Muslim relations, 16th-century Adal-Christian conflicts involving Portugal and Ottoman Turkey, the Gondar period (1636–1769), the Zemene Mesafint, patriotic resistance fronts (such as Shire), and post-liberation political dynamics.",
      },
      {
        name: "African History and Regional Geopolitics",
        courses: [
          "Pre-Colonial Africa and the Atlantic Slave Trade",
          "Colonialism and African Resistance",
          "African Liberation Movements and Nile Hydro-Politics",
        ],
        focusSummary:
          "Examines the origins and impact of the Atlantic slave trade, the Berlin Conference (1884/85) and the principle of effective occupation, factors driving African decolonization, and colonial/post-colonial Nile River treaties.",
      },
      {
        name: "World History and International Relations",
        courses: [
          "Ancient World Civilizations and the Neolithic Revolution",
          "Modern World History and the World Wars",
          "Post-1945 Cold War and Global Superpowers",
        ],
        focusSummary:
          "Tests major global transitions including the Neolithic agricultural revolution, structural causes of World War I and World War II, and the ideological, military, and economic foundations of US and USSR superpower status.",
      },
      {
        name: "Heritage Management and Ethiopian Tourism",
        courses: [
          "Introduction to Cultural and Natural Heritage Management",
          "History and Development of Tourism in Ethiopia",
          "Museum Studies and Conservation",
        ],
        focusSummary:
          "Assesses tangible and intangible heritage conservation mechanisms, UNESCO heritage frameworks, legal protection of antiquities, and the historical phases of modern tourism development in Ethiopia.",
      },
      {
        name: "Historiography and Historical Research Methods",
        courses: [
          "Historiography and Philosophy of History",
          "Historical Research Methodology",
        ],
        focusSummary:
          "Evaluates primary vs. secondary sources, internal and external source criticism, oral history verification, objectivity and bias, and proper academic citation and footnoting practices.",
      },
    ],
    coreCompetencies: [
      "Synthesize major political, social, and diplomatic developments across ancient, medieval, modern, and contemporary Ethiopian history.",
      "Analyze African colonial partition, resistance, liberation struggles, and transboundary geopolitics such as Nile River agreements.",
      "Explain pivotal world historical transformations from the Neolithic revolution through the World Wars and Cold War.",
      "Apply heritage conservation principles and analyze the institutional evolution of tourism in Ethiopia.",
      "Conduct rigorous historical inquiry using primary source criticism, oral traditions, and accurate citation standards.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Build a master timeline of Ethiopian history from the Zagwe and Solomonic dynasties through the 16th-century conflicts, Gondar period (1636–1769), Adwa, the 1935–1941 patriotic resistance, and post-liberation plots.",
      "Pay close attention to African diplomatic milestones: the 1884/85 Berlin Conference ('effective occupation'), the 1929 and 1959 Nile River agreements, and internal vs. external catalysts of African liberation.",
      "Review Heritage Management and Tourism development phases in Ethiopia separately—these applied courses frequently yield straightforward, high-scoring questions.",
      "Drill historical research fundamentals: distinguishing primary from secondary sources, internal vs. external criticism, and proper footnote/endnote citation rules.",
    ],
    faqs: [
      {
        question:
          "Is the History exit exam focused mainly on Ethiopian history or world history?",
        answer:
          "Ethiopian history forms the core anchor, but African history (slave trade, colonialism, liberation, Nile politics), world history (Neolithic era, WWII, Cold War), heritage management, and historical research methods are all substantially tested.",
      },
      {
        question:
          "Why are tourism and heritage management questions included in a History exit exam?",
        answer:
          "Most Ethiopian public universities offer the degree as History and Heritage Management, integrating museum conservation, heritage protection mechanisms, and Ethiopian tourism history into the core curriculum.",
      },
      {
        question:
          "What kind of questions come from Historical Research Methodology?",
        answer:
          "Expect questions on evaluating historical sources, avoiding anachronism and bias, distinguishing primary from secondary accounts, and applying correct citation conventions.",
      },
      {
        question:
          "How should I handle 'EXCEPT' or 'WRONG statement' questions on historical periods?",
        answer:
          "Verify dates, key leaders, and cause-effect links carefully—many distractors swap a monarch, front commander, or century from an adjacent period such as confusing Gondar-era events with Zemene Mesafint events.",
      },
    ],
  },

  journalism: {
    degreeTitle: "Bachelor of Arts (BA) in Journalism and Communication",
    blueprintSource: "curriculum-aligned",
    overview:
      "This curriculum-aligned study guide for Journalism and Communication covers the theoretical foundations, reporting standards, development media paradigms, strategic public relations, and conflict-sensitive communication taught across Ethiopian universities. It prepares graduates to navigate both newsroom realities and institutional communication roles.\n\nCandidates should expect a balanced mix of communication theory and practical media judgment. Questions frequently assess normative press theories, media effects models (such as the hypodermic needle and cultivation theory), accurate news gathering, development journalism paradigms, rural public relations tools, advertising/promotional mix, and third-party conflict mediation.",
    themes: [
      {
        name: "Communication Theory and Media Effects",
        courses: [
          "Introduction to Human and Mass Communication",
          "Theories of Mass Communication",
          "Normative Press Theories and Media Law",
        ],
        focusSummary:
          "Covers factors affecting human communication, communication traditions (socio-cultural, socio-psychological, critical), normative press theories (authoritarian, libertarian, social responsibility, development), and media effects models including magic bullet/hypodermic needle and George Gerbner's cultivation theory.",
      },
      {
        name: "News Reporting, Writing and Journalistic Ethics",
        courses: [
          "News Writing and Reporting",
          "Broadcast and Print Journalism",
          "Media Law and Ethics",
        ],
        focusSummary:
          "Tests news values, information gathering and verification for complete and accurate stories, interviewing, inverted pyramid structure, defamation/privacy law, and ethical impartiality.",
      },
      {
        name: "Development Journalism and International Communication",
        courses: [
          "Development Journalism and Communication",
          "International and Global Communication",
        ],
        focusSummary:
          "Evaluates modernization vs. participatory paradigms of development journalism, pragmatism in development reporting, North-South information flows, and cultural imperialism debates.",
      },
      {
        name: "Public Relations, Advertising and Strategic Communication",
        courses: [
          "Principles of Public Relations",
          "Advertising and Promotional Communication",
          "Organizational Communication",
        ],
        focusSummary:
          "Focuses on PR functions and stakeholder engagement, selecting appropriate PR media for remote rural audiences (e.g., community radio and interpersonal outreach), and promotional activities designed to sell products, services, or ideas.",
      },
      {
        name: "Conflict-Sensitive Journalism and Peacebuilding",
        courses: [
          "Conflict Reporting and Peace Journalism",
          "Intercultural Communication and Conflict Management",
        ],
        focusSummary:
          "Assesses stages of conflict (pre-conflict/latent, confrontation, crisis, post-conflict), conflict management vs. resolution, third-party mediation and negotiation skills, and avoiding hate speech or polarization.",
      },
    ],
    coreCompetencies: [
      "Apply major mass communication traditions, normative press theories, and media effects models to analyze media systems.",
      "Gather, verify, write, and edit accurate, ethical news stories across print, broadcast, and digital platforms.",
      "Evaluate development journalism paradigms and international communication flows in an African and Ethiopian context.",
      "Design strategic public relations and advertising campaigns tailored to both urban and remote rural audiences.",
      "Practice conflict-sensitive reporting and apply negotiation, mediation, and conflict management frameworks.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Make a concise table of Mass Communication theories—matching each theorist to their core claim (e.g., George Gerbner → cultivation/mean world syndrome; Lasswell/early theorists → hypodermic needle; Siebert et al. → four normative press theories).",
      "Contrast the Modernization paradigm with the Participatory paradigm in Development Journalism, and know what pragmatism means in development reporting.",
      "Review Conflict Management terminology carefully: distinguish latent/pre-conflict stages, mediation (third-party facilitated negotiation), arbitration, and long-term conflict management.",
      "Practice matching Public Relations tools to specific Ethiopian audiences—for instance, why radio or community meetings outperform print brochures for remote farming communities.",
    ],
    faqs: [
      {
        question:
          "Why are conflict management and mediation tested in the Journalism exit exam?",
        answer:
          "Ethiopian Journalism and Communication curricula emphasize peace journalism and conflict-sensitive communication, equipping graduates to report on sensitive social issues responsibly and understand conflict stages and mediation.",
      },
      {
        question:
          "Which mass communication theories appear most often in practice exams?",
        answer:
          "Frequently tested models include the four normative press theories, the hypodermic needle/magic bullet theory, Gerbner's cultivation theory, agenda-setting, uses and gratifications, and socio-cultural communication traditions.",
      },
      {
        question:
          "How do Public Relations and Advertising differ on the exam?",
        answer:
          "Advertising focuses on paid promotional activities designed to sell a product, service, or idea, whereas Public Relations focuses on building mutually beneficial relationships, credibility, and two-way communication with diverse publics.",
      },
      {
        question:
          "What is the focus of Development Journalism questions?",
        answer:
          "Questions typically test the modernization vs. participatory paradigms, pragmatic problem-solving reporting, and how media support national and local socioeconomic transformation without sacrificing accuracy.",
      },
    ],
  },

  "life-long-learning-and-community-development": {
    degreeTitle:
      "Bachelor of Arts (BA) in Lifelong Learning and Community Development",
    blueprintSource: "curriculum-aligned",
    overview:
      "This curriculum-aligned guide for Lifelong Learning and Community Development (LLCD) prepares candidates for the national exit examination by covering adult and non-formal education, curriculum design, participatory community development, gender equality, and community research. Closely aligned with Ethiopia's harmonized curriculum for community-based educators, it bridges classroom pedagogy with grassroots empowerment.\n\nCandidates should expect applied questions spanning instructional media and curriculum frameworks (such as Tyler's four-step model), functional literacy approaches ('each one teach one' and livelihood-linked planning), staff supervision, participatory action planning, feminist and women-in-development perspectives, and indigenous knowledge systems.",
    themes: [
      {
        name: "Lifelong Learning, Adult and Non-Formal Education",
        courses: [
          "Foundations of Lifelong Learning and Non-Formal Education",
          "Literacy Approaches and Functional Literacy Planning",
          "Indigenous Knowledge and Cross-Cultural Worldviews",
        ],
        focusSummary:
          "Covers formal vs. non-formal vs. informal learning, literacy campaign approaches (including 'each one teach one'), functional literacy planning tied to real-life skills, indigenous knowledge transmission, and cultural relativism/worldviews.",
      },
      {
        name: "Curriculum Development, Instructional Media and Supervision",
        courses: [
          "Curriculum Design and Development for Adult Learners",
          "Instructional Media and Teaching Aids",
          "Program Supervision in Community Education",
        ],
        focusSummary:
          "Tests core curriculum elements and Tyler's four-principle design model (objectives, learning experiences, organization, evaluation), principles for using instructional aids, the systemic instructional model, and supportive supervision functions.",
      },
      {
        name: "Participatory Community Development and Theories",
        courses: [
          "Theories of Social and Community Development",
          "Participatory Planning and Local Initiatives",
          "Community Mobilization and Project Management",
        ],
        focusSummary:
          "Evaluates classical and economic development theories (domestic savings/investment, Comte's stages), typologies of community participation (interactive participation leading to joint analysis and local action plans), and sustainable mobilization.",
      },
      {
        name: "Gender, Women's Roles and Community Research",
        courses: [
          "Gender, Feminism and Community Empowerment",
          "Women's Productive and Reproductive Roles in Ethiopia",
          "Community Research Methods and Interviewing",
        ],
        focusSummary:
          "Focuses on feminist ideologies of gender equality, women's productive economic roles in Ethiopian communities, qualitative interviewing characteristics, and participatory program evaluation.",
      },
    ],
    coreCompetencies: [
      "Distinguish formal, non-formal, and informal lifelong learning modalities and apply functional literacy approaches.",
      "Design adult and community education curricula using systematic objectives, experiences, organization, and evaluation models.",
      "Select and integrate appropriate instructional aids and provide psychologically and physically supportive staff supervision.",
      "Facilitate interactive community participation that empowers local groups to conduct joint analysis and launch action plans.",
      "Apply gender equality frameworks and respect diverse cultural worldviews and indigenous knowledge systems.",
      "Use qualitative and participatory research methods, including structured and unstructured interviewing, to evaluate community programs.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Memorize Ralph Tyler's four curriculum principles (determining objectives, identifying experiences, organizing experiences, evaluating effectiveness) and the basic elements of curriculum development.",
      "Review Pretty's typology of participation—especially distinguishing passive/consultative participation from interactive participation where communities engage in joint analysis and local action plans.",
      "Compare classical development theories (Harrod-Domar/savings-investment, modernization, Comte's three stages) alongside the Systemic Model of instruction.",
      "Study Gender and Research Methods together: understand feminism's core equality tenets, Ethiopian women's productive roles, and the key characteristics and limitations of research interviews.",
    ],
    faqs: [
      {
        question:
          "How does Lifelong Learning and Community Development differ from Adult Education and Community Development?",
        answer:
          "Both share strong foundations in literacy, gender, indigenous knowledge, and community mobilization, while LLCD places additional emphasis on lifelong curriculum design, instructional media, interactive participation ladders, and non-formal education across the lifespan.",
      },
      {
        question:
          "What curriculum and instruction topics are most commonly tested in LLCD?",
        answer:
          "Key tested topics include Tyler's curriculum design model, basic elements of curriculum development, principles of using instructional aids, the systemic model, and supportive supervision.",
      },
      {
        question:
          "What form of community participation is emphasized in exam questions?",
        answer:
          "Questions often highlight interactive participation and self-mobilization—where community members take part in joint analysis that directly leads to action plans and strengthened local institutions.",
      },
      {
        question:
          "How are research methods tested in the LLCD exit exam?",
        answer:
          "Focus on qualitative community research tools—especially characteristics of effective interviews, participatory needs assessment, and evaluating program effectiveness.",
      },
    ],
  },

  psychology: {
    degreeTitle: "Bachelor of Arts (BA) in Psychology",
    blueprintSource: "curriculum-aligned",
    overview:
      "This curriculum-aligned study guide for Psychology synthesizes the core undergraduate courses tested in Ethiopia's national exit examination, spanning general and cognitive psychology, lifespan development, personality and abnormal psychology, counseling, psychological testing, research methods, and industrial-organizational psychology.\n\nCandidates should be ready for both conceptual recall and quantitative/applied reasoning. Practice exam items frequently require identifying classical conditioning components, applying psychoanalytic and developmental stage theories, computing standardized test scores (such as T-scores), distinguishing experimental variables, recognizing psychotropic medication side effects, and applying workplace motivation and appraisal principles.",
    themes: [
      {
        name: "Foundations, Learning and Cognitive Psychology",
        courses: [
          "General Psychology",
          "Psychology of Learning",
          "Cognitive Psychology",
        ],
        focusSummary:
          "Covers psychological schools of thought, classical and operant conditioning (US, UR, CS, CR, reinforcement schedules), memory systems, attention, problem-solving, and characteristics of expertise such as automaticity.",
      },
      {
        name: "Developmental and Personality Psychology",
        courses: [
          "Lifespan Developmental Psychology",
          "Theories of Personality",
          "Social Psychology",
        ],
        focusSummary:
          "Tests developmental milestones and Havighurst's developmental tasks, Piaget and Erikson stages, Freudian psychoanalysis (id, ego, superego and defense mechanisms), trait and humanistic theories, and social cognition.",
      },
      {
        name: "Abnormal Psychology and Counseling",
        courses: [
          "Abnormal Psychology and Psychopathology",
          "Introduction to Counseling and Psychotherapy",
          "Health and Clinical Psychology",
        ],
        focusSummary:
          "Evaluates psychodynamic, cognitive-behavioral, and biomedical models of psychopathology, mood/anxiety/psychotic disorders, pharmacotherapy (e.g., lithium and mood stabilizer side effects), and stages of the counseling process including rapport and trust building.",
      },
      {
        name: "Psychological Measurement, Testing and Research Methods",
        courses: [
          "Psychological Testing and Measurement",
          "Educational Assessment and Evaluation",
          "Experimental and Research Methods in Psychology",
        ],
        focusSummary:
          "Focuses on independent/dependent/extraneous variables, Likert scales, self-report inventories (such as MMPI true-false scales), criterion- vs. norm-referenced rating schemes, reliability/validity, and z-score/T-score conversions.",
      },
      {
        name: "Industrial-Organizational Psychology",
        courses: [
          "Industrial and Organizational Psychology",
          "Organizational Behavior and Human Resource Psychology",
        ],
        focusSummary:
          "Assesses job design and job enrichment, employee motivation, leadership, selection testing, and conducting effective performance appraisal interviews.",
      },
    ],
    coreCompetencies: [
      "Explain human behavior and mental processes using major learning, cognitive, psychodynamic, behavioral, and humanistic perspectives.",
      "Track physical, cognitive, and socioemotional milestones across the human lifespan using developmental theories.",
      "Differentiate psychological disorders, etiological models, and evidence-based psychotherapeutic and pharmacological interventions.",
      "Apply ethical counseling stages—from initial rapport and trust building to goal setting and termination.",
      "Design psychological experiments, interpret psychometric norms (z-scores and T-scores), and evaluate test reliability and validity.",
      "Apply industrial-organizational psychology principles to job enrichment, employee motivation, and performance appraisal.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Practice basic psychometric formulas by hand—especially converting raw scores to z-scores ($z = (X - M) / SD$) and T-scores ($T = 50 + 10z$), as these appear reliably in Psychological Testing questions.",
      "Create side-by-side summaries of developmental theorists (Piaget, Erikson, Kohlberg, Havighurst) and personality theorists (Freud, Jung, Rogers, Maslow, Big Five) so you never mix up stage tasks.",
      "Review Abnormal Psychology and Counseling together: know the core etiology claimed by each model (psychodynamic, behavioral, cognitive, biological), major drug classes and side effects, and counseling stages.",
      "Drill Experimental Research terminology (independent, dependent, confounding variables, control groups, random assignment) and I/O concepts like job enrichment vs. job enlargement and performance appraisal pitfalls.",
    ],
    faqs: [
      {
        question:
          "Are calculation questions included in the Psychology national exit exam?",
        answer:
          "Yes, light psychometric calculations appear—most notably computing z-scores, T-scores (mean 50, SD 10), or interpreting standard deviations and percentiles in Psychological Testing and Measurement.",
      },
      {
        question:
          "How heavily is Abnormal and Counseling Psychology represented?",
        answer:
          "Together they form one of the largest applied portions of the exam, testing models of mental illness, diagnostic features, medication side effects (such as lithium), and stages of the therapeutic counseling relationship.",
      },
      {
        question:
          "Why is Industrial-Organizational (I/O) Psychology tested in a general BA Psychology exam?",
        answer:
          "I/O Psychology is a core undergraduate requirement in Ethiopian universities, preparing graduates for HR, organizational development, and workplace assessment roles; expect questions on job enrichment and appraisal interviews.",
      },
      {
        question:
          "What is the best way to distinguish assessment tools like Likert scales, rating schemes, and personality inventories?",
        answer:
          "Associate each with its exact format: Likert scales measure agreement intensity, true-false self-report inventories (like the MMPI) profile normal and abnormal behavior patterns, and criterion-referenced rating schemes judge performance against a fixed standard.",
      },
    ],
  },

  "sport-science": {
    degreeTitle: "Bachelor of Science (BSc) in Sport Science",
    blueprintSource: "curriculum-aligned",
    overview:
      "This curriculum-aligned exit exam guide for Sport Science covers the scientific, pedagogical, managerial, and practical foundations of Ethiopia's undergraduate BSc Sport Science program. It brings together exercise physiology, sports medicine, motor learning, sport psychology, coaching rules across major sports, and sport facility and program management.\n\nCandidates should prepare for multidisciplinary questions that blend human biology with athletic performance and administration. Exam items regularly assess physiological concepts like EPOC and ligament injuries, stages of motor skill acquisition, intrinsic motivation and self-confidence, official court dimensions and athletics events, Olympic history, test validity, and sports budgeting and facility safety.",
    themes: [
      {
        name: "Exercise Physiology, Health and Sports Medicine",
        courses: [
          "Exercise Physiology",
          "Human Anatomy and Biomechanics of Sport",
          "Sports Medicine, First Aid and Injury Prevention",
          "Health, Wellness and Physical Fitness",
        ],
        focusSummary:
          "Covers aerobic/anaerobic energy systems, excess post-exercise oxygen consumption (EPOC), musculoskeletal anatomy, common athletic injuries (such as lateral ankle sprains and affected ligaments), and the WHO holistic definition of health.",
      },
      {
        name: "Motor Learning, Skill Acquisition and Sport Psychology",
        courses: [
          "Motor Learning and Control",
          "Sport and Exercise Psychology",
        ],
        focusSummary:
          "Tests Fitts and Posner's stages of skill acquisition (cognitive, associative, autonomous), feedback and transfer of learning, intrinsic vs. extrinsic motivation, self-confidence, arousal, and mental preparation.",
      },
      {
        name: "Sport Rules, Coaching and Olympic Foundations",
        courses: [
          "Theory and Practice of Ball Games (Volleyball, Football, Basketball)",
          "Track and Field Athletics",
          "History and Foundations of Physical Education and Sport",
        ],
        focusSummary:
          "Assesses official court/field dimensions and game start rules (e.g., volleyball 9m × 18m court and service), athletics disciplines (throws such as javelin, jumps, track events), and modern Olympic history (Baron Pierre de Coubertin).",
      },
      {
        name: "Sport Management, Measurement and Evaluation",
        courses: [
          "Sport Management and Administration",
          "Sport Facility and Event Management",
          "Tests, Measurement and Evaluation in Physical Education",
        ],
        focusSummary:
          "Evaluates core management functions (planning, organizing, leading, controlling), financial budgeting and revenue generation, facility safety as the primary operational concern, and psychometric test quality (validity, reliability, objectivity).",
      },
    ],
    coreCompetencies: [
      "Apply exercise physiology and anatomical principles to design safe, effective physical conditioning programs.",
      "Prevent, recognize, and provide initial management for common sports injuries such as ligament sprains and strains.",
      "Guide athletes through cognitive, associative, and autonomous stages of motor skill acquisition.",
      "Use sport psychology strategies to foster intrinsic motivation, self-confidence, and competitive focus.",
      "Coach and officiate major team sports and track-and-field events in accordance with official rules and dimensions.",
      "Manage sports organizations, budgets, and facilities safely while applying valid and reliable fitness tests.",
    ],
    examFormat: { ...STANDARD_EXAM_FORMAT },
    studyTips: [
      "Build a quick-reference sheet of official dimensions, player counts, and basic start/scoring rules for volleyball, football, basketball, handball, and track-and-field events (throws, jumps, sprints).",
      "Review Exercise Physiology abbreviations and injury anatomy closely—know EPOC, VO2 max, energy systems (ATP-PC, glycolytic, oxidative), and key ligaments involved in ankle and knee sprains.",
      "Distinguish Fitts and Posner's three stages of motor learning (cognitive, associative, autonomous) and key Sport Psychology constructs (intrinsic vs. extrinsic motivation, self-efficacy, inverted-U arousal).",
      "Drill Sport Management and Measurement basics: primary management functions, financial/budgeting roles, safety-first facility management, and the exact definitions of test validity, reliability, and objectivity.",
    ],
    faqs: [
      {
        question:
          "How are practical sports like volleyball and athletics tested in a written exit exam?",
        answer:
          "Questions test objective technical knowledge: official court/field dimensions (such as volleyball's 9m by 18m court), how play starts, officiating rules, event classifications (e.g., javelin throw), and coaching progressions.",
      },
      {
        question:
          "How much anatomy and sports medicine is tested on the Sport Science exit exam?",
        answer:
          "Expect foundational, applied questions—such as identifying which ligament is injured in a lateral ankle sprain (e.g., ATFL), understanding EPOC and cardiovascular responses to exercise, and applying WHO health concepts.",
      },
      {
        question:
          "What are the most tested concepts in Sport Management and Facility Operations?",
        answer:
          "Key tested areas include the four primary management functions (planning, organizing, leading, controlling), financial management (budget allocation and revenue generation), and prioritizing participant safety in facility operations.",
      },
      {
        question:
          "What is the difference between validity and reliability in Sport Science measurement?",
        answer:
          "Validity is the degree to which a fitness or skill test actually measures what it claims to measure, while reliability refers to the consistency or repeatability of test scores across trials.",
      },
    ],
  },
};
