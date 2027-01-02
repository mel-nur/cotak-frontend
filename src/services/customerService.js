export async function getCustomers(token) {
    const response = await fetch('/api/customers', {
        headers: {Authorization: 'Bearer ' + token },
  })
  const data = await response.json()

  if(!response.ok)
    throw new Error(Object.values(data).join(', '))
  return data
}

export async function createCustomer(token, customer) {
  const response = await fetch('/api/customers', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify(customer),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}

export async function updateCustomer(token, id, customer) {
  const response = await fetch('/api/customers/' + id, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify(customer),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}

export async function deleteCustomer(token, id) {
  const response = await fetch('/api/customers/' + id, {
    method: 'DELETE',
    headers: { Authorization: 'Bearer ' + token },
  })

  if (!response.ok) {
    const data = await response.json()
    throw new Error(Object.values(data).join(', '))
  }
}
