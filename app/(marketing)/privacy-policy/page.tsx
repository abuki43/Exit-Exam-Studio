import type { Metadata } from "next";
import Link from "next/link";

import { LandingFooter } from "@/components/landing/landing-footer";
import { PageHeader } from "@/components/ui/page-header";
import { buildPageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Ethiopian Exit Exam Studio handles local practice data, analytics, and advertising cookies.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="page-bg min-h-screen flex flex-col">
      <PageHeader
        title="Privacy Policy"
        eyebrow="Legal"
        subtitle="Last updated: November 29, 2026"
      />
      <main className="page-section mx-auto max-w-3xl flex-1 w-full">
        <div className="panel space-y-6 p-6 text-sm leading-relaxed text-black/75 sm:p-8">
          <p>
            Ethiopian Exit Exam Studio is a free practice platform operated by Abubeker Abe. You
            can browse exams and practice questions without creating an account. This policy
            explains what information is stored when you use the site and how third-party services
            are used.
          </p>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">
              Practice data stored on your device
            </h2>
            <p>
              Your exam attempts, answers, flags, timer state, and preferences are saved in your
              browser&apos;s local storage so you can resume a session and review past attempts.
              This data stays on your device and is not uploaded to a server. Clearing your
              browser&apos;s site data removes it.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">Analytics</h2>
            <p>
              We use Vercel Analytics, Vercel Speed Insights, and Simple Analytics to understand
              aggregate traffic and page performance. These services may record information such as
              pages visited, approximate location, device type, and timing measurements. Simple
              Analytics provides aggregate, cookieless page counts.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">
              Advertising cookies
            </h2>
            <p>
              Google AdSense and its partners (including DoubleClick) may use cookies or similar
              technologies to display ads, measure ad performance, and personalize the ads you see.
              Those cookies are governed by Google&apos;s own privacy practices. You can control
              personalized advertising through Google Ads Settings or the Digital Advertising
              Alliance opt-out page.
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary underline"
                >
                  Google Ads Settings
                </a>
              </li>
              <li>
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary underline"
                >
                  Digital Advertising Alliance opt-out
                </a>
              </li>
              <li>
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary underline"
                >
                  Google Privacy Policy
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">Data sharing</h2>
            <p>
              We do not sell your personal information. Data is processed only by the service
              providers named above to operate, measure, and monetize the site.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">Your choices</h2>
            <p>
              You can practice without saving attempts by clearing site data, disable ad
              personalization using the links above, or contact us with privacy questions or
              requests.
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-xl text-brand-primaryDark">Contact</h2>
            <p>
              Abubeker Abe &middot;{" "}
              <a href="mailto:abubeker4310@gmail.com" className="text-brand-primary underline">
                abubeker4310@gmail.com
              </a>
            </p>
          </section>

          <p className="text-xs text-black/50">
            We may update this policy as the site changes. The date at the top indicates the latest
            revision. Questions about this policy can be sent to the contact address above.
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
