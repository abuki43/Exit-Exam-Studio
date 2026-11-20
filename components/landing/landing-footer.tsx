import { cn } from "@/lib/utils/cn";

export function LandingFooter({ className }: { className?: string } = {}) {
  return (
    <footer className={cn("w-full bg-transparent py-2 text-center z-10 pb-16 sm:pb-3", className)}>
      <a
        href="https://jami.bio/abuki/tip"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-xs font-medium text-black/50 transition-colors hover:text-brand-primary"
      >
        Keep us online
      </a>
    </footer>
  );
}
