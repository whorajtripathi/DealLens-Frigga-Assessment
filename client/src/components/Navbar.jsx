import { Link, NavLink, useLocation } from 'react-router-dom'
import { ScanSearch, Search, History } from 'lucide-react'
import './Navbar.css'

function Navbar() {
  const { pathname } = useLocation()

  const isSearchSection =
    pathname === '/' ||
    pathname.startsWith('/results/') ||
    pathname.startsWith('/compare/')

  return (
    <header className="navbar">
      <div className="nav-content">

        <Link to="/" className="nav-logo" aria-label="DealLens home">
          <span className="nav-logo-icon">
            <ScanSearch size={23} strokeWidth={2} />
          </span>

          <span className="nav-brand">
            Deal<span>Lens</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">

          <NavLink
            to="/"
            end
            className={`nav-link ${isSearchSection ? 'active' : ''}`}
          >
            <Search size={18} />
            <span>Discover</span>
          </NavLink>

          <NavLink
            to="/history"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <History size={18} />
            <span>History</span>
          </NavLink>

        </nav>

      </div>
    </header>
  )
}

export default Navbar