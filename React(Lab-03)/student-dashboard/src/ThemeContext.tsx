import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

interface ThemeType {
    theme: "light" | "dark",
    toggleTheme: () => void
}

export const ThemeContext = createContext({} as ThemeType)

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<"light" | "dark">("light")

    useEffect(() => {
        document.body.className = theme
    }, [theme])

    function toggleTheme() {
        setTheme((prev) => prev === "light" ? "dark" : "light")
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}