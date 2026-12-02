import { Mail, Github, Linkedin, Code2 } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data.js'

const links = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'LeetCode', href: profile.leetcode, Icon: Code2 },
]

export default function Contact() {
  return (
    <Section id="contact" title="Contact" alt intro="I'm open to internships and entry-level software roles. Email is the fastest way to reach me.">
      <a href={`mailto:${profile.email}?subject=Hello%20Tarak`} className="btn btn-primary"><Mail size={16} /> {profile.email}</a>
      <ul className="mt-6 flex flex-wrap gap-3">
        {links.map(({ label, href, Icon }) => (
          <li key={label}><a href={href} target="_blank" rel="noreferrer" className="btn btn-outline"><Icon size={16} /> {label}</a></li>
        ))}
      </ul>
    </Section>
  )
}
