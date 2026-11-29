import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/page-header";
import { LandingFooter } from "@/components/landing/landing-footer";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms of service, educational usage guidelines, and platform policies for Ethiopian Exit Exam Studio.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="page-bg min-h-screen flex flex-col">
      <PageHeader
        title="Terms of Service"
        eyebrow="Legal"
        subtitle="Last updated: November 29, 2026"
      />
      <main className="page-section mx-auto max-w-3xl flex-1 w-full">
        <div className="panel space-y-6 p-6 text-sm leading-relaxed text-black/75 sm:p-8">
          <p>
            Welcome to Ethiopian Exit Exam Studio (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By accessing or
            using our website (exitexamstudio.app), you agree to comply with and be bound by the
            following Terms of Service.
          </p>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">1. Educational Purpose Only</h2>
            <p>
              Ethiopian Exit Exam Studio is an independent, open-access educational study platform designed
              to assist Ethiopian university students in preparing for higher education exit exams. The
              platform provides practice questions, mock tests, and automated scoring solely for personal
              revision and exam readiness.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">2. Non-Affiliation Notice</h2>
            <p>
              Ethiopian Exit Exam Studio is not affiliated with, endorsed by, or sponsored by the
              Ethiopian Ministry of Education (MoE), the Educational Assessment and Examinations Service (EAES),
              or any specific university. All trademarks, program names, and curriculum references belong to
              their respective owners.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">3. User Conduct & Acceptable Use</h2>
            <p>
              You agree to use this platform in accordance with applicable laws. You agree not to:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Attempt to disrupt, overwhelm, or reverse engineer any part of the website or its infrastructure.</li>
              <li>Scrape or mass-extract questions or data using automated scripts without express permission.</li>
              <li>Misrepresent your association with Ethiopian Exit Exam Studio.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">4. Content Accuracy & Disclaimer</h2>
            <p>
              Practice exams and question sets are collected from publicly circulated mock tests, university
              model exams, and study materials. While we strive to ensure that questions and answers are
              accurate, we do not guarantee error-free content or specific exam outcomes. Users are encouraged
              to report any discovered errors via our contact page.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">5. Privacy & Device Storage</h2>
            <p>
              Our service does not require user accounts. Your quiz progress and exam history are stored
              locally on your device through browser local storage. For full details on third-party analytics
              and advertising cookies, please read our{" "}
              <Link href="/privacy-policy" prefetch={false} className="text-brand-primary underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">6. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use of the platform following
              any changes constitutes your acceptance of the revised Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">7. Contact Information</h2>
            <p>
              Questions about these Terms should be sent to{" "}
              <a href="mailto:abubeker4310@gmail.com" className="text-brand-primary underline">
                abubeker4310@gmail.com
              </a>{" "}
              or submitted through our{" "}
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
