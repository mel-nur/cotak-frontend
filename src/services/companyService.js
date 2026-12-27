export async function getCompanies(token) {
    const response = await fetch('/api/companies', {
        headers: {Authorization: 'Bearer ' + token },
  })
  const data = await response.json()

  if(!response.ok)
    throw new Error(Object.values(data).join(', '))
  return data
}

export async function createCompany(token, company) {
  const response = await fetch('/api/companies', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify(company),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}

export async function updateCompany(token, id, company) {
  const response = await fetch('/api/companies/' + id, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    body: JSON.stringify(company),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

  return data
}

export async function deleteCompany(token, id) {
  const response = await fetch('/api/companies/' + id, {
    method: 'DELETE',
    headers: { Authorization: 'Bearer ' + token },
  })

  if (!response.ok) {
    const data = await response.json()
    throw new Error(Object.values(data).join(', '))
  }
}
