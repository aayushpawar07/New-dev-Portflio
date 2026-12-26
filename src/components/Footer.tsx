import { ArrowUp } from 'lucide-react'
import { profile } from '../profile'

export function Footer() {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="#home">Back to top <ArrowUp size={16} /></a>
    </footer>
  )
}