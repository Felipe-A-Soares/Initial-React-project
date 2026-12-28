import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  timeout: 10000
})

export async function getUsers() {
  const response = await api.get('/users')
  return response.data
}

export async function createUser(userData) {
  const response = await api.post('/users', userData)
  return response.data
}

export async function updateUser(id, userData) {
  const response = await api.patch(`/users/${id}`, userData)
  return response.data
}

export async function deactivateUser(id) {
  await api.patch(`/users/${id}`, { active: false })
}

export async function deleteUser(id) {
  await api.delete(`/users/${id}`)
}

export default api;