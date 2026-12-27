import { useEffect, useState } from 'react'
import ProductForm from '../components/ProductForm.jsx'
import Modal from '../components/Modal.jsx'
import { deleteProduct, getProducts } from '../services/productService.js'

function ProductListPage({ token }) {
  const [products, setProducts] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts(token)
        setProducts(data)
      } catch (error) {
        setMessage(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [token])

  function openForm(product) {
    setSelectedProduct(product)
    setShowForm(true)
  }

  function handleSaved(savedProduct) {
    if (selectedProduct) {
      setProducts(products.map((p) => (p.id === savedProduct.id ? savedProduct : p)))
    } else {
      setProducts([...products, savedProduct])
    }
    setShowForm(false)
  }

  async function handleDelete(product) {
    if (!window.confirm(product.name + ' silinsin mi?')) {
      return
    }

    try {
      await deleteProduct(token, product.id)
      setProducts(products.map((p) => (p.id === product.id ? { ...p, isActive: false } : p)))
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="container pb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h2 mb-0">Ürünler</h1>
        <button className="btn btn-success" onClick={() => openForm(null)}>
          Yeni ürün
        </button>
      </div>

      {showForm && (
        <Modal title={selectedProduct ? 'Ürünü düzenle' : 'Yeni ürün'} onClose={() => setShowForm(false)}>
          <ProductForm token={token} product={selectedProduct} onSaved={handleSaved} />
        </Modal>
      )}

      {message && <div className="alert alert-danger">{message}</div>}

      <div className="liste table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Ad</th>
              <th>Birim</th>
              <th>Durum</th>
              <th aria-label="İşlemler"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td className="fw-semibold">{product.name}</td>
                <td>{product.unitDescription}</td>
                <td>
                  <span className={product.isActive ? 'rozet' : 'rozet rozet-pasif'}>
                    {product.isActive ? 'Aktif' : 'Pasif'}
                  </span>
                </td>
                <td className="text-end text-nowrap">
                  <button
                    className="btn btn-outline-secondary btn-sm me-2"
                    onClick={() => openForm(product)}
                  >
                    Düzenle
                  </button>
                  {product.isActive && (
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(product)}
                    >
                      Sil
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && !message && products.length === 0 && (
          <p className="text-secondary text-center m-0 p-4">
            Henüz ürün yok. "Yeni ürün" ile ilk ürününü ekle.
          </p>
        )}
      </div>
    </main>
  )
}

export default ProductListPage
