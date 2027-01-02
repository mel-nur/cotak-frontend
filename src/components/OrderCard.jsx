// Tek bir sipariş: üstte müşteri, altında ürünleri ve kutucukları
function OrderCard({ order, onPick }) {
  // Tik atınca satırların yeri değişmesin diye ürünler alfabetik durur
  const items = [...order.items].sort((a, b) => a.productName.localeCompare(b.productName, 'tr'))
  const pickedCount = items.filter((item) => item.isPicked).length

  return (
    <section className="siparis">
      <div className="siparis-baslik">
        <h2 className="h5 mb-0">{order.customerName}</h2>
        <span className={pickedCount === items.length ? 'rozet' : 'rozet rozet-pasif'}>
          {pickedCount}/{items.length} çekildi
        </span>
      </div>

      {items.map((item) => (
        <label key={item.id} className={item.isPicked ? 'kalem kalem-cekildi' : 'kalem'}>
          <input
            type="checkbox"
            className="form-check-input"
            checked={item.isPicked}
            onChange={(event) => onPick(item, event.target.checked)}
          />
          <span className="kalem-ad">{item.productName}</span>
          <span>
            {item.requestedQuantity.toLocaleString('tr-TR')} {item.requestedUnitDescription}
          </span>
        </label>
      ))}
    </section>
  )
}

export default OrderCard
