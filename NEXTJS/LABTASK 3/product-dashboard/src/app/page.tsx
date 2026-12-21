"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { Product } from "./types/product"

export default function Home() {

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {

        async function loadData() {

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

        loadData()

    }, [])

    const totalProducts = products.length

    const activeProducts = products.filter(
        product => product.isActive
    ).length

    const totalStock = products.reduce(
        (total, product) => total + product.stock, 0
    )

    if (loading) {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold">
                Product Inventory Dashboard
            </h1>

            <p>Manage and monitor your product inventory.</p>

            <p>Total Products: {totalProducts}</p>
            <p>Active Products: {activeProducts}</p>
            <p>Total Stock: {totalStock}</p>

        </div>
    )
}