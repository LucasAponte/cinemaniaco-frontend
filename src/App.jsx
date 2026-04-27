import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/comunes/Navbar'
import {HomePage} from './pages/HomePage'
import {PeliculasPage} from './pages/PeliculaPage'
import {PeliculaDetallePage} from './pages/PeliculaDetallePage'
import {CinemaniacosPage} from './pages/CinemaniacosPage'
import {CinemaniacoDetallePage} from './pages/CinemaniacoDetallePage'
import './App.css'

function App() {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <main className="flex-1">
                    <Routes>
                        <Route path="/"                          element={<HomePage />} />
                        <Route path="/peliculas"                 element={<PeliculasPage />} />
                        <Route path="/peliculas/:id"             element={<PeliculaDetallePage />} />
                        <Route path="/cinemaniacos"              element={<CinemaniacosPage />} />
                        <Route path="/cinemaniacos/:id"          element={<CinemaniacoDetallePage />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    )
}

export default App