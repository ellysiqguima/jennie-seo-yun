import { useEffect, useState } from 'react'
import '../styles/header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false)

    window.addEventListener('resize', closeMenu)
    return () => window.removeEventListener('resize', closeMenu)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="header-container">
        <a href="#home" className="header-logo" onClick={closeMenu}>
          JENNIE<span>.</span>
        </a>

        <button
          className={`header-menu-button${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`header-nav${menuOpen ? ' is-open' : ''}`}>
          <a href="#home" onClick={closeMenu}>HOME</a>
          <a href="#profile" onClick={closeMenu}>PROFILE</a>
          <a href="#discography" onClick={closeMenu}>DISCOGRAPHY</a>
          <a href="#gallery" onClick={closeMenu}>GALLERY</a>
          <a href="#news" onClick={closeMenu}>NEWS</a>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="header-social"
          >
            INSTAGRAM ↗
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
