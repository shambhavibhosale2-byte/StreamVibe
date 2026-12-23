const BASE_URL = 'https://api.tvmaze.com'

async function fetchData(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`)

  if (!response.ok) {
    throw new Error(`Unable to fetch data: ${response.status}`)
  }

  return response.json()
}

// Fetch TV shows
export async function getShows() {
  return fetchData('/shows')
}

// Search TV shows
export async function searchShows(query) {
  const results = await fetchData(
    `/search/shows?q=${encodeURIComponent(query)}`
  )

  return results.map((item) => item.show)
}

// Fetch individual show details
export async function getShowDetails(id) {
  return fetchData(`/shows/${encodeURIComponent(id)}`)
}

// Convert API data into StreamVibe's existing format
export function formatShow(show) {
  return {
    id: show.id,
    title: show.name,
    genre: show.genres?.[0] || 'Other',
    genres: show.genres || [],
    year: show.premiered?.slice(0, 4) || 'Unknown',
    rating: show.rating?.average ?? 'N/A',
    poster: show.image?.original || show.image?.medium || '',
    description: show.summary
      ? show.summary.replace(/<[^>]*>/g, '')
      : 'No description available.',
    language: show.language || 'Unknown',
    status: show.status || 'Unknown',
    officialSite: show.officialSite || null
  }
}