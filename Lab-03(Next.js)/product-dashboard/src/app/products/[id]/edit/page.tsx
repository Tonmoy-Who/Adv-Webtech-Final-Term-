"use client"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import ProductForm, { FormValues } from "../../../custom_components/ProductForm"
import { Product } from "../../../types/product"

export default function EditProduct() {
    return (
        <Suspense fallback={<p className="p-4">Loading product...</p>}>
            <EditProductContent />
        </Suspense>
    )
}

function EditProductContent() {
    const { id } = useParams<{ id: string }>()
    const router = useRouter()
    let [product, setProduct] = useState<Product | null>(null)
    let [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                let response = await axios.get<Product & { data?: Product }>(`http://localhost:4000/products/${id}`)
                setProduct(response.data.data ?? response.data)
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setErrorMsg(String(error.response?.data?.message || error.message))
                }
            }
        }

        loadData()
    }, [id])

    let submitData = async (data: FormValues) => {
        try {
            await axios.put(`http://localhost:4000/products/${id}`, {
                ...data,
                price: Number(data.price),
                stock: Number(data.stock)
            })
            router.push(`/products/${id}`)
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
            {
                (product) ? (
                    <ProductForm submitData={submitData} values={{
                        name: product.name,
                        description: (product.description) ? (product.description) : (""),
                        price: String(product.price),
                        stock: String(product.stock),
                        category: product.category,
                        isActive: product.isActive
                    }}></ProductForm>
                ) : (<p></p>)
            }
        </>
    )
}