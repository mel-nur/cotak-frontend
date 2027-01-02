import { useEffect, useState } from 'react'
import CustomerForm from '../components/CustomerForm.jsx'
import Modal from '../components/Modal.jsx'
import { deleteCustomer, getCustomers } from '../services/customerService.js'

function CustomerListPage({ token }) {
  const [customers, setCustomers] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  useEffect(() => {
    async function loadCustomers() {
      try {
        const data = await getCustomers(token)
        setCustomers(data)
      } catch (error) {
        setMessage(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadCustomers()
  }, [token])

  function openForm(customer) {
    setSelectedCustomer(customer)
    setShowForm(true)
  }

  function handleSaved(savedCustomer) {
    if (selectedCustomer) {
      setCustomers(customers.map((c) => (c.id === savedCustomer.id ? savedCustomer : c)))
    } else {
      setCustomers([...customers, savedCustomer])
    }
    setShowForm(false)
  }

  async function handleDelete(customer) {
    if (!window.confirm(customer.name + ' silinsin mi?')) {
      return
    }

    try {
      await deleteCustomer(token, customer.id)
      setCustomers(customers.map((c) => (c.id === customer.id ? { ...c, isActive: false } : c)))
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="container pb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h2 mb-0">Müşteriler</h1>
        <button className="btn btn-success" onClick={() => openForm(null)}>
          Yeni müşteri
        </button>
      </div>

      {showForm && (
        <Modal title={selectedCustomer ? 'Müşteriyi düzenle' : 'Yeni müşteri'} onClose={() => setShowForm(false)}>
          <CustomerForm token={token} customer={selectedCustomer} onSaved={handleSaved} />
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
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td className="fw-semibold">{customer.name}</td>
                <td className="text-nowrap">{customer.phone}</td>
                <td>{customer.address}</td>
                <td>
                  <span className={customer.isActive ? 'rozet' : 'rozet rozet-pasif'}>
                    {customer.isActive ? 'Aktif' : 'Pasif'}
                  </span>
                </td>
                <td className="text-end text-nowrap">
                  <button
                    className="btn btn-outline-secondary btn-sm me-2"
                    onClick={() => openForm(customer)}
                  >
                    Düzenle
                  </button>
                  {customer.isActive && (
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(customer)}
                    >
                      Sil
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && !message && customers.length === 0 && (
          <p className="text-secondary text-center m-0 p-4">
            Henüz müşteri yok. "Yeni müşteri" ile ilk müşterini ekle.
          </p>
        )}
      </div>
    </main>
  )
}

export default CustomerListPage
