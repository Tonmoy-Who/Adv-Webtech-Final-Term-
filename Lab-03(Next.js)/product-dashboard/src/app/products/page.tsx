"use client"
import axios from "axios"
import Link from "next/link"
import { useEffect, useState } from "react"
import Button from "../custom_components/Button"
import ErrorBox from "../custom_components/ErrorBox"
import ProductList from "../custom_components/ProductList"
import Skeleton from "../custom_components/Skeleton"
import { Product } from "../types/product"

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [keyword, setKeyword] = useState<string>("")
    const [search, setSearch] = useState<string>("")
    const [reload, setReload] = useState<number>(0)
    const [loadState, setLoadState] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadData() {
            try {
                const url = (search.trim().length > 0)
                    ? (`http://localhost:4000/products/search?keyword=${encodeURIComponent(search)}`)
                    : ("http://localhost:4000/products")
                const response = await axios.get<{ message: string; count: number; data: Product[] }>(url)
                setProducts([...response.data.data].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
                setErrorMsg("")
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setErrorMsg(String(error.response?.data?.message || error.message))
                }
            }
            setLoadState(false)
        }

        loadData()
    }, [search, reload])

    const categories = [...new Set(products.map((p) => p.category))]

    return (
        <>
            <Link className="underline hover:text-brand" href="/products/new">Add Product</Link>
            <form className="my-3" onSubmit={(e) => {
                e.preventDefault()
                setLoadState(true)
                setSearch(keyword)
                setReload(reload + 1)
            }}>
                <label>Search:
                    <input className="border-2 border-gray-300 dark:border-gray-600 rounded-lg p-1 mx-2 focus:outline-none focus:ring-2 focus:ring-brand" type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
                </label>
                <Button text="Search" type="submit"></Button>
            </form>
            <div className="flex flex-wrap gap-3 mb-4">
                {
                    categories.map((c) => (
                        <Link key={c} className="underline hover:text-brand" href={`/products/category/${encodeURIComponent(c)}`}>{c}</Link>
                    ))
                }
            </div>
            {
                (loadState) ? (<Skeleton></Skeleton>)
                    : (errorMsg) ? (<ErrorBox message={errorMsg}></ErrorBox>)
                        : (<ProductList products={products} setProducts={setProducts}></ProductList>)
            }
        </>
    )
}