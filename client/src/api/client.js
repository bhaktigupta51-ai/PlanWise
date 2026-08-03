const BASE = '/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    credentials: 'include',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`)
  }
  return data
}

export function getSession() {
  return request('/session')
}

export function login(username, password) {
  return request('/login', { method: 'POST', body: JSON.stringify({ username, password }) })
}

export function logout() {
  return request('/logout', { method: 'POST' })
}

export function getItems() {
  return request('/items')
}

export function createItem(text) {
  return request('/items', { method: 'POST', body: JSON.stringify({ text }) })
}

export function completeItem(id) {
  return request(`/items/${id}/complete`, { method: 'PATCH' })
}

export function deleteItem(id) {
  return request(`/items/${id}`, { method: 'DELETE' })
}

export function getFocus() {
  return request('/focus')
}