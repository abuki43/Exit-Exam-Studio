import Link from "next/link";
import { SiteLogo } from "@/components/branding/site-logo";
import { cn } from "@/lib/utils/cn";

const topDepartments = [
  { name: "Computer Science", href: "/departments/computer-science" },
  { name: "Mechanical Engineering", href: "/departments/mechanical-engineering" },
  { name: "Economics", href: "/departments/economics" },
  { name: "Civil Engineering", href: "/departments/civil-engineering" },
  { name: "Nursing", href: "/departments/nursing" },
  { name: "Accounting & Finance", href: "/departments/accounting-and-finance" },
];

const legalLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms of Service", href: "/terms" },
  { name: "Disclaimer", href: "/disclaimer" },
];

export function LandingFooter({ className }: { className?: string } = {}) {
  return (
    <footer className={cn("w-full border-t border-black/10 bg-white/40 backdrop-blur-sm mt-12 py-10 z-10", className)}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-left">
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-3">
            <Link href="/" prefetch={false} className="inline-flex items-center gap-2">
              <SiteLogo size="sm" showWordmark={false} />
              <span className="font-display text-base font-bold text-brand-primaryDark">
                Exit Exam Studio
              </span>
            </Link>
            <p className="text-xs text-black/65 leading-relaxed max-w-sm">
              Free, open-access revision and mock examination platform for Ethiopian university
              graduating students preparing for the National Exit Examination across 49+ undergraduate disciplines.
            </p>
            <div className="pt-1">
              <a
                href="https://jami.bio/abuki/tip"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary hover:underline"
              >
                ☕ Support the platform (Keep us online)
              </a>
            </div>
          </div>

          {/* Top Departments */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-black/80 mb-3">
              Popular Fields
            </h3>
            <ul className="space-y-2 text-xs text-black/65">
              {topDepartments.map((dept) => (
                <li key={dept.href}>
                  <Link href={dept.href} prefetch={false} className="hover:text-brand-primary transition-colors">
                    {dept.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/departments" prefetch={false} className="font-medium text-brand-primary hover:underline">
                  View all 49 departments &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-black/80 mb-3">
              Platform & Legal
            </h3>
            <ul className="space-y-2 text-xs text-black/65">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className="hover:text-brand-primary transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="pt-6 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-black/50 gap-2">
          <p>© {new Date().getFullYear()} Ethiopian Exit Exam Studio. All rights reserved.</p>
          <p>
            Maintained for educational purposes by{" "}
            <a
              href="mailto:abubeker4310@gmail.com"
              className="text-brand-primary hover:underline font-medium"
            >
              Abubeker Abe
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
