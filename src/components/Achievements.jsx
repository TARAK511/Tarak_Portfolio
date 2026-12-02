import Section from './Section.jsx'
import { certifications } from '../data.js'

const events = [
  ['Smart India Hackathon 2025', 'Participated; built EVOLVE AI.'],
  ['VIT-AP Radiothon, January 2026', 'Participated; built GraphLock.'],
  ['Walmart Hackathon', 'Participated in a team environment.'],
  ['8-hour hackathon build', 'Built an AI-integrated full-stack application in 8 hours.'],
]

export default function Achievements() {
  return (
    <Section id="achievements" title="Certifications and experience">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold">Internship</h3>
          <div className="mt-3 border-l-2 border-forest pl-5">
            <p className="font-medium">AI &amp; Machine Learning Intern</p>
            <p className="text-sm text-muted">AICTE EduSkills Foundation, supported by Google for Developers · Jan to Mar 2025</p>
            <p className="mt-2 text-muted">Designed and deployed CNN-based image classification models with TensorFlow and Google Cloud tools.</p>
          </div>
          <h3 className="mt-10 text-sm font-semibold">Hackathons</h3>
          <ul className="mt-3 space-y-3">
            {events.map(([t, d]) => <li key={t}><span className="font-medium">{t}.</span> <span className="text-muted">{d}</span></li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold">Certifications</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {certifications.map((c) => <li key={c} className="py-2.5">{c}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  )
}
