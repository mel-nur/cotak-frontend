import { useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router'
import Navbar from './components/Navbar.jsx'
import CustomerListPage from './pages/CustomerListPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import OrderListPage from './pages/OrderListPage.jsx'
import ProductListPage from './pages/ProductListPage.jsx'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const navigate = useNavigate()

  function handleLogin(newToken) {
    localStorage.setItem('token', newToken)
    setToken(newToken)
    navigate('/')
  }

  function handleLogout() {
    localStorage.removeItem('token')
    setToken(null)
  }

  if (!token) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <>
      <Navbar onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/customers" element={<CustomerListPage token={token} />} />
        <Route path="/products" element={<ProductListPage token={token} />} />
        <Route path="/orders" element={<OrderListPage token={token} />} />
      </Routes>
    </>
  )
}

export default App