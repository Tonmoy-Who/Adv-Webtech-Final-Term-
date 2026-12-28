"use client"
import axios from "axios"
import { useState } from "react"
import { Product } from "../types/product"
import Button from "./Button"
import ErrorBox from "./ErrorBox"
import ProductCard from "./ProductCard"
import ToggleButton from "./ToggleButton"

export default function ProductList({ products, setProducts }: {
    products: Product[],
    setProducts: (products: Product[]) => void
}) {

    const [errorMsg, setErrorMsg] = useState<string>("")

    const deleteData = async (id: number) => {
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
            <ErrorBox message={errorMsg}></ErrorBox>
            {(products.length === 0) ? (<p>No products yet</p>) : (null)}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {
                    products.map((p) => (
                        <div key={p.id}>
                            <ProductCard product={p}></ProductCard>
                            <ToggleButton id={p.id} onDone={() => {
                                setProducts(products.map((item) => (item.id === p.id) ? ({ ...item, isActive: !item.isActive }) : (item)))
                            }}></ToggleButton>
                            <Button text="Delete" variant="danger" onClick={() => deleteData(p.id)}></Button>
                        </div>
                    ))
                }
            </div>
        </>
    )
}