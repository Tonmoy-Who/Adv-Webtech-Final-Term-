import { useEffect, useState } from 'react'
import DashboardHeader from './DashboardHeader.tsx'
import StatBadge from './StatBadge.tsx'
import StudentCard from './StudentCard.tsx'
import SearchBar from './SearchBar.tsx'
import SortControls, { type sortType } from './SortControls.tsx'
import { studentArr, type studentObj } from './data'

interface HomeProps {
    favorites: string[],
    onToggleFavorite: (id: string) => void
}

export default function Home({ favorites, onToggleFavorite }: HomeProps) {
    const [students, setStudents] = useState<studentObj[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [query, setQuery] = useState<string>("")
    const [sort, setSort] = useState<sortType>("default")

    useEffect(() => {
        const timer = setTimeout(() => {
            setStudents(studentArr)
            setLoading(false)
        }, 1500)
        return () => clearTimeout(timer)
    }, [])

    const text = query.toLowerCase()
    const shown = students.filter((s) =>
        s.name.toLowerCase().includes(text) || s.major.toLowerCase().includes(text)
    )
    if (sort === "name") shown.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === "gpa") shown.sort((a, b) => b.gpa - a.gpa)

    useEffect(() => {
        document.title = `Dashboard — ${shown.length} Students`
    }, [shown.length])

    return (
        <div className="dashboard">
            <DashboardHeader title="Student Dashboard" tagline="Grades and courses in one place" favoriteCount={favorites.length}></DashboardHeader>
            <main className="dashboard-main">
                <section id="overview" className="overview-section">
                    <div className="section-heading">
                        <h2>Overview</h2>
                    </div>
                    <div className="stats">
                        <StatBadge label="Students" value={students.length}></StatBadge>
                    </div>
                </section>
                <section id="students" className="students-section">
                    <div className="section-heading student-list-heading">
                        <h2>Students</h2>
                    </div>
                    <SearchBar query={query} onSearch={setQuery}></SearchBar>
                    <SortControls sort={sort} onSort={setSort}></SortControls>
                    {loading ? (<div className="spinner"></div>) : (
                        <div className="grid">
                            {shown.map((s) => (
                                <StudentCard key={s.id} {...s} isFavorite={favorites.includes(s.id)} onToggle={onToggleFavorite}></StudentCard>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    )
}