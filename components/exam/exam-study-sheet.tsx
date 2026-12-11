import Link from "next/link";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, FileText, GraduationCap } from "lucide-react";

import { RichContent } from "@/components/exam/rich-blocks";
import type { ExamDataset, ExamMeta } from "@/lib/exam/types";
import { cn } from "@/lib/utils/cn";

export const STUDY_PAGE_SIZE = 25;

interface ExamStudySheetProps {
  dataset: ExamDataset;
  siblingExams: ExamMeta[];
  currentPage: number;
}

function getOptionLetter(index: number) {
  return String.fromCharCode(65 + index);
}

function buildStudyPageHref(examId: string, page: number) {
  return page <= 1 ? `/exam/${examId}/study` : `/exam/${examId}/study?page=${page}`;
}

function StudyPagination({
  examId,
  currentPage,
  totalPages,
  startNumber,
  endNumber,
  totalQuestions,
}: {
  examId: string;
  currentPage: number;
  totalPages: number;
  startNumber: number;
  endNumber: number;
  totalQuestions: number;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Study sheet pagination"
      className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-xs text-black/60">
        Showing questions <strong>{startNumber}–{endNumber}</strong> of{" "}
        <strong>{totalQuestions}</strong> (Page {currentPage} of {totalPages})
      </p>

      <div className="flex flex-wrap items-center gap-1.5">
        {currentPage > 1 ? (
          <Link
            href={buildStudyPageHref(examId, currentPage - 1)}
            prefetch={false}
            className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-medium text-brand-primaryDark transition hover:border-brand-primary/30 hover:text-brand-primary"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Prev
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-lg border border-black/5 bg-black/[0.02] px-2.5 py-1.5 text-xs font-medium text-black/30">
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Prev
          </span>
        )}

        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <Link
              key={page}
              href={buildStudyPageHref(examId, page)}
              prefetch={false}
              aria-current={isCurrent ? "page" : undefined}
              className={cn(
                "inline-flex h-7 min-w-7 items-center justify-center rounded-lg px-2 text-xs font-semibold transition",
                isCurrent
                  ? "bg-brand-primary text-white"
                  : "border border-black/10 bg-white text-brand-primaryDark hover:border-brand-primary/30 hover:text-brand-primary"
              )}
            >
              {page}
            </Link>
          );
        })}

        {currentPage < totalPages ? (
          <Link
            href={buildStudyPageHref(examId, currentPage + 1)}
            prefetch={false}
            className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-xs font-medium text-brand-primaryDark transition hover:border-brand-primary/30 hover:text-brand-primary"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-lg border border-black/5 bg-black/[0.02] px-2.5 py-1.5 text-xs font-medium text-black/30">
            Next
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </div>
    </nav>
  );
}

