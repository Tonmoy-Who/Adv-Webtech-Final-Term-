import './App.css'
import Home from './Home.tsx'
import { ThemeProvider } from './ThemeContext.tsx'
import { StudentProvider } from './StudentContext.tsx'

function App() {
    return (
        <ThemeProvider>
            <StudentProvider>
                <Home></Home>
            </StudentProvider>
        </ThemeProvider>
    )
}

export default App