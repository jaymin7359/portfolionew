"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Copy,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessagesSquare,
  Phone,
  RotateCw,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import {
  categories,
  collageIds,
  expertise,
  nav,
  processSteps,
  profile,
  projectById,
  projects,
  reasons,
  services,
  tools,
  type Category,
  type Project,
} from "@/lib/content";
import {
  Avatar,
  Book,
  GitHubIcon,
  LinkedInIcon,
  Mark,
  posterFor,
  StreetMap,
} from "@/components/visuals";

const collageLayout: Record<(typeof collageIds)[number], string> = {
  sql: "left-0 top-8 z-0 w-[47%] -rotate-[12deg]",
  vision: "right-0 top-7 z-0 w-[47%] rotate-[10deg]",
  rag: "left-1/2 top-0 z-10 w-[50%] -translate-x-1/2",
};

const serviceIcons = [Layers, Sparkles, Cloud, MessagesSquare];

const wash: Record<Project["category"], string> = {
  "AI/ML": "bg-gradient-to-b from-[#fff1ea] to-transparent",
  "Full-Stack": "bg-gradient-to-b from-[#eef2f8] to-transparent",
  DevOps: "bg-gradient-to-b from-[#eef6f1] to-transparent",
};

function countFor(category: Category) {
  if (category === "All") return projects.length;
  return projects.filter((project) => project.category === category).length;
}

