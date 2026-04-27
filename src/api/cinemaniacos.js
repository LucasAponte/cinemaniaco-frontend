const BASE_URL = import.meta.env.VITE_API_URL

// ─── CRUD ───────────────────────────────────────────────────────────────────

export async function listarCinemaniacos() {
    const res = await fetch(`${BASE_URL}/api/cinemaniacos`)
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function buscarCinemaniaco(id) {
    const res = await fetch(`${BASE_URL}/api/cinemaniacos/${id}`)
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function buscarCinemaniacoPorApodo(apodo) {
    const res = await fetch(`${BASE_URL}/api/cinemaniacos/buscar?apodo=${encodeURIComponent(apodo)}`)
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function registrarCinemaniaco(data) {
    // data = { apodo, persona: { nombre, apellido, edad, email } }
    const res = await fetch(`${BASE_URL}/api/cinemaniacos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function actualizarApodo(id, nuevoApodo) {
    const res = await fetch(
        `${BASE_URL}/api/cinemaniacos/${id}/apodo?nuevoApodo=${encodeURIComponent(nuevoApodo)}`,
        { method: 'PATCH' }
    )
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function eliminarCinemaniaco(id) {
    const res = await fetch(`${BASE_URL}/api/cinemaniacos/${id}`, {
        method: 'DELETE',
    })
    if (!res.ok) throw await res.json()
}

// ─── Social ──────────────────────────────────────────────────────────────────

export async function seguir(seguidorId, seguidoId) {
    const res = await fetch(
        `${BASE_URL}/api/cinemaniacos/${seguidorId}/seguir/${seguidoId}`,
        { method: 'POST' }
    )
    // El back devuelve 400 con texto plano si ya lo seguía — lo manejamos igual
    if (!res.ok) throw await res.json()
    return res.text()
}

export async function dejarDeSeguir(seguidorId, seguidoId) {
    const res = await fetch(
        `${BASE_URL}/api/cinemaniacos/${seguidorId}/seguir/${seguidoId}`,
        { method: 'DELETE' }
    )
    if (!res.ok) throw await res.json()
    return res.text()
}

export async function obtenerSeguidos(id) {
    const res = await fetch(`${BASE_URL}/api/cinemaniacos/${id}/seguidos`)
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function obtenerSeguidores(id) {
    const res = await fetch(`${BASE_URL}/api/cinemaniacos/${id}/seguidores`)
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function contarSeguidores(id) {
    const res = await fetch(`${BASE_URL}/api/cinemaniacos/${id}/seguidores/cantidad`)
    if (!res.ok) throw await res.json()
    return res.json()
}

export async function amigosEnComun(idA, idB) {
    const res = await fetch(`${BASE_URL}/api/cinemaniacos/${idA}/amigos-en-comun/${idB}`)
    if (!res.ok) throw await res.json()
    return res.json()
}