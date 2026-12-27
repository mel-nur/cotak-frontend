export async function getProducts(token) {
  const response = await fetch('/api/products', {
    headers: { Authorization: 'Bearer ' + token },
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}

export async function createProduct(token, product) {
  const response = await fetch('/api/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify(product),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}

export async function updateProduct(token, id, product) {
  const response = await fetch('/api/products/' + id, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify(product),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}

export async function deleteProduct(token, id) {
  const response = await fetch('/api/products/' + id, {
    method: 'DELETE',
    headers: { Authorization: 'Bearer ' + token },
  })

  if (!response.ok) {
    const data = await response.json()
    throw new Error(Object.values(data).join(', '))
  }
}
