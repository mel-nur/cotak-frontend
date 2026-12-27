import { Link } from 'react-router'

function HomePage() {
  return (
    <div className="container mt-4">
      <h1 className="h3 mb-3">Ana Menü</h1>

      <div className="row g-3">
        <div className="col-md-4">
          <Link className="card card-body text-decoration-none" to="/companies">
            <h2 className="h5">Firmalar</h2>
            <p className="mb-0 text-secondary">Müşteri firmaları gör ve yönet</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HomePage