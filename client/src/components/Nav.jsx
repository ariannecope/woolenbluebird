import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'
import nestImage from '../pages/images/nest.png'
import './Nav.css'

const links = [
  { to: '/', label: 'Home' },
  { to: '/made-whole', label: 'Made Whole' },
  { to: '/makers', label: 'Maker Directory' },
  { to: '/journal', label: 'Journal' },
  { to: '/gather', label: 'Gather' },
  { to: '/about', label: 'About' },
]

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)

  // Closes the mobile menu on an outside click or Escape — a no-op on
  // desktop, where the menu is never "open" to begin with.
  useEffect(() => {
    if (!menuOpen) return

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container site-header__inner">
        <div className="site-header__brand-group">
          <img src={nestImage} alt="" className="site-header__nest" />
          <NavLink to="/" className="site-header__brand">
            Woolen Bluebird
          </NavLink>
        </div>

        <div className="site-header__controls">
          <button
            type="button"
            className="site-header__menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="site-header__menu-icon" aria-hidden="true" />
          </button>
          <ThemeToggle />
        </div>

        <nav
          aria-label="Primary"
          id="primary-nav"
          className={`site-header__nav${menuOpen ? ' is-open' : ''}`}
        >
          <ul className="site-nav">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    isActive ? 'site-nav__link is-active' : 'site-nav__link'
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Nav
