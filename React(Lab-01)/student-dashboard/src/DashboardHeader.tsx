interface HeaderProps {
    title: string,
    tagline: string
}

export default function DashboardHeader({ title, tagline }: HeaderProps) {
    return (
        <header className="header">
            <div className="header-content">
                <h1>{title}</h1>
                <p className="header-tagline">{tagline}</p>
            </div>
            <nav aria-label="Main navigation">
                <a href="#overview">Overview</a>
                <a href="#students">Students</a>
            </nav>
        </header>
    )
}