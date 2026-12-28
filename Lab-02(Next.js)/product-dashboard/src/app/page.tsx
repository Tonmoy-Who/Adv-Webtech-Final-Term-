"use client"
import axios from "axios"
import { useEffect, useState } from "react"
import { Product } from "./types/product"

export default function Home() {

    let [products, setProducts] = useState<Product[]>([])
    let [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                let response = await axios.get<{ data: Product[] }>("http://localhost:4000/products")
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
            <h1> Product Inventory</h1>
            <p> Manage all your products in one place</p>
            <p> Total Products: {products.length}</p>
            <p> Active Products: {products.filter((p) => p.isActive).length}</p>
            <p> Total Stock: {products.reduce((total, p) => total + Number(p.stock), 0)}</p>
            <p className="text-red-500">{errorMsg}</p>
        </>
    )
}