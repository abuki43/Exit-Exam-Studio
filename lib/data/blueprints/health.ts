import { DepartmentGuide } from "./types";

export const healthGuides: Record<string, DepartmentGuide> = {
  nursing: {
    degreeTitle: "Bachelor of Science Degree in Comprehensive Nursing",
    blueprintSource: "official-moe",
    totalCoreCourses: 13,
    totalCreditHours: "123.65 ECTS",
    overview:
      "The Ministry of Education National Exit Exam for the BSc in Comprehensive Nursing verifies that graduating nurses possess the clinical judgment, procedural competence, and ethical foundation required for safe practice across Ethiopian hospitals and health centers. Encompassing 13 core courses totaling 123.65 ECTS across five themes, the blueprint integrates knowledge, clinical skills, and professional attitudes.\n\nDirect clinical care overwhelmingly dominates the exam: the Patient Care theme alone accounts for 77% of all questions (95 ECTS across seven clinical courses), led by Medical-Surgical Nursing II (17.71%) and Medical-Surgical Nursing I (14.63%). The remaining 23% evaluates research and epidemiology (Scholarly), nursing leadership, health promotion, and professional ethics.",
    themes: [
      {
        name: "Patient Care",
        weightPercent: 77,
        creditHours: "95 ECTS",
        courses: [
          "Foundation of Nursing I",
          "Foundation of Nursing II",
          "Medical-Surgical Nursing I",
          "Medical-Surgical Nursing II",
          "Pediatric and Child Health Nursing",
          "Maternity and Reproductive Health Nursing",
          "Mental Health Nursing",
        ],
        focusSummary:
          "Covers the nursing process, vital signs and safe medication administration, adult medical-surgical management, pediatric care, maternal/reproductive health, and psychiatric nursing.",
      },
      {
        name: "Scholarly",
        weightPercent: 9.71,
        creditHours: "12 ECTS",
        courses: [
          "Nursing Research Methods",
          "Measurement of Health and Disease",
        ],
        focusSummary:
          "Tests nursing research designs, sampling, ethical research appraisal, epidemiological measures of morbidity and mortality, biostatistics, surveillance, and outbreak investigation.",
      },
      {
        name: "Nursing Leadership and Management",
        weightPercent: 5.66,
        creditHours: "7 ECTS",
        courses: ["Nursing Leadership and Management"],
        focusSummary:
          "Assesses resource and clinical unit management, delegation, leadership theories, quality improvement, and applying health informatics to patient documentation.",
      },
      {
        name: "Health Promotion and Disease Prevention",
        weightPercent: 4.04,
        creditHours: "5 ECTS",
        courses: ["Health Promotion and Disease Prevention"],
        focusSummary:
          "Focuses on priority health promotion strategies in Ethiopia, nutritional assessment and counseling, and planning community and facility-level health education.",
      },
      {
        name: "Professionalism",
        weightPercent: 3.77,
        creditHours: "4.65 ECTS",
        courses: [
          "Nursing Professional Ethics",
          "Nursing Education and Curriculum Development",
        ],
        focusSummary:
          "Evaluates ethical codes of conduct, patient rights, informed consent, legal accountability, and pedagogical principles for nurse educators.",
      },
    ],
    coreCompetencies: [
      "Conduct holistic patient assessments using Gordon's functional health patterns and the nursing process to diagnose and prioritize client needs.",
      "Perform basic and advanced nursing procedures safely, including medication administration, infection prevention, and emergency stabilization.",
      "Deliver comprehensive medical-surgical, maternal and reproductive, pediatric, geriatric, and mental health nursing care.",
      "Apply epidemiological methods, biostatistics, and nursing research evidence to measure population health and improve care quality.",
      "Lead nursing teams, manage clinical resources, utilize health informatics, and document patient records accurately and confidentially.",
      "Practice compassionate, respectful care grounded in Ethiopian legal frameworks, patients' rights, and professional nursing ethics.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Allocate at least 75% of your revision time to the Patient Care theme (77% weight)—Medical-Surgical Nursing I & II alone account for 32.34% of the entire exit exam.",
      "Use the Nursing Process (Assessment, Diagnosis, Planning, Implementation, Evaluation) and ABC (Airway, Breathing, Circulation) prioritization to solve clinical vignette questions.",
      "Master high-yield Maternity & Reproductive Health (11.55%) and Pediatric Nursing (10.78%) protocols, especially Ethiopian national guidelines for obstetric emergencies and IMNCI.",
      "Review epidemiological calculations (incidence, prevalence, sensitivity/specificity, outbreak steps) and research designs to quickly secure the 9.71% Scholarly theme.",
    ],
    faqs: [
      {
        question: "Why does Patient Care make up 77% of the Comprehensive Nursing exit exam?",
        answer:
          "The MoE blueprint weights themes strictly by their ECTS share. Patient Care encompasses 95 of the 123.65 total ECTS across seven core clinical nursing courses, reflecting the hands-on clinical focus of comprehensive nursing.",
      },
      {
        question: "Which individual courses carry the highest weight in the Nursing blueprint?",
        answer:
          "Medical-Surgical Nursing II is highest at 17.71% (22 ECTS), followed by Medical-Surgical Nursing I at 14.63% (18 ECTS), Maternity and Reproductive Health Nursing at 11.55% (14 ECTS), and both Foundation of Nursing II and Pediatric Nursing at 10.78% (13 ECTS) each.",
      },
      {
        question: "How are Knowledge, Skill, and Attitude balanced in the Nursing exit exam?",
        answer:
          "For most clinical courses in the blueprint, test items are distributed approximately 50% Knowledge, 30% Skill (clinical application/procedures), and 20% Attitude (ethics, communication, and clinical prioritization).",
      },
      {
        question: "Are Research Methods and Epidemiology included in the Nursing exit exam?",
        answer:
          "Yes. Nursing Research Methods (4.07%) and Measurement of Health and Disease (5.63%) form the Scholarly theme, contributing 9.71% (12 ECTS) of the exam.",
      },
    ],
  },

  pharmacy: {
    degreeTitle: "Bachelor of Pharmacy (B.Pharm)",
    blueprintSource: "official-moe",
    totalCoreCourses: 15,
    totalCreditHours: "80 Credit Hours",
    overview:
      "The Ministry of Education National Exit Exam for the Bachelor of Pharmacy (B.Pharm) evaluates whether graduating pharmacists can deliver patient-centered pharmaceutical care while upholding rigorous scientific, manufacturing, and regulatory standards. Covering 15 core courses totaling 80 credit hours across five thematic areas, the blueprint prepares graduates for hospital, community, industrial, supply-chain, and regulatory roles across Ethiopia.\n\nTwo powerhouse themes dominate the blueprint: Pharmaceutical Sciences and Technology (42.5%) and Pharmaceutical Care (35%), which together account for 77.5% of the exam. The remaining 22.5% tests dispensing and drug information services, pharmaceutical supply chain management, and Ethiopian pharmacy law and professional ethics.",
    themes: [
      {
        name: "Pharmaceutical Sciences and Technology",
        weightPercent: 42.5,
        creditHours: "34 Credit Hours",
        courses: [
          "Pharmacology I and II",
          "Pharmaceutical Analysis I and II",
          "Integrated Physical Pharmacy and Pharmaceutics I and II",
          "Pharmacognosy",
          "Industrial Pharmacy",
        ],
        focusSummary:
          "Covers pharmacokinetics, pharmacodynamics, toxicology, analytical quality control methods, dosage form formulation and stability, natural products, and cGMP industrial manufacturing.",
      },
      {
        name: "Pharmaceutical Care",
        weightPercent: 35,
        creditHours: "28 Credit Hours",
        courses: [
          "Integrated Pharmacotherapeutics I–IV",
          "Internal Medicine Clerkship",
          "Pediatrics Clerkship",
          "Ambulatory Clerkship",
        ],
        focusSummary:
          "Tests disease pathophysiology, lab interpretation, identifying and resolving drug therapy problems, dose optimization, and patient-specific care across inpatient, pediatric, and ambulatory settings.",
      },
      {
        name: "Dispensing and Drug Information Services",
        weightPercent: 13.75,
        creditHours: "11 Credit Hours",
        courses: [
          "Pharmacy Practice",
          "Drug Informatics",
          "Communication Skills for Pharmacists",
        ],
        focusSummary:
          "Assesses prescription processing, LMIS and APTS pharmacy operations, evaluating primary/secondary/tertiary drug literature, and therapeutic pharmacist-patient communication.",
      },
      {
        name: "Pharmaceutical Supply Management",
        weightPercent: 6.25,
        creditHours: "5 Credit Hours",
        courses: [
          "Drug Supply Management",
          "Medical Supplies, Equipment, and Reagents",
        ],
        focusSummary:
          "Focuses on essential drug lists, Ethiopian national drug policy, quantification, procurement, inventory control, and managing medical supplies and laboratory reagents.",
      },
      {
        name: "Pharmacy Law and Professional Ethics",
        weightPercent: 2.5,
        creditHours: "2 Credit Hours",
        courses: ["Pharmacy Law and Ethics"],
        focusSummary:
          "Evaluates Ethiopian pharmaceutical jurisprudence, licensing and regulatory controls, controlled substance management, legal penalties, and the pharmacist code of ethics.",
      },
    ],
    coreCompetencies: [
      "Provide evidence-based pharmaceutical care by identifying drug therapy problems, designing therapeutic goals, and monitoring clinical outcomes.",
      "Apply pharmacology, toxicology, and pharmacotherapeutics principles to optimize medication regimens for adult, pediatric, and ambulatory patients.",
      "Formulate, compound, manufacture, and test pharmaceutical dosage forms in compliance with quality assurance and cGMP standards.",
      "Process prescriptions accurately, counsel patients effectively, and retrieve reliable drug information from clinical literature.",
      "Manage pharmaceutical supply chains—including selection, quantification, procurement, storage, LMIS, and APTS—in healthcare facilities.",
      "Practice in strict adherence to Ethiopian pharmacy laws, controlled substance regulations, and professional ethical codes.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Make Integrated Pharmacotherapeutics I–IV (16 credit hours, 20% of the entire exam) your #1 study anchor—pair every disease state with first-line regimens, contraindications, and monitoring parameters.",
      "Master Integrated Physical Pharmacy & Pharmaceutics I–II (10 credit hours, 12.5%), Pharmacology I–II (10%), and Pharmaceutical Analysis I–II (10%), which drive the 42.5% Pharmaceutical Sciences theme.",
      "Practice clinical clerkship case scenarios (Internal Medicine, Pediatrics, Ambulatory—15% combined) focusing on drug therapy problem (DTP) classification, pediatric weight-based dosing, and medication reconciliation.",
      "Review Ethiopian-specific operational systems—APTS (Auditable Pharmaceutical Transactions and Services), LMIS, national drug policy, and controlled substance laws—for high-yield points in Pharmacy Practice and Supply Management.",
    ],
    faqs: [
      {
        question: "Which themes make up the bulk of the Bachelor of Pharmacy exit exam?",
        answer:
          "Pharmaceutical Sciences and Technology carries the largest weight at 42.5% (34 credit hours), followed by Pharmaceutical Care at 35% (28 credit hours). Together, these two themes represent 77.5% of the exam.",
      },
      {
        question: "What is the single highest-weighted course in the Pharmacy MoE blueprint?",
        answer:
          "Integrated Pharmacotherapeutics I–IV carries 16 out of 80 total credit hours—accounting for 20% of the entire exit examination.",
      },
      {
        question: "Are clinical clerkships tested on the written Pharmacy exit exam?",
        answer:
          "Yes. Internal Medicine Clerkship, Pediatrics Clerkship, and Ambulatory Clerkship each carry 4 credit hours (5% each, 15% combined) under Pharmaceutical Care, tested through patient-specific clinical cases.",
      },
      {
        question: "How much of the Pharmacy exit exam covers Pharmacy Law and Supply Management?",
        answer:
          "Pharmaceutical Supply Management accounts for 6.25% (5 credit hours) and Pharmacy Law and Professional Ethics accounts for 2.5% (2 credit hours), while Dispensing and Drug Information Services contributes 13.75% (11 credit hours).",
      },
    ],
  },

  "public-health-officer": {
    degreeTitle: "Bachelor of Science (B.Sc.) Degree in Public Health",
    blueprintSource: "official-moe",
    overview:
      "The Ministry of Education National Exit Exam for the BSc in Public Health (Public Health Officer) assesses whether graduates can protect community health, investigate disease patterns, and lead primary healthcare services across Ethiopia. Compiled under Band 3 by Ethiopian university public health specialists, the blueprint organizes core curriculum courses into five thematic areas spanning disease prevention, epidemiology, health determinants, management, and research.\n\nThe examination allocates 100 multiple-choice items proportionally to theme and course credit-hour weights across cognitive, affective, and psychomotor learning domains. Candidates must demonstrate applied competence in epidemiological reasoning, health promotion planning, environmental and social health determinants, and ethical public health leadership.",
    themes: [
      {
        name: "Determinants of Health",
        courses: [
          "Environmental Health and Sanitation",
          "Social and Behavioral Determinants of Health",
          "Public Health Nutrition",
        ],
        focusSummary:
          "Examines environmental, behavioral, socioeconomic, and nutritional factors shaping population health and community vulnerability.",
      },
      {
        name: "Measurement of Health and Disease",
        courses: [
          "Epidemiology",
          "Biostatistics",
          "Public Health Surveillance and Outbreak Investigation",
        ],
        focusSummary:
          "Tests epidemiological study designs, morbidity and mortality indicators, screening validity, biostatistical inference, and disease surveillance.",
      },
      {
        name: "Health Promotion and Disease Prevention",
        courses: [
          "Health Education and Promotion",
          "Communicable and Non-Communicable Disease Control",
          "Maternal, Reproductive, and Child Health",
        ],
        focusSummary:
          "Covers primary, secondary, and tertiary prevention strategies, behavior change communication, immunization, and community disease control interventions.",
      },
      {
        name: "Leadership and Management",
        courses: [
          "Health Service Management",
          "Health Policy, Planning, and Economics",
          "Public Health Ethics and Law",
        ],
        focusSummary:
          "Assesses primary healthcare unit administration, health program planning and evaluation, resource management, and ethical decision-making.",
      },
      {
        name: "Research Methods",
        courses: [
          "Health Research Methodology",
          "Community-Based Research and Evidence Appraisal",
        ],
        focusSummary:
          "Evaluates problem formulation, quantitative and qualitative research methods, sampling techniques, data interpretation, and research ethics.",
      },
    ],
    coreCompetencies: [
      "Apply epidemiological and biostatistical methods to measure disease burden, evaluate screening tests, and investigate outbreaks.",
      "Design, implement, and evaluate community-based health promotion and disease prevention programs.",
      "Assess and address environmental, nutritional, and social determinants of health in Ethiopian communities.",
      "Lead and manage primary healthcare facilities, health programs, and multidisciplinary public health teams.",
      "Conduct methodologically sound and ethically compliant public health research to guide evidence-based policy.",
      "Uphold professional ethics, cultural sensitivity, and community advocacy in all public health interventions.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Master core epidemiological calculations—incidence, prevalence, odds ratio, relative risk, sensitivity, specificity, and predictive values—as Measurement of Health and Disease is a cornerstone theme.",
      "Review Ethiopian primary healthcare structures (PHCU, Health Extension Program, woreda health planning) alongside health service management and monitoring indicators.",
      "Connect environmental health, water/sanitation standards, and public health nutrition assessments to practical community intervention scenarios.",
      "Practice distinguishing epidemiological and research study designs (cross-sectional, case-control, cohort, RCT) and identifying bias, confounding, and appropriate sampling methods.",
    ],
    faqs: [
      {
        question: "What are the five official thematic areas in the Public Health Officer exit exam?",
        answer:
          "The official MoE BSc in Public Health blueprint organizes the exam into five themes: Determinants of Health, Measurement of Health and Disease, Health Promotion and Disease Prevention, Leadership and Management, and Research Methods.",
      },
      {
        question: "How are questions distributed on the Public Health national exit exam?",
        answer:
          "The blueprint allocates 100 multiple-choice items proportionally to the credit-hour weights of the selected core courses across cognitive, affective, and psychomotor domains.",
      },
      {
        question: "What types of quantitative questions appear in the Public Health exit exam?",
        answer:
          "Expect applied calculations in epidemiology and biostatistics, including incidence and prevalence rates, attack rates during outbreaks, 2x2 screening test metrics, and measures of association (OR/RR).",
      },
      {
        question: "How should Public Health Officer students prepare for Leadership and Management items?",
        answer:
          "Focus on Ethiopian health system tiers, planning cycles, logical frameworks, resource and human-resource management, quality improvement, and public health ethics.",
      },
    ],
  },

  "veterinary-medicine": {
    degreeTitle: "Bachelor of Veterinary Science (BVSc)",
    blueprintSource: "official-moe",
    overview:
      "The Ministry of Education National Exit Exam for the Bachelor of Veterinary Science (BVSc) evaluates whether graduates have achieved the foundational scientific, clinical, public health, and research competencies needed to safeguard animal health and livestock productivity in Ethiopia. Structured around four core competency themes, the blueprint aligns assessment directly with national veterinary service priorities.\n\nTest items are mapped across all six cognitive levels—from remembering and understanding through application, analysis, evaluation, and creation—with question counts allocated proportionally to course ECTS and credit-hour weights. Candidates must integrate basic veterinary sciences with practical animal disease control, zoonotic risk management, and evidence-based research.",
    themes: [
      {
        name: "Veterinary Basic Sciences",
        courses: [
          "Veterinary Anatomy and Physiology",
          "Veterinary Microbiology and Immunology",
          "Veterinary Pathology and Parasitology",
          "Veterinary Pharmacology and Toxicology",
        ],
        focusSummary:
          "Covers normal animal structure and function, microbial and parasitic disease mechanisms, immune responses, pathological lesions, and veterinary therapeutics.",
      },
      {
        name: "Animal Health and Production",
        courses: [
          "Veterinary Clinical Medicine and Diagnostics",
          "Infectious and Metabolic Animal Diseases",
          "Veterinary Surgery and Reproduction",
          "Animal Husbandry and Livestock Production",
        ],
        focusSummary:
          "Tests clinical diagnosis, treatment, surgical and reproductive management, herd health, and sustainable livestock production practices.",
      },
      {
        name: "Veterinary Public Health",
        courses: [
          "Zoonotic Diseases and One Health",
          "Food Hygiene and Meat/Milk Inspection",
          "Veterinary Epidemiology and Preventive Medicine",
        ],
        focusSummary:
          "Focuses on zoonosis prevention, abattoir and food-of-animal-origin safety inspection, disease surveillance, and population-level outbreak control.",
      },
      {
        name: "Research Methods",
        courses: [
          "Veterinary Research Methodology",
          "Biostatistics and Scientific Communication",
        ],
        focusSummary:
          "Evaluates experimental and observational study design, veterinary data analysis, diagnostic test evaluation, and ethical scientific reporting.",
      },
    ],
    coreCompetencies: [
      "Apply veterinary anatomy, physiology, microbiology, pathology, and pharmacology to explain animal health and disease mechanisms.",
      "Diagnose, treat, and prevent major infectious, parasitic, nutritional, and metabolic diseases in livestock and companion animals.",
      "Implement herd health programs, reproductive management, and sound husbandry practices to improve Ethiopian livestock productivity.",
      "Protect human populations by controlling zoonotic diseases and enforcing meat, milk, and animal-product hygiene standards.",
      "Conduct veterinary epidemiological investigations, outbreak surveillance, and preventive vaccination strategies.",
      "Design and interpret veterinary research using appropriate biostatistical tools and ethical animal welfare standards.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Link Veterinary Basic Sciences directly to clinical cases—connect specific pathogens, life cycles, and pathological lesions to their characteristic clinical signs and drugs of choice.",
      "Prioritize economically important Ethiopian livestock diseases (such as FMD, CBPP, PPR, anthrax, brucellosis, trypanosomosis, and fasciolosis) across both Animal Health and Veterinary Public Health.",
      "Review meat and milk inspection criteria, carcass condemnation rules, and key zoonotic transmission pathways for the Veterinary Public Health theme.",
      "Practice veterinary epidemiology and research methods questions—sampling strategies, herd prevalence calculations, and diagnostic test sensitivity/specificity.",
    ],
    faqs: [
      {
        question: "What are the four core competency areas in the Veterinary Medicine (BVSc) blueprint?",
        answer:
          "The official MoE BVSc blueprint centers on four core themes: Veterinary Basic Sciences, Animal Health and Production, Veterinary Public Health, and Research Methods.",
      },
      {
        question: "How are exam questions structured across cognitive levels in the BVSc exit exam?",
        answer:
          "The MoE test blueprint maps course learning outcomes across all six Bloom cognitive levels—remembering, understanding, application, analysis, evaluation, and creation—weighted by course ECTS/credit hours.",
      },
      {
        question: "Why is Veterinary Public Health a dedicated theme in Ethiopia's BVSc exit exam?",
        answer:
          "Because livestock and human health are closely linked in Ethiopia, BVSc graduates must be competent in zoonotic disease control, food safety inspection (meat and milk hygiene), and One Health surveillance.",
      },
      {
        question: "How should BVSc students balance basic sciences with clinical animal health during revision?",
        answer:
          "Study them together rather than in isolation: when reviewing a major livestock disease, revise its etiology, pathogenesis, necropsy lesions, diagnostic test, drug therapy, and public health control measures as one unified case.",
      },
    ],
  },
};
