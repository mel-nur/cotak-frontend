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
      setMessage(data.error)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>cotak</h1>
      <input
        placeholder="Kullanıcı adı"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <input
        type="password"
        placeholder="Şifre"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <button type="submit">Giriş yap</button>
      <p>{message}</p>
    </form>
  )
}

export default App