import type { ReactNode } from 'react'

export default function SectionHeading({
  eyebrow,
  title,
  desc,
  right,
}: {
  eyebrow?: string
  title: string
  desc?: string
  right?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
        <div className="mt-2 flex items-center gap-3">
          <span aria-hidden className="h-5 w-1 rounded-full bg-[rgb(var(--accent))]" />
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        </div>
        {desc ? <p className="mt-3 text-base leading-relaxed muted">{desc}</p> : null}
      </div>
      {right ? <div className="pt-1">{right}</div> : null}
    </div>
  )
}
