import { Link } from 'react-router'
import kasalar from '../assets/kasalar.svg'

function HomePage() {
  return (
    <main className="container pb-5">
      <img src={kasalar} alt="" className="menu-resim mb-4" />

      <h1 className="h2 mb-1">Ana Menü</h1>
      <p className="text-secondary mb-4">Açmak istediğin bölümü seç.</p>

      <div className="row g-3">
        <div className="col-md-6 col-lg-4">
          <Link className="menu-kart" to="/companies">
            <svg viewBox="0 0 60 60" aria-hidden="true">
              <path d="M8 26h44v28H8z" fill="#fffaf0" />
              <path d="M14 34h14v11H14zM34 34h12v20H34z" fill="#1e6b3f" />
              <path d="M4 8h13v16a6.5 6 0 0 1-13 0zM30 8h13v16a6.5 6 0 0 1-13 0z" fill="#d9432f" />
              <path d="M17 8h13v16a6.5 6 0 0 1-13 0zM43 8h13v16a6.5 6 0 0 1-13 0z" fill="#fffaf0" />
            </svg>
            <span>
              <strong className="d-block fs-4">Firmalar</strong>
              Müşteri firmaları gör ve yönet
            </span>
          </Link>
        </div>

        <div className="col-md-6 col-lg-4">
          <Link className="menu-kart" to="/products">
            <svg viewBox="0 0 60 60" aria-hidden="true">
              <circle cx="17" cy="24" r="11" fill="#d9432f" />
              <circle cx="43" cy="24" r="11" fill="#d9432f" />
              <circle cx="30" cy="20" r="12" fill="#1e6b3f" />
              <path d="M4 30h52v11H4zM4 44h52v11H4z" fill="#fffaf0" />
            </svg>
            <span>
              <strong className="d-block fs-4">Ürünler</strong>
              Sattığın ürünleri gör ve yönet
            </span>
          </Link>
        </div>

        <div className="col-md-6 col-lg-4">
          <Link className="menu-kart" to="/orders">
            <svg viewBox="0 0 60 60" aria-hidden="true">
              <path d="M12 4h36v52l-6-5-6 5-6-5-6 5-6-5-6 5z" fill="#fffaf0" />
              <path d="M19 14h22v5H19z" fill="#d9432f" />
              <path d="M19 25h22v4H19zM19 34h15v4H19z" fill="#1e6b3f" />
            </svg>
            <span>
              <strong className="d-block fs-4">Siparişler</strong>
              Gelen siparişleri gör ve yeni sipariş gir
            </span>
          </Link>
        </div>
      </div>
    </main>
  )
}

export default HomePage
