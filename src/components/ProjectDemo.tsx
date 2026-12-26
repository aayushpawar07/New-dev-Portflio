import { useState } from 'react'
import { Blocks, Bookmark, Check, CircleCheck, CircleDot, CodeXml, Files, MapPin, Search, Stethoscope, Undo2 } from 'lucide-react'
import type { Project } from '../projects'

const issues = [
  ['DB-42', 'Duplicate events on reconnect', 'Close the previous subscription before opening a new one.'],
  ['DB-43', 'Stale results after search', 'Cancel the previous request when the search term changes.'],
  ['DB-44', 'Slow team activity feed', 'Index the team ID and sort by creation date before paging results.'],
]

function BlockerBoard() {
  const [selected, setSelected] = useState(0)
  const [solved, setSolved] = useState<string[]>([])
  const [id, title, answer] = issues[selected]
  const isDone = solved.includes(id)

  return (
    <div className="issue-board">
      <div className="mini-header">
        <Blocks size={21} /> DevBlockers
        <span aria-live="polite">{solved.length} / {issues.length} resolved</span>
      </div>
      <div className="issue-list" role="group" aria-label="Sample blockers">
        {issues.map(([key, name], index) => (
          <button key={key} aria-label={key + ' ' + name} aria-pressed={selected === index}
            onClick={() => setSelected(index)}>
            {solved.includes(key) ? <CircleCheck className="done" size={15} /> : <CircleDot size={15} />}
            {key}
          </button>
        ))}
      </div>
      <div className="ticket" aria-live="polite">
        <strong>{title}</strong>
        <div>Suggested fix</div>
        <p>{answer}</p>
      </div>
      <button className="resolve" onClick={() => setSolved(isDone ? solved.filter(key => key !== id) : [...solved, id])}>
        {isDone ? <><Undo2 size={15} /> Reopen issue</> : <><Check size={15} /> Mark resolved</>}
      </button>
    </div>
  )
}

const jobs = [
  { role: 'Java Developer', mode: 'Remote' },
  { role: 'React Developer', mode: 'Hybrid' },
]

function JobSearch() {
  const [remote, setRemote] = useState(false)
  const [saved, setSaved] = useState<string[]>([])
  return (
    <div className="job-browser">
      <div className="mini-header"><Search size={18} />Find a role
        <span aria-live="polite">{saved.length} saved</span>
      </div>
      <div className="job-options" role="group" aria-label="Sample job filters">
        <button aria-pressed={!remote} onClick={() => setRemote(false)}>All roles</button>
        <button aria-pressed={remote} onClick={() => setRemote(true)}>Remote only</button>
      </div>
      <ul>
        {jobs.filter(job => !remote || job.mode === 'Remote').map(({role, mode}) => (
          <li key={role}>
            <CodeXml size={21} />
            <div>{role}<small>{mode}</small></div>
            <button aria-label={'Save ' + role} aria-pressed={saved.includes(role)}
              onClick={() => setSaved(saved.includes(role) ? saved.filter(item => item !== role) : [...saved, role])}>
              <Bookmark size={18} fill={saved.includes(role) ? 'currentColor' : 'none'} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const vacancies = [
  ['Junior Resident', 'General Medicine', 'Bhopal'],
  ['Senior Resident', 'Paediatrics', 'New Delhi'],
  ['Medical Officer', 'Community Medicine', 'Indore'],
]

function MedicalJobs() {
  const [role, setRole] = useState(0)
  const [title, department, city] = vacancies[role]
  return (
    <div className="vacancies">
      <div className="mini-header"><Stethoscope size={21} />MedExJob<span>Sample roles</span></div>
      <label>
        Medical role
        <select value={role} onChange={event => setRole(Number(event.target.value))}>
          {vacancies.map(([name], index) => <option key={name} value={index}>{name}</option>)}
        </select>
      </label>
      <div className="vacancy" aria-live="polite">
        <strong>{title}</strong>
        <span>{department}</span>
        <span><MapPin size={14} /> {city}</span>
      </div>
    </div>
  )
}

const pages = [1, 2, 3, 4]

function PagePicker() {
  const [selected, setSelected] = useState([1, 3])
  return (
    <div className="page-picker">
      <div className="mini-header"><Files size={20} />OneClickDoc<span>Split PDF</span></div>
      <div className="page-options" role="group" aria-label="Select sample PDF pages">
        {pages.map(page => (
          <button key={page} aria-label={'Page ' + page} aria-pressed={selected.includes(page)}
            onClick={() => setSelected(selected.includes(page) ? selected.filter(n => n !== page) : [...selected, page])}>
            <span className="page-sheet">{selected.includes(page) && <Check size={15} />}</span>
            {page}
          </button>
        ))}
      </div>
      <div className="page-total">
        <output>{selected.length} of {pages.length} selected</output>
        <button onClick={() => setSelected(selected.length === pages.length ? [] : pages)}>
          {selected.length === pages.length ? 'Clear all' : 'Select all'}
        </button>
      </div>
    </div>
  )
}

const demos = { dev: BlockerBoard, jobs: JobSearch, medex: MedicalJobs, oneclick: PagePicker }

export function ProjectDemo({ id }: { id: Project['id'] }) {
  const Demo = demos[id]
  return (
    <div className={'demo ' + id}>
      <span className="demo-label">Interactive demo</span>
      <Demo />
    </div>
  )
}
