export default function ProjectPanel({ project, onClose, t }) {
  if (!project) return null

  // "Chi sono" ha già i suoi link; un progetto ha solo il sito, se esiste
  const links = project.links ?? (project.siteUrl ? [{ label: t.open, url: project.siteUrl }] : [])

  return (
    <aside className="panel">
      <button className="panel-back" onClick={onClose}>
        {t.back}
      </button>
      <h2>{project.title}</h2>
      {project.year && <p className="panel-year">{project.year}</p>}
      <p>{project.summary}</p>
      {links.length === 0 && <p className="panel-wip">{t.wip}</p>}
      <div className="panel-links">
        {links.map((link) => (
          <a key={link.url} className="panel-link" href={link.url} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        ))}
      </div>
    </aside>
  )
}