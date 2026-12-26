import { BriefcaseBusiness, CodeXml, GitBranch, Printer } from 'lucide-react'
import { profile } from '../profile'

const roles = [
  {
    name: 'Software Developer', place: profile.company, label: 'Contract · Present', icon: BriefcaseBusiness,
    description: <>I work on <a className="accent" href={profile.currentProject} target="_blank" rel="noreferrer">OneClickDoc</a>, a web app for converting, organizing and signing PDF documents.</>,
  },
  {
    name: 'Java Full Stack Developer', place: 'Cloud Nexus', label: 'Full-time', icon: CodeXml,
    description: 'I built admin dashboards in React and TypeScript and designed REST APIs in Spring Boot. I also tuned MySQL queries, packaged services with Docker and deployed them on AWS EC2.',
  },
  {
    name: 'Open Source Contributor', place: 'GitHub Community', label: 'Ongoing', icon: GitBranch,
    description: 'I contribute backend utilities and reusable React components, review changes with other developers and resolve dependency issues.',
  },
  {
    name: 'Independent Developer', place: 'Personal and academic projects', label: 'Project work', icon: CodeXml,
    description: 'I built and hosted AssessHub and a student job portal on AWS EC2. For a food delivery project, I worked on order tracking with React, Node.js and MongoDB.',
  },
]

export function Experience() {
  return (
    <section className="wrap section split" id="experience">
      <div>
        <h2>Experience<span className="accent">.</span></h2>
        <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">View résumé ↗</a>
        <button className="print-link" onClick={() => window.print()}><Printer size={16} /> Print profile</button>
      </div>
      <div className="roles">
        {roles.map(({name, place, label, description, icon: Icon}) => (
          <article key={name}>
            <div className="role-icon"><Icon size={21} /></div>
            <div>
              <div className="job-line"><h3>{name}</h3><span>{label}</span></div>
              <strong>{place}</strong>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
