import axios from "axios"
import { Product } from "../../types/product"
import RenderInfo from "../../components/RenderInfo"

export const dynamic = "force-dynamic"

export default async function SSR() {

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

            <RenderInfo label="Server-Side Rendering (SSR)" />

            {error ? (
                <p>{error}</p>
            ) : (
                products.map(product => (
                    <p style={{ marginBottom: "10px", padding: "5px" }} key={product.id}>
                        {product.name}<br></br>
                        {product.price}
                    </p>
                ))
            )}

        </div>
    )
}