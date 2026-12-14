import Link from "next/link";
import { BookOpen, CheckCircle2, Clock, HelpCircle, Layers, ShieldCheck, Sparkles } from "lucide-react";
import type { Manifest } from "@/lib/exam/types";

export const landingFaqItems = [
  {
    question: "What is the Ethiopian University Exit Exam?",
    answer:
      "The Ethiopian University Exit Examination is a comprehensive national standardized assessment administered by the Ministry of Education (MoE) and Educational Assessment and Examinations Service (EAES). It evaluates whether graduating undergraduate students have achieved the minimum required competencies in their field of study prior to graduation.",
  },
  {
    question: "Is this platform free to use?",
    answer:
      "Yes, Ethiopian Exit Exam Studio is 100% free and open-access. You can practice as many past model questions and exam sets as you need without any paywalls or subscription fees.",
  },
  {
    question: "Do I need to register or create an account?",
    answer:
      "No account or login is required. You can start practicing immediately. Your answers, exam timer, flagged questions, and previous score history are safely stored directly in your browser's local storage.",
  },
  {
    question: "Which academic departments are covered?",
    answer:
      "We provide past national and university model exit exams for over 49 departments spanning Engineering & Technology, Health Sciences, Business & Economics, Natural & Computational Sciences, Social Sciences & Humanities, Law, and Education.",
  },
  {
    question: "What is the difference between Practice Mode and Test Mode?",
    answer:
      "In Practice Mode, you can learn at your own pace with untimed questions and instant feedback showing correct answers. In Test Mode, the exam simulates real-world test conditions with a live timer, progress tracking, and a comprehensive performance summary upon completion.",
  },
  {
    question: "Are past exit exam questions identical to upcoming national exams?",
    answer:
      "While the exact questions on your upcoming national exam are newly authored by the MoE, past papers and university model exams follow the official curriculum blueprints and competency standards. Practicing past papers is one of the most effective ways to master core concepts, question phrasing, and exam pacing.",
  },
];

