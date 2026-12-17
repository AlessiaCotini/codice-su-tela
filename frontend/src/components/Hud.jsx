import { useState } from 'react'
import { profile } from '../data/profile'

export default function Hud({ lang, t, projects, onToggleLang, onProject, onAbout, onContacts, showHint }) {
  const [open, setOpen] = useState(false)

  // chiude l'elenco dei progetti, poi fa quello che gli chiediamo
  const choose = (action) => {
    setOpen(false)
    action()
  }

  return (
    <>
      <header className="hud">
        <span className="hud-title">
          {t.title1} <em>{t.title2}</em>
        </span>

        <button className="hud-chip" onClick={onToggleLang}>
          {lang === 'it' ? 'EN' : 'IT'}
        </button>

        <nav className="menu">
          <button onClick={() => setOpen(!open)} aria-expanded={open}>
            {t.projects} {open ? '▴' : '▾'}
          </button>
          <button onClick={() => choose(onAbout)}>{t.aboutTitle}</button>
          <button onClick={() => choose(onContacts)}>{t.contacts}</button>
          <a href={profile.cvUrl} download>
            CV
          </a>

          {open && (
            <ul className="menu-list">
              {projects.map((project, i) => (
                <li key={project.id}>
                  <button onClick={() => choose(() => onProject(project, i))}>{project.title}</button>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </header>

      {showHint && <p className="hud-hint">{t.hint}</p>}
    </>
  )
}
