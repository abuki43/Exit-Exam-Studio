import type { Metadata } from "next";
import Link from "next/link";

import { LandingFooter } from "@/components/landing/landing-footer";
import { PageHeader } from "@/components/ui/page-header";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description: "Contact Ethiopian Exit Exam Studio for corrections, questions, or feedback.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="page-bg min-h-screen flex flex-col">
      <PageHeader
        title="Contact"
        eyebrow="Get in touch"
        subtitle="Corrections, questions, and feedback are welcome"
      />
      <main className="page-section mx-auto max-w-3xl flex-1 w-full">
        <div className="panel space-y-6 p-6 text-sm leading-relaxed text-black/75 sm:p-8">
          <p>
            This site is maintained by Abubeker Abe. If you find an incorrect question, a broken
            page, or have a suggestion, please get in touch.
          </p>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">Email</h2>
            <a
              href="mailto:abubeker4310@gmail.com"
              className="text-base font-semibold text-brand-primary underline"
            >
              abubeker4310@gmail.com
            </a>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">
              What to include
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>The exam or department the issue appears in.</li>
              <li>The question number, if you are reporting a question.</li>
              <li>A short description of the problem or your suggestion.</li>
            </ul>
          </section>

          <p className="text-xs text-black/50">
            For information about data and advertising cookies, see the{" "}
            <Link href="/privacy-policy" prefetch={false} className="text-brand-primary underline">
              privacy policy
            </Link>
            .
          </p>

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
