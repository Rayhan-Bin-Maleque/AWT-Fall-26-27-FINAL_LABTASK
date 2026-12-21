import axios from "axios"
import { Product } from "../../types/product"
import RenderInfo from "../../components/RenderInfo"

export const dynamic = "force-static"
export const revalidate = false

export default async function SSG() {

    let products: Product[] = []
    let error = ""

    try {

        const response = await axios.get<Product[]>(
            "http://localhost:4000/products"
        )

        products = response.data

    } catch {

        error = "Failed to load products"

    }

    return (
        <div className="p-5">

            <RenderInfo label="Static Site Generation (SSG)" />

            {error ? (
                <p>{error}</p>
            ) : (
                products.map(product => (
                    <p key={product.id}>
                        {product.name}
                    </p>
                ))
            )}

        </div>
    )
}