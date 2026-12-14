"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

import { SiteLogo } from "@/components/branding/site-logo";
import { Button } from "@/components/ui/button";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
};

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function LandingHero({
  stats,
  footer,
}: {
  stats: {
    departmentCount: number;
    examCount: number;
    playableQuestionCount: number;
  };
  footer?: React.ReactNode;
}) {
  return (
    <section className="hero-bg relative min-h-[100svh] overflow-hidden flex flex-col justify-between">
      {/* Ambient background glow effects */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -top-16 right-6 h-56 w-56 rounded-full bg-brand-accent/30 blur-3xl sm:-top-24 sm:right-10 sm:h-72 sm:w-72"
          animate={{ y: [0, 30, 0], x: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-24 left-4 h-56 w-56 rounded-full bg-brand-primary/20 blur-3xl sm:-bottom-32 sm:left-6 sm:h-72 sm:w-72"
          animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Subtle geometric circles (desktop accent) */}
        <div className="hidden lg:block absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-primary/15" />
        <div className="hidden lg:block absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-primary/20" />
      </div>

      {/* Top Navigation Header Row */}
      <header className="relative z-20 flex items-center justify-between px-5 pt-4 sm:px-8 sm:pt-6">
        <Link href="/" prefetch={false} className="flex items-center gap-2.5 transition opacity-90 hover:opacity-100">
          <SiteLogo size="sm" showWordmark={false} />
          <span className="font-display text-base font-bold tracking-tight text-brand-primaryDark sm:text-lg">
            Exit Exam Studio
          </span>
        </Link>

        <motion.a
          href="https://github.com/abuki43/Exit-Exam-Studio"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-brand-primaryDark shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-brand-primary/40 hover:bg-white"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Star className="h-3 w-3 fill-brand-accent text-brand-accent" aria-hidden="true" />
          <span>Rate on GitHub</span>
        </motion.a>
      </header>

      {/* Hero Content Container */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Main Hero Message */}
        <div className="space-y-4 sm:space-y-6 text-left">
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-brand-primary/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-brand-primary"
            initial="initial"
            animate="animate"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            PRACTICE EXIT EXAM.
          </motion.div>

          <motion.h1
            className="font-display text-balance text-3xl font-bold leading-[1.15] text-brand-primaryDark sm:text-5xl md:text-6xl"
            initial="initial"
            animate="animate"
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Ethiopian Exit Exam Studio
          </motion.h1>

          <motion.p
            className="max-w-[28rem] text-sm leading-relaxed text-black/75 sm:max-w-xl sm:text-base md:text-lg"
            initial="initial"
            animate="animate"
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            A free space built for Ethiopian university students. Focus on past
            questions, master the material, and walk into your exam with confidence.
          </motion.p>

          <motion.div
            className="pt-1 sm:pt-2"
            initial="initial"
            animate="animate"
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Button
              asChild
              variant="primary"
              className="w-full px-7 py-3.5 text-base font-semibold shadow-md sm:w-auto"
            >
              <Link href="/departments" prefetch={false} className="inline-flex items-center justify-center gap-2">
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </motion.div>

          <motion.p
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-primary/60 sm:text-xs"
            initial="initial"
            animate="animate"
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            100% free · No login · Resume anytime
          </motion.p>

          {/* Minimal Platform Proof Stats Row */}
          <motion.div
            className="grid grid-cols-3 gap-2 pt-4 border-t border-brand-primary/10 max-w-md sm:gap-4 sm:pt-6"
            initial="initial"
            animate="animate"
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div>
              <div className="font-display text-xl font-bold text-brand-primaryDark sm:text-2xl">
                {stats.departmentCount > 0 ? stats.departmentCount : "49"}
              </div>
              <div className="text-[11px] font-medium text-black/60 sm:text-xs">
                Departments
              </div>
            </div>
            <div className="border-x border-brand-primary/10 px-2 sm:px-4">
              <div className="font-display text-xl font-bold text-brand-primaryDark sm:text-2xl">
                {stats.examCount > 0 ? `${stats.examCount}+` : "96+"}
              </div>
              <div className="text-[11px] font-medium text-black/60 sm:text-xs">
                Exam Sets
              </div>
            </div>
            <div>
              <div className="font-display text-xl font-bold text-brand-primaryDark sm:text-2xl">
                {stats.playableQuestionCount > 0
                  ? `${formatNumber(stats.playableQuestionCount)}+`
                  : "9,200+"}
              </div>
              <div className="text-[11px] font-medium text-black/60 sm:text-xs">
                Questions
              </div>
            </div>
          </motion.div>
        </div>

        {/* Desktop-Only Editorial Illustration (Hidden on mobile to eliminate clutter) */}
        <motion.div
          className="relative z-10 hidden lg:flex h-[380px] w-full items-center justify-center"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="absolute h-[300px] w-[300px] rounded-full border border-brand-primary/25" />
          <div className="absolute h-[220px] w-[220px] rotate-45 rounded-[40px] border border-brand-primary/20" />
          <div className="absolute h-20 w-20 rounded-full border border-brand-accent/70 bg-brand-accent/40" />
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.5em] text-brand-primary/60">Ethiopian</p>
            <p className="font-display text-5xl text-brand-primaryDark">Exit Exam</p>
            <p className="mt-2 text-xs text-black/60">Practice · Test · Review</p>
          </div>
        </motion.div>
      </div>

      {/* Footer / bottom container */}
      {footer ? (
        <div className="relative z-20 w-full">{footer}</div>
      ) : (
        <div className="h-6 sm:h-8" />
      )}
    </section>
  );
}
