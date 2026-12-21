"use client"

import axios from "axios"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Product } from "../../../types/product"
import ProductCard from "../../../components/ProductCard"

export default function CategoryProducts() {

    const { category } = useParams<{ category: string }>()

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {

        async function loadData() {

            setLoading(true)
            setError("")

            try {

                const response = await axios.get<Product[]>(
                    `http://localhost:4000/products/category/${encodeURIComponent(category)}`
                )

                setProducts(response.data)

            } catch {
                setError("Failed to load products")

            } finally {
                setLoading(false)
            }
        }

        loadData()

    }, [category])

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold">
                Category: {category}
            </h1>

            <Link href="/products">
                Back to products
            </Link>

            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p>{error}</p>
            ) : products.length === 0 ? (
                <p>No products yet</p>
            ) : (
                <div className="grid grid-cols-3 gap-4 mt-4">

                    {
                        products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))
                    }

                </div>
            )}

        </div>
    )
}