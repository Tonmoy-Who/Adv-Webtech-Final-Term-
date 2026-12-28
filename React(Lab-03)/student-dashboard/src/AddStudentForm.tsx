import { useContext, useEffect, useState } from 'react'
import type { SubmitEvent } from 'react'
import { StudentContext } from './StudentContext.tsx'

const empty = { name: "", id: "", major: "", gpa: "", courses: "" }
type field = keyof typeof empty

const fields: { key: field, label: string }[] = [
    { key: "name", label: "Full Name" },
    { key: "id", label: "Student ID" },
    { key: "major", label: "Major" },
    { key: "gpa", label: "GPA" },
    { key: "courses", label: "Courses (comma separated)" }
]

export default function AddStudentForm() {
    const { students, loading, addStudent } = useContext(StudentContext)
    const [form, setForm] = useState(empty)
    const [errors, setErrors] = useState<Partial<typeof empty>>({})
    const [message, setMessage] = useState<string>("")

    useEffect(() => {
        if (!message) return
        const timer = setTimeout(() => setMessage(""), 3000)
        return () => clearTimeout(timer)
    }, [message])

    function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const name = form.name.trim()
        const id = form.id.trim()
        const major = form.major.trim()
        const gpa = Number(form.gpa)

        const err: Partial<typeof empty> = {}
        if (!name) err.name = "Name is required"
        if (!/^\d+(-\d+)*$/.test(id)) err.id = "Use numbers and hyphens only"
        else if (students.some((s) => s.id === id)) err.id = "ID already exists"
        if (!major) err.major = "Major is required"
        if (!form.gpa.trim() || !(gpa >= 0 && gpa <= 4)) err.gpa = "GPA must be between 0 and 4.0"

        setErrors(err)
        if (Object.keys(err).length > 0) return

        addStudent({
            name, id, major, gpa,
            credits: 0,
            avatar: `https://api.dicebear.com/11.x/personas/svg?seed=${encodeURIComponent(name)}`,
            courses: form.courses.split(",").map((c) => c.trim()).filter(Boolean)
                .map((c) => ({ courseName: c, color: "#2878a0" }))
        })
        setForm(empty)
        setMessage("Student added successfully!")
    }

    return (
        <form className="add-form" onSubmit={handleSubmit}>
            <h2>Add Student</h2>
            {fields.map((f) => (
                <label key={f.key}>
                    {f.label}
                    <input value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                    {errors[f.key] && <span className="error">{errors[f.key]}</span>}
                </label>
            ))}
            <button type="submit" disabled={loading}>Add Student</button>
            {message && <p className="success">{message}</p>}
        </form>
    )
}