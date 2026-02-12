import type { ReactNode } from 'react'
import Badge from './Badge'

export default function SkillCard({
  icon,
  title,
  items,
}: {
  icon: ReactNode
  title: string
  items: string[]
}) {
  return (
    <div className="card card-hover p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--bg-2))]">
            {icon}
          </div>
          <div>
            <h3 className="font-display text-base font-bold">{title}</h3>
            <p className="mt-1 text-sm muted-2">Tools I use in real builds</p>
          </div>
        </div>
        <span className="chip">Core</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((it) => (
          <Badge key={it}>{it}</Badge>
        ))}
      </div>
    </div>
  )
}
