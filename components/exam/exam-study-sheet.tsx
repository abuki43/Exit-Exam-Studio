import Link from "next/link";
import { BookOpen, ChevronRight, FileText, GraduationCap } from "lucide-react";

import { RichContent } from "@/components/exam/rich-blocks";
import type { ExamDataset, ExamMeta } from "@/lib/exam/types";

interface ExamStudySheetProps {
  dataset: ExamDataset;
  siblingExams: ExamMeta[];
}

function getOptionLetter(index: number) {
  return String.fromCharCode(65 + index);
}

export function ExamStudySheet({ dataset, siblingExams }: ExamStudySheetProps) {
  const playableQuestions = dataset.questions.filter((q) => q.isValid);
  const explanationsCount = playableQuestions.filter(
    (q) => typeof q.explanation === "string" && q.explanation.trim().length > 0
  ).length;

  const { departmentName, departmentSlug, displayYear, variant } = dataset.meta;
  const variantSuffix = variant === "model" ? " Model" : "";
  const examTitle = `${departmentName} ${displayYear}${variantSuffix} Exit Exam`;

  return (
    <div className="mx-auto mt-12 max-w-5xl space-y-10">
      {/* Exam Overview & Quick Reference */}
      <section
        aria-labelledby="exam-overview-heading"
        className="panel rounded-3xl border border-black/10 bg-white/80 p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-brand-primary">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Exam Overview &amp; Study Reference
            </span>
          </div>
          <a
            href="#study-sheet"
            className="text-xs font-semibold text-brand-primary hover:underline"
          >
            Jump to all {playableQuestions.length} questions &amp; explanations ↓
          </a>
        </div>

        <div className="space-y-2.5">
          <h2
            id="exam-overview-heading"
            className="font-display text-xl sm:text-2xl font-bold text-brand-primaryDark"
          >
            About the {examTitle} Practice Set
          </h2>
          <p className="text-sm leading-relaxed text-black/75">
            This {departmentName} exit exam revision set contains{" "}
            <strong>{playableQuestions.length} multiple-choice questions</strong>
            {explanationsCount > 0 ? (
              <>
                {" "}
                paired with <strong>{explanationsCount} worked explanations</strong>
              </>
            ) : null}{" "}
            from the {displayYear}
            {variant === "model" ? " university model paper" : " Ethiopian national exit exam"} cycle.
            Use the interactive simulator above for untimed Practice Mode or timed Test Mode, or review
            the complete written question bank and answer key below without starting a timer.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-black/10 sm:grid-cols-4">
          <div className="rounded-2xl border border-black/5 bg-brand-surface/40 p-4">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-black/55">
              Playable Questions
            </span>
            <p className="mt-1 text-lg font-bold text-brand-primaryDark">
              {playableQuestions.length} MCQs
            </p>
          </div>
          <div className="rounded-2xl border border-black/5 bg-brand-surface/40 p-4">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-black/55">
              Explanations
            </span>
            <p className="mt-1 text-lg font-bold text-brand-primaryDark">
              {explanationsCount} Included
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

      {/* Complete Server-Rendered Study Sheet & Explanations */}
      {playableQuestions.length > 0 && (
        <section
          id="study-sheet"
          aria-labelledby="study-sheet-heading"
          className="space-y-6 scroll-mt-8"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-brand-primary">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Full Written Study Guide
                </span>
              </div>
              <h2
                id="study-sheet-heading"
                className="font-display text-xl sm:text-2xl font-bold text-brand-primaryDark"
              >
                {examTitle} — All Questions, Answer Key &amp; Explanations
              </h2>
              <p className="text-xs sm:text-sm text-black/65">
                Answers and explanations are folded under each question so you can study item by item
                without spoiling a timed test.
              </p>
            </div>
            <span className="text-xs font-medium text-black/55 shrink-0">
              {playableQuestions.length} questions total
            </span>
          </div>

          <ol className="space-y-4">
            {playableQuestions.map((question, idx) => {
              const correctLetters = question.correctAnswers
                .filter((answerIdx) => Boolean(question.options[answerIdx]))
                .map((answerIdx) => getOptionLetter(answerIdx));

              return (
                <li
                  key={question.questionKey}
                  id={`study-q-${idx + 1}`}
                  className="panel rounded-2xl border border-black/10 bg-white/85 p-5 sm:p-6 space-y-4"
                >
                  <article className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                        Question {idx + 1} of {playableQuestions.length}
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

                    <ul className="space-y-2" aria-label={`Choices for question ${idx + 1}`}>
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
        </section>
      )}

      {/* Related Exam Sets in the Same Department */}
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
                  Continue Practicing
                </span>
              </div>
              <h2
                id="related-exams-heading"
                className="font-display text-xl font-bold text-brand-primaryDark"
              >
                More {departmentName} Exit Exam Sets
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
                href={`/exam/${exam.examId}`}
                prefetch={false}
                className="group flex items-center justify-between rounded-2xl border border-black/10 bg-white/75 p-4 transition hover:border-brand-primary/30 hover:bg-white"
              >
                <div>
                  <p className="font-semibold text-sm text-brand-primaryDark group-hover:text-brand-primary">
                    {departmentName} {exam.label}
                  </p>
                  <p className="mt-1 text-xs text-black/60">
                    {exam.playableQuestionCount} playable questions with explanations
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
