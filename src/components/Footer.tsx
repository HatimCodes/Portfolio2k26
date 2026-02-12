import Container from './Container'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-[rgb(var(--border))] bg-[rgb(var(--bg-2))] py-10">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-sm font-bold tracking-tight">{profile.name}</p>
            <p className="mt-1 text-sm muted">
              Built with React + Vite + Tailwind. Skills-first by design.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link" href={'mailto:' + profile.email}>Email</a>
            <span className="text-xs muted-2">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
