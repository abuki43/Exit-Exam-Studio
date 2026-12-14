import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookOpen, CheckCircle2, GraduationCap, HelpCircle, Layers, Lightbulb } from "lucide-react";
import { ExamCard } from "@/components/catalog/exam-card";
import { LandingFooter } from "@/components/landing/landing-footer";
import { StructuredData } from "@/components/seo/structured-data";
import { PageHeader } from "@/components/ui/page-header";
import { getDepartmentBySlug, getDepartments } from "@/lib/data/generated";
import { getDepartmentGuide, getDepartmentFaqSchema } from "@/lib/data/department-content";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const departments = await getDepartments();
  return departments.map((dept) => ({ departmentSlug: dept.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ departmentSlug: string }>;
}): Promise<Metadata> {
  const { departmentSlug } = await params;
  const data = await getDepartmentBySlug(departmentSlug);

  if (!data) {
    return buildPageMetadata({
      title: "Department not found",
      description: "The requested Ethiopian exit exam department page could not be found.",
      path: `/departments/${departmentSlug}`,
      noIndex: true,
    });
  }

  const { department } = data;

  return {
    ...buildPageMetadata({
      title: `${department.name} Exit Exam Practice & Blueprint Guide`,
      description: `Practice ${department.name} Ethiopian exit exams with ${department.examCount} exam sets and ${department.totalPlayableQuestions} playable questions. Review core competencies, blueprints, and study tips.`,
      path: `/departments/${department.slug}`,
      keywords: [
        `${department.name} exit exam`,
        `${department.name} exit exam practice`,
        `${department.name} Ethiopian exit exam questions`,
        `${department.name} exit exam blueprint`,
        `${department.name} competency exam Ethiopia`,
      ],
    }),
  };
}

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ departmentSlug: string }>;
}) {
  const { departmentSlug } = await params;
  const data = await getDepartmentBySlug(departmentSlug);

  if (!data) {
    notFound();
  }

  const { department, exams } = data;
  const guide = getDepartmentGuide(department.name, department.slug);
  const overviewParagraphs = guide.overview
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const pageUrl = absoluteUrl(`/departments/${department.slug}`);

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
        name: department.name,
        item: pageUrl,
      },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${department.name} Ethiopian exit exams`,
    url: pageUrl,
    description: `Browse ${department.name} exit exam practice sets by year and variant.`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: exams.length,
      itemListElement: exams.map((exam, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: exam.label,
        url: absoluteUrl(`/exam/${exam.examId}`),
      })),
    },
  };

  const faqSchema = getDepartmentFaqSchema(department.name, guide.faqs);

  return (
    <div className="page-bg min-h-screen flex flex-col">
      <main className="flex-1">
        <StructuredData id={`dept-breadcrumb-${department.slug}`} data={breadcrumbSchema} />
        <StructuredData id={`dept-collection-${department.slug}`} data={collectionSchema} />
        <StructuredData id={`dept-faq-${department.slug}`} data={faqSchema} />

        <PageHeader
          title={department.name}
          eyebrow="Departments"
          subtitle={`${department.examCount} ${department.examCount === 1 ? "exam set" : "exam sets"} · ${department.totalPlayableQuestions} playable questions`}
          backHref="/departments"
          backLabel="All departments"
        />

        {/* Exam Selection Grid */}
        <section className="page-section mx-auto max-w-6xl mb-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-brand-primaryDark">
              Available Exam Sets & Mock Papers
            </h2>
            <span className="text-xs text-black/60">
              {exams.length} {exams.length === 1 ? "variant available" : "variants available"}
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {exams.map((exam) => (
              <ExamCard key={exam.examId} exam={exam} />
            ))}
          </div>
        </section>

        {/* Educational Content Section 1: Overview & Dynamic Blueprint Metrics */}
        <section className="page-section mx-auto max-w-6xl space-y-10 my-12">
          <div className="panel p-6 sm:p-10 rounded-3xl border border-black/5 bg-white/80 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-brand-primary">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {guide.degreeTitle}
                </span>
              </div>
              <span className="inline-flex items-center rounded-full border border-brand-primary/20 bg-brand-primary/5 px-3 py-1 text-[11px] font-semibold text-brand-primaryDark">
                {guide.blueprintSource === "official-moe"
                  ? "Official MoE Test Blueprint Summary"
                  : "MoE Curriculum-Aligned Guide"}
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-brand-primaryDark">
                About the {department.name} National Exit Examination
              </h2>
              {overviewParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-sm text-black/75 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Dynamic Exam & Blueprint Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-black/5">
              <div className="p-4 rounded-2xl bg-brand-surface/40 border border-black/5">
                <span className="text-[11px] font-medium text-black/55 uppercase tracking-wide">
                  Practice Bank
                </span>
                <p className="text-xl font-bold text-brand-primaryDark mt-1">
                  {department.totalPlayableQuestions} Qs
                </p>
                <span className="text-[11px] text-black/55">
                  {department.examCount} {department.examCount === 1 ? "exam set" : "exam sets"}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-brand-surface/40 border border-black/5">
                <span className="text-[11px] font-medium text-black/55 uppercase tracking-wide">
                  Available Years
                </span>
                <p className="text-lg font-bold text-brand-primaryDark mt-1">
                  {department.years.length > 0 ? department.years.join(", ") : "Latest"}
                </p>
                <span className="text-[11px] text-black/55">Ethiopian calendar</span>
              </div>
              <div className="p-4 rounded-2xl bg-brand-surface/40 border border-black/5">
                <span className="text-[11px] font-medium text-black/55 uppercase tracking-wide">
                  Blueprint Scope
                </span>
                <p className="text-xl font-bold text-brand-primaryDark mt-1">
                  {guide.totalCoreCourses
                    ? `${guide.totalCoreCourses} Courses`
                    : `${guide.themes.length} Themes`}
                </p>
                <span className="text-[11px] text-black/55">
                  {guide.totalCreditHours ?? `${guide.themes.length} thematic areas`}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-brand-surface/40 border border-black/5">
                <span className="text-[11px] font-medium text-black/55 uppercase tracking-wide">
                  MoE Pass Cut-off
                </span>
                <p className="text-xl font-bold text-brand-primaryDark mt-1">
                  {guide.examFormat.passingScorePercent}% Minimum
                </p>
                <span className="text-[11px] text-black/55">
                  {guide.examFormat.totalQuestions} items · {guide.examFormat.durationMinutes} min
                </span>
              </div>
            </div>
          </div>

          {/* Section 1B: MoE Blueprint Themes & Course Breakdown */}
          {guide.themes.length > 0 && (
            <div className="panel p-6 sm:p-10 rounded-3xl border border-black/5 bg-white/80 space-y-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-brand-primary">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Blueprint Breakdown
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-primaryDark">
                  {department.name} Exam Themes &amp; Core Courses
                </h2>
                <p className="text-xs sm:text-sm text-black/65">
                  Key thematic areas and undergraduate courses covered in the {department.name} exit
                  examination
                  {guide.themes.some((t) => typeof t.weightPercent === "number")
                    ? ", with official MoE exam share weights."
                    : "."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {guide.themes.map((theme, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-black/10 bg-brand-surface/35 p-5"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-brand-primaryDark">
                          {idx + 1}. {theme.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          {typeof theme.weightPercent === "number" && (
                            <span className="rounded-full bg-brand-primary px-2.5 py-0.5 text-[11px] font-semibold text-white">
                              {theme.weightPercent}% weight
                            </span>
                          )}
                          {theme.creditHours && (
                            <span className="rounded-full border border-brand-primary/20 bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-brand-primaryDark">
                              {theme.creditHours}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-black/70 leading-relaxed">{theme.focusSummary}</p>
                    </div>

                    {theme.courses.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/5">
                        {theme.courses.map((course, cIdx) => (
                          <span
                            key={cIdx}
                            className="rounded-lg border border-black/10 bg-white/85 px-2.5 py-1 text-[11px] font-medium text-brand-primaryDark"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 2: Core Competency Domains & Preparation Strategy */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Core Competencies */}
            <div className="panel p-6 sm:p-8 rounded-3xl border border-black/5 bg-white/80 space-y-4">
              <div className="flex items-center gap-2 text-brand-primary">
                <Layers className="w-5 h-5" />
                <h3 className="font-display text-lg font-bold text-brand-primaryDark">
                  Core Competency Domains Tested
                </h3>
              </div>
              <p className="text-xs text-black/65">
                The {department.name} exit exam blueprint evaluates mastery in the following foundational subject areas:
              </p>
              <ul className="space-y-2.5 pt-2">
                {guide.coreCompetencies.map((comp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-black/80">
                    <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                    <span>{comp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Preparation Strategies */}
            <div className="panel p-6 sm:p-8 rounded-3xl border border-black/5 bg-white/80 space-y-4">
              <div className="flex items-center gap-2 text-brand-primary">
                <Lightbulb className="w-5 h-5" />
                <h3 className="font-display text-lg font-bold text-brand-primaryDark">
                  Preparation & Revision Advice
                </h3>
              </div>
              <p className="text-xs text-black/65">
                Recommended techniques from top-performing Ethiopian university graduates:
              </p>
              <ul className="space-y-2.5 pt-2">
                {guide.studyTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-black/80">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-[10px] font-bold text-brand-primary mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section 3: Visible Department FAQs */}
          <div className="panel p-6 sm:p-10 rounded-3xl border border-black/5 bg-white/80 space-y-6">
            <div className="flex items-center gap-2 text-brand-primary">
              <HelpCircle className="w-5 h-5" />
              <h3 className="font-display text-xl font-bold text-brand-primaryDark">
                Frequently Asked Questions about {department.name} Exit Exam
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {guide.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-brand-surface/40 border border-black/5 space-y-2">
                  <h4 className="font-display text-sm font-semibold text-brand-primaryDark">
                    {faq.question}
                  </h4>
                  <p className="text-xs text-black/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
