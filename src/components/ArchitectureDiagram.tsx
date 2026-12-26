import { useState } from 'react'
import { AppWindow, ArrowRight, Database, Network, Server, Workflow } from 'lucide-react'

const layers = [
  [AppWindow, 'Client', 'React & TypeScript', 'A candidate selects the bookmark on a job listing. The interface shows a pending state while it sends the job ID and access token.'],
  [Network, 'Gateway', 'Spring Cloud Gateway', 'The gateway checks the access token and routes the request to the service responsible for saved jobs.'],
  [Workflow, 'Discovery', 'Eureka', 'The gateway looks up available service instances in the registry so it can route the request to a healthy instance.'],
  [Server, 'Services', 'Java & Spring Boot', 'The service checks that the job exists and associates the bookmark with the signed-in candidate.'],
  [Database, 'Data', 'MySQL & Hibernate', 'A unique key on the candidate and job IDs prevents duplicate bookmarks. Once the save succeeds, the interface fills in the bookmark icon.'],
] as const

export function ArchitectureDiagram() {
  const [step, setStep] = useState(1)
  const [, , title, detail] = layers[step]
  return (
    <details id="architecture" className="architecture">
      <summary>Example architecture for saving a job <span aria-hidden="true">+</span></summary>
      <div className="steps" role="group" aria-label="Example system architecture">
        {layers.map(([Icon, name], i) => (
          <div key={name}>
            {i > 0 && <ArrowRight aria-hidden="true" size={16} />}
            <button aria-pressed={step === i} onClick={() => setStep(i)}><Icon size={20} />{name}</button>
          </div>
        ))}
      </div>
      <div className="step-info" aria-live="polite">
        <h3>{title}</h3>
        <p>{detail}</p>
      </div>
    </details>
  )
}
