import { useState } from 'react'
import { createCustomer, updateCustomer } from '../services/customerService.js'

function CustomerForm({ token, customer, onSaved }) {
  const [name, setName] = useState(customer?.name ?? '')
  const [phone, setPhone] = useState(customer?.phone ?? '')
  const [address, setAddress] = useState(customer?.address ?? '')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const values = { name, phone, address }
      const savedCustomer = customer
        ? await updateCustomer(token, customer.id, values)
        : await createCustomer(token, values)
      onSaved(savedCustomer)
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label className="form-label" htmlFor="name">
        Müşteri adı
      </label>
      <input
        id="name"
        className="form-control mb-3"
        autoFocus
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <label className="form-label" htmlFor="phone">
        Telefon
      </label>
      <input
        id="phone"
        className="form-control mb-3"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
      />

      <label className="form-label" htmlFor="address">
        Adres
      </label>
      <input
        id="address"
        className="form-control mb-3"
        value={address}
        onChange={(event) => setAddress(event.target.value)}
      />

      {message && <div className="alert alert-danger">{message}</div>}

      <button className="btn btn-success w-100" type="submit">
        Kaydet
      </button>
    </form>
  )
}

export default CustomerForm
