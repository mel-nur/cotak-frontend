import { useEffect, useState } from 'react'
import { getCustomers } from '../services/customerService.js'
import { createOrder } from '../services/orderService.js'
import { getProducts } from '../services/productService.js'

// Formdaki boş bir satır. Müşteriler kasayla sipariş verdiği için birim kasa ile başlar
const emptyItem = { productId: '', quantity: '', unit: 'CRATE' }

function OrderForm({ token, onSaved }) {
  // Seçim kutularını dolduran listeler
  const [customers, setCustomers] = useState([])
  const [products, setProducts] = useState([])

  // Formda doldurulan bilgiler
  const [customerId, setCustomerId] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [items, setItems] = useState([emptyItem])

  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  // Form açılınca aktif müşterileri ve ürünleri getirir
  useEffect(() => {
    async function loadChoices() {
      try {
        const customerData = await getCustomers(token)
        const productData = await getProducts(token)
        setCustomers(customerData.filter((customer) => customer.isActive))
        setProducts(productData.filter((product) => product.isActive))
      } catch (error) {
        setMessage(error.message)
      }
    }

    loadChoices()
  }, [token])

  // Fişin sonuna boş bir satır ekler
  function addItem() {
    setItems([...items, emptyItem])
  }

  // Sırası verilen satırı siler
  function removeItem(index) {
    setItems(items.filter((item, i) => i !== index))
  }

  // Sırası verilen satırın tek bir alanını değiştirir
  function changeItem(index, field, value) {
    setItems(items.map((item, i) => (i === index ? { ...item, [field]: value } : item)))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setSaving(true)

    try {
      const savedOrder = await createOrder(token, { customerId, deliveryDate, items })
      onSaved(savedOrder)
    } catch (error) {
      setMessage(error.message)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label className="form-label" htmlFor="customer">
        Müşteri
      </label>
      <select
        id="customer"
        className="form-select mb-3"
        required
        value={customerId}
        onChange={(event) => setCustomerId(event.target.value)}
      >
        <option value="">Müşteri seç</option>
        {customers.map((customer) => (
          <option key={customer.id} value={customer.id}>
            {customer.name}
          </option>
        ))}
      </select>

      <label className="form-label" htmlFor="deliveryDate">
        Teslim tarihi
      </label>
      <input
        id="deliveryDate"
        type="date"
        className="form-control mb-3"
        required
        value={deliveryDate}
        onChange={(event) => setDeliveryDate(event.target.value)}
      />

      <p className="form-label">Ürünler</p>
      {items.map((item, index) => (
        <div key={index} className="row g-2 mb-3 align-items-center">
          <div className="col-12 col-sm-5">
            <select
              className="form-select"
              aria-label="Ürün"
              required
              value={item.productId}
              onChange={(event) => changeItem(index, 'productId', event.target.value)}
            >
              <option value="">Ürün seç</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          <div className="col-5 col-sm-3">
            <input
              type="number"
              className="form-control"
              aria-label="Miktar"
              placeholder="Miktar"
              min="0.01"
              step="0.01"
              required
              value={item.quantity}
              onChange={(event) => changeItem(index, 'quantity', event.target.value)}
            />
          </div>

          <div className="col-5 col-sm-3">
            <select
              className="form-select"
              aria-label="Birim"
              value={item.unit}
              onChange={(event) => changeItem(index, 'unit', event.target.value)}
            >
              <option value="CRATE">Kasa</option>
              <option value="KG">Kilogram</option>
              <option value="PIECE">Adet</option>
              <option value="BUNCH">Demet</option>
            </select>
          </div>

          <div className="col-2 col-sm-1 text-end">
            {/* Tek satır kaldıysa silme düğmesi görünmez */}
            {items.length > 1 && (
              <button
                type="button"
                className="btn-close"
                aria-label="Satırı sil"
                onClick={() => removeItem(index)}
              ></button>
            )}
          </div>
        </div>
      ))}

      <button type="button" className="btn btn-outline-secondary btn-sm mb-3" onClick={addItem}>
        Ürün ekle
      </button>

      {message && <div className="alert alert-danger">{message}</div>}

      <button className="btn btn-success w-100" type="submit" disabled={saving}>
        Kaydet
      </button>
    </form>
  )
}

export default OrderForm
