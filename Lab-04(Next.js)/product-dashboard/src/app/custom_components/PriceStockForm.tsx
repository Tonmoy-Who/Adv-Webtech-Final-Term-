"use client"
import axios from "axios"
import { useState } from "react"
import { Product } from "../types/product"
import Button from "./Button"
import ErrorBox from "./ErrorBox"

export default function PriceStockForm({ product, onDone }: { product: Product, onDone: () => void }) {

    const [price, setPrice] = useState<string>(String(product.price))
    const [stock, setStock] = useState<string>(String(product.stock))
    const [errorMsg, setErrorMsg] = useState<string>("")
    const [saving, setSaving] = useState<boolean>(false)

    const inputStyle = (field: string) => `block border-2 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-brand ${(errorMsg.toLowerCase().includes(field)) ? ("border-red-500") : ("border-gray-300 dark:border-gray-600")}`

    const updateData = async () => {
        setSaving(true)
        try {
            await axios.patch(`http://localhost:4000/products/${product.id}`, { price: Number(price), stock: Number(stock) })
            setErrorMsg("")
            onDone()
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setErrorMsg(String(error.response?.data?.message || error.message))
            }
        }
        setSaving(false)
    }

    return (
        <div className="my-3 flex flex-col gap-2 max-w-xs">
            <ErrorBox message={errorMsg}></ErrorBox>
            <label>Price:
                <input className={inputStyle("price")} type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
            </label>
            <label>Stock:
                <input className={inputStyle("stock")} type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
            </label>
            <Button text="Update" disabled={saving} onClick={updateData}></Button>
        </div>
    )
}