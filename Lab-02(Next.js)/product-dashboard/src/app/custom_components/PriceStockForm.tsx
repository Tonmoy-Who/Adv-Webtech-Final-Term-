"use client"
import axios from "axios"
import { useState } from "react"
import { Product } from "../types/product"

export default function PriceStockForm({ product, onDone }: { product: Product, onDone: () => void }) {

    let [price, setPrice] = useState<string>(String(product.price))
    let [stock, setStock] = useState<string>(String(product.stock))
    let [errorMsg, setErrorMsg] = useState<string>("")

    let updateData = async () => {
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
    }

    return (
        <div>
            <label>Price:</label>
            <input className="border-2" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
            <label>Stock:</label>
            <input className="border-2" type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
            <button className="border px-2 m-1" onClick={updateData}>Update</button>
            <p className="text-red-500">{errorMsg}</p>
        </div>
    )
}