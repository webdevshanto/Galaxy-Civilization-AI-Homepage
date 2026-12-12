"use client";

import { useGSAP } from "@gsap/react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Compass,
  FileText,
  FlaskConical,
  GraduationCap,
  HandHeart,
  Languages,
  Lightbulb,
  Menu,
  Orbit,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateCountdown } from "@/store/countdown-slice";

export type View = "home" | "about" | "company" | "founder" | "download" | "models";

const primaryNavigation = [
  { href: "/about", label: "About AI" },
  { href: "/company", label: "Company Setup" },
  { href: "/founder", label: "Founder & CEO" },
  { href: "/models", label: "AI Model" },
];

const features = [
  {
    title: "Mission",
    text: "Build a better next civilization through safe, useful and accessible artificial intelligence.",
    icon: Target,
  },
  {
    title: "Future-proof design",
    text: "A model architecture designed to keep improving as technology and needs change.",
    icon: Orbit,
  },
  {
    title: "Human control",
    text: "People stay in charge. Galaxy automates routine work while humans guide the direction.",
    icon: ShieldCheck,
  },
  {
    title: "Languages",
    text: "Clear communication in multiple languages, starting with English and Bengali.",
    icon: Languages,
  },
];

const setupSteps = [
  ["Company registration", "Choose a legal name, register the business and open a company bank account."],
  ["Product foundation", "Define the AI's purpose, safety rules and first set of features."],
  ["Team building", "Recruit engineers, designers and advisors who share the mission."],
  ["Private beta", "Test with a small group of users and collect honest feedback."],
  ["Public launch", "Release the website, the app and the first version of Galaxy Civilization AI."],
];

const setupIcons = [Building2, Lightbulb, UsersRound, FlaskConical, Rocket];

