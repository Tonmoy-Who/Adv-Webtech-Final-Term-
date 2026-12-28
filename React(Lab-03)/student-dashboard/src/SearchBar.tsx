import { useContext } from 'react'
import { StudentContext } from './StudentContext.tsx'

export default function SearchBar() {
    const { query, setQuery } = useContext(StudentContext)

    return (
        <input className="search" type="text" placeholder="Search by name or major"
            value={query} onChange={(e) => setQuery(e.target.value)} />
    )
}