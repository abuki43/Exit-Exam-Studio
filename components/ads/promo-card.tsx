"use client";

import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowUpRight, Bot, Send, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react";

import { cn } from "@/lib/utils/cn";

type Promo = {
  id: string;
  eyebrow?: string;
  title: string;
  body?: string;
  amharic?: string;
  cta: string;
  href: string;
  icon: "community" | "bot";
};

const PROMOS: Promo[] = [
  {
    id: "telegram-channel",
    eyebrow: "ተጨማሪ ጥያቄዎች ይፈልጋሉ?",
    title: "Join our Telegram channel",
    body: "Get more models and practice exams",
    amharic: "የቴሌግራም ቻናላችንን ይቀላቀሉ",
    cta: "Join channel",
    href: "https://t.me/exitexamstudio1",
    icon: "community",
  },
  {
    id: "adera-usdt",
    eyebrow: "USDT መግዛት ይፈልጋሉ?",
    title: "Buy USDT easily",
    body: "Top up USDT in minutes with our simple, trusted Telegram bot.",
    amharic: "በቀላሉ USDT ይግዙ",
    cta: "Open @AderaUSDTBot",
    href: "https://t.me/AderaUSDTBot",
    icon: "bot",
  },
];

const ROTATION_MS = 8000;
const DISMISS_TIMESTAMP_KEY = "promo-card-dismissed-until";
const DISMISS_SESSION_KEY = "promo-card-dismissed-session";
const LEGACY_DISMISS_KEY = "promo-card-dismissed-v1";
const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

function checkIsDismissed(): boolean {
  if (typeof window === "undefined") return false;
  try {
    // Purge legacy permanent dismiss key if present
    if (window.localStorage.getItem(LEGACY_DISMISS_KEY) !== null) {
      window.localStorage.removeItem(LEGACY_DISMISS_KEY);
    }

    // 1. Check current session flag
    if (window.sessionStorage.getItem(DISMISS_SESSION_KEY) === "1") {
      return true;
    }

    // 2. Check 24-hour persistent cooldown timestamp
    const storedExpiry = window.localStorage.getItem(DISMISS_TIMESTAMP_KEY);
    if (!storedExpiry) {
      return false;
    }

    const expiryMs = Number.parseInt(storedExpiry, 10);
    if (Number.isNaN(expiryMs)) {
      window.localStorage.removeItem(DISMISS_TIMESTAMP_KEY);
      return false;
    }

    const now = Date.now();
    if (now < expiryMs) {
      return true; // Still within the 24-hour cooldown
    }

    // Cooldown elapsed - clean up so the card reappears
    window.localStorage.removeItem(DISMISS_TIMESTAMP_KEY);
    return false;
  } catch {
    return false;
  }
}

function PromoIcon({ kind }: { kind: Promo["icon"] }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-brand-primary/15 bg-gradient-to-br from-brand-accent/70 to-brand-primary/15 text-brand-primaryDark shadow-sm sm:h-9 sm:w-9">
      {kind === "community" ? (
        <Send className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Bot className="h-4 w-4" aria-hidden="true" />
      )}
    </span>
  );
}

function ControlButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-7 w-7 items-center justify-center rounded-full text-black/40 transition hover:bg-black/5 hover:text-brand-primaryDark"
    >
      {children}
    </button>
  );
}

