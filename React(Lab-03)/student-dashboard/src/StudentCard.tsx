import { useContext } from 'react'
import type { studentObj } from './data.tsx'
import { StudentContext } from './StudentContext.tsx'
import CourseTag from './CourseTag.tsx'
import StatBadge from './StatBadge.tsx'

export default function StudentCard({ name, id, avatar, gpa, credits, major, courses }: studentObj) {
    const { favorites, toggleFavorite, removeStudent } = useContext(StudentContext)
    const fav = favorites.includes(id)

    return (
        <div className="student-card">
            <div className="student-identity">
                <img className="avatar" src={avatar} alt={`${name}'s profile`} />
                <div className="student-details">
                    <h3>{name}</h3>
                    <p className="student-id">Student ID: {id}</p>
                </div>
            </div>
            <div className="student-meta">
                <span>Major</span>
                <strong>{major}</strong>
            </div>
            <div className="student-stats">
                <StatBadge label="GPA" value={gpa.toFixed(2)}></StatBadge>
                <StatBadge label="Credits" value={credits}></StatBadge>
            </div>
            <div className="tags">
                {courses.map((c, index) => (
                    <CourseTag key={index} courseName={c.courseName} color={c.color}></CourseTag>
                ))}
            </div>
            <div className="card-actions">
                <button className={fav ? "active" : ""} onClick={() => toggleFavorite(id)}>
                    {fav ? "★ Favorited" : "☆ Favorite"}
                </button>
                <button onClick={() => removeStudent(id)}>Remove Student</button>
            </div>
        </div>
    )
}