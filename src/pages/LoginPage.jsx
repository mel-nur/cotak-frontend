import { useState } from 'react'
import logo from '../assets/logo.svg'
import manav from '../assets/manav.svg'
import { login } from '../services/authService.js'

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const data = await login(username, password)
      onLogin(data.token)
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="giris">
      <div className="giris-form">
        <img src={logo} alt="" width="64" height="64" className="mb-3" />
        <h1>Çotak Manav</h1>
        <p className="text-secondary mb-4">Müşteri ve sipariş takibi için giriş yapın.</p>

        <form onSubmit={handleSubmit}>
          <label className="form-label" htmlFor="username">
            Kullanıcı adı
          </label>
          <input
            id="username"
            className="form-control form-control-lg mb-3"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />

          <label className="form-label" htmlFor="password">
            Şifre
          </label>
          <input
            id="password"
            className="form-control form-control-lg mb-4"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          {message && (
            <div className="alert alert-danger" role="alert">
              {message}
            </div>
          )}

          <button className="btn btn-success btn-lg w-100" type="submit">
            Giriş yap
          </button>
        </form>
      </div>

      <img src={manav} alt="" className="giris-resim" />
    </main>
  )
}

export default LoginPage
