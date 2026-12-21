"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { Product } from "../types/product"
import ProductCard from "../components/ProductCard"
import Link from "next/link"

export default function Products() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [keyword, setKeyword] = useState("")

    async function loadData() {

        setLoading(true)
        setError("")

        try {

            const response = await axios.get<Product[]>(
                "http://localhost:4000/products"
            )

            setProducts(response.data)

        } catch {
            setError("Failed to load products")

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    async function searchProducts() {

        if (keyword.trim() === "") {
            loadData()
            return
        }

        setLoading(true)
        setError("")

        try {

            const response = await axios.get(
                "http://localhost:4000/products/search",
                {
                    params: { keyword: keyword.trim() }
                }
            )

            setProducts(response.data.data)

        } catch {
            setError("Failed to search products")

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-4">
                All Products
            </h1>

            <input
                type="text"
                placeholder="Search products"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                className="border p-2 mr-2"
            />

            <button
                onClick={searchProducts}
                className="bg-blue-600 text-white p-2"
            >
                Search
            </button>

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

            <Link
    href="/products/new"
    className="bg-green-600 text-white p-2 inline-block mb-4"
>
    Add Product
</Link>

        </div>
    )
}