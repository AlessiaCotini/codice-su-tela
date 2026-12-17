export default function ProjectPanel({ project, onClose, t }) {
  if (!project) return null

  // "Chi sono" ha già i suoi link; per un progetto li costruiamo noi
  const links = project.links ?? [
    { label: t.open, url: project.siteUrl },
    { label: project.apiRepoUrl ? t.codeFrontend : t.code, url: project.repoUrl },
    { label: t.codeBackend, url: project.apiRepoUrl },
  ].filter((link) => link.url)

  return (
    <aside className="panel">
      <button className="panel-back" onClick={onClose}>
        {t.back}
      </button>

      <h2>{project.title}</h2>
      {project.year && <p className="panel-year">{project.year}</p>}

      <div className="panel-links">
        {links.map((link) => (
          <a key={link.url} className="panel-link" href={link.url} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        ))}
      </div>

      <p>{project.description ?? project.summary}</p>

      {project.features && (
        <>
          <h3>{t.features}</h3>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </>
      )}

      {project.challenge && (
        <>
          <h3>{t.challenge}</h3>
          <p>{project.challenge}</p>
        </>
      )}

      {project.tech && (
        <>
          <h3>{t.tech}</h3>
          <ul className="panel-tech">
            {project.tech.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </>
      )}
    </aside>
  )
}