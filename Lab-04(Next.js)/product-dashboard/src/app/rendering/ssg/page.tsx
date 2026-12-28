import axios from "axios"
import { cacheLife } from "next/cache"
import ErrorBox from "../../custom_components/ErrorBox"
import RenderInfo from "../../custom_components/RenderInfo"
import { Product } from "../../types/product"

export default async function SSG() {

    'use cache'
    cacheLife('max')

    let products: Product[] = []
    let errorMsg = ""

    try {
        const response = await axios.get<{ data: Product[] }>("http://localhost:4000/products")
        products = response.data.data
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            errorMsg = String(error.response?.data?.message || error.message)
        }
    }

    return (
        <>
            <RenderInfo label="SSG rendered at"></RenderInfo>
            <ErrorBox message={errorMsg}></ErrorBox>
            {products.map((p) => (<p key={p.id}>{p.name}</p>))}
        </>
    )
}