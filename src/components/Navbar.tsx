import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { QuickSearch } from './QuickSearch'

const sections = ['Home', 'Projects', 'Experience', 'Skills', 'About']

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')
  const [light, setLight] = useState(document.documentElement.dataset.theme === 'light')
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const anchors = [...sections, 'Contact'].map(name => document.getElementById(name.toLowerCase()))
    function update() {
      const active = anchors.findLast(section => section && section.getBoundingClientRect().top <= window.innerHeight * 0.35)
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setCurrent(atEnd ? 'contact' : active?.id ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
    }
  }, [open])

  function toggleTheme() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try { localStorage.setItem('theme', theme) } catch { /* Storage may be disabled. */ }
  }

  return (
    <header ref={header} className="masthead">
      <div className="wrap bar">
        <a href="#home" className="brand" aria-label="Aayush Paradkar, home" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" width="42" height="36" alt="" />
          <span>aayush<span className="accent">.dev</span></span>
        </a>
        <button className="icon-button menu-button" aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="nav" ref={menuButton} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? 'expanded' : ''} aria-label="Main">
          {sections.map(name => (
            <a key={name} href={'#' + name.toLowerCase()} onClick={() => setOpen(false)}
              aria-current={current === name.toLowerCase() ? 'location' : undefined}>{name}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
            onClick={toggleTheme}>{light ? <Moon /> : <Sun />}</button>
          <QuickSearch closeMenu={() => setOpen(false)} />
          <a className="button talk" href="#contact" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  )
}
