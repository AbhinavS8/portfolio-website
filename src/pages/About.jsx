import { profile } from '../data/content'

export default function About() {
  return (
    <>
      <h1>{profile.name}</h1>
      <p className="tagline">{profile.tagline}</p>
      {/* One <p> per paragraph in content.js */}
      {profile.bio.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </>
  )
}
