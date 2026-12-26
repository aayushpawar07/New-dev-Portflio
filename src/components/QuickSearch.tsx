import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, BriefcaseBusiness, CodeXml, CornerDownLeft, FileText, FolderGit2, GraduationCap, Layers, Mail, Printer, Search, UserRound, X } from 'lucide-react'
import { profile } from '../profile'
import { projects, projectHash, projectUrl } from '../projects'
import './search.css'

const results = [
  { label: 'View résumé', href: profile.resume, terms: 'resume cv download pdf', icon: FileText },
  { label: 'Contact Aayush', href: '#contact', terms: 'hire talk phone email linkedin', icon: Mail },
  { label: 'Selected projects', href: '#projects', terms: 'portfolio demos samples', icon: Layers },
  ...projects.map(p => ({
    label: p.name, href: projectHash(p), terms: ['project', projectUrl(p), p.category, ...p.tags, p.summary, p.detail,
      p.id === 'medex' ? 'dr project' : ''].join(' '), icon: FolderGit2,
  })),
  { label: 'Work experience', href: '#experience', terms: profile.company + ' software developer contract contractual cloud nexus career', icon: BriefcaseBusiness },
  { label: 'Technical skills', href: '#skills', terms: 'stack backend frontend architecture aws docker data typescript postgresql mongodb git nginx maven', icon: CodeXml },
  { label: 'About me', href: '#about', terms: 'bhopal leetcode github', icon: UserRound },
  { label: 'Education & certifications', href: '#education', terms: 'degree university certificates', icon: GraduationCap },
  { label: 'Print profile', href: 'print', terms: 'resume pdf save', icon: Printer },
]

export function QuickSearch({ closeMenu }: { closeMenu: () => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const words = query.trim().toLowerCase().replaceAll('-', ' ').split(/\s+/)
  const matches = results.filter(({ label, terms }) =>
    words.every(word => (label + ' ' + terms).toLowerCase().includes(word)))

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return
      if (document.querySelector('dialog[open]') && !modal.current?.open) return
      event.preventDefault()
      if (modal.current?.open) modal.current.close()
      else trigger.current?.click()
    }
    document.addEventListener('keydown', shortcut)
    return () => document.removeEventListener('keydown', shortcut)
  }, [])

  function show() {
    closeMenu()
    setQuery('')
    setSelected(0)
    modal.current?.showModal()
    field.current?.focus()
    modal.current?.querySelector('ul')?.scrollTo(0, 0)
  }

  function activate(href: string) {
    modal.current?.close()
    if (href === 'print') window.print()
    else if (href === '#education') {
      const certificates = document.querySelector<HTMLDetailsElement>('#achievements')
      if (certificates) certificates.open = true
    }
  }

  return (
    <>
      <button className="search-trigger" ref={trigger} aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k"
        aria-label="Search portfolio" onClick={show}>
        <Search size={17} /><kbd>{/Mac|iPad|iPhone/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}</kbd>
      </button>
      <dialog className="finder" ref={modal} aria-label="Search portfolio"
        onClick={e => { if (e.target === e.currentTarget) modal.current?.close() }}>
        <div className="finder-bar">
          <Search size={22} />
          <input type="search" role="combobox" aria-label="Search projects, skills and links" autoComplete="off"
            ref={field} value={query} placeholder="Search projects, skills and links"
            aria-controls="search-options" aria-expanded="true" aria-autocomplete="list"
            aria-activedescendant={matches.length ? 'choice-' + selected : undefined}
            onChange={e => { setQuery(e.target.value); setSelected(0) }}
            onKeyDown={event => {
              if (!matches.length || event.nativeEvent.isComposing) return
              if (event.key === 'Enter') {
                event.preventDefault()
                document.getElementById('choice-' + selected)?.click()
              }
              if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault()
                const step = event.key === 'ArrowDown' ? 1 : -1
                const next = (selected + step + matches.length) % matches.length
                setSelected(next)
                document.getElementById('choice-' + next)?.scrollIntoView({ block: 'nearest' })
              }
            }}
          />
          <button className="icon-button" aria-label="Close search" onClick={() => modal.current?.close()}><X /></button>
        </div>
        <ul id="search-options" role="listbox" aria-label="Results">
          {matches.map(({label, href, icon: Icon}, index) => (
            <li key={label} role="presentation">
              <a id={'choice-' + index} role="option" aria-selected={selected === index} tabIndex={-1}
                href={href === 'print' ? undefined : href} target={href === profile.resume ? '_blank' : undefined}
                rel="noreferrer" onMouseMove={() => setSelected(index)} onClick={() => activate(href)}>
                <Icon size={18} />{label}
                {href === profile.resume ? <ArrowUpRight size={15} /> : <CornerDownLeft size={15} />}
              </a>
            </li>
          ))}
        </ul>
        {!matches.length && <p role="status">No matches. Try “Java”, “React” or “résumé”.</p>}
        <div className="finder-help"><span>↑ ↓ Navigate</span><span>Enter Select</span><span>Esc Close</span></div>
      </dialog>
    </>
  )
}
