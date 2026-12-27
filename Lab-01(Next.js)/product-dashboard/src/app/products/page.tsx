import ProductCard from "../custom_components/ProductCard";
import { products } from "../data/products";

export default function Products() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
            {
                products.map((p) => (
                    <ProductCard key={p.id} product={p}></ProductCard>
                ))
            }
        </div>
    )
}