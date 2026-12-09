import { skills } from '../data/content'

export default function Skills() {
  return (
    <>
      <h1>Skills</h1>
      {skills.map((group) => (
        <section key={group.group}>
          <h2>{group.group}</h2>
          <ul className="tags">
            {group.items.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
