"use client"
import axios from "axios"
import { useEffect, useState } from "react"
import ErrorBox from "./custom_components/ErrorBox"
import { Product } from "./types/product"

export default function Home() {

    const [products, setProducts] = useState<Product[]>([])
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get<{ message: string; count: number; data: Product[] }>("http://localhost:4000/products")
                setProducts(response.data.data)
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setErrorMsg(String(error.response?.data?.message || error.message))
                }
            }
        }

        loadData()
    }, [])

    return (
        <>
            <h1 className="text-3xl font-bold text-brand dark:text-blue-400">Product Inventory</h1>
            <p>Manage all your products in one place</p>
            <p>Total Products: {products.length}</p>
            <p>Active Products: {products.filter((p) => p.isActive).length}</p>
            <p>Total Stock: {products.reduce((total, p) => total + Number(p.stock), 0)}</p>
            <ErrorBox message={errorMsg}></ErrorBox>
        </>
    )
}