import type { Metadata } from "next";
import Link from "next/link";

import { LandingFooter } from "@/components/landing/landing-footer";
import { PageHeader } from "@/components/ui/page-header";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Learn about Ethiopian Exit Exam Studio, a free practice platform for Ethiopian university exit exams.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="page-bg min-h-screen flex flex-col">
      <PageHeader
        title="About Ethiopian Exit Exam Studio"
        eyebrow="About"
        subtitle="Free, focused practice for Ethiopian university exit exams"
      />
      <main className="page-section mx-auto max-w-3xl flex-1 w-full">
        <div className="panel space-y-6 p-6 text-sm leading-relaxed text-black/75 sm:p-8">
          <p>
            Ethiopian Exit Exam Studio is a free study space for students preparing for Ethiopian
            university exit and competency exams. It brings practice sets together by department
            and year so you can study in a realistic exam format.
          </p>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">What you can do</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>Browse exams by department and year across 49+ undergraduate programs.</li>
              <li>Practice in untimed mode with instant feedback, or simulate a timed test.</li>
              <li>Flag questions, review answers, and check your comprehensive results breakdown.</li>
              <li>Resume an in-progress attempt anytime on the same device.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">No account needed</h2>
            <p>
              The site is completely free to use and does not require registration. Your practice history is
              saved locally in your browser, so you can return to it without signing in.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">Get in touch</h2>
            <p>
              Found a broken question or have a suggestion? Reach out through the{" "}
              <Link href="/contact" prefetch={false} className="text-brand-primary underline">
                contact page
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
