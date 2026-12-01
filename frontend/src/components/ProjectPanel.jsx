export default function ProjectPanel({ project, onClose }) {
  if (!project) return null

  return (
    <aside className="panel">
      <button className="panel-back" onClick={onClose}>
        ← Indietro
      </button>
      <h2>{project.title}</h2>
      <p className="panel-year">{project.year}</p>
      <p>{project.summary}</p>
      {project.siteUrl ? (
        <a className="panel-link" href={project.siteUrl} target="_blank" rel="noopener noreferrer">
          Apri il sito ↗
        </a>
      ) : (
        <p className="panel-wip">Opera in lavorazione</p>
      )}
    </aside>
  )
}