const models = [
  {
    name: "Galaxy Civilization",
    version: "v0.0.0.1",
    context: "8K tokens",
    limit: "100K tokens",
    limitLabel: "Daily token limit",
    bestFor: "Everyday questions and writing",
    usage: 35,
    usageText: "Example usage: 35K of 100K tokens used today",
  },
  {
    name: "Galaxy Civilization Pro",
    version: "v0.1",
    context: "128K tokens",
    limit: "5M tokens",
    limitLabel: "Monthly token limit",
    bestFor: "Work, coding and research",
    usage: 20,
    usageText: "Example usage: 1M of 5M tokens used this month",
  },
  {
    name: "Galaxy Civilization Max",
    version: "v3.0",
    context: "1M tokens",
    limit: "10M tokens",
    limitLabel: "Daily token limit",
    bestFor: "Large teams and enterprise use",
    usage: 0,
    usageText: "Next-generation model with advanced reasoning and planning",
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function CountdownView() {
  const dispatch = useAppDispatch();
  const countdown = useAppSelector((state) => state.countdown);

  useEffect(() => {
    const start = new Date();
    const end = new Date(start);
    end.setMonth(start.getMonth() + 4);
    const total = end.getTime() - start.getTime();

    const tick = () => {
      const now = new Date();
      let left = Math.max(0, end.getTime() - now.getTime());
      const days = Math.floor(left / 86_400_000);
      left -= days * 86_400_000;
      const hours = Math.floor(left / 3_600_000);
      left -= hours * 3_600_000;
      const minutes = Math.floor(left / 60_000);
      left -= minutes * 60_000;
      const seconds = Math.floor(left / 1_000);
      const progress = Math.min(
        100,
        Math.max(0, ((total - (end.getTime() - now.getTime())) / total) * 100),
      );

      dispatch(updateCountdown({ days, hours, minutes, seconds, progress }));
    };

    tick();
    const interval = window.setInterval(tick, 1_000);
    return () => window.clearInterval(interval);
  }, [dispatch]);

  return (
    <main className="page-shell flex min-h-[calc(100vh-88px)] items-center justify-center py-10">
      <Card className="glass-panel w-full max-w-4xl border-white/15 bg-white/[0.055] p-6 text-center shadow-2xl shadow-black/30 sm:p-12">
        <span className="eyebrow mx-auto mb-5">Galaxy Civilization AI Model</span>
        <h1 className="section-title mb-3">Model release countdown</h1>
        <p className="lead mx-auto mt-0">
          The Galaxy model download opens in 4 months. Time left until release:
        </p>
        <div
          className="my-9 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          role="timer"
          aria-label="Time remaining until model release"
        >
          {[
            ["Days", countdown.days],
            ["Hours", countdown.hours],
            ["Minutes", countdown.minutes],
            ["Seconds", countdown.seconds],
          ].map(([label, value]) => (
            <div className="time-unit" key={label}>
              <div className="time-value">
                {label === "Days" ? value : String(value).padStart(2, "0")}
              </div>
              <div className="time-label">{label}</div>
            </div>
          ))}
        </div>
        <div
          className="h-2.5 overflow-hidden rounded-full bg-white/15"
          role="progressbar"
          aria-label="Countdown progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Number(countdown.progress.toFixed(2))}
        >
          <div
            className="h-full rounded-full bg-white transition-[width] duration-1000"
            style={{ width: `${countdown.progress}%` }}
          />
        </div>
        <p className="mt-3 text-sm text-white/70">
          {countdown.progress.toFixed(2)}% of the 4-month countdown complete
        </p>
        <Link
          href="/"
          className={buttonVariants({
            variant: "outline",
            className:
              "mt-8 h-auto rounded-full border-white/25 bg-white/10 px-6 py-3 text-white hover:bg-white/20 hover:text-white",
          })}
        >
          <ArrowLeft aria-hidden="true" />
          Back to home
        </Link>
      </Card>
    </main>
  );
}

function ModelsView() {
  return (
    <main className="page-shell py-14 sm:py-16">
      <Card className="glass-panel mb-6 items-center border-white/15 bg-white/[0.055] p-7 text-center sm:p-10">
        <span className="eyebrow mx-auto mb-5">Galaxy Models</span>
        <h1 className="section-title">AI Models, Versions &amp; Token Usage</h1>
        <p className="lead mx-auto">
          See which Galaxy model is free, which one is paid, and how many tokens
          each plan includes. A token is a small piece of text (about 3/4 of an
          English word).
        </p>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        {models.map((model, index) => (
          <motion.div
            key={model.name}
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <Card className="glass-panel h-full border-white/15 bg-white/[0.055] p-6">
              <CardHeader className="flex-row items-center justify-between gap-3 p-0 pb-4">
                <CardTitle className="text-xl font-semibold text-white">
                  {model.name}
                </CardTitle>
                <span className="rounded-full border border-dashed border-white/40 px-3 py-1 text-xs font-semibold text-white/80">
                  Coming soon
                </span>
              </CardHeader>
              <CardContent className="space-y-0 p-0">
                <ModelDetail label="Version" value={model.version} />
                <ModelDetail label="Context window" value={model.context} />
                <ModelDetail label={model.limitLabel} value={model.limit} />
                <ModelDetail label="Best for" value={model.bestFor} />
                <div className="my-4 h-2 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-white"
                    style={{ width: `${model.usage}%` }}
                  />
                </div>
                <p className="text-sm text-white/70">{model.usageText}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="glass-panel mt-6 border-white/15 bg-white/[0.055] p-7">
        <CardTitle className="text-lg font-semibold text-white">
          How token usage works
        </CardTitle>
        <CardContent className="p-0">
          <p className="mt-2 text-white/75">
            Every message you send and every reply Galaxy writes uses tokens.
            Free plans have a daily limit. Paid plans have a larger monthly
            limit. Your usage is shown in your account dashboard.
          </p>
        </CardContent>
      </Card>

      <div className="mt-8 text-center">
        <Link
          className="text-sm text-white/75 underline underline-offset-4 hover:text-white"
          href="/"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}

function HomeView() {
  return (
    <main>
      <section className="page-shell flex min-h-[calc(100svh-80px)] items-center justify-center py-12 text-center">
        <div className="hero-card glass-panel w-full max-w-4xl px-6 py-12 sm:px-12 sm:py-14">
          <span className="eyebrow mx-auto mb-6">
            <Sparkles aria-hidden="true" className="mr-2 size-3.5" />
            Upcoming
          </span>
          <h1 className="hero-title" aria-label="Galaxy">
            {"Galaxy".split("").map((letter, index) => (
              <span
                className="inline-block animate-letter-wave"
                style={{ animationDelay: `${index * 0.12}s` }}
                key={`${letter}-${index}`}
              >
                {letter}
              </span>
            ))}
          </h1>
          <p className="mt-2 text-base font-semibold uppercase tracking-[0.3em] sm:text-2xl">
            Civilization AI
          </p>
          <p className="lead mx-auto">
            A next-generation artificial intelligence built to help people,
            teams and nations build a better future.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/download"
              className={buttonVariants({
                className:
                  "h-auto rounded-full bg-white px-7 py-3 font-semibold text-black hover:bg-white/85",
              })}
            >
              Download Model <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className={buttonVariants({
                variant: "outline",
                className:
                  "h-auto rounded-full border-white/25 bg-white/10 px-7 py-3 font-semibold text-white hover:bg-white/20 hover:text-white",
              })}
            >
              Explore Galaxy <ArrowDownRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function AboutView() {
  return (
    <main className="page-shell py-10 sm:py-14">
      <section className="glass-panel relative mb-12 grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-cyan-300/[0.08]"
        />
        <div>
          <span className="eyebrow mb-5 gap-2">
            <Sparkles aria-hidden="true" className="size-3.5" />
            About Galaxy AI
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            Intelligence built to{" "}
            <span className="bg-gradient-to-r from-cyan-100 via-white to-violet-200 bg-clip-text text-transparent">
              move humanity forward.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            Galaxy is a future-proof AI model designed to understand, plan and
            create. It makes complex work simpler, speeds up repetitive tasks,
            and gives people more time for ideas and creativity.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {["Human-first", "Future-ready", "Built for everyone"].map((item) => (
              <span
                className="rounded-full border border-white/15 bg-white/[0.045] px-3.5 py-1.5 text-xs font-medium text-white/75"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center">
          <div className="absolute inset-5 rounded-full border border-white/10" />
          <div className="absolute inset-12 rounded-full border border-cyan-100/15" />
          <div className="absolute inset-[4.5rem] rounded-full bg-gradient-to-br from-cyan-200/15 via-blue-300/[0.04] to-violet-300/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)]" />
          <motion.div
            className="relative grid size-32 place-items-center rounded-[2rem] border border-white/20 bg-white/[0.07] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_20px_60px_rgba(0,0,0,0.25)] sm:size-36"
            initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <BrainCircuit aria-hidden="true" className="size-16 text-cyan-50" strokeWidth={1.2} />
          </motion.div>
          <span className="absolute right-8 top-12 grid size-10 place-items-center rounded-xl border border-white/20 bg-white/[0.08] text-cyan-100">
            <Compass aria-hidden="true" className="size-5" />
          </span>
          <span className="absolute bottom-10 left-8 grid size-11 place-items-center rounded-2xl border border-white/20 bg-white/[0.08] text-violet-100">
            <HandHeart aria-hidden="true" className="size-5" />
          </span>
          <span className="absolute bottom-14 right-7 size-2 rounded-full bg-cyan-100 shadow-[0_0_18px_rgba(165,243,252,0.9)]" />
        </div>
      </section>

      <section>
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="section-label">What guides us</p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Progress with purpose.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/60 sm:text-right">
            Powerful technology should stay useful, understandable and guided by
            people.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
              >
                <Card className="glass-panel h-full border-white/15 bg-white/[0.055] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/10">
                  <div className="mb-5 grid size-11 place-items-center rounded-2xl border border-cyan-100/15 bg-cyan-100/[0.08] text-cyan-50">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                  </div>
                  <CardTitle className="mb-2 text-lg font-semibold text-white">
                    {feature.title}
                  </CardTitle>
                  <CardContent className="p-0 leading-relaxed text-white/65">
                    {feature.text}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <Card className="glass-panel mt-10 grid gap-5 border-white/15 bg-white/[0.055] p-6 sm:mt-14 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
        <div>
          <p className="section-label">Keep exploring</p>
          <h2 className="text-xl font-semibold sm:text-2xl">
            See how the vision moves from idea to launch.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/company"
            className={buttonVariants({
              className:
                "rounded-full bg-white px-5 text-black hover:bg-white/85",
            })}
          >
            Company roadmap <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link
            href="/founder"
            className={buttonVariants({
              variant: "outline",
              className:
                "rounded-full border-white/20 bg-white/[0.06] px-5 text-white hover:bg-white/15 hover:text-white",
            })}
          >
            Meet the team
          </Link>
        </div>
      </Card>
    </main>
  );
}

function CompanyView() {
  return (
    <main className="page-shell py-10 sm:py-14">
      <section className="mb-10 max-w-3xl sm:mb-14">
        <span className="eyebrow mb-5 gap-2">
          <Orbit aria-hidden="true" className="size-3.5" />
          The journey
        </span>
        <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.045em] sm:text-6xl">
          From bold idea
          <br />
          <span className="bg-gradient-to-r from-cyan-100 via-white to-violet-200 bg-clip-text text-transparent">
            to meaningful impact.
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
          A thoughtful path for building a responsible AI company—from laying
          the foundations to bringing the first product to people.
        </p>
      </section>

      <div className="relative">
        <div className="absolute bottom-10 left-[1.55rem] top-8 w-px bg-gradient-to-b from-cyan-100/45 via-white/15 to-transparent sm:left-[1.85rem]" />
        <ol className="space-y-4 sm:space-y-5">
          {setupSteps.map(([title, description], index) => {
            const Icon = setupIcons[index];
            return (
              <motion.li
                className="relative grid grid-cols-[52px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-5"
                key={title}
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: index * 0.05 }}
              >
                <div className="relative z-10 grid size-12 place-items-center rounded-2xl border border-cyan-100/20 bg-[#101825] text-cyan-50 shadow-[0_0_24px_rgba(103,232,249,0.12)] sm:size-14">
                  <Icon aria-hidden="true" className="size-5 sm:size-6" strokeWidth={1.7} />
                </div>
                <Card className="glass-panel border-white/15 bg-white/[0.055] p-5 sm:p-6">
                  <CardHeader className="flex-row items-start gap-4 p-0">
                    <span className="mt-0.5 text-xs font-semibold tracking-[0.18em] text-cyan-100/70">
                      STEP {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <CardTitle className="text-lg font-semibold text-white sm:text-xl">
                        {title}
                      </CardTitle>
                      <CardContent className="mt-2 p-0 leading-6 text-white/65">
                        {description}
                      </CardContent>
                    </div>
                  </CardHeader>
                </Card>
              </motion.li>
            );
          })}
        </ol>
      </div>

      <Card className="glass-panel mt-10 flex-col items-start justify-between gap-5 border-white/15 bg-white/[0.055] p-6 sm:mt-14 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
        <div>
          <p className="section-label">Built around people</p>
          <h2 className="text-xl font-semibold sm:text-2xl">
            A better future starts with thoughtful choices.
          </h2>
        </div>
        <Link
          href="/founder"
          className={buttonVariants({
            variant: "outline",
            className:
              "shrink-0 rounded-full border-white/20 bg-white/[0.06] text-white hover:bg-white/15 hover:text-white",
          })}
        >
          Meet the team <ArrowUpRight aria-hidden="true" />
        </Link>
      </Card>
    </main>
  );
}

function FounderView() {
  const founders = [
    {
      initial: "M",
      name: "Mostafizur Rohoman Mahfuz",
      role: "Founder, AI Model Company",
    },
    { initial: "S", name: "Salman", role: "" },
  ];

  return (
    <main className="page-shell py-10 sm:py-14">
      <section className="mb-10 max-w-3xl sm:mb-14">
        <span className="eyebrow mb-5 gap-2">
          <UsersRound aria-hidden="true" className="size-3.5" />
          Leadership
        </span>
        <h1 className="text-4xl font-semibold leading-[1.06] tracking-[-0.045em] sm:text-6xl">
          Meet the people
          <br />
          <span className="bg-gradient-to-r from-cyan-100 via-white to-violet-200 bg-clip-text text-transparent">
            behind Galaxy.
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
          Driven by a shared vision to create useful AI that gives people more
          room for creativity, care and discovery.
        </p>
      </section>
      <div className="grid gap-5 lg:grid-cols-2">
        {founders.map((person, index) => (
          <motion.div
            key={person.name}
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <Card className="glass-panel relative h-full border-white/15 bg-white/[0.055] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-cyan-200/[0.07]"
              />
              <div className="relative mb-7 flex items-center gap-4">
                <div className="grid size-16 shrink-0 place-items-center rounded-[1.35rem] border border-white/20 bg-gradient-to-br from-white/20 to-white/[0.04] text-2xl font-semibold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]">
                  {person.initial}
                </div>
                <div className="min-w-0">
                  {person.role && (
                    <p className="mb-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cyan-100/75">
                      {person.role}
                    </p>
                  )}
                  <CardTitle className="text-xl font-semibold leading-tight text-white sm:text-2xl">
                    {person.name}
                  </CardTitle>
                </div>
              </div>
              <div className="relative grid gap-3">
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <GraduationCap
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-cyan-100"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
                      Education
                    </p>
                    <p className="mt-1 text-sm leading-6 text-white/80">
                      Diploma in CST and CSE.
                    </p>
                  </div>
                </div>
                <blockquote className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
                    <HandHeart aria-hidden="true" className="size-4 text-violet-100" />
                    Vision
                  </p>
                  <p className="text-sm leading-6 text-white/75">
                    Build a better next civilization with future-proof AI
                    models that take over repetitive and dangerous work, so
                    people can focus on creativity, care and discovery.
                  </p>
                </blockquote>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
      <Card className="glass-panel mt-10 grid gap-5 border-white/15 bg-white/[0.055] p-6 sm:mt-14 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
        <div>
          <p className="section-label">The vision</p>
          <h2 className="text-xl font-semibold sm:text-2xl">
            Discover the principles behind Galaxy.
          </h2>
        </div>
        <Link
          href="/about"
          className={buttonVariants({
            variant: "outline",
            className:
              "w-fit rounded-full border-white/20 bg-white/[0.06] text-white hover:bg-white/15 hover:text-white",
          })}
        >
          About Galaxy <ArrowUpRight aria-hidden="true" />
        </Link>
      </Card>
    </main>
  );
}

function ModelDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-white/10 py-2.5 text-sm">
      <span className="text-white/65">{label}</span>
      <strong className="text-right font-medium text-white">{value}</strong>
    </div>
  );
}

export function GalaxyHome({ view = "home" }: { view?: View } = {}) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navbarVisible, setNavbarVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (mobileMenuOpen || currentScrollY <= 64) {
        setNavbarVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      const scrollDifference = currentScrollY - lastScrollY.current;
      if (Math.abs(scrollDifference) < 8) return;

      setNavbarVisible(scrollDifference < 0);
      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  useGSAP(
    () => {
      if (view !== "home") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".hero-card", {
        opacity: 0,
        y: 24,
        duration: 0.85,
        ease: "power3.out",
      });
    },
    { scope: root, dependencies: [view], revertOnUpdate: true },
  );

  return (
    <div ref={root} className="relative isolate min-h-screen overflow-x-clip bg-black text-white">
      <video
        className="pointer-events-none fixed inset-0 -z-20 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/media/galaxy-bg.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-black/55" />

      <header
        className={`sticky top-0 z-20 px-4 py-3 transition-transform duration-300 ease-in-out motion-reduce:transition-none sm:px-6 ${
          navbarVisible || mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
        onFocusCapture={() => setNavbarVisible(true)}
      >
        <div className="page-shell glass-panel flex items-center justify-between gap-3 rounded-full px-5 py-3 sm:px-6">
          <Link
            className="text-sm font-bold uppercase tracking-[0.12em] text-white"
            href="/"
            onClick={() => setMobileMenuOpen(false)}
          >
            Galaxy Civilization
          </Link>
          <nav
            className="hidden items-center gap-1 text-sm text-white/85 lg:flex"
            aria-label="Main navigation"
          >
            {primaryNavigation.map((item) => (
              <Link
                aria-current={pathname === item.href ? "page" : undefined}
                className={`nav-link rounded-full px-3 py-2 ${
                  pathname === item.href
                    ? "bg-white/10 text-white"
                    : "text-white/75 hover:bg-white/[0.06] hover:text-white"
                }`}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
            <Link
              aria-current={pathname === "/download" ? "page" : undefined}
              className="rounded-full bg-white px-4 py-2 font-semibold text-black transition hover:bg-white/85"
              href="/download"
            >
              Download Model
            </Link>
          </nav>
          <button
            aria-controls="mobile-primary-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15 lg:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            type="button"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile main navigation"
            className="page-shell glass-panel mt-2 grid gap-1 rounded-2xl p-2 lg:hidden"
            id="mobile-primary-navigation"
          >
            {[...primaryNavigation, { href: "/download", label: "Download Model" }].map(
              (item) => (
                <Link
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                    pathname === item.href
                      ? "bg-white/10 text-white"
                      : "text-white/75 hover:bg-white/[0.06] hover:text-white"
                  }`}
                  href={item.href}
                  key={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        )}
      </header>

      {view === "download" ? (
        <CountdownView />
      ) : view === "models" ? (
        <ModelsView />
      ) : view === "about" ? (
        <AboutView />
      ) : view === "company" ? (
        <CompanyView />
      ) : view === "founder" ? (
        <FounderView />
      ) : (
        <HomeView />
      )}
      <footer className="flex flex-col items-center justify-center gap-4 px-5 py-8 text-center text-sm text-white/65 sm:flex-row">
        <p>© 2026 Galaxy Civilization AI. All rights reserved.</p>
        <a
          className={buttonVariants({
            variant: "outline",
            className:
              "h-auto rounded-full border-white/20 bg-white/[0.06] px-4 py-2 text-white hover:bg-white/15 hover:text-white",
          })}
          href="/documents/privacy-policy.pdf"
          rel="noopener noreferrer"
          target="_blank"
        >
          <FileText aria-hidden="true" className="size-4" />
          Privacy Policy PDF
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </footer>
    </div>
  );
}
