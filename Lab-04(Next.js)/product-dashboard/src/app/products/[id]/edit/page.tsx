"use client"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import ErrorBox from "../../../custom_components/ErrorBox"
import ProductForm, { FormValues } from "../../../custom_components/ProductForm"
import Skeleton from "../../../custom_components/Skeleton"
import { Product } from "../../../types/product"

export default function EditProduct() {
    return (
        <Suspense fallback={<Skeleton></Skeleton>}>
            <EditProductContent />
        </Suspense>
    )
}

function EditProductContent() {
    const { id } = useParams<{ id: string }>()
    const router = useRouter()
    const [product, setProduct] = useState<Product | null>(null)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get<Product>(`http://localhost:4000/products/${id}`)
                setProduct(response.data)
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setErrorMsg(String(error.response?.data?.message || error.message))
                }
            }
        }

        loadData()
    }, [id])

    const submitData = async (data: FormValues) => {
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

    if (!product) {
        return (errorMsg) ? (<ErrorBox message={errorMsg}></ErrorBox>) : (<Skeleton></Skeleton>)
    }

    return (
        <ProductForm errorMsg={errorMsg} submitData={submitData} values={{
            name: product.name,
            description: (product.description) ? (product.description) : (""),
            price: String(product.price),
            stock: String(product.stock),
            category: product.category,
            isActive: product.isActive
        }}></ProductForm>
    )
}