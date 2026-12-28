"use client"
import axios from "axios"
import Link from "next/link"
import { useEffect, useState } from "react"
import ProductList from "../custom_components/ProductList"
import { Product } from "../types/product"

export default function Products() {

    let [products, setProducts] = useState<Product[]>([])
    let [keyword, setKeyword] = useState<string>("")
    let [loadState, setLoadState] = useState<boolean>(true)
    let [errorMsg, setErrorMsg] = useState<string>("")

    let loadData = async (word: string) => {
        setLoadState(true)
        setErrorMsg("")
        try {
            let url = (word.trim().length > 0)
                ? (`http://localhost:4000/products/search?keyword=${encodeURIComponent(word)}`)
                : ("http://localhost:4000/products")
            let response = await axios.get<{ data: Product[] }>(url)
            setProducts([...response.data.data].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setErrorMsg(String(error.response?.data?.message || error.message))
            }
        }
        setLoadState(false)
    }

    useEffect(() => {
        loadData("")
    }, [])

    const categories = [...new Set(products.map((p) => p.category))]

    return (
        <div className="p-4">
            <Link className="underline" href="/products/new">Add Product</Link>
            <br />
            <input className="border-2" type="text" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
            <button className="border px-2 m-1" onClick={() => loadData(keyword)}>Search</button>
            <div className="flex gap-3">
                {
                    categories.map((c) => (
                        <Link key={c} className="underline" href={`/products/category/${encodeURIComponent(c)}`}>{c}</Link>
                    ))
                }
            </div>
            {
                (loadState) ? (<p>Loading...</p>)
                    : (errorMsg) ? (<p className="text-red-500">{errorMsg}</p>)
                        : (<ProductList products={products} setProducts={setProducts}></ProductList>)
            }
        </div>
    )
}