import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import { profile } from '../profile'

export function Contact() {
  const [copyStatus, setCopyStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('Email copied')
    } catch {
      setCopyStatus('Select and copy the email address above.')
    }
  }

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(fields.get('subject') || 'Portfolio enquiry'))
    const body = encodeURIComponent(fields.get('message') + '\n\n' + fields.get('name') + '\n' + fields.get('email'))
    window.location.href = 'mailto:' + profile.email + '?subject=' + subject + '&body=' + body
  }

  return (
    <section id="contact">
      <div className="wrap section split">
        <div>
          <h2>Let’s talk<span className="accent">.</span></h2>
          <p className="bio">I’m open to full-time roles and freelance projects involving Java, Spring Boot and React.</p>
          <div className="contact-row">
            <a href={'mailto:' + profile.email}><Mail size={18} /> {profile.email}</a>
            <button className="icon-button" onClick={copyEmail} aria-label="Copy email address">
              {copyStatus === 'Email copied' ? <Check /> : <Copy />}
            </button>
          </div>
          <div role="status">{copyStatus}</div>
          <div className="contact-row"><a href={'tel:' + profile.phone.replaceAll(' ', '')}><Phone size={18} /> {profile.phone}</a></div>
          <div className="profile-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode ↗</a>
          </div>
        </div>
        <form onSubmit={compose}>
          <label>Name<input autoComplete="name" name="name" required maxLength={100} /></label>
          <label>Email<input type="email" autoComplete="email" name="email" required maxLength={160} /></label>
          <label>Subject (optional)<input name="subject" maxLength={120} /></label>
          <label>Message<textarea name="message" rows={4} required maxLength={1500} /></label>
          <div>
            <button type="submit" className="button primary">Open email draft <ArrowUpRight size={16} /></button>
            <p>Review and send from your email app.</p>
          </div>
        </form>
      </div>
    </section>
  )
}
