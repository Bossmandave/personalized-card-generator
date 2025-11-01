import axios from 'axios'

const API_BASE = 'https://api.unsplash.com'
const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_KEY

if (!ACCESS_KEY) {
  console.warn('VITE_UNSPLASH_KEY not set — set it in .env file')
}

// Use Authorization header per Unsplash recommendation
const client = axios.create({
  baseURL: API_BASE,
  headers: {
    Authorization: `Client-ID ${ACCESS_KEY}`,
  },
})

export async function fetchRandomPhotos(count = 4) {
  const resp = await client.get('/photos/random', { params: { count } })
  return resp.data
}

export async function searchPhotos(query, page = 1, per_page = 12) {
  const resp = await client.get('/search/photos', {
    params: { query, page, per_page: per_page },
  })
  // returns { results, total, total_pages }
  return resp.data
}
