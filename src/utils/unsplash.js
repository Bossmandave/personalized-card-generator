import axios from "axios";

const API_BASE = "https://api.unsplash.com";
const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_KEY;

if (!ACCESS_KEY) {
  console.warn("VITE_UNSPLASH_KEY not set — set it in .env file");
}

// Use Authorization header per Unsplash recommendation
const client = axios.create({
  baseURL: API_BASE,
  headers: {
    Authorization: `Client-ID ${ACCESS_KEY}`,
  },
});

async function handleError(error) {
  if (error.response) {
    console.error(
      "Unsplash API error:",
      error.response.status,
      error.response.data
    );
    if (error.response.status === 403) {
      alert(
        "❌ Unsplash API: Access denied (invalid key or rate limit exceeded)."
      );
    }
  } else {
    console.error("Network or CORS error:", error.message);
  }
  throw error;
}

export async function fetchRandomPhotos(count = 4) {
  try {
    const resp = await client.get("/photos/random", { params: { count } });
    return resp.data;
  } catch (error) {
    await handleError(error);
  }
}

export async function searchPhotos(query, page = 1, per_page = 12) {
  try {
    const resp = await client.get("/search/photos", {
      params: { query, page, per_page: per_page },
    });
    // returns { results, total, total_pages }
    return resp.data;
  } catch (error) {
    await handleError(error);
  }
}