export function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState<Category>("All");
  const [copied, setCopied] = useState(false);
  const formId = useId();

  useEffect(() => {
    if (!menuOpen && !active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setActive(null);
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, active]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="canvas min-h-screen px-2 py-2 sm:px-5 sm:py-6 lg:px-8 lg:py-8">
        <div className="window mx-auto w-full max-w-[1180px]">
          <Chrome />
          <header
            id="top"
            className="sticky top-0 z-30 flex items-center justify-between gap-3 bg-white/80 px-4 py-3 backdrop-blur-md sm:px-8 lg:px-12"
          >
            <a href={`mailto:${profile.email}`} className="flex min-w-0 items-center gap-2.5">
              <span className="relative grid size-9 shrink-0 place-items-center text-neutral-900">
                <Mark className="size-7" />
                <span className="absolute -right-0.5 -bottom-0.5 size-1.5 rounded-full bg-accent ring-2 ring-white" />
              </span>
              <span className="truncate border-b border-neutral-900 pb-px text-[13px] font-medium tracking-tight sm:text-sm">
                {profile.email}
              </span>
            </a>
            <button
              type="button"
              className="icon-btn shrink-0"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-5" />
            </button>
          </header>

          <div className="px-4 pb-10 sm:px-8 lg:px-12">
            <Hero />
            <Bento onOpen={setActive} />
            <About />
            <Archive
              filter={filter}
              onFilter={setFilter}
              visible={visible}
              onOpen={setActive}
            />
            <Services />
            <Contact
              formId={formId}
              copied={copied}
              onCopy={copyEmail}
              onSubmit={send}
            />
            <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 pb-2 text-sm text-neutral-500">
              <p>© 2026 {profile.name}</p>
              <p>India · Full-stack and AI</p>
            </footer>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="menu"
            className="fixed inset-0 z-50"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-[#141416]/25"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-white px-7 py-6 shadow-2xl sm:px-10"
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <X className="size-5" />
                </button>
              </div>
              <nav className="mt-10 flex flex-col gap-1">
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-1 text-4xl font-semibold tracking-tight"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto flex items-center gap-3 pt-8 text-sm">
                <a className="font-medium underline" href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a className="font-medium underline" href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {active ? (
          <ProjectDialog project={active} onClose={() => setActive(null)} />
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}

function Chrome() {
  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-black/5 px-3 py-3 sm:px-4">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="hidden items-center gap-1 text-neutral-300 sm:flex" aria-hidden="true">
          <ChevronLeft className="size-4" />
          <ChevronRight className="size-4" />
        </span>
      </div>
      <div className="mx-auto flex h-8 w-full max-w-md items-center justify-center gap-1.5 rounded-full bg-[#f3f3f5] px-3 text-[13px] text-neutral-500">
        <Lock className="size-3 shrink-0" aria-hidden="true" />
        <span className="truncate">{profile.siteLabel}</span>
      </div>
      <RotateCw className="size-3.5 justify-self-end text-neutral-300" aria-hidden="true" />
    </div>
  );
}

function Hero() {
  return (
    <motion.section
      className="mx-auto max-w-[1040px] pt-8 pb-2 sm:pt-14"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <h1 className="max-w-[18ch] text-[clamp(2.7rem,5.3vw,4.65rem)] leading-[1.02] font-extrabold tracking-[-0.045em]">
        Hi, I&apos;m{" "}
        <Avatar className="mx-[0.08em] inline-block h-[0.86em] w-[0.86em] translate-y-[0.06em] align-[-0.14em]" />{" "}
        <span className="whitespace-nowrap">{profile.name}!</span>
      </h1>
      <p className="mt-1 text-[clamp(2.15rem,4.5vw,4rem)] leading-[1.05] font-medium tracking-[-0.045em] text-neutral-400">
        {profile.roleQuiet}{" "}
        <span className="font-extrabold text-neutral-950">{profile.role}</span>{" "}
        {profile.roleJoin}
      </p>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-3">
        <p className="text-[clamp(2.15rem,4.5vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.045em] text-accent">
          {profile.accent}
        </p>
        <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1.5 text-sm font-medium tracking-normal text-neutral-800 shadow-sm">
          <span className="size-2.5 rounded-full bg-[#22c55e] shadow-[0_0_0_4px_rgba(34,197,94,0.16)]" />
          {profile.availability}
        </span>
      </div>
      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <a href="#contact" className="btn-dark">
          Book a call
        </a>
        <p className="max-w-[250px] text-[15px] leading-snug font-medium tracking-tight">
          {profile.intro}
        </p>
      </div>
    </motion.section>
  );
}

function Bento({ onOpen }: { onOpen: (project: Project) => void }) {
  return (
    <section
      id="expertise"
      className="mx-auto mt-12 grid max-w-[1040px] scroll-mt-24 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12"
    >
      <article className="card p-5 sm:p-6 lg:col-span-4">
        <h2 className="label">My expertise</h2>
        <ol className="mt-5 space-y-4">
          {expertise.map((item, index) => {
            const current = index === expertise.length - 1;
            return (
              <li
                key={item.title}
                className={cn("relative pl-6", index === 0 && "opacity-45")}
              >
                {index < expertise.length - 1 ? (
                  <span className="absolute top-4 left-[4px] h-[calc(100%+8px)] w-px bg-neutral-200" />
                ) : null}
                <span
                  className={cn(
                    "absolute top-1.5 left-0 size-2.5 rounded-full ring-4 ring-[#f4f4f6]",
                    current ? "bg-neutral-900" : "bg-neutral-300",
                  )}
                />
                <p className="text-[15px] leading-tight font-semibold tracking-tight">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[13px] text-neutral-400">{item.detail}</p>
              </li>
            );
          })}
        </ol>
      </article>

      <article className="card flex flex-col overflow-hidden p-5 sm:p-6 lg:col-span-5">
        <h2 className="label">Selected work</h2>
        <div className="relative mx-auto mt-2 h-56 w-full max-w-[280px]">
          {collageIds.map((id) => {
            const project = projectById(id);
            if (!project) return null;
            return (
              <div key={id} className={cn("absolute", collageLayout[id])}>
                <button
                  type="button"
                  onClick={() => onOpen(project)}
                  aria-label={`Open ${project.title}`}
                  className="block w-full overflow-hidden rounded-[18px] shadow-[0_14px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/10 transition duration-300 hover:-translate-y-1"
                >
                  <div className={cn("w-full", id === "rag" ? "h-40" : "h-36")}>
                    {posterFor(id)}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
        <div className="mt-auto pt-3 text-center">
          <p className="font-semibold tracking-tight">Nine builds</p>
          <a
            href="#work"
            className="inline-flex items-center gap-1 text-sm font-medium text-neutral-500 hover:text-neutral-900"
          >
            Browse the archive
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </article>

      <article className="card group relative flex min-h-[280px] flex-col p-5 sm:p-6 md:col-span-2 lg:col-span-3">
        <h2 className="label">What I&apos;m deep in</h2>
        <p className="mt-3 max-w-[14rem] text-sm leading-snug font-medium text-neutral-700">
          Agentic workflows, retrieval, and the products around them.
        </p>
        <div className="mt-auto flex justify-end pt-6 pr-1">
          <Book />
        </div>
      </article>

      <article className="card relative min-h-[230px] overflow-hidden md:col-span-2 lg:col-span-4">
        <h2 className="sr-only">Map</h2>
        <StreetMap />
        <p className="label absolute top-4 left-5">Map</p>
        <p className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-sm font-medium shadow-sm ring-1 ring-black/5">
          India · remote
        </p>
      </article>

      <article
        id="process"
        className="card scroll-mt-24 p-5 sm:p-6 md:col-span-2 lg:col-span-8"
      >
        <h2 className="label">How I work</h2>
        <ol className="relative mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li key={step.n} className="relative">
              <span className="text-xs font-semibold tracking-tight text-neutral-400">
                {step.n}
              </span>
              <h3 className="mt-1 font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-500">{step.text}</p>
            </li>
          ))}
        </ol>
      </article>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="card mx-auto mt-4 max-w-[1040px] scroll-mt-24 p-6 sm:p-8">
      <h2 className="label">About</h2>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed font-medium tracking-tight sm:text-xl">
        {profile.about}
      </p>
      <p className="mt-3 text-sm text-neutral-500">{profile.availabilityNote}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
        {tools.map((tool) => (
          <li
            key={tool}
            className="rounded-full bg-white px-3 py-1.5 text-sm text-neutral-700 shadow-sm ring-1 ring-black/5"
          >
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Archive({
  filter,
  onFilter,
  visible,
  onOpen,
}: {
  filter: Category;
  onFilter: (category: Category) => void;
  visible: Project[];
  onOpen: (project: Project) => void;
}) {
  return (
    <section id="work" className="mx-auto mt-16 max-w-[1040px] scroll-mt-24">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Project archive
          </h2>
          <p className="mt-2 max-w-xl text-neutral-600">
            AI systems, product platforms, and the infrastructure under them.
          </p>
        </div>
      </div>
      <div
        className="mt-5 flex gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Filter projects"
      >
        {categories.map((category) => {
          const selected = filter === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onFilter(category)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm font-medium",
                selected
                  ? "bg-neutral-900 text-white"
                  : "bg-white text-neutral-700 ring-1 ring-black/10 hover:bg-neutral-50",
              )}
            >
              {category}
              <span className={cn("ml-1.5 text-xs", selected ? "text-white/70" : "text-neutral-400")}>
                {countFor(category)}
              </span>
            </button>
          );
        })}
      </div>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.id}>
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="card card-hover group relative flex h-full w-full flex-col overflow-hidden p-5 text-left"
            >
              <span className={cn("pointer-events-none absolute inset-x-0 top-0 h-16", wash[project.category])} />
              <ArrowUpRight className="absolute top-4 right-4 size-4 text-neutral-400 transition group-hover:text-neutral-900" />
              <span className="relative text-xs font-medium tracking-tight text-neutral-500">
                {project.category}
              </span>
              <span className="relative mt-2 text-lg leading-tight font-semibold tracking-tight">
                {project.title}
              </span>
              <span className="relative mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600">
                {project.summary}
              </span>
              {project.highlight ? (
                <span className="relative mt-3 text-sm font-medium text-[#c2410c]">
                  {project.highlight}
                </span>
              ) : null}
              <span className="relative mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white px-2.5 py-1 text-xs text-neutral-600 ring-1 ring-black/5"
                  >
                    {tag}
                  </span>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto mt-16 max-w-[1040px] scroll-mt-24">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Services</h2>
      <p className="mt-2 max-w-xl text-neutral-600">
        Freelance, consulting, and contract work — from a feature to a full build.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = serviceIcons[index];
          return (
            <article key={service.title} className="card card-hover p-5">
              <span className="grid size-10 place-items-center rounded-2xl bg-white ring-1 ring-black/5">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold tracking-tight">{service.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">{service.text}</p>
              <ul className="mt-3 space-y-1 text-sm text-neutral-500">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <h3 className="mt-10 text-xl font-semibold tracking-tight">Why work with me</h3>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => (
          <div key={reason.title}>
            <p className="font-semibold tracking-tight">{reason.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">{reason.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact({
  formId,
  copied,
  onCopy,
  onSubmit,
}: {
  formId: string;
  copied: boolean;
  onCopy: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section id="contact" className="card mx-auto mt-16 max-w-[1040px] scroll-mt-24 p-6 sm:p-8">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="label">Contact</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Tell me about the build.
          </h2>
          <p className="mt-3 max-w-md text-neutral-600">{profile.availabilityNote}</p>
          <form onSubmit={onSubmit} className="mt-6 grid gap-3">
            <label className="grid gap-1.5 text-sm font-medium" htmlFor={`${formId}-name`}>
              Name
              <input
                id={`${formId}-name`}
                name="name"
                required
                autoComplete="name"
                className="field font-normal"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium" htmlFor={`${formId}-email`}>
              Email
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                className="field font-normal"
                placeholder="you@company.com"
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium" htmlFor={`${formId}-message`}>
              Project
              <textarea
                id={`${formId}-message`}
                name="message"
                required
                className="field font-normal"
                placeholder="What you want to ship, and roughly when."
              />
            </label>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <button type="submit" className="btn-dark">
                Open email draft
              </button>
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Discovery call")}`}
                className="text-sm font-semibold underline underline-offset-4"
              >
                Book a call
              </a>
            </div>
            <p className="text-sm leading-relaxed text-neutral-500">
              The form opens your mail app with the note filled in. Nothing is stored on a server.
            </p>
          </form>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-500">
            {profile.pricing}
          </p>
        </div>
        <div className="flex flex-col justify-center gap-2">
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-black/5 transition hover:ring-black/15"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f4f4f5]">
                <Mail className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-neutral-500">Email</span>
                <span className="block truncate font-medium">{profile.email}</span>
              </span>
            </a>
            <button
              type="button"
              className="icon-btn shrink-0"
              onClick={onCopy}
              aria-label={copied ? "Email copied" : "Copy email"}
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {copied ? "Email copied" : ""}
          </p>
          <a
            href={profile.phoneHref}
            className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-black/5 transition hover:ring-black/15"
          >
            <span className="grid size-10 place-items-center rounded-full bg-[#f4f4f5]">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs text-neutral-500">Phone</span>
              <span className="font-medium">{profile.phone}</span>
            </span>
          </a>
          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-black/5">
            <span className="grid size-10 place-items-center rounded-full bg-[#f4f4f5]">
              <MapPin className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs text-neutral-500">Based in</span>
              <span className="font-medium">{profile.location} · working remotely</span>
            </span>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-black/5 transition hover:ring-black/15"
          >
            <span className="grid size-10 place-items-center rounded-full bg-[#f4f4f5]">
              <GitHubIcon className="size-4" />
            </span>
            <span>
              <span className="block text-xs text-neutral-500">GitHub</span>
              <span className="font-medium">jaymin7359</span>
            </span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-black/5 transition hover:ring-black/15"
          >
            <span className="grid size-10 place-items-center rounded-full bg-[#f4f4f5]">
              <LinkedInIcon className="size-4" />
            </span>
            <span>
              <span className="block text-xs text-neutral-500">LinkedIn</span>
              <span className="font-medium">Jaymin Patel</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const art = posterFor(project.id);
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-end p-3 sm:place-items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        type="button"
        className="absolute inset-0 bg-[#141416]/40"
        aria-label="Close project"
        onClick={onClose}
      />
      <motion.div
        className="relative z-10 max-h-[min(720px,calc(100vh-1.5rem))] w-full max-w-lg overflow-y-auto rounded-[28px] bg-white shadow-2xl"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 34 }}
      >
        {art ? <div className="h-44">{art}</div> : null}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs font-medium tracking-tight text-neutral-500">
              {project.category}
            </p>
            <button type="button" className="icon-btn" aria-label="Close" onClick={onClose}>
              <X className="size-4" />
            </button>
          </div>
          <h2 id="project-title" className="mt-2 text-2xl font-extrabold tracking-tight">
            {project.title}
          </h2>
          {project.highlight ? (
            <p className="mt-2 text-sm font-medium text-[#c2410c]">{project.highlight}</p>
          ) : null}
          <p className="mt-3 leading-relaxed text-neutral-700">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-[#f4f4f5] px-2.5 py-1 text-xs text-neutral-700"
              >
                {tag}
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={onClose} className="btn-dark mt-6">
            Start a project like this
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
