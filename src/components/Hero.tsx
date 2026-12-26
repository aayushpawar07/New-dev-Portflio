import { ArrowDown, ArrowUpRight, CodeXml, Mail, MapPin } from 'lucide-react'
import java from 'devicon/icons/java/java-plain.svg'
import spring from 'devicon/icons/spring/spring-original.svg'
import react from 'devicon/icons/react/react-original.svg'
import typescript from 'devicon/icons/typescript/typescript-plain.svg'
import mysql from 'devicon/icons/mysql/mysql-original.svg'
import docker from 'devicon/icons/docker/docker-plain.svg'
import aws from 'devicon/icons/amazonwebservices/amazonwebservices-plain.svg'
import git from 'devicon/icons/git/git-plain.svg'
import github from 'devicon/icons/github/github-original.svg'
import linkedin from 'devicon/icons/linkedin/linkedin-plain.svg'
import { profile } from '../profile'
import { ParticleKnot } from './ParticleKnot'

const tools = [
  ['Java', java], ['Spring Boot', spring], ['React', react], ['TypeScript', typescript],
  ['MySQL', mysql], ['Docker', docker], ['AWS', aws], ['Git', git],
]

function Logo({ src }: { src: string }) {
  return <span aria-hidden="true" className="logo" style={{ maskImage: 'url("' + src + '")' }} />
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="intro">
      <div className="wrap hero">
        <div className="intro">
          <div className="available"><span />Available for work</div>
          <h1 id="intro">Aayush <span>Paradkar.</span></h1>
          <p className="role"><CodeXml className="accent" /> Java Full Stack Developer</p>
          <p className="print-only">Bhopal, India · {profile.email} · {profile.phone}</p>
          <p className="print-only">
            <a href={profile.github}>github.com/aayushpawar07</a> · <a href={profile.linkedin}>linkedin.com/in/AayushParadkar</a>
          </p>
          <p className="summary">I’m a Software Developer at <strong>{profile.company}</strong>, currently working on <a className="accent" href={profile.currentProject} target="_blank" rel="noreferrer">OneClickDoc</a>.</p>
          <div className="actions">
            <a href="#projects" className="button primary">View projects <ArrowDown size={18} /></a>
            <a href={profile.resume} className="button" target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={18} /></a>
          </div>
          <div className="socials">
            <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Logo src={github} /></a>
            <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Logo src={linkedin} /></a>
            <a aria-label="Email Aayush" href={'mailto:' + profile.email}><Mail size={22} /></a>
            <span><MapPin size={16} /> Bhopal, India</span>
          </div>
        </div>
        <ParticleKnot />
      </div>
      <div className="tool-strip">
        <ul className="wrap tools" aria-label="Core technologies">
          {tools.map(([name, src]) => (
            <li key={name} className={name === 'AWS' ? 'aws' : undefined}>
              <Logo src={src} /><span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
