import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import {
  PROFILE,
  SKILLS,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
} from "@/data/portfolioData";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* HERO SECTION */}
        <section id="about" className="py-14 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {PROFILE.availability}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Hi, I&apos;m {PROFILE.name}
              </h1>
              <p className="mt-2 text-lg font-semibold text-sky-400 sm:text-2xl">
                {PROFILE.role}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-400">
                {PROFILE.tagline} • {PROFILE.location}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
                {PROFILE.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  View Production Work
                </a>
                <a
                  href="#contact"
                  className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-slate-500"
                >
                  Contact Me
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-sky-400 hover:text-sky-400"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-sky-400 hover:text-sky-400"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            {/* Profile Photo Card */}
            <div className="flex justify-center lg:col-span-4 lg:justify-end">
              <div className="relative h-64 w-64 overflow-hidden rounded-2xl border-2 border-slate-800 bg-slate-900 shadow-2xl sm:h-72 sm:w-72">
                <img
                  src="/profile.png"
                  alt={PROFILE.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Key Metrics Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PROFILE.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-5"
              >
                <p className="text-2xl font-extrabold text-white sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURED PRODUCTION PRODUCTS */}
        <section id="projects" className="scroll-mt-24 border-t border-slate-900 py-16 sm:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
              Production Systems
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Featured Products &amp; Architecture
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-400">
                      {project.badge}
                    </span>
                    <span className="text-xs text-slate-400">{project.period}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {project.company}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-300">
                    {project.architecturePoints.map((point, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-sky-400">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 pt-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* WORK EXPERIENCE */}
        <section id="experience" className="scroll-mt-24 border-t border-slate-900 py-16 sm:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
              Career Timeline
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Professional Experience
            </h2>
          </div>

          <div className="mt-10 space-y-8">
            {EXPERIENCE.map((exp) => (
              <div
                key={`${exp.company}-${exp.period}`}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {exp.role}{" "}
                      <span className="font-semibold text-sky-400">
                        @ {exp.company}
                      </span>
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Products: {exp.products}
                    </p>
                  </div>
                  <span className="w-fit rounded-lg border border-slate-800 bg-slate-950 px-3 py-1 text-xs font-semibold text-slate-300">
                    {exp.period} • {exp.location}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-slate-300">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-1 text-sky-400">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS & EDUCATION */}
        <section id="skills" className="scroll-mt-24 border-t border-slate-900 py-16 sm:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
              Tech Stack
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Technical Skills &amp; Education
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-5"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
                  {group.category}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education Banner */}
          <div className="mt-8 flex flex-col justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/40 p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Education
              </p>
              <p className="mt-1 text-base font-bold text-white">
                {EDUCATION.degree} — {EDUCATION.institution}
              </p>
            </div>
            <span className="w-fit rounded-md border border-slate-800 bg-slate-950 px-3 py-1 text-xs font-semibold text-slate-300">
              Graduated {EDUCATION.year}
            </span>
          </div>
        </section>

        {/* CONTACT */}
        <ContactSection />
      </main>

      <footer className="border-t border-slate-900 py-8 text-center text-xs text-slate-500">
        © 2026 {PROFILE.name}. Built with Next.js &amp; Tailwind CSS.
      </footer>
    </div>
  );
}
