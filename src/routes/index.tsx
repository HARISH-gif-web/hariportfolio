import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BrainCircuit,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Rocket,
  Sparkles,
  Terminal,
  Trophy,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import {
  achievements,
  certifications,
  education,
  hackathons,
  portraitUrl,
  profile,
  projects,
  resumeUrl,
  skillGroups,
  softSkills,
} from "@/lib/profile";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Madakam Harish — AI/ML Engineer & Software Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Madakam Harish, an aspiring AI/ML Engineer and Software Engineer building AI-powered applications with Python, machine learning, React and FastAPI.",
      },
      { property: "og:title", content: "Madakam Harish — AI/ML Engineer & Software Engineer" },
      {
        property: "og:description",
        content:
          "AI-powered projects, hackathons, skills and certifications of Madakam Harish, AI/ML Engineer and Software Engineer.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Madakam Harish",
          jobTitle: "AI/ML Engineer & Software Engineer",
          email: `mailto:${profile.email}`,
          address: profile.location,
          sameAs: [profile.linkedin, profile.github, profile.leetcode],
        }),
      },
    ],
  }),
});

const socials = [
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: profile.leetcode, label: "LeetCode", Icon: Code2 },
];

const groupIcons: Record<string, typeof Code2> = {
  Programming: Terminal,
  "AI/ML": BrainCircuit,
  Libraries: Database,
  "Generative AI": Sparkles,
  "Web & APIs": Layers,
  "Tools & Databases": Wrench,
  Concepts: BrainCircuit,
};

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-10">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{title}</h2>
      <div className="mt-4 h-px w-24 bg-gradient-to-r from-primary to-transparent" />
    </Reveal>
  );
}

