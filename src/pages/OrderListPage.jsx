import { useEffect, useState } from 'react'
import Modal from '../components/Modal.jsx'
import OrderCard from '../components/OrderCard.jsx'
import OrderForm from '../components/OrderForm.jsx'
import { getOrders, updateItemPicked } from '../services/orderService.js'

// '2026-12-29' yerine '29 Aralık Salı' yazar
function formatDay(date) {
  return new Date(date).toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
  })
}

// Bugünü ya da sıradaki ilk günü bulur, o da yoksa en son günü verir
function findNearestDay(dates) {
  const today = new Date().toLocaleDateString('sv-SE') // 2026-12-29 biçiminde
  return dates.find((date) => date >= today) ?? dates.at(-1)
}

function OrderListPage({ token }) {
  const [orders, setOrders] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [chosenDate, setChosenDate] = useState(null)

  // Sayfa açılınca siparişleri backend'den getirir
  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getOrders(token)
        setOrders(data)
      } catch (error) {
        setMessage(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadOrders()
  }, [token])

  // Siparişi olan günler: her gün bir kez, eskiden yeniye
  const dates = [...new Set(orders.map((order) => order.deliveryDate))].sort()

  // Düğmeye basılan gün, henüz basılmadıysa en yakın gün
  const selectedDate = chosenDate ?? findNearestDay(dates)

  // Sadece seçilen günün siparişleri
  const dayOrders = orders.filter((order) => order.deliveryDate === selectedDate)

  // Form kaydedince yeni siparişi listeye ekler ve onun gününü açar
  function handleSaved(savedOrder) {
    setOrders((current) => [...current, savedOrder])
    setChosenDate(savedOrder.deliveryDate)
    setShowForm(false)
  }

  // Kutucuğa basılınca backend'e kaydeder, sonra listede sadece o satırı değiştirir
  async function handlePick(item, isPicked) {
    setMessage('')

    try {
      const savedItem = await updateItemPicked(token, item.id, isPicked)
      setOrders((current) =>
        current.map((order) => ({
          ...order,
          items: order.items.map((i) => (i.id === savedItem.id ? savedItem : i)),
        })),
      )
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <main className="container pb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h2 mb-0">Siparişler</h1>
        <button className="btn btn-success" onClick={() => setShowForm(true)}>
          Yeni sipariş
        </button>
      </div>

      {showForm && (
        <Modal title="Yeni sipariş" onClose={() => setShowForm(false)}>
          <OrderForm token={token} onSaved={handleSaved} />
        </Modal>
      )}

      {message && <div className="alert alert-danger">{message}</div>}

      {/* Teslim günleri */}
      <div className="gunler">
        {dates.map((date) => (
          <button
            key={date}
            className={date === selectedDate ? 'btn btn-success' : 'btn btn-outline-secondary'}
            aria-pressed={date === selectedDate}
            onClick={() => setChosenDate(date)}
          >
            {formatDay(date)}
          </button>
        ))}
      </div>

      {/* Seçilen günün siparişleri, alt alta */}
      {dayOrders.map((order) => (
        <OrderCard key={order.id} order={order} onPick={handlePick} />
      ))}

      {!loading && !message && orders.length === 0 && (
        <p className="text-secondary text-center p-4">
          Henüz sipariş yok. "Yeni sipariş" ile ilk siparişini gir.
        </p>
      )}
    </main>
  )
}

export default OrderListPage
