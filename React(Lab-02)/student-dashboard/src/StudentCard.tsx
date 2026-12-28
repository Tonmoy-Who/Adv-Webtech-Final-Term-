import type { studentObj } from './Home.tsx'
import CourseTag from './CourseTag.tsx'
import StatBadge from './StatBadge.tsx'

export default function StudentCard({ name, id, avatar, gpa, credits, major, courses }: studentObj) {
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
        </div>
    )
}
