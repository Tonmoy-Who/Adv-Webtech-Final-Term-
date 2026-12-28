"use client"
import axios from "axios"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import ErrorBox from "../../custom_components/ErrorBox"
import PriceStockForm from "../../custom_components/PriceStockForm"
import Skeleton from "../../custom_components/Skeleton"
import ToggleButton from "../../custom_components/ToggleButton"
import { Product } from "../../types/product"

export default function ProductDetails() {
    return (
        <Suspense fallback={<Skeleton></Skeleton>}>
            <ProductDetailsContent />
        </Suspense>
    )
}

function ProductDetailsContent() {
    const { id } = useParams<{ id: string }>()
    const [product, setProduct] = useState<Product | null>(null)
    const [reload, setReload] = useState<number>(0)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get<Product>(`http://localhost:4000/products/${id}`)
                setProduct(response.data)
                setErrorMsg("")
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setErrorMsg(String(error.response?.data?.message || error.message))
                }
            }
        }

        loadData()
    }, [id, reload])

    return (
        <>
            <ErrorBox message={errorMsg}></ErrorBox>
            {
                (product) ? (
                    <>
                        <p>Id: {product.id}</p>
                        <p>Name: {product.name}</p>
                        <p>Description: {(product.description) ? (product.description) : ("No description")}</p>
                        <p>Price: {product.price}</p>
                        <p>Stock: {product.stock}</p>
                        <p>Category: {product.category}</p>
                        <span className={`rounded-full px-2 text-sm text-white ${(product.isActive) ? ("bg-green-600") : ("bg-gray-500")}`}>
                            {(product.isActive) ? ("Active") : ("Inactive")}
                        </span>
                        <p>Created At: {product.createdAt}</p>
                        <p>Updated At: {product.updatedAt}</p>
                        <ToggleButton id={product.id} onDone={() => setReload(reload + 1)}></ToggleButton>
                        <PriceStockForm product={product} onDone={() => setReload(reload + 1)}></PriceStockForm>
                        <Link className="underline hover:text-brand" href={`/products/${id}/edit`}>Edit</Link>
                    </>
                ) : (errorMsg) ? (null) : (<Skeleton></Skeleton>)
            }
            <br />
            <Link className="underline hover:text-brand" href="/products">Back to products</Link>
        </>
    )
}