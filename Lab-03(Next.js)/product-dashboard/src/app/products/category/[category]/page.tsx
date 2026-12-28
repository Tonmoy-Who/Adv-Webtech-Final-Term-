"use client"
import axios from "axios"
import { useParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import ProductList from "../../../custom_components/ProductList"
import { Product } from "../../../types/product"

export default function CategoryPage() {
    return (
        <Suspense fallback={<p className="p-4">Loading category...</p>}>
            <CategoryContent />
        </Suspense>
    )
}

function CategoryContent() {
    const { category } = useParams<{ category: string }>()
    const name = decodeURIComponent(category)

    let [products, setProducts] = useState<Product[]>([])
    let [loadState, setLoadState] = useState<boolean>(true)
    let [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                let response = await axios.get<{ data: Product[] }>(`http://localhost:4000/products/category/${encodeURIComponent(name)}`)
                setProducts(response.data.data)
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setErrorMsg(String(error.response?.data?.message || error.message))
                }
            }
            setLoadState(false)
        }

        loadData()
    }, [name])

    return (
        <>
            <h1>{name}</h1>
            {
                (loadState) ? (<p>Loading...</p>)
                    : (errorMsg) ? (<p className="text-red-500">{errorMsg}</p>)
                        : (<ProductList products={products} setProducts={setProducts}></ProductList>)
            }
        </>
    )
}