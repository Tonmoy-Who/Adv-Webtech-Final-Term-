import axios from "axios"
import { connection } from "next/server"
import ErrorBox from "../../custom_components/ErrorBox"
import RenderInfo from "../../custom_components/RenderInfo"
import { Product } from "../../types/product"

export const instant = false

export default async function SSR() {

    await connection()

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
            <RenderInfo label="SSR rendered at"></RenderInfo>
            <ErrorBox message={errorMsg}></ErrorBox>
            {products.map((p) => (<p key={p.id}>{p.name}</p>))}
        </>
    )
}