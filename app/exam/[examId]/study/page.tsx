import { Metadata } from "next";
import { notFound } from "next/navigation";

import { ExamStudySheet, STUDY_PAGE_SIZE } from "@/components/exam/exam-study-sheet";
import { LandingFooter } from "@/components/landing/landing-footer";
import { StructuredData } from "@/components/seo/structured-data";
import { PageHeader } from "@/components/ui/page-header";
import {
  getDepartmentBySlug,
  getExamMetaById,
  readExamDataset,
  readManifest,
} from "@/lib/data/generated";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const manifest = await readManifest();
  return (manifest?.exams ?? []).map((exam) => ({ examId: exam.examId }));
}

function parsePageParam(raw: string | string[] | undefined): number {
  if (typeof raw !== "string") return 1;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ examId: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<Metadata> {
  const { examId } = await params;
  const sp = searchParams ? await searchParams : undefined;
  const page = parsePageParam(sp?.page);
  const exam = await getExamMetaById(examId);

  if (!exam) {
    return buildPageMetadata({
      title: "Study guide not found",
      description: "The requested Ethiopian exit exam study guide could not be found.",
      path: `/exam/${examId}/study`,
      noIndex: true,
    });
  }

  const totalPages = Math.max(1, Math.ceil(exam.playableQuestionCount / STUDY_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const variantSuffix = exam.variant === "model" ? " Model" : "";
  const pageSuffix = safePage > 1 ? ` (Part ${safePage})` : "";
  const canonicalPath =
    safePage > 1 ? `/exam/${exam.examId}/study?page=${safePage}` : `/exam/${exam.examId}/study`;

  return buildPageMetadata({
    title: `${exam.departmentName} ${exam.displayYear}${variantSuffix} Exit Exam Questions & Answers${pageSuffix}`,
    description: `Study the ${exam.departmentName} ${exam.displayYear}${variantSuffix.toLowerCase()} Ethiopian exit exam with ${exam.playableQuestionCount} multiple-choice questions, official answer keys, and worked explanations.`,
    path: canonicalPath,
    keywords: [
      `${exam.departmentName} ${exam.displayYear} exit exam`,
      `${exam.departmentName} exit exam questions and answers`,
      `${exam.departmentName} exit exam explanations`,
      `${exam.departmentName} Ethiopian exit exam study guide`,
    ],
  });
}

export default async function ExamStudyPage({
  params,
  searchParams,
}: {
  params: Promise<{ examId: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { examId } = await params;
  const sp = searchParams ? await searchParams : undefined;
  const page = parsePageParam(sp?.page);
  const dataset = await readExamDataset(examId);

  if (!dataset) {
    notFound();
  }

  const departmentData = await getDepartmentBySlug(dataset.meta.departmentSlug);
  const siblingExams = (departmentData?.exams ?? []).filter(
    (exam) => exam.examId !== dataset.meta.examId
  );

  const variantSuffix = dataset.meta.variant === "model" ? " Model" : "";
  const label = `${dataset.meta.departmentName} / ${dataset.meta.displayYear}${variantSuffix} Exit Exam Study Guide`;
  const pageUrl = absoluteUrl(`/exam/${dataset.meta.examId}/study`);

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
    description: `Complete Ethiopian exit exam study guide with ${dataset.meta.playableQuestionCount} questions, answers, and explanations for ${dataset.meta.departmentName} (${dataset.meta.displayYear}).`,
    learningResourceType: "Study Guide",
    educationalLevel: "University",
    isAccessibleForFree: true,
    inLanguage: "en",
    numberOfQuestions: dataset.meta.playableQuestionCount,
    about: dataset.meta.departmentName,
  };

  return (
    <div className="page-bg min-h-screen flex flex-col">
      <main className="flex-1">
        <StructuredData
          id={`exam-study-breadcrumb-${dataset.meta.examId}`}
          data={breadcrumbSchema}
        />
        <StructuredData
          id={`exam-study-resource-${dataset.meta.examId}`}
          data={learningResourceSchema}
        />
        <PageHeader
          title={label}
          eyebrow="Study Guide & Answer Key"
          subtitle={`${dataset.meta.playableQuestionCount} questions with worked explanations`}
          backHref={`/departments/${dataset.meta.departmentSlug}`}
          backLabel={dataset.meta.departmentName}
        />
        <section className="page-section">
          <ExamStudySheet
            dataset={dataset}
            siblingExams={siblingExams}
            currentPage={page}
          />
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
