"use client"
import axios from "axios"
import { useEffect, useState } from "react"
import ErrorBox from "../../custom_components/ErrorBox"
import { Product } from "../../types/product"

export default function CSR() {

    const [products, setProducts] = useState<Product[]>([])
    const [time, setTime] = useState<string>("")
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get<{ data: Product[] }>("http://localhost:4000/products")
                setProducts(response.data.data)
                setTime(new Date().toLocaleTimeString())
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setErrorMsg(String(error.response?.data?.message || error.message))
                }
            }
        }

        loadData()
    }, [])

    if (errorMsg) return <ErrorBox message={errorMsg}></ErrorBox>
    if (!time) return <p>Loading...</p>

    return (
        <>
            <p className="font-bold">CSR, browser got data at: {time}</p>
            {products.map((p) => (<p key={p.id}>{p.name}</p>))}
        </>
    )
}