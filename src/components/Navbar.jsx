import { NavLink } from 'react-router'
import logo from '../assets/logo.svg'

function Navbar({ role, onLogout }) {
  const isSystemAdmin = role === 'SYSTEM_ADMIN'

  return (
    <header className="mb-4">
      <nav className="ust-bar navbar navbar-expand py-2" data-bs-theme="dark">
        <div className="container flex-wrap">
          <span className="navbar-brand d-flex align-items-center gap-2">
            <img src={logo} alt="" />
            {isSystemAdmin ? 'Sistem Yönetimi' : 'Çotak Manav'}
          </span>

          {isSystemAdmin ? (
            <div className="navbar-nav me-auto">
              <NavLink className="nav-link" to="/" end>
                Firmalar
              </NavLink>
            </div>
          ) : (
            <div className="navbar-nav me-auto">
              <NavLink className="nav-link" to="/" end>
                Ana Menü
              </NavLink>
              <NavLink className="nav-link" to="/customers">
                Müşteriler
              </NavLink>
              <NavLink className="nav-link" to="/products">
                Ürünler
              </NavLink>
              <NavLink className="nav-link" to="/orders">
                Siparişler
              </NavLink>
            </div>
          )}

          <button className="btn btn-outline-light btn-sm" onClick={onLogout}>
            Çıkış yap
          </button>
        </div>
      </nav>
      <div className="tente"></div>
    </header>
  )
}

export default Navbar
