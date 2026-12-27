"use client"
import axios from "axios"
import { useState } from "react"

export default function ToggleButton({ id, onDone }: { id: number, onDone: () => void }) {

    let [errorMsg, setErrorMsg] = useState<string>("")

    let toggleData = async () => {
        try {
            await axios.patch(`http://localhost:4000/products/${id}/toggle`)
            setErrorMsg("")
            onDone() //used to call data fetching function in the parent component
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setErrorMsg(String(error.response?.data?.message || error.message))
            }
        }
    }

    return (
        <>
            <button className="border px-2 m-1" onClick={toggleData}>Toggle Active</button>
            <span className="text-red-500">{errorMsg}</span>
        </>
    )
}