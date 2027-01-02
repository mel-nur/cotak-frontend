import { useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router'
import Navbar from './components/Navbar.jsx'
import CompanyListPage from './pages/CompanyListPage.jsx'
import CustomerListPage from './pages/CustomerListPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import OrderListPage from './pages/OrderListPage.jsx'
import ProductListPage from './pages/ProductListPage.jsx'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [role, setRole] = useState(localStorage.getItem('role'))
  const navigate = useNavigate()

  function handleLogin(data) {
    localStorage.setItem('token', data.token)
    localStorage.setItem('role', data.role)
    setToken(data.token)
    setRole(data.role)
    navigate('/')
  }

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    setToken(null)
    setRole(null)
  }

  if (!token || !role) {
    return <LoginPage onLogin={handleLogin} />
  }

  // Sistem yöneticisi: yalnızca firmalar
  if (role === 'SYSTEM_ADMIN') {
    return (
      <>
        <Navbar role={role} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<CompanyListPage token={token} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </>
    )
  }

  // Firma yöneticisi
  return (
    <>
      <Navbar role={role} onLogout={handleLogout} />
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
