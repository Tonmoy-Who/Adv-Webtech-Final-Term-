import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { studentArr, type studentObj } from './data.tsx'
import type { sortType } from './SortControls.tsx'

interface StudentContextType {
    students: studentObj[],
    loading: boolean,
    query: string,
    setQuery: (value: string) => void,
    sort: sortType,
    setSort: (value: sortType) => void,
    favorites: string[],
    toggleFavorite: (id: string) => void,
    addStudent: (s: studentObj) => void,
    removeStudent: (id: string) => void
}

export const StudentContext = createContext({} as StudentContextType)

export function StudentProvider({ children }: { children: ReactNode }) {
    const [students, setStudents] = useState<studentObj[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [query, setQuery] = useState<string>("")
    const [sort, setSort] = useState<sortType>("default")
    const [favorites, setFavorites] = useState<string[]>([])

    useEffect(() => {
        const timer = setTimeout(() => {
            const saved = localStorage.getItem("students")
            setStudents(saved ? JSON.parse(saved) : studentArr)
            setLoading(false)
        }, 1500)
        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        if (!loading) localStorage.setItem("students", JSON.stringify(students))
    }, [students, loading])

    function toggleFavorite(id: string) {
        setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id])
    }

    function addStudent(s: studentObj) {
        setStudents((prev) => [...prev, s])
    }

    function removeStudent(id: string) {
        setStudents((prev) => prev.filter((s) => s.id !== id))
        setFavorites((prev) => prev.filter((f) => f !== id))
    }

    return (
        <StudentContext.Provider value={{ students, loading, query, setQuery, sort, setSort, favorites, toggleFavorite, addStudent, removeStudent }}>
            {children}
        </StudentContext.Provider>
    )
}