"use client"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"
import ProductForm, { FormValues } from "../../custom_components/ProductForm"

export default function NewProduct() {

    const router = useRouter()
    let [errorMsg, setErrorMsg] = useState<string>("")

    let submitData = async (data: FormValues) => {
        try {
            await axios.post("http://localhost:4000/products", {
                name: data.name,
                description: (data.description) ? (data.description) : (undefined),
                price: Number(data.price),
                stock: (data.stock) ? (Number(data.stock)) : (undefined),
                category: data.category,
                isActive: data.isActive
            })
            router.push("/products")
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setErrorMsg(String(error.response?.data?.message || error.message))
            }
        }
    }

    return (
        <>
            <ProductForm values={{ name: "", description: "", price: "", stock: "", category: "", isActive: true }} submitData={submitData}></ProductForm>
            <p className="text-red-500">{errorMsg}</p>
        </>
    )
}