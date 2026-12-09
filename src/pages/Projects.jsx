import { projects } from '../data/content'

export default function Projects() {
  return (
    <>
      <h1>Projects</h1>
      <div className="cards">
        {projects.map((project) => (
          <article className="card" key={project.title}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            {/* && means: only render the part on the right if the left side has a value */}
            {project.tech && <p className="tech">{project.tech}</p>}
            {/* target="_blank" opens the link in a new tab; rel="noreferrer" is the safe way to do that */}
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer">View project →</a>
            )}
          </article>
        ))}
      </div>
    </>
  )
}
