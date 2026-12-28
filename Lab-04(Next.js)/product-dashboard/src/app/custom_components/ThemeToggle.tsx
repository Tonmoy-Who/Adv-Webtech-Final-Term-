"use client"
import Button from "./Button"

export default function ThemeToggle() {

    const changeTheme = () => {
        const isDark = document.documentElement.classList.toggle("dark")
        localStorage.setItem("theme", (isDark) ? ("dark") : ("light"))
    }

    return <Button text="Theme" variant="secondary" onClick={changeTheme}></Button>
}