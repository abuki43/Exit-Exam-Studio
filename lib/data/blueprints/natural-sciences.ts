import type { DepartmentGuide } from "./types";

export const naturalSciencesGuides: Record<string, DepartmentGuide> = {
  biology: {
    degreeTitle: "Bachelor of Science (B.Sc.) in Biology",
    blueprintSource: "official-moe",
    totalCoreCourses: 15,
    totalCreditHours: "43 Credit Hours",
    overview:
      "The Ministry of Education exit exam for B.Sc. in Biology measures whether graduating biologists hold the foundational knowledge, analytical ability, and laboratory competence needed for careers in teaching, health, agriculture, conservation, and research. Covering 15 core courses totaling 43 credit hours, the blueprint organizes the discipline into five weighted themes.\n\nBotanical and Zoological Sciences carries the largest share at 46%, followed by Microbiology and Biomedical Science (19%), Cell Biology and Genetics (14%), Ecological and Environmental Biology (12%), and Laboratory Techniques and Scientific Writing (9%).",
    themes: [
      {
        name: "Botanical and Zoological Sciences",
        weightPercent: 46,
        creditHours: "20 Cr. Hrs",
        courses: [
          "Seed Plants",
          "Plant Anatomy and Physiology",
          "Vertebrate Zoology",
          "Mammalian Anatomy and Physiology",
          "Applied Entomology",
          "Fisheries and Aquaculture",
        ],
        focusSummary:
          "Morphology and classification of gymnosperms and angiosperms, photosynthesis and plant transport, comparative vertebrate anatomy, mammalian organ-system physiology, beneficial and pest insect biology, and Ethiopian fisheries/aquaculture management.",
      },
      {
        name: "Microbiology and Biomedical Science",
        weightPercent: 19,
        creditHours: "8 Cr. Hrs",
        courses: [
          "General Microbiology",
          "Mycology",
          "Parasitology",
        ],
        focusSummary:
          "Microbial structure, growth, and industrial/medical roles; fungal taxonomy and economic/pathogenic significance; and life cycles, transmission, pathology, and diagnosis of protozoan and helminthic parasites affecting humans and livestock.",
      },
      {
        name: "Cell Biology and Genetics",
        weightPercent: 14,
        creditHours: "6 Cr. Hrs",
        courses: [
          "Cell Biology",
          "Genetics",
        ],
        focusSummary:
          "Cell theory, membrane transport, organelle structure and enzyme catalysis; Mendelian and non-Mendelian inheritance, chi-square goodness-of-fit testing, sex-linked traits, central dogma (DNA to RNA to protein), and population genetics.",
      },
      {
        name: "Ecological and Environmental Biology",
        weightPercent: 12,
        creditHours: "5 Cr. Hrs",
        courses: [
          "Principles of Ecology",
          "Conservation and Management of Natural Resources",
        ],
        focusSummary:
          "Ecosystem energy flow, biogeochemical cycles, population and community dynamics, biodiversity threats, and in-situ/ex-situ conservation of Ethiopia's natural ecosystems.",
      },
      {
        name: "Laboratory Techniques and Scientific Writing",
        weightPercent: 9,
        creditHours: "4 Cr. Hrs",
        courses: [
          "Biological Laboratory and Field Techniques",
          "Research Methods and Report Writing in Science",
        ],
        focusSummary:
          "Microscopy, wet-mount slide preparation, reagent/media preparation, biological specimen collection, experimental design, data interpretation, and scientific report structure.",
      },
    ],
    coreCompetencies: [
      "Explain cellular ultrastructure, membrane transport, enzyme kinetics, and molecular/Mendelian mechanisms of heredity.",
      "Classify seed plants and vertebrates and compare anatomical and physiological adaptations across plant and mammalian systems.",
      "Identify economically important insects and manage sustainable fisheries and aquaculture resources.",
      "Diagnose and explain the biology, transmission, and control of bacterial, fungal, and parasitic infections relevant to Ethiopia.",
      "Analyze ecological interactions and design conservation strategies for biodiversity and natural resources.",
      "Execute standard biological laboratory and field procedures safely and communicate experimental findings in scientific formats.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Allocate nearly half of your study hours to Botanical and Zoological Sciences (46%), paying special attention to Plant Anatomy & Physiology, Vertebrate Zoology, and Mammalian Anatomy & Physiology (9% each).",
      "Practice genetics problem-solving by hand—monohybrid/dihybrid crosses, sex-linked pedigrees, Hardy-Weinberg equilibrium, and chi-square goodness-of-fit interpretations are high-yield items.",
      "Build a parasite and microbe quick-reference table listing causative agent, vector/route of transmission, diagnostic stage, and disease for major Ethiopian protozoan, helminthic, and fungal pathogens.",
      "Review practical laboratory protocols (reagent dilution, microscopy magnification, wet-mount preparation, media sterilization) and IMRaD scientific writing rules for an easy 9% boost.",
    ],
    faqs: [
      {
        question: "Why does Botanical and Zoological Sciences make up nearly half of the Biology exit exam?",
        answer:
          "It combines six major courses totaling 20 of the 43 blueprint credit hours—covering Seed Plants, Plant Physiology, Vertebrate Zoology, Mammalian Physiology, Applied Entomology, and Fisheries & Aquaculture.",
      },
      {
        question: "Are Applied Entomology and Fisheries & Aquaculture really tested?",
        answer:
          "Yes. Applied Entomology carries 7% and Fisheries and Aquaculture carries 5% of the official MoE blueprint, reflecting their economic importance in Ethiopian agriculture and food security.",
      },
      {
        question: "How are laboratory skills evaluated in a written multiple-choice exit exam?",
        answer:
          "Items test procedural judgment—such as choosing the right microscope objective, preparing wet mounts and culture media, selecting field insect-collection traps, and following biosafety practices.",
      },
      {
        question: "What level of molecular genetics is expected?",
        answer:
          "Focus on DNA replication, transcription, translation, chromosomal basis of inheritance, sex-linked vs. autosomal transmission, and basic population genetics rather than advanced bioinformatics.",
      },
    ],
  },

  physics: {
    degreeTitle: "Bachelor of Science (B.Sc.) in Physics",
    blueprintSource: "official-moe",
    totalCoreCourses: 12,
    totalCreditHours: "38 Credit Hours",
    overview:
      "The Ministry of Education exit exam for B.Sc. in Physics assesses mastery of both classical and modern physics across 12 core courses (38 credit hours). Designed to verify readiness for teaching, industry, and postgraduate study, the blueprint divides the exam almost evenly across four foundational pillars.\n\nClassical Mechanics and Thermal Physics (26%) and Electromagnetism and Optics (26%) test vector mechanics, Lagrangian/Hamiltonian formulations, Maxwell's equations, and laser physics, while Quantum and Nuclear Physics (24%) and Condensed Matter Physics and Electronics (24%) evaluate modern wave mechanics, nuclear reactions, statistical ensembles, crystal band theory, and semiconductor circuits.",
    themes: [
      {
        name: "Classical Mechanics and Thermal Physics",
        weightPercent: 26,
        creditHours: "10 Cr. Hrs",
        courses: [
          "Mechanics",
          "Fluid and Thermal Physics",
          "Classical Mechanics",
        ],
        focusSummary:
          "1D–3D kinematics and dynamics, conservation of energy and momentum, rigid-body rotation, simple harmonic motion, fluid dynamics, laws of thermodynamics, kinetic theory, central-force motion, and Lagrangian/Hamiltonian formulations.",
      },
      {
        name: "Electromagnetism and Optics",
        weightPercent: 26,
        creditHours: "10 Cr. Hrs",
        courses: [
          "Electromagnetism",
          "Electrodynamics I",
          "Introduction to Laser Physics",
        ],
        focusSummary:
          "Electrostatics and magnetostatics in free space and matter, boundary-value potential problems, DC/AC RLC circuits, electromagnetic induction, Maxwell's equations and EM waves, optical coherence, and laser operation.",
      },
      {
        name: "Quantum and Nuclear Physics",
        weightPercent: 24,
        creditHours: "9 Cr. Hrs",
        courses: [
          "Modern Physics",
          "Quantum Mechanics I",
          "Nuclear Physics",
        ],
        focusSummary:
          "Special relativity (time dilation, length contraction, relativistic energy/momentum), photoelectric effect and atomic spectra, operator algebra, Schrödinger/Heisenberg equations, harmonic oscillator, nuclear binding energy, radioactive decay, fission, and fusion.",
      },
      {
        name: "Condensed Matter Physics and Electronics",
        weightPercent: 24,
        creditHours: "9 Cr. Hrs",
        courses: [
          "Statistical Physics",
          "Introduction to Condensed Matter Physics",
          "Electronics",
        ],
        focusSummary:
          "Maxwell-Boltzmann, Bose-Einstein, and Fermi-Dirac statistics; crystal structures, X-ray diffraction, lattice vibrations, free-electron Fermi gas, and electronic band structure; intrinsic/extrinsic semiconductors, diode rectifiers, BJT amplifiers, and op-amp/digital circuits.",
      },
    ],
    coreCompetencies: [
      "Solve multi-dimensional mechanics, oscillation, and central-force problems using Newtonian, Lagrangian, and Hamiltonian methods.",
      "Apply thermodynamic laws, kinetic theory, and fluid mechanics to analyze macroscopic thermal systems.",
      "Use vector calculus and Maxwell's equations to solve electrostatic, magnetostatic, circuit, and electromagnetic-wave problems.",
      "Apply special relativity, quantum operator algebra, and the Schrödinger equation to atomic and subatomic systems.",
      "Analyze nuclear binding energy, decay kinetics, and nuclear reactions alongside quantum statistical distributions.",
      "Explain crystal structure, electronic band theory, and the operation of diodes, BJTs, and basic electronic circuits.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Because all four themes are nearly equal in weight (24%–26% each), maintain balanced weekly coverage rather than spending all your time on Classical Mechanics alone.",
      "Drill dimensional analysis and limiting-case checks—on multiple-choice physics questions, checking units and boundary limits (such as v → 0 in relativity or T → 0 in Fermi-Dirac statistics) eliminates wrong options quickly.",
      "Memorize the four Maxwell equations in both integral and differential form, standard quantum operator commutators, Bragg's law (2d sin θ = nλ), and BJT configurations (CE, CB, CC).",
      "Practice short, symbolic derivations for Lagrangian equations of motion, Carnot efficiency, RC/RLC resonance, and radioactive half-life calculations.",
    ],
    faqs: [
      {
        question: "How are the 100 questions distributed across the four Physics themes?",
        answer:
          "Classical Mechanics & Thermal Physics and Electromagnetism & Optics each account for 26% (26 items), while Quantum & Nuclear Physics and Condensed Matter Physics & Electronics each account for 24% (24 items).",
      },
      {
        question: "Which courses have the highest weight inside the first two themes?",
        answer:
          "Introductory Mechanics (4 Cr. Hrs) and Electromagnetism (4 Cr. Hrs) each represent 40% of their respective themes, while the remaining 3-credit courses each represent 30%.",
      },
      {
        question: "Is Introduction to Laser Physics really included in the national Physics blueprint?",
        answer:
          "Yes. Introduction to Laser Physics is one of the three courses in the Electromagnetism and Optics theme, covering stimulated emission, population inversion, laser cavities, properties of laser light, and applications.",
      },
      {
        question: "What Electronics topics should Physics students focus on?",
        answer:
          "Focus on intrinsic vs. extrinsic semiconductor charge carriers, p-n junction diode I-V curves and rectifiers, BJT biasing and CE/CB/CC amplifier analysis, operational amplifiers, and basic logic gates.",
      },
    ],
  },

  statistics: {
    degreeTitle: "Bachelor of Science (B.Sc.) in Statistics",
    blueprintSource: "official-moe",
    overview:
      "The Ministry of Education exit exam for B.Sc. in Statistics evaluates whether graduates can design surveys and experiments, apply probability theory, fit statistical models, and interpret data accurately for Ethiopia's public, industrial, and research sectors. Compiled under the Natural and Computational Sciences band, the blueprint balances mathematical foundations with applied data-analysis workflows.\n\nExam items test both conceptual distinctions—such as population parameters versus sample statistics, observational versus experimental designs, and influential observations—and applied quantitative methods including hypothesis testing, contingency tables, odds ratios, quality control charts, index numbers, and demographic indicators.",
    themes: [
      {
        name: "Descriptive Statistics, Sampling, and Data Collection",
        courses: [
          "Introduction to Statistics",
          "Sampling Theory and Survey Methods",
          "Statistical Data Management and Coding",
        ],
        focusSummary:
          "Distinguishing population parameters from sample statistics, distribution shape and skewness diagnostics, observational vs. experimental study designs, probability sampling schemes, questionnaire coding, and data-cleaning workflows.",
      },
      {
        name: "Probability Theory and Mathematical Statistics",
        courses: [
          "Probability Theory",
          "Statistical Distributions",
          "Mathematical Statistics",
        ],
        focusSummary:
          "Random variables, joint and marginal distributions, transformations of independent normal variables (chi-square, t, F distributions), moment-generating functions, and properties of estimators (unbiasedness, efficiency, consistency, sufficiency).",
      },
      {
        name: "Statistical Inference and Experimental Design",
        courses: [
          "Statistical Inference (Estimation and Hypothesis Testing)",
          "Design and Analysis of Experiments (ANOVA)",
          "Non-Parametric Statistics",
        ],
        focusSummary:
          "Point and interval estimation, Neyman-Pearson hypothesis testing for means and proportions, Type I/II errors and power, completely randomized and randomized block ANOVA designs, and distribution-free rank tests.",
      },
      {
        name: "Regression Analysis and Categorical Data Analysis",
        courses: [
          "Linear Regression Analysis",
          "Categorical Data Analysis",
          "Multivariate and Time Series Analysis",
        ],
        focusSummary:
          "Ordinary least squares estimation, multicollinearity, leverage and influential observations, residual diagnostics, I × J contingency tables, chi-square tests of independence, odds ratios, relative risk, and logistic regression basics.",
      },
      {
        name: "Applied Statistics: Quality Control, Demography, and Index Numbers",
        courses: [
          "Statistical Quality Control (SQC)",
          "Demography and Health Statistics",
          "Economic Statistics and Index Numbers",
        ],
        focusSummary:
          "Control charts (CL, LCL, UCL for X-bar, R, p, and c charts), acceptance sampling, fertility and mortality health indicators (e.g., infant mortality rate, life expectancy), and Laspeyres, Paasche, and Fisher ideal index numbers.",
      },
    ],
    coreCompetencies: [
      "Design valid sampling plans and observational or experimental studies while minimizing bias and measurement error.",
      "Derive and apply discrete, continuous, and sampling distributions to quantify uncertainty.",
      "Construct confidence intervals and conduct parametric and non-parametric hypothesis tests for population parameters.",
      "Fit linear and categorical statistical models, compute odds ratios, and diagnose outliers or influential observations.",
      "Construct and interpret statistical process control charts (CL, LCL, UCL) for manufacturing and service quality.",
      "Compute and interpret demographic health indicators and economic index numbers for policy and planning.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Master the relationships among standard distributions (Normal, Chi-square, Student's t, and F)—questions frequently ask what distribution results from sums of squares or ratios of independent normal variables.",
      "Practice interpreting 2 × 2 and I × J contingency tables quickly, including joint/conditional proportions, odds ratios (possible range 0 to ∞), and chi-square degrees of freedom.",
      "Memorize the purpose and formulas for Statistical Quality Control limits (CL, LCL, UCL) and the time-reversal/factor-reversal tests that make Fisher's Index ideal.",
      "Review regression diagnostics carefully—know the difference between outliers, high-leverage points, and influential observations, and how each affects slope estimates and standard errors.",
    ],
    faqs: [
      {
        question: "Do I need statistical software like R, SPSS, or Stata during the exit exam?",
        answer:
          "No software is used during the exam, though questions may present summary tables, ANOVA outputs, or contingency tables and ask you to interpret test statistics, p-values, or proportions.",
      },
      {
        question: "How important are applied courses like Demography, SQC, and Index Numbers?",
        answer:
          "They are well represented alongside theoretical statistics—expect direct questions on control chart limits, Fisher's/Laspeyres/Paasche indices, and standard population health indicators.",
      },
      {
        question: "Are lengthy mathematical proofs tested in the Statistics exit exam?",
        answer:
          "Rather than multi-page proofs, the MCQ format tests conceptual properties of estimators, distribution identities, test-statistic selection, and short numerical calculations.",
      },
      {
        question: "What regression concepts appear most frequently?",
        answer:
          "Focus on OLS assumptions, R-squared interpretation, F-test vs. t-test roles, residual plots, multicollinearity, and the impact of influential observations on parameter estimates.",
      },
    ],
  },

  chemistry: {
    degreeTitle: "Bachelor of Science (B.Sc.) in Chemistry",
    blueprintSource: "curriculum-aligned",
    overview:
      "Aligned with Ethiopia's harmonized B.Sc. in Chemistry curriculum and our exit exam question bank, this guide spans the core branches of modern chemistry: inorganic, organic, physical, analytical, and industrial/environmental chemistry. Graduating chemists are expected to connect atomic and molecular theory with quantitative laboratory analysis and safe chemical practice.\n\nExam items blend conceptual reasoning—such as acid-base conjugate pairs, transition-metal coordination complexes, and oxidation-reduction pathways—with practical topics including chromatographic separations, thermodynamic cycles, atmospheric chemistry, glass/materials technology, and laboratory first aid.",
    themes: [
      {
        name: "Inorganic and Coordination Chemistry",
        courses: [
          "General Chemistry",
          "Inorganic Chemistry I & II",
          "Coordination and Organometallic Chemistry",
        ],
        focusSummary:
          "Atomic structure and periodic trends, chemical bonding, Bronsted-Lowry/Lewis acid-base pairs, redox chemistry, d-block transition-metal properties (e.g., vanadium), zero-valent metal carbonyl complexes, and lanthanide separation methods.",
      },
      {
        name: "Organic Chemistry and Reaction Mechanisms",
        courses: [
          "Organic Chemistry I & II",
          "Stereochemistry and Spectroscopy",
          "Natural Products and Polymer Chemistry",
        ],
        focusSummary:
          "Functional group transformations, nucleophilic substitution and elimination (SN1/SN2/E1/E2), electrophilic aromatic substitution, carbonyl chemistry, stereoisomerism, and structure elucidation using IR, NMR, and MS.",
      },
      {
        name: "Physical Chemistry and Chemical Thermodynamics",
        courses: [
          "Physical Chemistry I (Thermodynamics)",
          "Physical Chemistry II (Kinetics and Electrochemistry)",
          "Quantum Chemistry and Molecular Spectroscopy",
        ],
        focusSummary:
          "Ideal and real gas behavior, Joule-Thomson effect and gas liquefaction, Carnot heat-engine efficiency, chemical equilibrium, solution colligative properties, reaction kinetics, and electrochemical cells.",
      },
      {
        name: "Analytical Chemistry and Instrumental Separation",
        courses: [
          "Analytical Chemistry",
          "Instrumental Methods of Analysis",
          "Separation Science (Chromatography)",
        ],
        focusSummary:
          "Sampling principles and analyte identification, gravimetric and volumetric titrations, error analysis, paper/TLC/HPLC/GC chromatography mechanics, and atomic/molecular spectrophotometry.",
      },
      {
        name: "Industrial, Environmental, and Laboratory Safety Chemistry",
        courses: [
          "Industrial Chemistry",
          "Environmental Chemistry",
          "Chemical Laboratory Safety and Management",
        ],
        focusSummary:
          "Industrial materials and processes (tempered vs. annealed glass, cement, fertilizers, polymers), atmospheric layers and air/water pollutant chemistry, and laboratory hazard control and emergency first aid (e.g., acid-splash response).",
      },
    ],
    coreCompetencies: [
      "Predict molecular structure, periodic properties, acid-base equilibria, and redox behavior across main-group, transition, and lanthanide elements.",
      "Design multi-step organic syntheses and deduce organic reaction mechanisms and stereochemical outcomes.",
      "Apply thermodynamic laws, phase equilibria, real-gas expansion principles, and reaction kinetics to chemical systems.",
      "Select and troubleshoot wet-chemical, chromatographic, and spectroscopic methods for accurate analyte quantification.",
      "Connect chemical principles to industrial manufacturing processes and atmospheric/aquatic environmental chemistry.",
      "Enforce chemical laboratory safety protocols, proper sample handling, and emergency first-aid procedures.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Review fundamental definitions thoroughly—conjugate acid-base pairs, oxidizing vs. reducing agents, analyte vs. matrix, and solution properties are frequent quick-hit questions.",
      "Practice Physical Chemistry calculations with clear unit tracking (Kelvin vs. Celsius in Carnot efficiency η = 1 − Tc/Th, gas-law constants, Nernst equation, and half-life kinetics).",
      "Compare analytical separation methods side by side (paper chromatography, ion-exchange for lanthanides, GC, HPLC) focusing on stationary phase, mobile phase, and separation mechanism.",
      "Don't skip Environmental Chemistry and Laboratory Safety—atmospheric layer temperature profiles, industrial glass/cement processes, and acid/base spill first aid appear consistently.",
    ],
    faqs: [
      {
        question: "Are all four classical branches of chemistry tested equally?",
        answer:
          "Yes—Inorganic, Organic, Physical, and Analytical Chemistry form the core of the exam, supplemented by applied questions in Industrial Chemistry, Environmental Chemistry, and Laboratory Safety.",
      },
      {
        question: "What transition-metal and coordination chemistry topics should I prioritize?",
        answer:
          "Focus on variable oxidation states, physical/magnetic properties of 3d metals, effective atomic number (18-electron rule), zero-valent metal carbonyl complexes, crystal field splitting, and ion-exchange separation of lanthanides.",
      },
      {
        question: "How much laboratory safety and sampling theory is included?",
        answer:
          "Expect practical questions on representative sample collection, analyte preparation, proper glassware use, and immediate first-aid treatment for chemical splashes and burns.",
      },
      {
        question: "What thermodynamic phenomena are commonly tested conceptually?",
        answer:
          "Real-gas liquefaction, the Joule-Thomson cooling effect (adiabatic expansion through a constriction), Carnot cycle efficiency, and state functions (enthalpy, entropy, Gibbs free energy) are classic conceptual and numerical items.",
      },
    ],
  },

  "environmental-science": {
    degreeTitle: "Bachelor of Science (B.Sc.) in Environmental Science",
    blueprintSource: "curriculum-aligned",
    overview:
      "Grounded in Ethiopia's undergraduate Environmental Science curriculum and our curated exam bank, this guide prepares students for multidisciplinary assessment across ecology, pollution control, watershed management, environmental impact assessment (EIA), and sustainable development. Environmental scientists diagnose ecosystem degradation and design science-based interventions for agriculture, industry, and urban communities.\n\nExam questions emphasize practical Ethiopian and global environmental challenges—from arid-land watershed soil conservation and wastewater biological treatment to EIA scoping procedures, ISO 14000 life-cycle standards, ecotoxicology, and in-situ biodiversity conservation.",
    themes: [
      {
        name: "Ecology, Biodiversity, and Conservation Biology",
        courses: [
          "Principles of Ecology",
          "Biodiversity and Conservation Biology",
          "Wildlife and Forest Ecosystem Management",
        ],
        focusSummary:
          "Ecosystem structure and trophic dynamics, genetic/species/ecosystem biodiversity metrics, threats to habitats, and comparative advantages of in-situ versus ex-situ conservation strategies.",
      },
      {
        name: "Environmental Pollution, Ecotoxicology, and Waste Treatment",
        courses: [
          "Environmental Pollution and Control",
          "Ecotoxicology and Environmental Health",
          "Water Supply and Wastewater Treatment",
          "Solid Waste Management",
        ],
        focusSummary:
          "Point versus non-point pollution sources, toxicity testing across levels of biological organization, physical filtration and secondary biological wastewater treatment processes, and integrated solid-waste hierarchy.",
      },
      {
        name: "Hydrology, Watershed Management, and Soil Conservation",
        courses: [
          "Environmental Hydrology and Climatology",
          "Integrated Watershed Management",
          "Soil Science and Land Degradation",
          "Environmental Geology",
        ],
        focusSummary:
          "Hydrologic cycle and precipitation mechanisms, dryland/mini-watershed water harvesting and soil conservation (relevant to Ethiopian lowland and highland regions), erosion control, and mass-wasting/rockfall processes.",
      },
      {
        name: "Environmental Impact Assessment (EIA) and Management Systems",
        courses: [
          "Environmental Impact Assessment (EIA)",
          "Environmental Management Systems (ISO 14000)",
          "Environmental Policy, Law, and Auditing",
        ],
        focusSummary:
          "EIA triggers and sequential stages (screening, scoping, impact prediction, mitigation, public participation, monitoring), ISO 14000 series standards (including ISO 14040 life-cycle assessment), and Ethiopian environmental proclamations.",
      },
      {
        name: "Energy, Climate Change, and Sustainable Development",
        courses: [
          "Energy and the Environment",
          "Climate Change Science and Adaptation",
          "Environmental Education and Sustainable Development",
        ],
        focusSummary:
          "Energy-reduction and renewable transition strategies, greenhouse-gas mitigation and climate resilience, socio-economic dimensions of sustainable development, and principles of environmental education.",
      },
    ],
    coreCompetencies: [
      "Evaluate ecosystem health and design in-situ and ex-situ biodiversity conservation plans.",
      "Differentiate point and non-point pollution pathways and select appropriate water, wastewater, and solid-waste treatment technologies.",
      "Apply ecotoxicological testing principles to assess chemical hazards across biological levels.",
      "Design context-specific watershed and soil-and-water conservation measures for Ethiopia's diverse agro-ecological zones.",
      "Lead Environmental Impact Assessments (screening, scoping, mitigation) and apply ISO 14000 environmental management and life-cycle tools.",
      "Integrate energy efficiency, climate adaptation, and environmental education into sustainable development initiatives.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Memorize the exact EIA workflow (Screening → Scoping → Baseline Study → Impact Analysis → Mitigation/EMP → Review → Monitoring) and know what happens at each step—Scoping and Screening questions are very common.",
      "Learn the ISO 14000 family numbers at a glance (e.g., ISO 14001 for EMS, ISO 14040 for Life Cycle Assessment, ISO 14020 for eco-labeling) so standards questions become instant points.",
      "Distinguish clearly between primary (physical), secondary (biological—activated sludge, trickling filters, oxidation ponds), and tertiary wastewater treatment stages.",
      "Review Ethiopian agro-ecological watershed conservation structures (soil bunds, stone bunds, trenches, check dams, half-moons) and match each to slope, rainfall, and soil depth.",
    ],
    faqs: [
      {
        question: "How heavily is Environmental Impact Assessment (EIA) tested?",
        answer:
          "EIA is a core pillar of Ethiopian environmental practice and appears frequently on the exam, especially questions on when an EIA is required, what the Scoping step accomplishes, and how mitigation plans are monitored.",
      },
      {
        question: "Are Ethiopian regional watershed scenarios included in the exam?",
        answer:
          "Yes. Applied questions often describe specific Ethiopian soil, slope, and climate conditions (such as arid mini-watersheds or steep highlands) and ask you to select the most appropriate soil and water conservation structure.",
      },
      {
        question: "What distinguishes Environmental Science from Biology on the exit exam?",
        answer:
          "While both cover ecology and conservation, Environmental Science focuses heavily on pollution engineering, wastewater treatment, ecotoxicology, EIA, ISO 14000 standards, hydrology, energy reduction, and sustainable development policy.",
      },
      {
        question: "What ecotoxicology concepts should I review?",
        answer:
          "Focus on bioaccumulation vs. biomagnification, LD50/LC50 dose-response metrics, acute vs. chronic toxicity, and why organism-level testing is typically the most practical baseline for laboratory toxicity assays.",
      },
    ],
  },

  mathematics: {
    degreeTitle: "Bachelor of Science (B.Sc.) in Mathematics",
    blueprintSource: "curriculum-aligned",
    overview:
      "Aligned with Ethiopia's undergraduate B.Sc. in Mathematics curriculum and our exit exam question bank, this guide covers the core theoretical and computational pillars of university mathematics. Graduates are evaluated on rigorous reasoning in algebra and analysis alongside applied problem-solving in differential equations, numerical computation, and mathematical optimization.\n\nExam items test both structural proofs and swift calculation—ranging from vector orthogonality, group axioms, and linear congruences to power-series convergence radii, Wronskian linear independence, iterative numerical solvers, and linear programming duality.",
    themes: [
      {
        name: "Linear Algebra and Abstract Algebra",
        courses: [
          "Linear Algebra I & II",
          "Abstract Algebra I (Group Theory)",
          "Abstract Algebra II (Rings and Fields)",
          "Elementary Number Theory",
        ],
        focusSummary:
          "Systems of linear equations, vector spaces, linear independence, orthogonality, eigenvalues/eigenvectors, group/subgroup axioms and homomorphisms, ring ideals, and modular arithmetic / linear congruences.",
      },
      {
        name: "Real Analysis and Complex Analysis",
        courses: [
          "Calculus I & II",
          "Real Analysis I & II",
          "Complex Analysis",
          "Topology Fundamentals",
        ],
        focusSummary:
          "Limits, continuity, uniform convergence, Riemann integration, power series and radius of convergence, analytic functions (Cauchy-Riemann equations), contour integration, and Taylor/Laurent series in the complex plane.",
      },
      {
        name: "Ordinary and Partial Differential Equations",
        courses: [
          "Ordinary Differential Equations (ODEs)",
          "Partial Differential Equations (PDEs)",
          "Mathematical Modeling",
        ],
        focusSummary:
          "First-order and higher-order linear ODEs, Wronskian tests for linear independence, variation of parameters, Laplace transforms, Fourier series, and separation of variables for heat, wave, and Laplace PDEs.",
      },
      {
        name: "Numerical Analysis and Discrete Mathematics",
        courses: [
          "Numerical Analysis I & II",
          "Discrete Mathematics and Graph Theory",
          "Mathematical Logic and Set Theory",
        ],
        focusSummary:
          "Root-finding methods (Bisection, Newton-Raphson, Secant), direct vs. iterative linear-system solvers (Jacobi, Gauss-Seidel), polynomial interpolation, numerical integration (Trapezoidal, Simpson's), and graph/combinatorial properties.",
      },
      {
        name: "Optimization, Linear Programming, and Applied Mathematics",
        courses: [
          "Linear Programming and Operations Research",
          "Optimization Theory",
          "Financial and Actuarial Mathematics Basics",
        ],
        focusSummary:
          "Simplex method, graphical feasibility, primal-dual formulation and duality theorems, sensitivity analysis, transportation problems, and time-value-of-money calculations (nominal vs. real interest rates).",
      },
    ],
    coreCompetencies: [
      "Solve linear systems, test linear independence and orthogonality, and diagonalize matrices over real and complex spaces.",
      "Verify algebraic structures (groups, rings, fields) and solve modular linear congruences in number theory.",
      "Determine convergence of sequences and power series and apply real and complex differentiation and integration theorems.",
      "Classify and solve ordinary and partial differential equations and test solution independence using the Wronskian.",
      "Select and analyze iterative and direct numerical algorithms for roots, linear systems, and definite integrals.",
      "Formulate linear programming models, construct dual problems, and solve applied optimization and financial-math problems.",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      "Drill fast counterexample checking for Abstract Algebra and Real Analysis—when asked which set fails to form a group or which statement is false, testing identity, inverses, or boundary points finds the answer rapidly.",
      "Practice the Ratio and Root tests for power-series radius of convergence (especially when exponents are 2n or shifted around x + a), as series convergence appears in both Real and Complex Analysis.",
      "Know the exact primal-to-dual conversion rules in Linear Programming (minimization ↔ maximization, constraint signs ↔ variable signs, transposed matrix) to solve duality questions without re-running the full simplex tableau.",
      "Keep key formulas crisp: dot-product orthogonality (v·w = 0), Wronskian determinant, Fisher real-interest relation, and the distinction between direct (Gaussian elimination, LU) and iterative (Jacobi, Gauss-Seidel) numerical solvers.",
    ],
    faqs: [
      {
        question: "How are proof-heavy courses like Abstract Algebra and Real Analysis tested in MCQ format?",
        answer:
          "Questions test theorem hypotheses, counterexamples, structural verification (e.g., identifying which set and operation fails to form a group), and convergence criteria rather than requiring written multi-paragraph proofs.",
      },
      {
        question: "Is Linear Programming / Optimization a major part of the Mathematics exit exam?",
        answer:
          "Yes. Expect questions on formulating objective functions and constraints, solving small 2-variable minimization/maximization problems, and converting primal problems to their dual form.",
      },
      {
        question: "What Numerical Analysis topics should I prioritize?",
        answer:
          "Focus on classifying direct versus iterative methods (such as Jacobi, Gauss-Seidel, and Newton-Raphson), convergence order, error bounds, and basic quadrature rules (Trapezoidal and Simpson's rules).",
      },
      {
        question: "Are Number Theory and Financial Mathematics really tested?",
        answer:
          "Yes—elementary number theory (linear congruences, modular inverses, Euclidean algorithm) and applied financial math (nominal vs. real interest rates, compounding) appear alongside core algebra and analysis.",
      },
    ],
  },
};
