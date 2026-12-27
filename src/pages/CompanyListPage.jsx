import { useEffect, useState } from 'react'
import CompanyForm from '../components/CompanyForm.jsx'
import Modal from '../components/Modal.jsx'
import { deleteCompany, getCompanies } from '../services/companyService.js'

function CompanyListPage({ token }) {
  const [companies, setCompanies] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [selectedCompany, setSelectedCompany] = useState(null)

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

  function openForm(company) {
    setSelectedCompany(company)
    setShowForm(true)
  }

  function handleSaved(savedCompany) {
    if (selectedCompany) {
      setCompanies(companies.map((c) => (c.id === savedCompany.id ? savedCompany : c)))
    } else {
      setCompanies([...companies, savedCompany])
    }
    setShowForm(false)
  }

  async function handleDelete(company) {
    if (!window.confirm(company.name + ' silinsin mi?')) {
      return
    }

    try {
      await deleteCompany(token, company.id)
      setCompanies(companies.map((c) => (c.id === company.id ? { ...c, isActive: false } : c)))
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="container pb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h2 mb-0">Firmalar</h1>
        <button className="btn btn-success" onClick={() => openForm(null)}>
          Yeni firma
        </button>
      </div>

      {showForm && (
        <Modal title={selectedCompany ? 'Firmayı düzenle' : 'Yeni firma'} onClose={() => setShowForm(false)}>
          <CompanyForm token={token} company={selectedCompany} onSaved={handleSaved} />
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
              <th aria-label="İşlemler"></th>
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
                <td className="text-end text-nowrap">
                  <button
                    className="btn btn-outline-secondary btn-sm me-2"
                    onClick={() => openForm(company)}
                  >
                    Düzenle
                  </button>
                  {company.isActive && (
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(company)}
                    >
                      Sil
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && !message && companies.length === 0 && (
          <p className="text-secondary text-center m-0 p-4">
            Henüz firma yok. "Yeni firma" ile ilk firmanı ekle.
          </p>
        )}
      </div>
    </main>
  )
}

export default CompanyListPage
