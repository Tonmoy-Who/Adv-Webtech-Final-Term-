import './App.css'
import { useState } from 'react'
import Home from './Home.tsx'

function App() {
    const [favorites, setFavorites] = useState<string[]>([])

    function toggleFavorite(id: string) {
        setFavorites((prev) =>
            prev.includes(id)
                ? prev.filter((favoriteId) => favoriteId !== id)
                : [...prev, id]
        )
    }

    return (
        <>
            <Home favorites={favorites} onToggleFavorite={toggleFavorite}></Home>
        </>
    )
}

export default App