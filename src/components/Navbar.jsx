import { NavLink } from 'react-router'

function Navbar({ onLogout }) {
  return (
    <nav className="navbar navbar-expand bg-success" data-bs-theme="dark">
      <div className="container">
        <span className="navbar-brand">cotak</span>

        <div className="navbar-nav me-auto">
          <NavLink className="nav-link" to="/" end>
            Ana Menü
          </NavLink>
          <NavLink className="nav-link" to="/companies">
            Firmalar
          </NavLink>
        </div>

        <button className="btn btn-outline-light btn-sm" onClick={onLogout}>
          Çıkış yap
        </button>
      </div>
    </nav>
  )
}

export default Navbar