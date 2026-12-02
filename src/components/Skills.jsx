import Section from './Section.jsx'
import { skills, learning } from '../data.js'

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group}>
            <h3 className="border-b border-line pb-2 text-sm font-semibold">{g.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">{g.items.map((i) => <li key={i} className="chip">{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="mt-10 text-sm text-muted">
        Currently learning and practicing: {learning.join(', ')}.
      </p>
    </Section>
  )
}
