import { useState } from 'react'

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    const data = await response.json()

    if (response.ok) {
      localStorage.setItem('token', data.token)
      setMessage('Hoş geldin ' + data.name)
    } else {
        setMessage(Object.values(data).join(', '))
    }
  }

  return (
    <div className="container mt-5">
      <div className="card mx-auto" style={{ maxWidth: 400 }}>
        <div className="card-body">
          <h1 className="h3 text-center mb-4">cotak</h1>

          <form onSubmit={handleSubmit}>
            <input
              className="form-control mb-3"
              placeholder="Kullanıcı adı"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
            <input
              className="form-control mb-3"
              type="password"
              placeholder="Şifre"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button className="btn btn-success w-100" type="submit">
              Giriş yap
            </button>
          </form>

          {message && <div className="alert alert-info mt-3 mb-0">{message}</div>}
        </div>
      </div>
    </div>
  )
}

export default App