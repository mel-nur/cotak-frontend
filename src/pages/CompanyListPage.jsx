import { useEffect, useState } from 'react'
import CompanyForm from '../components/CompanyForm.jsx'
import Modal from '../components/Modal.jsx'
import { getCompanies } from '../services/companyService.js'

// Yalnızca sistem yöneticisi görür
function CompanyListPage({ token }) {
  const [companies, setCompanies] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    async function loadCompanies() {
      try {
        const data = await getCompanies(token)
        setCompanies(data)
      } catch (error) {
        setMessage(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadCompanies()
  }, [token])

  function handleSaved(savedCompany) {
    setCompanies([...companies, savedCompany])
    setShowForm(false)
  }

  return (
    <main className="container pb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h2 mb-0">Firmalar</h1>
        <button className="btn btn-success" onClick={() => setShowForm(true)}>
          Yeni firma
        </button>
      </div>

      {showForm && (
        <Modal title="Yeni firma" onClose={() => setShowForm(false)}>
          <CompanyForm token={token} onSaved={handleSaved} />
        </Modal>
      )}

      {message && <div className="alert alert-danger">{message}</div>}

      <div className="liste table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Ad</th>
              <th>Telefon</th>
              <th>Adres</th>
              <th>Durum</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((company) => (
              <tr key={company.id}>
                <td className="fw-semibold">{company.name}</td>
                <td className="text-nowrap">{company.phone}</td>
                <td>{company.address}</td>
                <td>
                  <span className={company.isActive ? 'rozet' : 'rozet rozet-pasif'}>
                    {company.isActive ? 'Aktif' : 'Pasif'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && !message && companies.length === 0 && (
          <p className="text-secondary text-center m-0 p-4">
            Henüz firma yok. "Yeni firma" ile ilk firmayı ekle.
          </p>
        )}
      </div>
    </main>
  )
}

export default CompanyListPage
