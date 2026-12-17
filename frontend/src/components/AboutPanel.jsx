import { useEffect, useRef } from 'react'
import { profile } from '../data/profile'

export default function AboutPanel({ onClose, showContacts, t }) {
  const panel = useRef(null)

  // da "Contatti" scende in fondo alla scheda, da "Chi sono" torna in cima
  useEffect(() => {
    panel.current.scrollTop = showContacts ? panel.current.scrollHeight : 0
  }, [showContacts])

  return (
    <aside className="panel" ref={panel}>
      <button className="panel-back" onClick={onClose}>
        {t.back}
      </button>

      <h2>{profile.name}</h2>
      <p className="panel-year">{t.aboutRole}</p>

      <div className="panel-links">
        <a className="panel-link" href={profile.cvUrl} download>
          {t.downloadCv}
        </a>
        <a className="panel-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className="panel-link" href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>

      {t.aboutText.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <h3>{t.skills}</h3>
      <ul className="panel-tech">
        {profile.skills.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <h3>{t.learning}</h3>
      <ul className="panel-tech">
        {profile.learning.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <h3>{t.languages}</h3>
      <p>{t.languagesText}</p>

      <h3>{t.availability}</h3>
      <p>{t.availabilityText}</p>

      <h3>{t.contacts}</h3>
      <p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <br />
        <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</a>
      </p>
    </aside>
  )
}