interface HeaderProps {
    title: string,
    tagline: string
}

export default function DashboardHeader({ title, tagline }: HeaderProps) {
    return (
        <header className="header">
            <div>
                <h1>{title}</h1>
                <p>{tagline}</p>
            </div>
            <nav>
                <a href="#overview">Overview</a>
                <a href="#students">Students</a>
            </nav>
        </header>
    )
}