export function ExamStudySheet({ dataset, siblingExams, currentPage }: ExamStudySheetProps) {
  const playableQuestions = dataset.questions.filter((q) => q.isValid);
  const totalQuestions = playableQuestions.length;
  const totalPages = Math.max(1, Math.ceil(totalQuestions / STUDY_PAGE_SIZE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIdx = (safePage - 1) * STUDY_PAGE_SIZE;
  const endIdx = Math.min(startIdx + STUDY_PAGE_SIZE, totalQuestions);
  const pageQuestions = playableQuestions.slice(startIdx, endIdx);

  const explanationsCount = playableQuestions.filter(
    (q) => typeof q.explanation === "string" && q.explanation.trim().length > 0
  ).length;

  const { examId, departmentName, departmentSlug, displayYear, variant } = dataset.meta;
  const variantSuffix = variant === "model" ? " Model" : "";
  const examTitle = `${departmentName} ${displayYear}${variantSuffix} Exit Exam`;

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      {/* Exam Overview & Interactive Simulator CTA */}
      <section
        aria-labelledby="exam-overview-heading"
        className="panel rounded-3xl border border-black/10 bg-white/80 p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-brand-primary">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Written Study Guide &amp; Answer Key
            </span>
          </div>
          <Link
            href={`/exam/${examId}`}
            prefetch={false}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-primaryDark"
          >
            <span>Take as Interactive Practice / Timed Test</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-2.5">
          <h2
            id="exam-overview-heading"
            className="font-display text-xl sm:text-2xl font-bold text-brand-primaryDark"
          >
            {examTitle} — Complete Question Bank &amp; Explanations
          </h2>
          <p className="text-sm leading-relaxed text-black/75">
            This {departmentName} exit exam study guide covers{" "}
            <strong>{totalQuestions} multiple-choice questions</strong>
            {explanationsCount > 0 ? (
              <>
                {" "}
                with <strong>{explanationsCount} worked explanations</strong>
              </>
            ) : null}{" "}
            from the {displayYear}
            {variant === "model" ? " university model paper" : " Ethiopian national exit exam"} cycle.
            Read through each question below and open any answer card to check the official key and
            explanation, or launch the{" "}
            <Link
              href={`/exam/${examId}`}
              prefetch={false}
              className="font-semibold text-brand-primary underline"
            >
              interactive Practice &amp; Test simulator
            </Link>{" "}
            to time yourself under exam conditions.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-black/10 sm:grid-cols-4">
          <div className="rounded-2xl border border-black/5 bg-brand-surface/40 p-4">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-black/55">
              Questions
            </span>
            <p className="mt-1 text-lg font-bold text-brand-primaryDark">{totalQuestions} MCQs</p>
          </div>
          <div className="rounded-2xl border border-black/5 bg-brand-surface/40 p-4">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-black/55">
              Explanations
            </span>
            <p className="mt-1 text-lg font-bold text-brand-primaryDark">
              {explanationsCount} Worked
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 bg-brand-surface/40 p-4">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-black/55">
              Exam Cycle
            </span>
            <p className="mt-1 text-lg font-bold text-brand-primaryDark">
              {displayYear}
              {variantSuffix}
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 bg-brand-surface/40 p-4">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-black/55">
              Department Guide
            </span>
            <Link
              href={`/departments/${departmentSlug}`}
              prefetch={false}
              className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-brand-primary hover:underline"
            >
              <span className="line-clamp-1">{departmentName}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Paginated Study Sheet Questions & Explanations */}
      {pageQuestions.length > 0 && (
        <section id="study-sheet" aria-labelledby="study-sheet-heading" className="space-y-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-primary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Questions {startIdx + 1}–{endIdx}
                </span>
              </div>
              <h2
                id="study-sheet-heading"
                className="font-display text-xl font-bold text-brand-primaryDark"
              >
                {examTitle} Questions &amp; Answer Key
                {totalPages > 1 ? ` (Part ${safePage} of ${totalPages})` : ""}
              </h2>
            </div>
          </div>

          <StudyPagination
            examId={examId}
            currentPage={safePage}
            totalPages={totalPages}
            startNumber={startIdx + 1}
            endNumber={endIdx}
            totalQuestions={totalQuestions}
          />

          <ol start={startIdx + 1} className="space-y-4">
            {pageQuestions.map((question, offset) => {
              const questionNumber = startIdx + offset + 1;
              const correctLetters = question.correctAnswers
                .filter((answerIdx) => Boolean(question.options[answerIdx]))
                .map((answerIdx) => getOptionLetter(answerIdx));

              return (
                <li
                  key={question.questionKey}
                  id={`study-q-${questionNumber}`}
                  className="panel rounded-2xl border border-black/10 bg-white/85 p-5 sm:p-6 space-y-4"
                >
                  <article className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                        Question {questionNumber} of {totalQuestions}
                      </h3>
                      {question.selectionMode === "multiple" && (
                        <span className="rounded-full border border-brand-primary/20 bg-brand-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-brand-primaryDark">
                          Multiple answers
                        </span>
                      )}
                    </div>

                    <div className="font-medium text-brand-primaryDark">
                      <RichContent blocks={question.question} />
                    </div>

                    <ul className="space-y-2" aria-label={`Choices for question ${questionNumber}`}>
                      {question.options.map((option, optIdx) => (
                        <li
                          key={option.key}
                          className="flex items-start gap-3 rounded-xl border border-black/10 bg-white/70 px-3.5 py-2.5 text-sm text-black/80"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-black/20 text-[11px] font-semibold text-brand-primaryDark">
                            {getOptionLetter(optIdx)}
                          </span>
                          <div className="min-w-0 flex-1">
                            <RichContent blocks={option.blocks} />
                          </div>
                        </li>
                      ))}
                    </ul>

                    <details className="group rounded-xl border border-brand-primary/20 bg-brand-surface/40 px-4 py-3">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-brand-primaryDark select-none [&::-webkit-details-marker]:hidden">
                        <span>Reveal correct answer &amp; explanation</span>
                        <span
                          aria-hidden="true"
                          className="text-brand-primary transition-transform group-open:rotate-90"
                        >
                          ▸
                        </span>
                      </summary>

                      <div className="mt-3 space-y-2 border-t border-black/10 pt-3 text-sm">
                        {correctLetters.length > 0 && (
                          <p className="text-xs font-semibold uppercase tracking-wide text-brand-success">
                            Correct {correctLetters.length > 1 ? "Answers" : "Answer"}:{" "}
                            {correctLetters.join(", ")}
                          </p>
                        )}

                        {question.explanation && (
                          <p className="text-sm leading-relaxed text-black/75">
                            {question.explanation}
                          </p>
                        )}
                      </div>
                    </details>
                  </article>
                </li>
              );
            })}
          </ol>

          <StudyPagination
            examId={examId}
            currentPage={safePage}
            totalPages={totalPages}
            startNumber={startIdx + 1}
            endNumber={endIdx}
            totalQuestions={totalQuestions}
          />
        </section>
      )}

      {/* Related Exam Study Guides in the Same Department */}
      {siblingExams.length > 0 && (
        <section
          aria-labelledby="related-exams-heading"
          className="panel rounded-3xl border border-black/10 bg-white/80 p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-brand-primary">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  More Study Guides
                </span>
              </div>
              <h2
                id="related-exams-heading"
                className="font-display text-xl font-bold text-brand-primaryDark"
              >
                Other {departmentName} Exit Exam Sets
              </h2>
            </div>
            <Link
              href={`/departments/${departmentSlug}`}
              prefetch={false}
              className="text-xs font-semibold text-brand-primary hover:underline"
            >
              View {departmentName} blueprint &amp; guide →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {siblingExams.map((exam) => (
              <Link
                key={exam.examId}
                href={`/exam/${exam.examId}/study`}
                prefetch={false}
                className="group flex items-center justify-between rounded-2xl border border-black/10 bg-white/75 p-4 transition hover:border-brand-primary/30 hover:bg-white"
              >
                <div>
                  <p className="font-semibold text-sm text-brand-primaryDark group-hover:text-brand-primary">
                    {departmentName} {exam.label} Study Guide
                  </p>
                  <p className="mt-1 text-xs text-black/60">
                    {exam.playableQuestionCount} questions with answers &amp; explanations
                  </p>
                </div>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-brand-primary/60 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
