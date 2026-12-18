import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-5">
                All Products
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {
                    products.map((p) => (
                        <ProductCard key={p.id} product={p}></ProductCard>
                    ))
                }
            </div>

        </div>
    )
}