export interface BlueprintTheme {
  name: string;
  weightPercent?: number;
  creditHours?: string;
  courses: string[];
  focusSummary: string;
}

export interface DepartmentGuide {
  degreeTitle: string;
  blueprintSource: "official-moe" | "curriculum-aligned";
  totalCoreCourses?: number;
  totalCreditHours?: string;
  overview: string;
  themes: BlueprintTheme[];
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
