import { Github, Linkedin, Download } from 'lucide-react'
import { profile } from '../data.js'

const facts = [
  ['Studying', 'B.Tech CSE (AI & ML), PVPSIT'],
  ['Graduating', '2027 · CGPA 8.36'],
  ['Looking for', 'SDE and Java full stack roles'],
  ['Working on', 'DSA, Spring Boot, SQL, React'],
]

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div>
        <p className="text-sm text-forest">Final-year student · open to internships and entry-level roles</p>
        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-6xl">{profile.name}</h1>
        <p className="mt-4 text-lg text-muted">Software Developer | Java Full Stack Developer</p>
        <p className="mt-6 max-w-xl leading-relaxed">
          I'm a final-year Computer Science student (AI &amp; ML) who likes building software that works end to end:
          the interface, the API behind it and the database under that. I'm looking for a team where I can keep
          shipping and learning.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">View projects</a>
          <a href={profile.resume} download className="btn btn-outline"><Download size={16} /> Download resume</a>
        </div>
        <div className="mt-6 flex gap-5 text-muted">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hover:text-forest"><Github /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="hover:text-forest"><Linkedin /></a>
        </div>
      </div>
      <dl className="border-l-2 border-forest pl-6">
        {facts.map(([k, v]) => (
          <div key={k} className="py-3">
            <dt className="text-xs text-muted">{k}</dt>
            <dd className="mt-0.5 font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
