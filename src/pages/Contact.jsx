import { contact } from '../data/content'

export default function Contact() {
  return (
    <>
      <h1>Contact</h1>
      <ul className="contact-list">
        {contact.map((item) => (
          <li key={item.label}>
            <span className="label">{item.label}</span>
            <a href={item.href} target="_blank" rel="noreferrer">{item.text}</a>
          </li>
        ))}
      </ul>
    </>
  )
}
