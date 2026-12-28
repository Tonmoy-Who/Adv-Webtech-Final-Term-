"use client"
import axios from "axios"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import PriceStockForm from "../../custom_components/PriceStockForm"
import ToggleButton from "../../custom_components/ToggleButton"
import { Product } from "../../types/product"

export default function ProductDetails() {
    return (
        <Suspense fallback={<p className="p-4">Loading...</p>}>
            <ProductDetailsContent />
        </Suspense>
    )
}

function ProductDetailsContent() {
    const { id } = useParams<{ id: string }>()
    let [product, setProduct] = useState<Product | null>(null)
    let [errorMsg, setErrorMsg] = useState<string>("")

    let loadData = async () => {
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

    useEffect(() => {
        loadData()
    }, [id])

    return (
        <div className="p-4">
            {
                (product) ? (
                    <>
                        <p> Id: {product.id}</p>
                        <p> Name: {product.name}</p>
                        <p> Description: {(product.description) ? (product.description) : ("No description")}</p>
                        <p> Price: {product.price}</p>
                        <p> Stock: {product.stock}</p>
                        <p> Category: {product.category}</p>
                        <p> Status: {(product.isActive) ? ("Active") : ("Inactive")}</p>
                        <p> Created At: {product.createdAt}</p>
                        <p> Updated At: {product.updatedAt}</p>
                        <ToggleButton id={product.id} onDone={loadData}></ToggleButton>
                        <PriceStockForm product={product} onDone={loadData}></PriceStockForm>
                        <Link className="underline" href={`/products/${id}/edit`}>Edit</Link>
                    </>
                ) : (<p>{(errorMsg) ? (errorMsg) : ("Loading...")}</p>)
            }
            <br />
            <Link className="underline" href="/products">Back to products</Link>
        </div>
    )
}