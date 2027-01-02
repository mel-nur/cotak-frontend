import { useState } from 'react'
import { createCompany } from '../services/companyService.js'

function CompanyForm({ token, onSaved }) {
  // Firma
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  // Firmanın ilk kullanıcısı
  const [adminName, setAdminName] = useState('')
  const [adminUsername, setAdminUsername] = useState('')
  const [adminPassword, setAdminPassword] = useState('')

  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setSaving(true)

    try {
      const savedCompany = await createCompany(token, {
        name,
        phone,
        address,
        adminName,
        adminUsername,
        adminPassword,
      })
      onSaved(savedCompany)
    } catch (error) {
      setMessage(error.message)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="h5 mb-3">Firma</h3>

      <label className="form-label" htmlFor="name">
        Firma adı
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

      <h3 className="h5 mb-3 pt-3 border-top">Firmanın giriş hesabı</h3>

      <label className="form-label" htmlFor="adminName">
        Yetkilinin adı
      </label>
      <input
        id="adminName"
        className="form-control mb-3"
        value={adminName}
        onChange={(event) => setAdminName(event.target.value)}
      />

      <label className="form-label" htmlFor="adminUsername">
        Kullanıcı adı
      </label>
      <input
        id="adminUsername"
        className="form-control mb-3"
        autoComplete="off"
        value={adminUsername}
        onChange={(event) => setAdminUsername(event.target.value)}
      />

      <label className="form-label" htmlFor="adminPassword">
        Şifre
      </label>
      <input
        id="adminPassword"
        className="form-control"
        type="password"
        autoComplete="new-password"
        aria-describedby="adminPasswordHelp"
        value={adminPassword}
        onChange={(event) => setAdminPassword(event.target.value)}
      />
      <div id="adminPasswordHelp" className="form-text mb-3">
        En az 8 karakter. Firmaya sen ileteceksin, kaydettikten sonra tekrar görünmez.
      </div>

      {message && <div className="alert alert-danger">{message}</div>}

      <button className="btn btn-success w-100" type="submit" disabled={saving}>
        Kaydet
      </button>
    </form>
  )
}

export default CompanyForm
