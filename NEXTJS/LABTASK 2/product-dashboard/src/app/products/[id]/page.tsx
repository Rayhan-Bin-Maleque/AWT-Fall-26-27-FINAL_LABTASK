"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Product } from "../../types/product"
import PriceStockForm from "../../components/PriceStockForm"

export default function ProductDetails() {

    const { id } = useParams<{ id: string }>()

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [updateErrors, setUpdateErrors] = useState<string[]>([])

    



    useEffect(() => {

        async function loadData() {

            try {

                const response = await axios.get<Product>(
                    `http://localhost:4000/products/${id}`
                )

                setProduct(response.data)

            } catch (err) {

                if (axios.isAxiosError(err)) {
                    setError(
                        err.response?.data?.message ||
                        "Failed to load product"
                    )
                } else {
                    setError("Something went wrong")
                }

            } finally {
                setLoading(false)
            }
        }

        loadData()

    }, [id])

    async function updatePriceStock(price: number, stock: number) {

    setUpdateErrors([])

    try {

        await axios.patch(
            `http://localhost:4000/products/${id}`,
            {
                price: price,
                stock: stock
            }
        )

        const response = await axios.get<Product>(
            `http://localhost:4000/products/${id}`
        )

        setProduct(response.data)

    } catch (err) {

        if (axios.isAxiosError(err)) {

            const message = err.response?.data?.message
                || "Failed to update product"

            setUpdateErrors(
                Array.isArray(message) ? message : [message]
            )

        } else {
            setUpdateErrors(["Something went wrong"])
        }
    }
}




    if (loading) {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (!product) {
        return <p>Product not found</p>
    }


    
    return (
        <div className="p-5">

            <h1>Product Details</h1>

            <p>ID: {product.id}</p>
            <p>Name: {product.name}</p>
            <p>Description: {product.description ?? "No description"}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created At: {product.createdAt}</p>
            <p>Updated At: {product.updatedAt}</p>



            <Link href="/products">
                Back to products
            </Link>

            {
    updateErrors.map((error, index) => (
        <p key={index} className="text-red-500">
            {error}
        </p>
    ))
}

<PriceStockForm
    price={product.price}
    stock={product.stock}
    onSubmit={updatePriceStock}
/>



<Link
    href={`/products/${id}/edit`}
    className="bg-blue-600 text-white p-2 inline-block"
>
    Edit
</Link>


        </div>
    )
}