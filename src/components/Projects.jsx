import { Github, ExternalLink } from 'lucide-react'
import Section from './Section.jsx'
import Gallery from './Gallery.jsx'
import { projects, otherProject, profile } from '../data.js'

function Block({ label, children }) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{label}</h4>
      <div className="mt-1 text-muted">{children}</div>
    </div>
  )
}

function Project({ p }) {
  return (
    <article className="grid gap-8 border-t border-line py-12 first:border-t-0 first:pt-0 lg:grid-cols-2">
      <div className="space-y-5">
        <div>
          <p className="text-sm text-forest">{p.tag}</p>
          <h3 className="mt-1 font-serif text-3xl font-medium">{p.name}</h3>
          <p className="mt-2">{p.summary}</p>
        </div>
        <Block label="The problem">{p.problem}</Block>
        {p.contribution && <Block label="My contribution">{p.contribution}</Block>}
        <Block label="What it does">
          <ul className="list-disc space-y-1 pl-5">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </Block>
        {p.stack && <div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>}
        <div className="flex flex-wrap gap-3">
          {p.github && <a className="btn btn-outline" href={p.github} target="_blank" rel="noreferrer"><Github size={16} /> Code</a>}
          {p.demo && <a className="btn btn-primary" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a>}
          {!p.github && !p.demo && <a className="btn btn-outline" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> See GitHub profile</a>}
        </div>
      </div>
      <div>
        {p.images.length ? <Gallery images={p.images} /> : (
          <div className="flex h-full min-h-[200px] items-center justify-center rounded border border-dashed border-line p-6 text-center text-sm text-muted">
            Screenshots coming soon
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" alt intro="Three projects built for hackathons and as full-stack practice, plus one smaller side project.">
      {projects.map((p) => <Project key={p.id} p={p} />)}
      <div className="mt-4 rounded border border-line bg-paper p-6">
        <h3 className="font-serif text-xl font-medium">{otherProject.name} <span className="text-base text-muted">({otherProject.year})</span></h3>
        <p className="mt-2 max-w-3xl text-muted">{otherProject.text}</p>
        <div className="mt-3 flex flex-wrap gap-2">{otherProject.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      </div>
    </Section>
  )
}
