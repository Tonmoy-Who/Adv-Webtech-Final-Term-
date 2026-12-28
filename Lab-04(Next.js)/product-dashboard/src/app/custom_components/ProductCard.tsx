import Link from "next/link";
import { Product } from "../types/product";

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className={`border border-gray-300 dark:border-gray-700 dark:bg-gray-800 rounded-xl shadow p-4 ${(product.isActive) ? ("") : ("opacity-50")}`}>
            <h2 className="text-xl font-bold text-brand dark:text-blue-400">{product.name}</h2>
            <p>Category: {product.category}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Description: {(product.description) ? (product.description) : ("No description")}</p>
            <span className={`rounded-full px-2 text-sm text-white ${(product.isActive) ? ("bg-green-600") : ("bg-gray-500")}`}>
                {(product.isActive) ? ("Active") : ("Inactive")}
            </span>
            {(Number(product.stock) < 10) ? (<span className="ml-2 rounded-full px-2 text-sm text-white bg-red-600">Low stock</span>) : (null)}
            <br />
            <Link className="underline hover:text-brand" href={`/products/${product.id}`}>View details</Link>
        </div>
    )
}