export function getLandingFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: landingFaqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function LandingContentSections({ manifest }: { manifest?: Manifest | null }) {
  const departments = manifest?.departments ?? [];

  return (
    <div className="w-full space-y-20 py-16 px-6 max-w-6xl mx-auto">
      {/* Section 1: How It Works */}
      <section>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
            Streamlined Study Workflow
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-primaryDark mt-2">
            How Exit Exam Studio Works
          </h2>
          <p className="text-sm text-black/65 mt-3">
            Designed specifically for Ethiopian university graduates to test their knowledge, build speed, and conquer exam anxiety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="panel p-6 rounded-2xl space-y-3 border border-black/5 bg-white/70 shadow-sm">
            <div className="h-10 w-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
              1
            </div>
            <h3 className="font-display text-lg font-semibold text-brand-primaryDark">
              Select Your Department
            </h3>
            <p className="text-xs text-black/70 leading-relaxed">
              Choose from 49+ accredited Ethiopian university degree programs ranging from Computer Science and Nursing to Economics and Law.
            </p>
          </div>

          <div className="panel p-6 rounded-2xl space-y-3 border border-black/5 bg-white/70 shadow-sm">
            <div className="h-10 w-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
              2
            </div>
            <h3 className="font-display text-lg font-semibold text-brand-primaryDark">
              Pick Your Year or Model Set
            </h3>
            <p className="text-xs text-black/70 leading-relaxed">
              Filter by exam year or university mock variant. Each set features curated multiple-choice questions aligned with Ministry guidelines.
            </p>
          </div>

          <div className="panel p-6 rounded-2xl space-y-3 border border-black/5 bg-white/70 shadow-sm">
            <div className="h-10 w-10 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
              3
            </div>
            <h3 className="font-display text-lg font-semibold text-brand-primaryDark">
              Practice or Simulate Under Time
            </h3>
            <p className="text-xs text-black/70 leading-relaxed">
              Switch between relaxed untimed study with instant explanations or timed exam mode with live scoring and local session restoration.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Educational Context & Blueprint */}
      <section className="panel rounded-3xl p-8 sm:p-12 border border-black/5 bg-gradient-to-br from-brand-secondary/30 via-white/80 to-brand-primary/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>National Academic Standards</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-primaryDark leading-tight">
              Understanding the Ethiopian National Exit Examination
            </h2>
            <p className="text-sm text-black/75 leading-relaxed">
              The national exit exam was instituted by the Ministry of Education (MoE) to verify quality assurance across public and private higher education institutions in Ethiopia. The assessment validates student competencies against nationally standardized curriculum blueprints.
            </p>
            <div className="space-y-2.5 pt-2 text-xs text-black/80">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span><strong>Competency Benchmarking:</strong> Tests core modules, analytical reasoning, and specialized domain competencies.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span><strong>Standardized 100-Question Format:</strong> Most examinations consist of 100 multiple-choice questions administered digitally.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span><strong>50% Passing Threshold:</strong> Achieving a passing mark is mandatory for earning an undergraduate degree certificate.</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="panel bg-white p-5 rounded-2xl shadow-sm border border-black/5 space-y-2">
              <Clock className="w-6 h-6 text-brand-primary" />
              <h4 className="font-display font-semibold text-brand-primaryDark text-sm">Real-Time Pacing</h4>
              <p className="text-xs text-black/65">Learn to allocate approximately 1.5 to 2 minutes per question under pressure.</p>
            </div>
            <div className="panel bg-white p-5 rounded-2xl shadow-sm border border-black/5 space-y-2">
              <Layers className="w-6 h-6 text-brand-primary" />
              <h4 className="font-display font-semibold text-brand-primaryDark text-sm">49+ Disciplines</h4>
              <p className="text-xs text-black/65">Comprehensive question sets tailored to each specialized field of study.</p>
            </div>
            <div className="panel bg-white p-5 rounded-2xl shadow-sm border border-black/5 space-y-2">
              <ShieldCheck className="w-6 h-6 text-brand-primary" />
              <h4 className="font-display font-semibold text-brand-primaryDark text-sm">Zero Sign-In</h4>
              <p className="text-xs text-black/65">Your privacy is respected. No passwords or personal emails requested.</p>
            </div>
            <div className="panel bg-white p-5 rounded-2xl shadow-sm border border-black/5 space-y-2">
              <BookOpen className="w-6 h-6 text-brand-primary" />
              <h4 className="font-display font-semibold text-brand-primaryDark text-sm">Answer Keys</h4>
              <p className="text-xs text-black/65">Instant verification helps you understand mistake patterns immediately.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Popular Department Directory Preview */}
      {departments.length > 0 && (
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Explore Subjects
              </p>
              <h2 className="font-display text-2xl font-bold text-brand-primaryDark mt-1">
                Explore by Field of Study
              </h2>
            </div>
            <Link
              href="/departments"
              prefetch={false}
              className="text-xs font-semibold text-brand-primary hover:underline flex items-center gap-1"
            >
              Browse all {departments.length} departments &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {departments.slice(0, 12).map((dept) => (
              <Link
                key={dept.slug}
                href={`/departments/${dept.slug}`}
                prefetch={false}
                className="panel p-3.5 rounded-xl border border-black/5 bg-white/70 hover:border-brand-primary/30 hover:bg-white transition flex flex-col justify-between group"
              >
                <span className="font-medium text-xs text-brand-primaryDark group-hover:text-brand-primary line-clamp-1">
                  {dept.name}
                </span>
                <span className="text-[11px] text-black/50 mt-1">
                  {dept.examCount} {dept.examCount === 1 ? "exam" : "exams"} · {dept.totalPlayableQuestions} Qs
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Section 4: Visible FAQ Accordion */}
      <section className="panel rounded-3xl p-8 sm:p-12 border border-black/5 bg-white/80">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <HelpCircle className="w-8 h-8 text-brand-primary mx-auto mb-2" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-primaryDark">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-black/65 mt-2">
            Answers to common questions regarding Ethiopian university exit exams and how to study effectively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {landingFaqItems.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-brand-surface/50 border border-black/5 space-y-2">
              <h3 className="font-display text-sm font-semibold text-brand-primaryDark">
                {item.question}
              </h3>
              <p className="text-xs text-black/70 leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


