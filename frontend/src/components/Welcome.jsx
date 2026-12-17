import { profile } from '../data/profile'

export default function Welcome({ t, onEnter, onAbout }) {
  return (
    <div className="welcome">
      <section className="welcome-card">
        <h1>{profile.name}</h1>
        <p className="welcome-role">{t.aboutRole}</p>
        <p>{t.welcomeText}</p>
        <div className="welcome-buttons">
          <button className="panel-link" onClick={onEnter}>
            {t.enter}
          </button>
          <button className="panel-back" onClick={onAbout}>
            {t.aboutTitle}
          </button>
        </div>
      </section>
    </div>
  )
}