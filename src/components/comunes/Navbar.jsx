import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

//Ver de factorizar todo para que quede menos acá


// Ícono simple de cine (🎬 en SVG para no depender de librerías)
function CineIcon() {
    return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="32" height="32" rx="8" fill="#2563eb"/>
            <rect x="6" y="10" width="20" height="12" rx="2" fill="white"/>
            <rect x="6" y="10" width="4" height="3" fill="#2563eb"/>
            <rect x="14" y="10" width="4" height="3" fill="#2563eb"/>
            <rect x="22" y="10" width="4" height="3" fill="#2563eb"/>
            <rect x="6" y="19" width="4" height="3" fill="#2563eb"/>
            <rect x="14" y="19" width="4" height="3" fill="#2563eb"/>
            <rect x="22" y="19" width="4" height="3" fill="#2563eb"/>
        </svg>
    )
}

export default function Navbar() {
    const [busqueda, setBusqueda] = useState('')
    const [menuAbierto, setMenuAbierto] = useState(false)
    const menuRef = useRef(null)
    const navigate = useNavigate()

    // Cerrar menú si se hace click afuera
    useEffect(() => {
        function handleClickOutside(e) {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuAbierto(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    function handleBuscar(e) {
        e.preventDefault()
        if (busqueda.trim()) {
            navigate(`/peliculas?buscar=${encodeURIComponent(busqueda.trim())}`)
            setBusqueda('')
        }
    }

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">

                {/* Buscador — izquierda */}
                <form onSubmit={handleBuscar} className="flex-1 max-w-xl">
                    <div className="relative">
                        <svg
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"
                            fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>
                        <input
                            type="text"
                            value={busqueda}
                            onChange={e => setBusqueda(e.target.value)}
                            placeholder="Buscar películas..."
                            className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50
                         text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white
                         transition-all"
                        />
                    </div>
                </form>

                {/* Logo — centro */}
                <Link to="/" className="flex items-center gap-2 font-bold text-gray-900 text-lg tracking-tight">
                    <CineIcon />
                    <span>Cinemaniaco</span>
                </Link>

                {/* Menú Perfil — derecha */}
                <div className="flex-1 flex justify-end" ref={menuRef}>
                    <button
                        onClick={() => setMenuAbierto(!menuAbierto)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100
                       text-sm font-medium text-gray-700 transition-colors"
                    >
                        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
                            P
                        </div>
                        <span>Perfil</span>
                        <svg className={`w-4 h-4 transition-transform ${menuAbierto ? 'rotate-180' : ''}`}
                             fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>

                    {/* Dropdown */}
                    {menuAbierto && (
                        <div className="absolute top-16 right-4 w-52 bg-white rounded-xl shadow-lg border border-gray-100
                            py-1 z-50 animate-in fade-in slide-in-from-top-2">
                            <Link
                                to="/cinemaniacos"
                                onClick={() => setMenuAbierto(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                Ver mi perfil
                            </Link>

                            <Link
                                to="/cinemaniacos"
                                onClick={() => setMenuAbierto(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                                Mis puntuaciones
                            </Link>

                            <Link
                                to="/cinemaniacos"
                                onClick={() => setMenuAbierto(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                                Mis comentarios
                            </Link>

                            <div className="border-t border-gray-100 my-1" />

                            <Link
                                to="/cinemaniacos"
                                onClick={() => setMenuAbierto(false)}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Configuración
                            </Link>
                        </div>
                    )}
                </div>

            </div>
        </nav>
    )
}