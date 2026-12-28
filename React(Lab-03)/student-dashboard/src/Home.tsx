import { useContext, useEffect } from 'react'
import DashboardHeader from './DashboardHeader.tsx'
import StatBadge from './StatBadge.tsx'
import StudentCard from './StudentCard.tsx'
import SearchBar from './SearchBar.tsx'
import SortControls from './SortControls.tsx'
import AddStudentForm from './AddStudentForm.tsx'
import { StudentContext } from './StudentContext.tsx'

export default function Home() {
    const { students, loading, query, sort } = useContext(StudentContext)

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
            <DashboardHeader title="Student Dashboard" tagline="Grades and courses in one place"></DashboardHeader>
            <main className="dashboard-main">
                <section id="overview" className="overview-section">
                    <div className="section-heading">
                        <h2>Overview</h2>
                    </div>
                    <div className="stats">
                        <StatBadge label="Students" value={students.length}></StatBadge>
                    </div>
                </section>
                <AddStudentForm></AddStudentForm>
                <section id="students" className="students-section">
                    <div className="section-heading student-list-heading">
                        <h2>Students</h2>
                    </div>
                    <SearchBar></SearchBar>
                    <SortControls></SortControls>
                    {loading ? (<div className="spinner"></div>) : (
                        <div className="grid">
                            {shown.map((s) => (<StudentCard key={s.id} {...s}></StudentCard>))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    )
}