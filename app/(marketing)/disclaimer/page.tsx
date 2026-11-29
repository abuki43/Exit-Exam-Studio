import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/page-header";
import { LandingFooter } from "@/components/landing/landing-footer";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Disclaimer",
  description:
    "Educational disclaimer and academic fair-use notice for Ethiopian Exit Exam Studio.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="page-bg min-h-screen flex flex-col">
      <PageHeader
        title="Disclaimer"
        eyebrow="Notice"
        subtitle="Educational fair use & academic notice"
      />
      <main className="page-section mx-auto max-w-3xl flex-1 w-full">
        <div className="panel space-y-6 p-6 text-sm leading-relaxed text-black/75 sm:p-8">
          <p>
            The information and study materials provided on Ethiopian Exit Exam Studio (exitexamstudio.app)
            are intended solely for personal, non-commercial, and educational study purposes.
          </p>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">Independent Academic Resource</h2>
            <p>
              Ethiopian Exit Exam Studio is not affiliated with, endorsed by, or partnered with the
              Ethiopian Ministry of Education (MoE), the Educational Assessment and Examinations Service (EAES),
              or any public or private Ethiopian university. All references to specific degrees, curriculums,
              and academic benchmarks are used purely to help students find relevant practice materials for
              their respective fields of study.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">Source of Exam Materials</h2>
            <p>
              The exam papers, model questions, and revision tests indexed on this platform are compiled from
              publicly circulated study materials, sample model questions released by universities, and student
              revision groups. We do not host classified, non-public, or confidential examination items.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">No Guarantee of Results</h2>
            <p>
              While practicing past and model questions is recognized as an effective revision method,
              Ethiopian Exit Exam Studio makes no representation or warranty that practicing on this site will
              guarantee a passing grade on the official Ministry of Education Exit Examination. Candidates
              should refer to their university course materials, syllabi, and official Ministry guidelines
              for comprehensive exam preparation.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">Copyright & Correction Requests</h2>
            <p>
              We respect intellectual property rights. If you believe any material published on this platform
              infringes upon intellectual property or contains substantial errors, please contact us promptly
              with the relevant details so that we can review and take appropriate action.
            </p>
            <p className="mt-2">
              Contact:{" "}
              <a href="mailto:abubeker4310@gmail.com" className="text-brand-primary underline">
                abubeker4310@gmail.com
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" prefetch={false} className="text-brand-primary underline">
                Contact page
              </Link>
              .
            </p>
          </section>

          <div className="pt-4 border-t border-black/10">
            <Link href="/" prefetch={false} className="inline-block text-sm font-medium text-brand-primary">
              &larr; Back to home
            </Link>
          </div>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
