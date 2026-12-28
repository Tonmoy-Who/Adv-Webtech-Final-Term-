import DashboardHeader from './DashboardHeader.tsx'
import StatBadge from './StatBadge.tsx'
import StudentCard from './StudentCard.tsx'
import SearchBar from './SearchBar.tsx'
export type studentObj = {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    credits: number,
    major: string,
    courses: { courseName: string, color: string }[]
}

const programming = { courseName: "C Programming", color: "#2878a0" }
const dataStructures = { courseName: "Data Structures", color: "#7651a3" }
const digitalElectronics = { courseName: "Digital Electronics", color: "#b56b22" }
const marketing = { courseName: "Principles of Marketing", color: "#35834a" }
const webDevelopment = { courseName: "Web Development", color: "#bd5261" }
const accounting = { courseName: "Financial Accounting", color: "#527a91" }
const networking = { courseName: "Computer Networks", color: "#327b79" }
const circuitAnalysis = { courseName: "Circuit Analysis", color: "#a45637" }
const businessCommunication = { courseName: "Business Communication", color: "#6d718f" }
const softwareTesting = { courseName: "Software Testing", color: "#966b32" }

const studentArr: studentObj[] = [
    { name: "Arafat Hossain", id: "23-51259-1", avatar: "https://api.dicebear.com/11.x/personas/svg?seed=Arafat&skinColor=ae5d29&hairColor=2c1b18&hairVariant=shortCombover&clothingColor=20395a&backgroundColor=eaf2f8&eyesVariant=open&mouthVariant=smile", gpa: 3.85, credits: 78, major: "CSE", courses: [programming, dataStructures] },
    { name: "Nusrat Jahan", id: "23-515452-1", avatar: "https://api.dicebear.com/11.x/personas/svg?seed=Nusrat&skinColor=d08b5b&hairColor=2c1b18&hairVariant=long&clothingColor=315f8d&backgroundColor=eaf2f8&eyesVariant=open&mouthVariant=smile", gpa: 3.5, credits: 84, major: "EEE", courses: [programming, digitalElectronics] },
    { name: "Tanvir Ahmed", id: "23-51003-1", avatar: "https://api.dicebear.com/11.x/personas/svg?seed=Tanvir&skinColor=614335&hairColor=2c1b18&hairVariant=fade&clothingColor=20395a&backgroundColor=eaf2f8&eyesVariant=open&mouthVariant=smile", gpa: 3.9, credits: 81, major: "BBA", courses: [marketing, accounting] },
    { name: "Sadia Akter", id: "23-51004-1", avatar: "https://api.dicebear.com/11.x/personas/svg?seed=Sadia&skinColor=ae5d29&hairColor=2c1b18&hairVariant=bobCut&clothingColor=315f8d&backgroundColor=eaf2f8&eyesVariant=open&mouthVariant=smile", gpa: 3.2, credits: 72, major: "SWE", courses: [webDevelopment, dataStructures] },
    { name: "Imran Hossain", id: "23-51005-1", avatar: "https://api.dicebear.com/11.x/personas/svg?seed=Imran&skinColor=d08b5b&hairColor=2c1b18&hairVariant=curlyHighTop&clothingColor=20395a&backgroundColor=eaf2f8&eyesVariant=open&mouthVariant=smile", gpa: 3.65, credits: 75, major: "CSE", courses: [programming, networking] },
    { name: "Farzana Islam", id: "23-51006-1", avatar: "https://api.dicebear.com/11.x/personas/svg?seed=Farzana&skinColor=8d5524&hairColor=2c1b18&hairVariant=straightBun&clothingColor=315f8d&backgroundColor=eaf2f8&eyesVariant=open&mouthVariant=smile", gpa: 3.78, credits: 87, major: "EEE", courses: [digitalElectronics, circuitAnalysis] },
    { name: "Mahmudul Hasan", id: "23-51007-1", avatar: "https://api.dicebear.com/11.x/personas/svg?seed=Mahmudul&skinColor=ae5d29&hairColor=2c1b18&hairVariant=shortComboverChops&clothingColor=20395a&backgroundColor=eaf2f8&eyesVariant=open&mouthVariant=smile", gpa: 3.45, credits: 72, major: "BBA", courses: [marketing, businessCommunication] },
    { name: "Riya Sultana", id: "23-51008-1", avatar: "https://api.dicebear.com/11.x/personas/svg?seed=Riya&skinColor=614335&hairColor=2c1b18&hairVariant=long&clothingColor=315f8d&backgroundColor=eaf2f8&eyesVariant=open&mouthVariant=smile", gpa: 3.88, credits: 90, major: "SWE", courses: [webDevelopment, softwareTesting] }
]

export default function Home() {
    return (
        <div className="dashboard">
            <DashboardHeader title="Student Dashboard" tagline="Grades and courses in one place"></DashboardHeader>
            <main className="dashboard-main">
                <section id="overview" className="overview-section">
                    <div className="section-heading">
                        <h2>Overview</h2>
                    </div>
                    <div className="stats">
                        <StatBadge label="Students" value={studentArr.length}></StatBadge>
                    </div>
                </section>
                <section id="students" className="students-section">
                    <div className="section-heading student-list-heading">
                        <h2>Students</h2>
                    </div>
                    <div className="grid">
                        {studentArr.map((s) => (
                            <StudentCard key={s.id} {...s}></StudentCard>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    )
}