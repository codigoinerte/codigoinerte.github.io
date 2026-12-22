'use client'

import { useData } from '../context/LanguageContext'

export const Projects = () => {
  const { data } = useData()
  const { projects, ui } = data

  return (
    <section id="projects" className="projects">
      <div className="projects__number">04</div>

      <div className="projects__header">
        <span className="projects__label">{ui.projects.label}</span>
        <h2 className="projects__title">{ui.projects.title}</h2>
      </div>

      <div className="projects__grid">
        {projects.map(({ number, title, description, tags, github, links, live }) => {
          // Un proyecto puede tener varios repositorios (p. ej. front y backend): `links`.
          const repos = links?.length ? links : [{ label: 'GitHub', url: github }]
          const several = repos.length > 1
          return (
          <div className="projects__card" key={number}>
            <span className="projects__card-number">{number}</span>
            <div className="projects__card-body">
              <h3 className="projects__card-title">{title}</h3>
              <p className="projects__card-description">{description}</p>
              <div className="projects__tags">
                {tags.map(tag => (
                  <span className="projects__tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
            <div className="projects__card-links">
              {repos.map(({ label, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={several ? `GitHub ${label}` : 'GitHub'}
                  className={several ? 'projects__link--labeled' : undefined}
                >
                  <i className="fab fa-github"></i>
                  {several && <span>{label}</span>}
                </a>
              ))}
              <a href={live} target="_blank" rel="noopener noreferrer" aria-label="Live demo">
                <i className="fas fa-external-link-alt"></i>
              </a>
            </div>
          </div>
          )
        })}
      </div>
    </section>
  )
}
