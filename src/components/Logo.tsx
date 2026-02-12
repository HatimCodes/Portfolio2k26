export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div
        aria-hidden
        className="grid h-9 w-9 place-items-center rounded-xl border border-[rgb(var(--border))] bg-[rgb(var(--panel))] shadow-[var(--shadow-2)]"
      >
        <div className="h-3 w-3 rounded bg-[rgb(var(--accent))]" />
      </div>
      <div className="leading-tight">
        <div className="font-display text-sm font-semibold tracking-tight">HD</div>
        <div className="text-xs text-[rgb(var(--muted))]">Portfolio</div>
      </div>
    </div>
  )
}
