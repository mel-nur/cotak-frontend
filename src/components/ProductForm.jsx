import { useState } from 'react'
import { createProduct, updateProduct } from '../services/productService.js'

function ProductForm({ token, product, onSaved }) {
  const [name, setName] = useState(product?.name ?? '')
  const [unit, setUnit] = useState(product?.unit ?? 'KG')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    try {
      const values = { name, unit }
      const savedProduct = product
        ? await updateProduct(token, product.id, values)
        : await createProduct(token, values)
      onSaved(savedProduct)
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label className="form-label" htmlFor="name">
        Ürün adı
      </label>
      <input
        id="name"
        className="form-control mb-3"
        autoFocus
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <label className="form-label" htmlFor="unit">
        Birim
      </label>
      <select
        id="unit"
        className="form-select mb-3"
        value={unit}
        onChange={(event) => setUnit(event.target.value)}
      >
        <option value="KG">Kilogram</option>
        <option value="CRATE">Kasa</option>
        <option value="PIECE">Adet</option>
        <option value="BUNCH">Demet</option>
      </select>

      {message && <div className="alert alert-danger">{message}</div>}

      <button className="btn btn-success w-100" type="submit">
        Kaydet
      </button>
    </form>
  )
}

export default ProductForm
