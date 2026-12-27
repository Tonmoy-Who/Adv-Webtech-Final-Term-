"use client"
import axios from "axios"
import { useState } from "react"
import { Product } from "../types/product"
import ProductCard from "./ProductCard"
import ToggleButton from "./ToggleButton"

export default function ProductList({ products, setProducts }: {
    products: Product[],
    setProducts: (products: Product[]) => void
}) {

    let [errorMsg, setErrorMsg] = useState<string>("")

    let deleteData = async (id: number) => {
        if (!confirm("Are you sure?")) return
        try {
            await axios.delete(`http://localhost:4000/products/${id}`)
            setProducts(products.filter((p) => p.id !== id))
            setErrorMsg("")
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setErrorMsg(String(error.response?.data?.message || error.message))
            }
        }
    }

    return (
        <>
            <p className="text-red-500">{errorMsg}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {
                    (products.length > 0) ? (
                        products.map((p) => (
                            <div key={p.id}>
                                <ProductCard product={p}></ProductCard>
                                <ToggleButton id={p.id} onDone={() => {
                                    setProducts(products.map((item) => (item.id === p.id) ? ({ ...item, isActive: !item.isActive }) : (item)))
                                }}></ToggleButton>
                                <button className="border px-2 m-1" onClick={() => deleteData(p.id)}>Delete</button>
                            </div>
                        ))
                    ) : (<p>No products yet</p>)
                }
            </div>
        </>
    )
}