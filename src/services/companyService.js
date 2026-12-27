export async function getCompanies(token) {
    const response = await fetch('/api/companies', {
        headers: {Authorization: 'Bearer ' + token },
  })
  const data = await response.json()

  if(!response.ok)
    throw new Error(Object.values(data).join(', '))
  return data
}