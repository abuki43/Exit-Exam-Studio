import Link from "next/link";
import { BookOpen, ChevronRight } from "lucide-react";

import type { ExamMeta } from "@/lib/exam/types";
import { Pill } from "@/components/ui/pill";

export function ExamCard({ exam }: { exam: ExamMeta }) {
  return (
    <div className="group flex flex-col justify-between rounded-3xl border border-black/10 bg-white/70 p-6 transition hover:border-brand-primary/30 hover:bg-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-brand-primary/60">Exit Exam</p>
          <h3 className="mt-2 text-2xl font-semibold text-brand-primaryDark">
            <Link
              href={`/exam/${exam.examId}`}
              prefetch={false}
              className="transition hover:text-brand-primary"
            >
              {exam.label}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-black/60">
            {exam.playableQuestionCount} questions · {exam.invalidQuestionCount} skipped
          </p>
        </div>
        {exam.variant === "model" && (
          <Pill className="border-brand-accent/60 bg-brand-accent/30 text-brand-primaryDark">Model</Pill>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/5 pt-4">
        <Link
          href={`/exam/${exam.examId}`}
          prefetch={false}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primaryDark transition hover:text-brand-primary"
        >
          <span>Start Exam</span>
          <ChevronRight
            className="h-4 w-4 text-brand-primary/70 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        <Link
          href={`/exam/${exam.examId}/study`}
          prefetch={false}
          className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/20 bg-brand-primary/5 px-3 py-1 text-xs font-semibold text-brand-primary transition hover:border-brand-primary/40 hover:bg-brand-primary/10"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Study Guide</span>
        </Link>
      </div>
    </div>
  );
}
