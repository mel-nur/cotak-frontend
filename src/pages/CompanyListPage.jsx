import { useEffect, useState } from 'react'
import { getCompanies } from '../services/companyService.js'

function CompanyListPage({ token }) {
  const [companies, setCompanies] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function loadCompanies() {
      try {
        const data = await getCompanies(token)
        setCompanies(data)
      } catch (error) {
        setMessage(error.message)
      }
    }

    loadCompanies()
  }, [token])

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-3">Firmalar</h1>
      </div>

      {message && <div className="alert alert-danger">{message}</div>}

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
              <td>{company.name}</td>
              <td>{company.phone}</td>
              <td>{company.address}</td>
              <td>{company.isActive ? 'Aktif' : 'Pasif'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CompanyListPage
