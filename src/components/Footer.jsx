import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="flex gap-4">
          <a className="hover:text-forest" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-forest" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-forest" href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
        </p>
      </div>
    </footer>
  )
}
