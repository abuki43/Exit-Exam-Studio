import Link from "next/link";

import { LandingFooter } from "@/components/landing/landing-footer";
import { PageHeader } from "@/components/ui/page-header";

export default function NotFound() {
  return (
    <div className="page-bg min-h-screen flex flex-col">
      <main className="flex-1">
        <PageHeader
          title="Page not found"
          eyebrow="404"
          subtitle="The exam or department page you requested could not be found."
          backHref="/"
          backLabel="Home"
        />
        <section className="page-section mx-auto max-w-3xl">
          <div className="panel space-y-4 p-6 text-sm text-black/75 sm:p-8">
            <p>
              The link may be outdated or the department or exam identifier may have moved. You can
              browse all available Ethiopian university exit exams from the departments directory.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/departments"
                prefetch={false}
                className="inline-flex items-center rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-primaryDark"
              >
                Browse all departments
              </Link>
              <Link
                href="/"
                prefetch={false}
                className="inline-flex items-center rounded-xl border border-black/10 bg-white/80 px-4 py-2.5 text-sm font-semibold text-brand-primaryDark transition hover:border-brand-primary/30"
              >
                Back to home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
