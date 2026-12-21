"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { Product } from "../../types/product"

export default function CSR() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [time, setTime] = useState("")

    useEffect(() => {

        async function loadData() {

            try {

                const response = await axios.get<Product[]>(
                    "http://localhost:4000/products"
                )

                setProducts(response.data)
                setTime(new Date().toLocaleString())

            } catch {

                setError("Failed to load products")

            } finally {

                setLoading(false)

            }
        }

        loadData()

    }, [])

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-4">
                Client-Side Rendering (CSR)
            </h1>

            <p>Data fetched at: {time}</p>

            {loading ? (
                <p>Loading...</p>
            ) : error ? (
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