export function PromoCard({
  position = "bottom-right",
}: {
  position?: "bottom-left" | "bottom-right";
} = {}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    setDismissed(checkIsDismissed());
  }, []);

  const hidden = !mounted || dismissed || pathname?.startsWith("/exam") === true;
  const autoRotate = !hidden && !interacting && reduceMotion !== true;

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setIndex((current) => (current + newDirection + PROMOS.length) % PROMOS.length);
  }, []);

  const jumpTo = useCallback(
    (targetIndex: number) => {
      if (targetIndex === index) return;
      setDirection(targetIndex > index ? 1 : -1);
      setIndex(targetIndex);
    },
    [index],
  );

  useEffect(() => {
    if (!autoRotate) return;
    const id = window.setInterval(() => {
      paginate(1);
    }, ROTATION_MS);
    return () => window.clearInterval(id);
  }, [autoRotate, paginate]);

  const handleBlur = useCallback((event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setInteracting(false);
    }
  }, []);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    try {
      const expiry = Date.now() + COOLDOWN_MS;
      window.sessionStorage.setItem(DISMISS_SESSION_KEY, "1");
      window.localStorage.setItem(DISMISS_TIMESTAMP_KEY, expiry.toString());
    } catch {
      // Ignore storage failures (private mode) — dismissal stays in state for this view.
    }
  }, []);

  const handleDragStart = useCallback(() => {
    isDraggingRef.current = true;
    setInteracting(true);
  }, []);

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      setTimeout(() => {
        isDraggingRef.current = false;
      }, 120);
      setInteracting(false);

      const offset = info.offset.x;
      const velocity = info.velocity.x;

      if (offset < -40 || velocity < -300) {
        paginate(1);
      } else if (offset > 40 || velocity > 300) {
        paginate(-1);
      }
    },
    [paginate],
  );

  const handleLinkClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isDraggingRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, []);

  if (hidden) {
    return null;
  }

  const activeIndex = Math.min(Math.max(index, 0), PROMOS.length - 1);
  const activePromo = PROMOS[activeIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: reduceMotion ? 0 : dir > 0 ? 60 : dir < 0 ? -60 : 0,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: reduceMotion ? 0 : dir > 0 ? -60 : dir < 0 ? 60 : 0,
      opacity: 0,
    }),
  };

  const transition = {
    x: { type: "spring" as const, stiffness: 340, damping: 28 },
    opacity: { duration: reduceMotion ? 0 : 0.22, ease: "easeOut" as const },
  };

  return (
    <aside
      aria-label="Promotions"
      className={cn(
        "fixed z-40",
        "bottom-3 left-4 right-4 max-w-[360px] mx-auto sm:mx-0 sm:bottom-16 sm:w-[320px] sm:max-w-none",
        position === "bottom-left" ? "sm:left-6 sm:right-auto" : "sm:right-6 sm:left-auto",
      )}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={handleBlur}
    >
      <div className="relative w-full overflow-hidden rounded-2xl p-[1.5px] shadow-glow">
        {/* Subtle base border */}
        <div className="absolute inset-0 rounded-2xl bg-black/10" />

        {/* Animated moving beam that glides continuously around the rounded corners */}
        {reduceMotion !== true && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <motion.div
              className="aspect-square w-[260%] shrink-0"
              style={{
                background:
                  "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 270deg, rgba(244, 201, 93, 0) 285deg, var(--color-primary) 320deg, var(--color-accent) 355deg, transparent 360deg)",
              }}
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                ease: "linear",
                duration: 5,
              }}
              aria-hidden="true"
            />
          </div>
        )}

        {/* Mobile View: Compact 2-Line Pill (< sm) */}
        <div className="relative flex sm:hidden items-center justify-between gap-2.5 rounded-[calc(1rem-1.5px)] bg-white/95 px-3 py-2 backdrop-blur">
          <a
            href={activePromo.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="flex flex-1 items-center gap-2.5 min-w-0"
          >
            <div className="relative shrink-0">
              <PromoIcon kind={activePromo.icon} />
              <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5" title="Live update">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-white bg-emerald-500 shadow-sm" />
              </span>
            </div>
            <div className="min-w-0 flex-1">
              {activePromo.eyebrow && (
                <p className="font-ethiopic text-[11px] font-semibold text-brand-primary leading-tight truncate">
                  {activePromo.eyebrow}
                </p>
              )}
              <div className="flex items-center gap-1">
                <span className="font-display text-[13px] font-bold text-brand-primaryDark truncate">
                  {activePromo.title}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
              </div>
            </div>
          </a>

          <div className="flex items-center gap-1 shrink-0">
            <ControlButton label="Dismiss promotions" onClick={handleDismiss}>
              <X className="h-4 w-4" aria-hidden="true" />
            </ControlButton>
          </div>
        </div>

        {/* Desktop View: Full Rotating Card (>= sm) */}
        <div className="relative hidden sm:block w-full overflow-hidden rounded-[calc(1rem-1.5px)] bg-white/95 backdrop-blur">
          <div className="relative p-3.5 sm:p-4">
            <div className="absolute right-2 top-2 z-10 flex items-center gap-1">
              <ControlButton label="Dismiss promotions" onClick={handleDismiss}>
                <X className="h-4 w-4" aria-hidden="true" />
              </ControlButton>
            </div>

            <div className="relative min-h-[148px] sm:min-h-[156px] overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={activePromo.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={transition}
                  drag={reduceMotion ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  style={{ touchAction: "pan-y" }}
                  className="w-full cursor-grab active:cursor-grabbing select-none"
                >
                  <div className="flex items-center gap-2 pr-14 sm:pr-16">
                    <div className="relative">
                      <PromoIcon kind={activePromo.icon} />
                      <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5" title="Live update">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-white bg-emerald-500 shadow-sm" />
                      </span>
                    </div>
                    {activePromo.eyebrow && (
                      <span className="font-ethiopic text-[11px] font-semibold text-brand-primary/80">
                        {activePromo.eyebrow}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-display text-[15px] leading-snug text-brand-primaryDark sm:mt-2">
                    <a
                      href={activePromo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleLinkClick}
                      className="transition-colors hover:text-brand-primary hover:underline"
                    >
                      {activePromo.title}
                    </a>
                  </h3>
                  {activePromo.body ? (
                    <p className="mt-1 text-xs leading-snug text-black/65 sm:leading-relaxed">{activePromo.body}</p>
                  ) : null}
                  {activePromo.amharic && (
                    <p lang="am" className="font-ethiopic mt-1 text-xs text-brand-primary/80">
                      <a
                        href={activePromo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleLinkClick}
                        className="transition-colors hover:text-brand-primaryDark hover:underline"
                      >
                        {activePromo.amharic}
                      </a>
                    </p>
                  )}

                  <a
                    href={activePromo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                    className="group/cta mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-primary transition hover:text-brand-primaryDark sm:mt-3"
                  >
                    {activePromo.cta}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              className="mt-2.5 flex items-center gap-1.5 sm:mt-3"
              role="tablist"
              aria-label="Promotion slides"
            >
              {PROMOS.map((promo, promoIndex) => {
                const isActive = promoIndex === activeIndex;
                return (
                  <button
                    key={promo.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${promoIndex + 1} of ${PROMOS.length}: ${promo.title}`}
                    onClick={() => jumpTo(promoIndex)}
                    className="group relative flex items-center justify-center py-2 px-0.5 focus-visible:outline-none"
                  >
                    <span
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300 ease-out",
                        isActive
                          ? "w-6 bg-brand-primary shadow-[0_1px_3px_rgba(107,62,38,0.4)]"
                          : "w-3 bg-stone-300/90 border border-black/10 shadow-[inset_0_1px_1.5px_rgba(0,0,0,0.12)] group-hover:bg-stone-400 group-hover:border-black/20",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {autoRotate && (
              <motion.span
                key={`progress-${activeIndex}`}
                className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-brand-accent to-brand-primary/60"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: ROTATION_MS / 1000, ease: "linear" }}
                aria-hidden="true"
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );
}
