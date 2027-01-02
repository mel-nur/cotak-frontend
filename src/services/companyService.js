export async function getCompanies(token) {
  const response = await fetch('/api/companies', {
    headers: { Authorization: 'Bearer ' + token },
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(Object.values(data).join(', '))
  }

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
