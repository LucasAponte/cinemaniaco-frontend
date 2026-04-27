const BASE_URL = import.meta.env.VITE_API_URL

// ─── CRUD ───────────────────────────────────────────────────────────────────

export async function listarPeliculas() {
    const res = await fetch(`${BASE_URL}/api/peliculas`)
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function buscarPeliculaPorId(id) {
    const res = await fetch(`${BASE_URL}/api/peliculas/${id}`)
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function crearPelicula(data) {
    const res = await fetch(`${BASE_URL}/api/peliculas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function actualizarPelicula(id, data) {
    const res = await fetch(`${BASE_URL}/api/peliculas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function eliminarPelicula(id) {
    const res = await fetch(`${BASE_URL}/api/peliculas/${id}`, {
        method: 'DELETE',
    })
    if (!res.ok) throw await res.json()
}

// ─── Puntuaciones ────────────────────────────────────────────────────────────

export async function puntuarPelicula(id, cinemaniacoId, puntos) {
    const res = await fetch(`${BASE_URL}/api/peliculas/${id}/puntuaciones`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cinemaniacoId, puntos }),
    })
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function obtenerPromedio(id) {
    const res = await fetch(`${BASE_URL}/api/peliculas/${id}/puntuaciones/promedio`)
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function obtenerPuntuacionDe(peliculaId, cinemaniacoId) {
    const res = await fetch(
        `${BASE_URL}/api/peliculas/${peliculaId}/puntuaciones/cinemaniaco/${cinemaniacoId}`
    )
    if (!res.ok) throw await res.json()
    return res.json()
}

// ─── Comentarios ─────────────────────────────────────────────────────────────

export async function comentarPelicula(id, cinemaniacoId, texto) {
    const res = await fetch(`${BASE_URL}/api/peliculas/${id}/comentarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cinemaniacoId, texto }),
    })
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function responderComentario(peliculaId, comentarioId, cinemaniacoId, texto) {
    const res = await fetch(
        `${BASE_URL}/api/peliculas/${peliculaId}/comentarios/${comentarioId}/respuestas`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cinemaniacoId, texto }),
        }
    )
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function darMeGusta(peliculaId, comentarioId, cinemaniacoId) {
    const res = await fetch(
        `${BASE_URL}/api/peliculas/${peliculaId}/comentarios/${comentarioId}/megusta?cinemaniacoId=${cinemaniacoId}`,
        { method: 'POST' }
    )
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function quitarMeGusta(peliculaId, comentarioId, cinemaniacoId) {
    const res = await fetch(
        `${BASE_URL}/api/peliculas/${peliculaId}/comentarios/${comentarioId}/megusta?cinemaniacoId=${cinemaniacoId}`,
        { method: 'DELETE' }
    )
    if (!res.ok) throw await res.json()
    return res.json()
}

// ─── Resumen IA ───────────────────────────────────────────────────────────────

export async function generarResumenIA(id) {
    const res = await fetch(`${BASE_URL}/api/peliculas/${id}/resumen-ia`, {
        method: 'POST',
    })
    if (!res.ok) throw await res.json()
    return res.text()
}

export async function obtenerResumenIA(id) {
    const res = await fetch(`${BASE_URL}/api/peliculas/${id}/resumen-ia`)
    if (!res.ok) throw await res.json()
    return res.text()
}