function Portfolio() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* HERO */}
        <section id="home" className="hero-surface relative overflow-hidden pb-24 pt-32 sm:pt-40">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              <Reveal>
                <span className="glass inline-flex items-center rounded-full px-3.5 py-1.5 text-xs text-muted-foreground">
                  {profile.location}
                </span>
              </Reveal>
              <Reveal delay={90}>
                <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-6xl">
                  Hi, I'm <span className="text-gradient">Harish</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-4 font-display text-xl text-muted-foreground sm:text-2xl">
                  AI/ML Engineer &amp; Software Engineer
                </p>
              </Reveal>
              <Reveal delay={220}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                  Aspiring AI/ML Engineer and Software Engineer passionate about building
                  intelligent applications and solving real-world problems.
                </p>
              </Reveal>
              <Reveal delay={290}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-16px_var(--glow)]"
                  >
                    <Rocket size={16} aria-hidden="true" /> View My Projects
                  </a>
                  <a
                    href={resumeUrl}
                    download="Madakam-Harish-Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-5 py-3 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:bg-primary/20"
                  >
                    <Download size={16} aria-hidden="true" /> Download Resume
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:bg-secondary"
                  >
                    <Mail size={16} aria-hidden="true" /> Contact Me
                  </a>
                </div>
              </Reveal>
              <Reveal delay={360}>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {socials.map(({ href, label, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Icon size={16} aria-hidden="true" /> {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={200} className="justify-self-center">
              <div className="relative">
                <div
                  className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)] blur-2xl"
                  aria-hidden="true"
                />
                <img
                  src={portraitUrl}
                  alt="Portrait of Madakam Harish"
                  width={340}
                  height={340}
                  className="relative h-56 w-56 rounded-full border border-border object-cover shadow-[var(--shadow-elegant)] sm:h-72 sm:w-72"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
          <SectionHeading eyebrow="01 — About" title="Building with intent" />
          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
            <Reveal className="card-elevated rounded-2xl p-7 sm:p-9">
              <p className="text-base leading-relaxed text-muted-foreground">{profile.objective}</p>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                My focus sits at the intersection of AI/ML Engineering and Software Development —
                turning machine learning and generative AI ideas into practical applications that
                people can actually use.
              </p>
            </Reveal>
            <Reveal delay={120} className="card-elevated rounded-2xl p-7">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-primary">
                Core focus
              </h3>
              <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
                {[
                  "AI/ML Engineering",
                  "Generative AI",
                  "Python",
                  "Machine Learning",
                  "Deep Learning",
                  "LLMs & RAG",
                  "FastAPI",
                  "React",
                  "Real-world problem solving",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
          <SectionHeading eyebrow="02 — Education" title="Academic background" />
          <ol className="relative grid gap-6 border-l border-border pl-6 sm:pl-8">
            {education.map((e, i) => (
              <Reveal as="li" key={e.degree} delay={i * 110} className="relative">
                <span
                  className={`absolute -left-[1.85rem] top-7 h-3 w-3 rounded-full sm:-left-[2.35rem] ${
                    e.current ? "bg-primary shadow-[0_0_0_5px_var(--glow)]" : "bg-muted-foreground"
                  }`}
                  aria-hidden="true"
                />
                <div
                  className={`card-elevated rounded-2xl p-7 ${
                    e.current ? "border-primary/40" : ""
                  }`}
                >
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                    <div className="flex min-w-0 items-start gap-3">
                      <GraduationCap
                        className="mt-0.5 shrink-0 text-primary"
                        size={20}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold">{e.degree}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{e.school}</p>
                        {e.detail && (
                          <p className="mt-2 text-sm font-medium text-primary">{e.detail}</p>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
                      {e.period}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
          <SectionHeading eyebrow="03 — Skills" title="Technical toolkit" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, i) => {
              const Icon = groupIcons[group.title] ?? Code2;
              return (
                <Reveal key={group.title} delay={i * 70}>
                  <div className="card-elevated h-full rounded-2xl p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold">{group.title}</h3>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-lg border border-border bg-secondary/60 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
          <SectionHeading eyebrow="04 — Projects" title="Featured work" />
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal as="article" key={p.name} delay={i * 110}>
                <div className="card-elevated flex h-full flex-col rounded-2xl p-7 sm:p-8">
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="mt-1 font-display text-sm text-primary">{p.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary transition-all hover:bg-primary/20"
                  >
                    <Github size={16} aria-hidden="true" /> View on GitHub
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* HACKATHONS */}
        <section id="hackathons" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
          <SectionHeading eyebrow="05 — Hackathons" title="Build sprints" />
          <ol className="relative grid gap-5 border-l border-border pl-6 sm:pl-8">
            {hackathons.map((h, i) => (
              <Reveal as="li" key={h.name} delay={i * 90} className="relative">
                <span
                  className="absolute -left-[1.85rem] top-7 h-3 w-3 rounded-full bg-primary/70 sm:-left-[2.35rem]"
                  aria-hidden="true"
                />
                <div className="card-elevated rounded-2xl p-6 sm:p-7">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold">{h.name}</h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-widest text-primary">
                        {h.format}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
                      {h.date}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{h.detail}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
          <SectionHeading eyebrow="06 — Achievements" title="Key milestones & impact" />
          <div className="grid gap-6 sm:grid-cols-2">
            {achievements.map((a, i) => (
              <Reveal
                key={a}
                delay={i * 100}
                className="card-elevated flex items-start gap-4 rounded-2xl p-7 sm:p-8"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_20px_-8px_var(--glow)]">
                  <Trophy size={22} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-xs uppercase tracking-widest text-primary">
                    Highlight 0{i + 1}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS & SOFT SKILLS */}
        <section
          id="certifications"
          className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 border-t border-border/40"
        >
          <SectionHeading eyebrow="07 — Certifications" title="Credentials & soft skills" />
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="grid gap-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
                <BadgeCheck size={16} aria-hidden="true" /> Validated Certifications & Papers
              </h3>
              {certifications.map((c, i) => (
                <Reveal key={c.title} delay={i * 80} className="card-elevated rounded-2xl p-6">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <Award
                        size={18}
                        className="mt-0.5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <h4 className="text-sm font-semibold leading-snug">{c.title}</h4>
                    </div>
                    <span className="shrink-0 rounded-full border border-border bg-secondary/80 px-2.5 py-1 font-mono text-xs text-muted-foreground">
                      {c.date}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal
              delay={130}
              className="card-elevated flex flex-col justify-between rounded-2xl p-7"
            >
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
                  <Sparkles size={16} aria-hidden="true" /> Professional Soft Skills
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Core collaboration and problem-solving strengths developed through competitive
                  hackathons, team sprints, and institutional research presentations.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {softSkills.map((s) => (
                    <li
                      key={s}
                      className="glass rounded-full px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/10"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 px-5 py-24">
          <Reveal className="hero-surface mx-auto max-w-6xl overflow-hidden rounded-3xl border border-border p-9 text-center sm:p-16">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              08 — Contact
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
              Let's Build Something Meaningful
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              Open to AI/ML Engineering and Software Engineering internship opportunities. The
              fastest way to reach me is email.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <span>{profile.location}</span>
              <span className="hidden sm:inline">•</span>
              <a href={`tel:${profile.phone}`} className="transition-colors hover:text-primary">
                {profile.phone}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-16px_var(--glow)]"
              >
                <Mail size={16} aria-hidden="true" /> {profile.email}
              </a>
              <a
                href={resumeUrl}
                download="Madakam-Harish-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-5 py-3 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:bg-primary/20"
              >
                <Download size={16} aria-hidden="true" /> Download Resume
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap justify-center gap-3">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    <Icon size={16} aria-hidden="true" /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div className="min-w-0">
            <p className="font-display text-lg font-bold">{profile.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{profile.role}</p>
          </div>
          <ul className="flex flex-wrap gap-4">
            {socials.map(({ href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mx-auto mt-8 max-w-6xl text-xs text-muted-foreground">
          © {new Date().getFullYear()} Madakam Harish. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
