
import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://name-kart-notes-app-backend.vercel.app'
export const api = axios.create({ baseURL })

export async function listNotes() {
  const { data } = await api.get('/api/notes')
  return data
}
export async function getNote(id) {
  const { data } = await api.get(`/api/notes/${id}`)
  return data
}
export async function createNote(body) {
  const { data } = await api.post('/api/notes', body)
  return data
}
export async function updateNote(id, body) {
  const { data } = await api.put(`/api/notes/${id}`, body)
  return data
}
export async function deleteNote(id) {
  await api.delete(`/api/notes/${id}`)
}
export async function toggleShare(id, makePublic) {
  const { data } = await api.post(`/api/notes/${id}/share`, null, { params: { makePublic } })
  return data
}
export async function fetchShared(shareId) {
  const { data } = await api.get(`/p/${shareId}`)
  return data
}
