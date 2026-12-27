
import { Link, NavLink } from 'react-router-dom'
import ucpiFlag from '../assets/ucpi-flag.webp'

function Navbar({ language, setLanguage }) {
  const navItems = {
    en: [
      ['Home', '/'],
      ['Biography', '/biography'],
      ['Leadership', '/leadership'],
      ['Activities', '/activities'],
      ['Media', '/media'],
      ['Gallery', '/gallery'],
      ['Contact', '/contact']
    ],
    ta: [
      ['முகப்பு', '/'],
      ['வாழ்க்கை வரலாறு', '/biography'],
      ['தலைமைத்துவம்', '/leadership'],
      ['செயல்பாடுகள்', '/activities'],
      ['ஊடகம்', '/media'],
      ['புகைப்படத் தொகுப்பு', '/gallery'],
      ['தொடர்பு', '/contact']
    ]
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <img
          src={ucpiFlag}
          alt="UCPI flag"
          className="brand-flag"
        />

        <div className="brand-name">
          <strong>DR. MARXIST SATHYA</strong>
          <small>UNITED COMMUNIST PARTY OF INDIA</small>
        </div>
      </Link>

      <nav className="nav-links">
        {navItems[language].map(([label, path]) => (
          <NavLink
            to={path}
            key={path}
            end={path === '/'}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        className="language-toggle"
        onClick={() =>
          setLanguage(language === 'en' ? 'ta' : 'en')
        }
      >
        {language === 'en' ? 'தமிழ்' : 'English'}
      </button>
    </header>
  )
}

export default Navbar
