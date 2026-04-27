const TMDB_KEY = import.meta.env.VITE_TMDB_API_KEY
const TMDB_BASE = 'https://api.themoviedb.org/3'
const TMDB_IMG  = 'https://image.tmdb.org/t/p/w500'

// Placeholder cuando no hay poster
export const POSTER_PLACEHOLDER = 'https://placehold.co/500x750/1a1a2e/ffffff?text=Sin+poster'

/**
 * Busca una película en TMDB por título y año opcional.
 * Devuelve la URL del poster o el placeholder si no encuentra nada.
 */
export async function obtenerPoster(titulo, anio = null) {
    if (!TMDB_KEY || TMDB_KEY === 'API_KEY_ACA') {
        return POSTER_PLACEHOLDER
    }

    try {
        const query = encodeURIComponent(titulo)
        const yearParam = anio ? `&year=${anio}` : ''
        const url = `${TMDB_BASE}/search/movie?api_key=${TMDB_KEY}&query=${query}${yearParam}&language=en-US`

        const res = await fetch(url)
        if (!res.ok) return POSTER_PLACEHOLDER

        const data = await res.json()
        const pelicula = data.results?.[0]

        if (!pelicula?.poster_path) return POSTER_PLACEHOLDER
        return `${TMDB_IMG}${pelicula.poster_path}`
    } catch {
        return POSTER_PLACEHOLDER
    }
}

/**
 * Construye la URL del poster directamente desde un path de TMDB.
 * Útil si ya tenés el path guardado.
 */
export function buildPosterUrl(posterPath) {
    if (!posterPath) return POSTER_PLACEHOLDER
    return `${TMDB_IMG}${posterPath}`
}