export type sortType = "default" | "name" | "gpa"

interface SortProps {
    sort: sortType,
    onSort: (value: sortType) => void
}

export default function SortControls({ sort, onSort }: SortProps) {
    return (
        <div className="sort">
            <button className={sort === "name" ? "active" : ""} onClick={() => onSort("name")}>Name (A-Z)</button>
            <button className={sort === "gpa" ? "active" : ""} onClick={() => onSort("gpa")}>GPA (High to Low)</button>
            <button className={sort === "default" ? "active" : ""} onClick={() => onSort("default")}>Default</button>
        </div>
    )
}