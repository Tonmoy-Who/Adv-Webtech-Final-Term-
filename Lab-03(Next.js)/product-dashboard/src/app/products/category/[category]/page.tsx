"use client"
import axios from "axios"
import { useParams } from "next/navigation"
import { Suspense, useEffect, useState } from "react"
import ErrorBox from "../../../custom_components/ErrorBox"
import ProductList from "../../../custom_components/ProductList"
import Skeleton from "../../../custom_components/Skeleton"
import { Product } from "../../../types/product"

export default function CategoryPage() {
    return (
        <Suspense fallback={<Skeleton></Skeleton>}>
            <CategoryContent />
        </Suspense>
    )
}

function CategoryContent() {
    const { category } = useParams<{ category: string }>()
    const name = decodeURIComponent(category)

    const [products, setProducts] = useState<Product[]>([])
    const [loadState, setLoadState] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const response = await axios.get<{ message: string; count: number; data: Product[] }>(`http://localhost:4000/products/category/${encodeURIComponent(name)}`)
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
            <h1 className="text-2xl font-bold mb-4">{name}</h1>
            {
                (loadState) ? (<Skeleton></Skeleton>)
                    : (errorMsg) ? (<ErrorBox message={errorMsg}></ErrorBox>)
                        : (<ProductList products={products} setProducts={setProducts}></ProductList>)
            }
        </>
    )
}