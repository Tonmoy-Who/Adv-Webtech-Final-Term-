import { useContext } from 'react'
import { ThemeContext } from './ThemeContext.tsx'
import { StudentContext } from './StudentContext.tsx'

interface HeaderProps {
    title: string,
    tagline: string
}

export default function DashboardHeader({ title, tagline }: HeaderProps) {
    const { theme, toggleTheme } = useContext(ThemeContext)
    const { favorites } = useContext(StudentContext)

    return (
        <header className="header">
            <div className="header-content">
                <h1>{title}</h1>
                <p className="header-tagline">{tagline}</p>
            </div>
            <nav aria-label="Main navigation">
                <a href="#overview">Overview</a>
                <a href="#students">Students</a>
                <span>★ Favorites: {favorites.length}</span>
                <button onClick={toggleTheme}>{theme === "light" ? "Dark Mode" : "Light Mode"}</button>
            </nav>
        </header>
    )
}