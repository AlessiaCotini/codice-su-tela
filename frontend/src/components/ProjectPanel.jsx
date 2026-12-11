export default function ProjectPanel({ project, onClose, t }) {
  if (!project) return null

  return (
    <aside className="panel">
      <button className="panel-back" onClick={onClose}>
        {t.back}
      </button>
      <h2>{project.title}</h2>
      <p className="panel-year">{project.year}</p>
      <p>{project.summary}</p>
      {project.siteUrl ? (
        <a className="panel-link" href={project.siteUrl} target="_blank" rel="noopener noreferrer">
        {t.open}
        </a>
      ) : (
        <p className="panel-wip">{t.wip}</p>
      )}
    </aside>
  )
}