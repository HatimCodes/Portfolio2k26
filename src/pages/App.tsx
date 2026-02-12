import { useRef } from 'react'
import Nav from '../components/Nav'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import SkillCard from '../components/SkillCard'
import Footer from '../components/Footer'
import { Typewriter, RotatingTypewriter } from '../components/Typewriter'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { useReveal } from '../hooks/useReveal'
import { useInViewOnce } from '../hooks/useInViewOnce'
import { scrollToId } from '../utils/scroll'
import {
  Code2,
  Server,
  Wrench,
  Shield,
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Download,
  Terminal,
  Layers,
  Activity,
} from 'lucide-react'

function Stat({
  icon,
  label,
  value,
}: {
  icon: JSX.Element
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--panel))] p-4 shadow-[var(--shadow-2)]">
      <div className="flex items-center gap-2 text-sm font-semibold text-[rgb(var(--muted))]">
        {icon}
        {label}
      </div>
      <div className="mt-2 font-display text-xl font-bold tracking-tight">
        {value}
      </div>
    </div>
  )
}

function Pill({ children }: { children: string }) {
  return <span className="chip">{children}</span>
}

export default function App() {
  const aboutRef = useReveal<HTMLElement>()
  const skillsRef = useReveal<HTMLElement>()
  const projectsRef = useReveal<HTMLElement>()
  const interestsRef = useReveal<HTMLElement>()
  const contactRef = useReveal<HTMLElement>()

  const heroRef = useRef<HTMLElement | null>(null)
  const heroStart = useInViewOnce(heroRef, { threshold: 0.35 })

  return (
    <div className="min-h-screen">
      <Nav />

      {/* ================= HERO ================= */}
      <section ref={heroRef} className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
        <div className="absolute inset-0 opacity-70 [background:radial-gradient(ellipse_at_top,rgba(59,130,246,0.18),transparent_55%)] pointer-events-none" />

        <Container>
          <div className="py-16 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              {/* Left */}
              <div className="lg:col-span-7">
                <p className="kicker">{profile.location}</p>

                <h1 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
                  {profile.name}
                </h1>

                <p className="mt-4 text-lg font-semibold text-[rgb(var(--muted))] sm:text-xl min-h-[28px] sm:min-h-[30px]">
  <RotatingTypewriter
    start={heroStart}
    phrases={[
      "Full-Stack Developer • Web, Desktop & Systems",
      "Python • C/C# • VB.NET • Java • React • Linux • Docker",
    ]}
    typeSpeed={33}
    deleteSpeed={18}
    holdDelay={2000}
    cursorChar="▍"
  />
</p>

                <p className="mt-6 max-w-xl text-base leading-relaxed muted min-h-[72px] sm:min-h-[64px]">
  <Typewriter
    start={heroStart}
    text="I build end-to-end software: modern web dashboards, backend logic/APIs, automation scripts, and Linux + Docker systems that run reliably. I’ve also built desktop and mobile projects (C/C#/VB.NET/Java) and I love turning ideas into working products."
    speed={22}
    showCursor={false}
  />
</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {profile.summaryBullets.map((b) => (
                    <Pill key={b}>{b}</Pill>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToId("projects", { updateHash: true }); }}>
                    View Projects <ArrowRight size={16} />
                  </a>
                  <a href="#contact" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); scrollToId("contact", { updateHash: true }); }}>
                    Contact Me <Mail size={16} />
                  </a>
                  <a
                    href="/cv.pdf"
                    className="btn border border-[rgb(var(--border))] bg-[rgb(var(--bg))] text-[rgb(var(--muted))]"
                  >
                    Download CV <Download size={16} />
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap gap-4 text-sm text-[rgb(var(--muted))]">
                  <a
                    className="inline-flex items-center gap-2 hover:text-[rgb(var(--text))]"
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  <a
                    className="inline-flex items-center gap-2 hover:text-[rgb(var(--text))]"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                  <a
                    className="inline-flex items-center gap-2 hover:text-[rgb(var(--text))]"
                    href={'mailto:' + profile.email}
                  >
                    <Mail size={16} /> {profile.email}
                  </a>
                </div>
              </div>

              {/* Right – credibility panel */}
              <div className="lg:col-span-5">
                <div className="card overflow-hidden">
                  <div className="border-b border-[rgb(var(--border))] bg-[rgb(var(--bg-2))] p-6">
                    <p className="kicker">Credibility</p>
                    <h2 className="font-display mt-2 text-2xl font-bold">
                      Built around real constraints
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed muted">
                      Not a portfolio for show. These projects come from running
                      real services on limited hardware, fixing bottlenecks,
                      managing storage, and keeping things stable.
                    </p>
                  </div>

                  <div className="p-6">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <Stat icon={<Terminal size={16} />} label="Focus" value="Systems" />
                      <Stat icon={<Layers size={16} />} label="Stack" value="React" />
                      <Stat icon={<Activity size={16} />} label="Mindset" value="Reliability" />
                    </div>

                    <div className="mt-5 rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--panel-2))] p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
                        What you can expect
                      </p>
                      <ul className="mt-3 space-y-2 text-sm muted">
                        {[
                          'Clean, maintainable code and structure',
                          'Practical performance and resource awareness',
                          'Comfort with Linux + Docker environments',
                          'Documentation-first mindset',
                        ].map((t) => (
                          <li key={t} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[rgb(var(--accent))]" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <Pill>Docker</Pill>
                      <Pill>Self-hosting</Pill>
                      <Pill>Monitoring</Pill>
                      <Pill>Automation</Pill>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= PROJECTS ================= */}
      <section
        id="projects"
        ref={projectsRef}
        className="section-band-alt reveal scroll-mt-24"
      >
        <Container>
          <div className="py-16 sm:py-24">
            <SectionHeading
              eyebrow="Projects"
              title="Real builds, not exercises"
              desc="Personal projects built to solve real problems, not demo toy apps."
              right={
                <a
                  className="btn btn-secondary px-4 py-2"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} /> View GitHub
                </a>
              }
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard key={p.title} p={p} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" ref={skillsRef} className="section-band reveal scroll-mt-24">
        <Container>
          <div className="py-16 sm:py-24">
            <SectionHeading
              eyebrow="Skills"
              title="Tools I trust in real setups"
              desc="Grouped the same way I think when building systems."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <SkillCard
                icon={<Code2 size={18} />}
                title="Programming"
                items={[
                  'JavaScript / TypeScript (React)',
                  'Python (automation, scripts)',
                  'C / C# (fundamentals + apps)',
                  'VB.NET + ADO.NET (data-driven desktop)',
                  'Java (OOP + mobile coursework)',
                  'HTML / CSS (layout & accessibility)',
                ]}
              />
              <SkillCard
                icon={<Server size={18} />}
                title="Systems & Servers"
                items={[
                  'Linux (Ubuntu)',
                  'Docker & Docker Compose',
                  'Self-hosted services',
                  'Resource optimization',
                ]}
              />
              <SkillCard
                icon={<Wrench size={18} />}
                title="Tools"
                items={[
                  'Git & GitHub',
                  'Bash scripting',
                  'Nginx basics',
                  'Backup strategies',
                ]}
              />
              <SkillCard
                icon={<Shield size={18} />}
                title="Reliability mindset"
                items={[
                  'Monitoring & visibility',
                  'Config discipline',
                  'Debugging bottlenecks',
                  'Stability over hacks',
                ]}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        ref={aboutRef}
        className="section-band-alt reveal scroll-mt-24"
      >
        <Container>
          <div className="py-16 sm:py-24">
            <SectionHeading
              eyebrow="About"
              title="Skills-first, systems-minded developer"
              desc="I focus on building things that actually run and last."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="card p-6">
                  <p className="font-display text-lg font-bold">
                    I learn by building and breaking real systems.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed muted">
                    I’m a systems-minded full-stack developer. I enjoy the full loop: designing usable interfaces, building the logic behind them (APIs, data, automation), deploying with Docker on Linux, and keeping things reliable over time.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed muted">
                    My background is broad: I’ve worked across web apps (React + APIs), scripting (Python), and classic software stacks (C, C#, VB.NET with ADO.NET, Java), including mobile coursework. That range helps me adapt fast — whether it’s a UI problem, a data flow, or a deployment issue.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed muted">
                    I don’t chase buzzwords — I optimize for clarity,
                    maintainability, and real-world constraints.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <Pill>Maintainability</Pill>
                    <Pill>Debugging</Pill>
                    <Pill>Performance</Pill>
                    <Pill>Documentation</Pill>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="card p-6">
                  <p className="text-sm font-semibold">Strengths</p>
                  <div className="mt-4 grid gap-3">
                    {[
                      ['Practical problem-solving', 'Focus on outcomes, not noise.'],
                      ['Clean UI execution', 'Readable layouts and component discipline.'],
                      ['Linux & Docker comfort', 'Real deployments, not tutorials.'],
                      ['Optimization mindset', 'Fix the bottleneck first.'],
                    ].map(([t, d]) => (
                      <div
                        key={t}
                        className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--panel-2))] p-4"
                      >
                        <p className="font-display text-sm font-bold">{t}</p>
                        <p className="mt-1 text-sm muted">{d}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= INTERESTS ================= */}
      <section ref={interestsRef} className="section-band reveal">
        <Container>
          <div className="py-16 sm:py-24">
            <SectionHeading
              eyebrow="Interests"
              title="What I like building"
              desc="Where I naturally spend my time learning and improving."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {[
                {
                  title: 'Self-hosting & privacy',
                  desc: 'Running useful services with backups, updates, and sane defaults.',
                },
                {
                  title: 'Automation & utilities',
                  desc: 'Small scripts that remove manual work and friction.',
                },
                {
                  title: 'Performance & reliability',
                  desc: 'Monitoring, constraints, and stable long-running systems.',
                },
              ].map((c) => (
                <div key={c.title} className="card card-hover p-6">
                  <h3 className="font-display text-base font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm muted">{c.desc}</p>
                  <div className="mt-4 flex gap-2">
                    <Pill>Build</Pill>
                    <Pill>Measure</Pill>
                    <Pill>Improve</Pill>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        ref={contactRef}
        className="section-band-alt reveal scroll-mt-24"
      >
        <Container>
          <div className="py-16 sm:py-24">
            <SectionHeading
              eyebrow="Contact"
              title="Let’s build something reliable"
              desc="Best way to reach me is email."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="card p-6">
                  <p className="text-sm font-semibold">Direct</p>
                  <div className="mt-4 space-y-3 text-sm">
                    <a className="link flex items-center gap-2" href={'mailto:' + profile.email}>
                      <Mail size={16} /> {profile.email}
                    </a>
                    <a className="link flex items-center gap-2" href={profile.github} target="_blank" rel="noreferrer">
                      <Github size={16} /> GitHub
                    </a>
                    <a className="link flex items-center gap-2" href={profile.linkedin} target="_blank" rel="noreferrer">
                      <Linkedin size={16} /> LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="card p-6">
                  <form
                    className="grid gap-4"
                    onSubmit={(e) => {
                      e.preventDefault()
                      const fd = new FormData(e.currentTarget)
                      const subject = encodeURIComponent(String(fd.get('subject') || 'Project inquiry'))
                      const name = String(fd.get('name') || '').trim()
                      const fromEmail = String(fd.get('fromEmail') || '').trim()
                      const message = String(fd.get('message') || '')
                      const header = `From: ${name || 'Anonymous'} <${fromEmail}>\n\n`
                      const body = encodeURIComponent(header + message)
                      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
                    }}
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        name="name"
                        placeholder="Your name"
                        className="rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-4 py-3 text-sm outline-none ring-[rgb(var(--accent))] focus:ring-2"
                      />
                      <input
                        name="fromEmail"
                        type="email"
                        placeholder="Your email"
                        required
                        className="rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-4 py-3 text-sm outline-none ring-[rgb(var(--accent))] focus:ring-2"
                      />
                    </div>
                    <input
                      name="subject"
                      placeholder="Subject"
                      required
                      className="rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-4 py-3 text-sm outline-none ring-[rgb(var(--accent))] focus:ring-2"
                    />
                    <textarea
                      name="message"
                      rows={6}
                      placeholder="Your message"
                      required
                      className="rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg))] px-4 py-3 text-sm outline-none ring-[rgb(var(--accent))] focus:ring-2"
                    />
                    <button type="submit" className="btn btn-primary">
                      Send Email <ArrowRight size={16} />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  )
}
