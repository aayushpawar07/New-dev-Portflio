import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Link2, X } from 'lucide-react'
import { projectHash, projects, projectUrl, type Project } from '../projects'
import { GithubIcon } from './icons/Github'
import { ProjectDemo } from './ProjectDemo'
import './projects.css'

const filters = ['All', 'Live sites', 'GitHub']

function fromLocation() {
  return projects.find(project => projectHash(project) === window.location.hash)
}

function ProjectDetail({ project }: { project: Project }) {
  const [copy, setCopy] = useState<'idle' | 'copied' | 'manual'>('idle')
  const url = new URL(projectHash(project), window.location.href).href

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setCopy('copied')
    } catch {
      setCopy('manual')
    }
  }

  return (
    <>
      <h3 id="project-title">{project.name}</h3>
      <p>{project.summary}</p>
      <ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <h4>How it works</h4>
      <p>{project.detail}</p>
      {'example' in project ? (
        <>
          <h4>{project.caption}</h4>
          <pre><code>{project.example.join('\n')}</code></pre>
        </>
      ) : (
        <ul className="highlights">
          {project.highlights.map(item => <li key={item}><Check size={16} />{item}</li>)}
        </ul>
      )}
      <div className="detail-links">
        <a href={projectUrl(project)} target="_blank" rel="noreferrer" className="button primary">
          {'site' in project ? 'Visit ' + project.name : 'View on GitHub'} <ArrowUpRight size={17} />
        </a>
        <button className="button" onClick={copyLink} aria-live="polite">
          {copy === 'copied' ? <><Check size={17} /> Link copied</> : <><Link2 size={17} /> Copy link</>}
        </button>
      </div>
      {copy === 'manual' && <input aria-label="Project link" readOnly value={url} onFocus={e => e.target.select()} />}
    </>
  )
}

function CaseStudy() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [project, setProject] = useState(fromLocation)

  useEffect(() => {
    const update = () => setProject(fromLocation())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    const el = dialog.current!
    if (project) {
      if (!el.open) el.showModal()
      el.scrollTop = 0
    } else if (el.open) el.close()
  }, [project])

  function close() {
    if (fromLocation()) {
      history.replaceState(history.state, '', '#projects')
      document.getElementById('projects')?.scrollIntoView({block: 'nearest'})
    }
    setProject(undefined)
  }

  return (
    <dialog ref={dialog} className="case-study" aria-labelledby="project-title" onClose={close}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
      {project && (
        <div className="project-detail">
          <div className="section-heading">
            <span className="eyebrow">{project.category}</span>
            <button className="icon-button" aria-label="Close details" onClick={() => dialog.current?.close()}><X /></button>
          </div>
          <ProjectDetail key={project.id} project={project} />
        </div>
      )}
    </dialog>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={'project project-' + project.id} aria-label={project.name}>
      <ProjectDemo id={project.id} />
      <div className="project-copy">
        <div className="project-kind">{project.id === 'dev' ? 'Featured  /  ' : ''}{project.category}</div>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="tags">{project.tags.slice(0, 4).map(tag => <li key={tag}>{tag}</li>)}</ul>
        <div className="project-links">
          <a href={projectHash(project)} aria-haspopup="dialog" aria-label={'View details for ' + project.name}>
            View details <ArrowRight size={16} />
          </a>
          <a href={projectUrl(project)} target="_blank" rel="noreferrer"
            aria-label={'site' in project ? 'Visit ' + project.name : project.name + ' source on GitHub'}>
            {'site' in project ? <>Live site <ArrowUpRight size={17} /></> : <><GithubIcon size={19} /> GitHub</>}
          </a>
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter(p => filter === 'All' || filter === ('site' in p ? 'Live sites' : 'GitHub'))
  return (
    <section className="wrap section" id="projects">
      <div className="section-heading">
        <h2>Selected projects<span className="accent">.</span></h2>
        <div role="group" aria-label="Project filters" className="filters">
          {filters.map(item => (
            <button key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
      </div>
      <div className={filter === 'All' ? 'project-grid featured' : 'project-grid pair'}>
        {visible.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      <ul className="print-only">
        {projects.map(project => (
          <li key={project.id}>
            <a href={projectUrl(project)}><strong>{project.name}</strong></a>
            {' · ' + project.tags.slice(0, 4).join(', ')}
            <p>{project.summary}</p>
          </li>
        ))}
      </ul>
      <CaseStudy />
    </section>
  )
}
