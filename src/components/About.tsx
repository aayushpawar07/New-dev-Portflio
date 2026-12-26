import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { profile } from '../profile'

const certifications = [
  ['Java (Basic)', 'HackerRank'],
  ['SQL (Advanced)', 'HackerRank'],
  ['Problem Solving', 'HackerRank'],
  ['Spring Boot', 'Udemy'],
  ['React Developer', 'Udemy'],
  ['Docker Essentials', 'IBM'],
]

export function About() {
  return (
    <section className="wrap section split" id="about">
      <div>
        <h2>About me<span className="accent">.</span></h2>
        <p className="bio">I’m Aayush, a developer based in Bhopal, India. I like following a feature all the way from the first click in React to the database query behind it.</p>
        <p className="bio">Outside work, I contribute to open source and practice algorithms on LeetCode.</p>
        <div className="milestones">
          <a href={profile.leetcode} target="_blank" rel="noreferrer">
            <strong>377</strong> LeetCode problems <ArrowUpRight size={15} />
          </a>
          <a href={profile.github + '?tab=repositories'} target="_blank" rel="noreferrer">
            <strong>21+</strong> Public repositories <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="credentials">
        <article id="education">
          <GraduationCap className="accent" size={28} />
          <span className="eyebrow">Education · 2022–2026</span>
          <h3>B.Tech in Computer Science and Engineering</h3>
          <p>Sagar Institute of Science Technology and Research, Bhopal</p>
        </article>
        <details id="achievements">
          <summary>Certifications ({certifications.length}) <span aria-hidden="true">+</span></summary>
          <ul>{certifications.map(([course, issuer]) => <li key={course}>{course}<span>{issuer}</span></li>)}</ul>
        </details>
      </div>
    </section>
  )
}