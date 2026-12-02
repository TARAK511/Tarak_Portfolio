import { useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { profile } from '../data.js'

const links = ['Home', 'About', 'Projects', 'Skills', 'Education', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const href = (l) => (l === 'Home' ? '#home' : `#${l.toLowerCase()}`)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="font-serif text-xl font-semibold">Tarak<span className="text-forest">.</span></a>
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {links.map((l) => (
            <li key={l}><a href={href(l)} className="text-muted transition-colors hover:text-forest">{l}</a></li>
          ))}
          <li><a href={profile.resume} download className="btn btn-outline !py-1.5"><Download size={14} /> Resume</a></li>
        </ul>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-paper px-5 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l}><a href={href(l)} onClick={() => setOpen(false)} className="block py-3 text-muted">{l}</a></li>
          ))}
          <li className="pt-2"><a href={profile.resume} download className="btn btn-primary"><Download size={14} /> Download resume</a></li>
        </ul>
      )}
    </header>
  )
}
