import type { studentObj } from './Home.tsx'
import CourseTag from './CourseTag.tsx'
import StatBadge from './StatBadge.tsx'

export default function StudentCard({ name, id, avatar, gpa, major, courses }: studentObj) {
    return (
        <div className="student-card">
            <img className="avatar" src={avatar} alt={name} />
            <h2>{name}</h2>
            <p>Student Id: {id}</p>
            <p>Major: {major}</p>
            <StatBadge label="GPA" value={gpa}></StatBadge>
            <div className="tags">
                {courses.map((c, index) => (
                    <CourseTag key={index} courseName={c.courseName} color={c.color}></CourseTag>
                ))}
            </div>
        </div>
    )
}
