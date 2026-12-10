import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { StructuredData } from "@/components/seo/structured-data";
import { ExamClient } from "@/components/exam/exam-client";
import { ExamStudySheet } from "@/components/exam/exam-study-sheet";
import { LandingFooter } from "@/components/landing/landing-footer";
import { PageHeader } from "@/components/ui/page-header";
import {
  getDepartmentBySlug,
  getExamMetaById,
  readExamDataset,
  readManifest,
} from "@/lib/data/generated";
import type { ExamMode } from "@/lib/exam/types";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const manifest = await readManifest();
  return (manifest?.exams ?? []).map((exam) => ({ examId: exam.examId }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ examId: string }>;
}): Promise<Metadata> {
  const { examId } = await params;
  const exam = await getExamMetaById(examId);

  if (!exam) {
    return buildPageMetadata({
      title: "Exam not found",
      description: "The requested Ethiopian exit exam page could not be found.",
      path: `/exam/${examId}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${exam.departmentName} ${exam.displayYear}${exam.variant === "model" ? " Model" : ""} Exit Exam`,
    description: `Practice and review the ${exam.departmentName} ${exam.displayYear}${exam.variant === "model" ? " model" : ""} Ethiopian exit exam with ${exam.playableQuestionCount} questions, answer keys, and worked explanations.`,
    path: `/exam/${exam.examId}`,
    keywords: [
      `${exam.departmentName} ${exam.displayYear} exit exam`,
      `${exam.departmentName} exit exam questions`,
      `${exam.departmentName} exit exam answers and explanations`,
      `${exam.departmentName} Ethiopian exit exam practice`,
    ],
  });
}

export default async function ExamPage({
  params,
  searchParams,
}: {
  params: Promise<{ examId: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { examId } = await params;
  const sp = searchParams ? await searchParams : undefined;
  const modeParam = typeof sp?.mode === "string" ? (sp.mode as ExamMode) : undefined;
  const reviewParam = typeof sp?.review === "string" ? sp.review : undefined;
  const dataset = await readExamDataset(examId);

  if (!dataset) {
    notFound();
  }

  const departmentData = await getDepartmentBySlug(dataset.meta.departmentSlug);
  const siblingExams = (departmentData?.exams ?? []).filter(
    (exam) => exam.examId !== dataset.meta.examId
  );

  const label = `${dataset.meta.departmentName} / ${dataset.meta.displayYear}${
    dataset.meta.variant === "model" ? " Model" : ""
  } Exit Exam`;
  const pageUrl = absoluteUrl(`/exam/${dataset.meta.examId}`);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Departments",
        item: absoluteUrl("/departments"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: dataset.meta.departmentName,
        item: absoluteUrl(`/departments/${dataset.meta.departmentSlug}`),
      },
      {
        "@type": "ListItem",
        position: 4,
        name: label,
        item: pageUrl,
      },
    ],
  };
  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: label,
    url: pageUrl,
    description: `Interactive Ethiopian exit exam practice page for ${dataset.meta.departmentName}, ${dataset.meta.displayYear}.`,
    learningResourceType: "Practice Exam",
    educationalLevel: "University",
    isAccessibleForFree: true,
    inLanguage: "en",
    numberOfQuestions: dataset.meta.playableQuestionCount,
    about: dataset.meta.departmentName,
  };

  return (
    <div className="page-bg min-h-screen flex flex-col">
      <main className="flex-1">
        <StructuredData id={`exam-breadcrumb-${dataset.meta.examId}`} data={breadcrumbSchema} />
        <StructuredData id={`exam-resource-${dataset.meta.examId}`} data={learningResourceSchema} />
        <PageHeader
          title={label}
          eyebrow="Exam Session"
          subtitle={`${dataset.meta.playableQuestionCount} questions`}
          backHref={`/departments/${dataset.meta.departmentSlug}`}
          backLabel={dataset.meta.departmentName}
        />
        <section className="page-section">
          <Suspense
            fallback={
              <div className="mx-auto max-w-5xl rounded-3xl border border-black/10 bg-white/80 p-8 space-y-4">
                <h2 className="font-display text-xl font-bold text-brand-primaryDark">
                  {dataset.meta.departmentName} ({dataset.meta.displayYear}) Exit Exam Session
                </h2>
                <p className="text-sm text-black/70 leading-relaxed">
                  Interactive practice set with {dataset.meta.playableQuestionCount} multiple-choice questions aligned with Ethiopian higher education competency standards.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-black/10 text-xs">
                  <div>
                    <span className="text-black/50 block font-medium">Total Questions</span>
                    <span className="font-bold text-brand-primaryDark text-base">{dataset.meta.playableQuestionCount} MCQs</span>
                  </div>
                  <div>
                    <span className="text-black/50 block font-medium">Standard Time Allowance</span>
                    <span className="font-bold text-brand-primaryDark text-base">180 Minutes</span>
                  </div>
                  <div>
                    <span className="text-black/50 block font-medium">Passing Threshold</span>
                    <span className="font-bold text-brand-primaryDark text-base">50% Minimum</span>
                  </div>
                </div>
              </div>
            }
          >
            <ExamClient
              dataset={dataset}
              initialMode={modeParam}
              reviewAttemptId={reviewParam}
            />
          </Suspense>

          <ExamStudySheet dataset={dataset} siblingExams={siblingExams} />
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
