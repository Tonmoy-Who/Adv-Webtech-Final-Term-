interface HeaderProps {
    title: string,
    tagline: string,
    favoriteCount: number
}

export default function DashboardHeader({ title, tagline, favoriteCount }: HeaderProps) {
    return (
        <header className="header">
            <div className="header-content">
                <h1>{title}</h1>
                <p className="header-tagline">{tagline}</p>
            </div>
            <nav aria-label="Main navigation">
                <a href="#overview">Overview</a>
                <a href="#students">Students</a>
                <span> Favorites: {favoriteCount}</span>
            </nav>
        </header>
    )
}