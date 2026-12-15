export default function Hud({ lang, t, onToggleLang, showHint }) {
  return (
    <>
      <header className="hud">
        <span className="hud-title">
          {t.title1} <em>{t.title2}</em>
        </span>
        <button className="hud-chip" onClick={onToggleLang}>
          {lang === 'it' ? 'EN' : 'IT'}
        </button>
      </header>
      {showHint && <p className="hud-hint">{t.hint}</p>}
    </>
  )
}