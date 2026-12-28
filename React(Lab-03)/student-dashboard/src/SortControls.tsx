import { useContext } from 'react'
import { StudentContext } from './StudentContext.tsx'

export type sortType = "default" | "name" | "gpa"

export default function SortControls() {
    const { sort, setSort } = useContext(StudentContext)

    return (
        <div className="sort">
            <button className={sort === "name" ? "active" : ""} onClick={() => setSort("name")}>Name (A-Z)</button>
            <button className={sort === "gpa" ? "active" : ""} onClick={() => setSort("gpa")}>GPA (High to Low)</button>
            <button className={sort === "default" ? "active" : ""} onClick={() => setSort("default")}>Default</button>
        </div>
    )
}