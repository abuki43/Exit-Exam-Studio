import { agricultureGuides } from "@/lib/data/blueprints/agriculture";
import { businessGuides } from "@/lib/data/blueprints/business";
import { computingGuides } from "@/lib/data/blueprints/computing";
import { engineeringGuides } from "@/lib/data/blueprints/engineering";
import { healthGuides } from "@/lib/data/blueprints/health";
import { naturalSciencesGuides } from "@/lib/data/blueprints/natural-sciences";
import { socialHumanitiesGuides } from "@/lib/data/blueprints/social-humanities";
import type { DepartmentGuide } from "@/lib/data/blueprints/types";

export type { BlueprintTheme, DepartmentGuide } from "@/lib/data/blueprints/types";

export const allDepartmentGuides: Record<string, DepartmentGuide> = {
  ...computingGuides,
  ...engineeringGuides,
  ...businessGuides,
  ...healthGuides,
  ...naturalSciencesGuides,
  ...agricultureGuides,
  ...socialHumanitiesGuides,
};

export function getDepartmentGuide(departmentName: string, departmentSlug: string): DepartmentGuide {
  const guide = allDepartmentGuides[departmentSlug];
  if (guide) {
    return guide;
  }

  return {
    degreeTitle: `Undergraduate Degree in ${departmentName}`,
    blueprintSource: "curriculum-aligned",
    overview: `The Ethiopian National Exit Examination for ${departmentName} is administered across public and private universities under the authority of the Ministry of Education (MoE). The examination assesses core disciplinary knowledge, practical application skills, and analytical problem-solving competencies required for graduation clearance in Ethiopia.`,
    themes: [],
    coreCompetencies: [
      `Foundational theoretical principles and methodologies of ${departmentName}`,
      "Applied problem-solving and domain-specific analytical techniques",
      "Research methodology, data interpretation, and quantitative analysis",
      "Professional ethics, safety regulations, and industry standards",
    ],
    examFormat: {
      totalQuestions: 100,
      durationMinutes: 180,
      passingScorePercent: 50,
      questionFormat: "Multiple Choice Questions (Single Best Answer)",
    },
    studyTips: [
      `Systematically review the official Ministry of Education curriculum blueprint for ${departmentName}.`,
      "Practice with past and model exam papers to build pacing and accuracy.",
      "Review explanations carefully after each question to close conceptual gaps.",
      "Simulate full timed sessions before exam day to build stamina.",
    ],
    faqs: [
      {
        question: `What is the format of the ${departmentName} exit exam?`,
        answer: `The exam generally consists of 100 multiple-choice questions administered digitally in English within a 3-hour (180-minute) session.`,
      },
      {
        question: `What is the passing mark for the ${departmentName} exit exam?`,
        answer: `The national passing threshold set by the Ministry of Education is 50% (50 correct answers out of 100).`,
      },
    ],
  };
}

export function getDepartmentFaqSchema(
  _departmentName: string,
  faqs: { question: string; answer: string }[]
) {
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
