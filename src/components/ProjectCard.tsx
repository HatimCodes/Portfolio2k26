import { ExternalLink, Github, ArrowRight } from 'lucide-react'
import Badge from './Badge'
import type { Project } from '../data/projects'

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card card-hover overflow-hidden">
      <div className="relative border-b border-[rgb(var(--border))] bg-[rgb(var(--bg-2))]">
        <div className="absolute inset-0 opacity-60 [background:radial-gradient(ellipse_at_top,rgba(59,130,246,0.18),transparent_60%)] pointer-events-none" />
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
              Featured Project
            </p>
            <div className="flex items-center gap-2">
              {p.github ? (
                <a
                  className="inline-flex items-center gap-2 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--panel))] px-3 py-2 text-sm font-semibold text-[rgb(var(--muted))] shadow-[var(--shadow-2)] transition hover:-translate-y-0.5 hover:text-[rgb(var(--text))]"
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={16} />
                  <span className="hidden sm:inline">Code</span>
                </a>
              ) : null}
              {p.demo ? (
                <a className="btn btn-primary px-3 py-2" href={p.demo} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} />
                  <span className="hidden sm:inline">Demo</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-dashed border-[rgb(var(--border))] bg-[rgb(var(--panel))] p-5">
            <p className="font-display text-base font-bold">Screenshot</p>
            <p className="mt-1 text-sm muted">
              Replace with a real screenshot later (drop in <code className="rounded bg-black/10 px-1 py-0.5">/public</code>).
            </p>
            <div className="mt-4 h-28 rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-2))]" />
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold tracking-tight">{p.title}</h3>

        <div className="mt-3 grid gap-3">
          <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--panel-2))] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">Problem</p>
            <p className="mt-2 text-sm leading-relaxed muted">{p.problem}</p>
          </div>

          <div className="rounded-2xl border border-[rgb(var(--border))] bg-[rgb(var(--panel-2))] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">Solution</p>
            <p className="mt-2 text-sm leading-relaxed muted">{p.built}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--muted))]">
            What it improves
          </p>
          <ul className="mt-3 space-y-2 text-sm muted">
            {p.solves.map((s) => (
              <li key={s} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[rgb(var(--accent))]" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {(p.github || p.demo) ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {p.github ? (
              <a className="btn btn-secondary px-4 py-2" href={p.github} target="_blank" rel="noreferrer">
                View code <ArrowRight size={16} />
              </a>
            ) : null}
            {p.demo ? (
              <a className="btn btn-primary px-4 py-2" href={p.demo} target="_blank" rel="noreferrer">
                Live demo <ArrowRight size={16} />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}
