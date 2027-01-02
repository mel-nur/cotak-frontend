export async function getOrders(token) {
  const response = await fetch('/api/orders', {
    headers: { Authorization: 'Bearer ' + token },
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}

export async function createOrder(token, order) {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify(order),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}

export async function updateItemPicked(token, itemId, isPicked) {
  const response = await fetch('/api/orders/items/' + itemId, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify({ isPicked }),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}
