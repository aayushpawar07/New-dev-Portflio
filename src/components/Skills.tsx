import { Cloud, Database, Layout, Server } from 'lucide-react'
import { ArchitectureDiagram } from './ArchitectureDiagram'

const groups = [
  [Server, 'Backend', 'Java, Spring Boot, REST APIs, microservices, Spring Security, JWT, Maven'],
  [Layout, 'Frontend', 'React, TypeScript, JavaScript, HTML5, CSS3'],
  [Database, 'Data', 'MySQL, PostgreSQL, MongoDB, JPA, Hibernate, SQL query tuning'],
  [Cloud, 'Cloud & tools', 'AWS EC2, Docker, Nginx, Git, GitHub'],
] as const

export function Skills() {
  return (
    <section className="wrap section" id="skills">
      <h2>Technical skills<span className="accent">.</span></h2>
      <div className="skills">
        {groups.map(([Icon, title, skills]) => (
          <article key={title}>
            <Icon className="accent" size={26} />
            <h3>{title}</h3>
            <p>{skills}</p>
          </article>
        ))}
      </div>
      <ArchitectureDiagram />
    </section>
  )
}