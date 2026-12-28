"use client"
import axios from "axios"
import { useState } from "react"
import Button from "./Button"
import ErrorBox from "./ErrorBox"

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
            <Button text="Toggle Active" variant="secondary" onClick={toggleData}></Button>
            <ErrorBox message={errorMsg}></ErrorBox>
        </>
    )
}