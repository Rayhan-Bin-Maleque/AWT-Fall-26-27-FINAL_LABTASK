"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import ProductForm from "../../../components/ProductForm"
import { Product, ProductFormValues } from "../../../types/product"

export default function EditProduct() {

    const { id } = useParams<{ id: string }>()
    const router = useRouter()

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [errors, setErrors] = useState<string[]>([])

    useEffect(() => {

        async function loadData() {

            try {

                const response = await axios.get<Product>(
                    `http://localhost:4000/products/${id}`
                )

                setProduct(response.data)

            } catch {

                setError("Failed to load product")

            } finally {

                setLoading(false)

            }
        }

        loadData()

    }, [id])

    async function handleSubmit(values: ProductFormValues) {

        setErrors([])

        try {

            const data = {
                name: values.name,
                description: values.description,
                price: Number(values.price),
                stock: Number(values.stock),
                category: values.category,
                isActive: values.isActive ?? true
            }

            await axios.put(
                `http://localhost:4000/products/${id}`,
                data
            )

            router.push(`/products/${id}`)

        } catch (err) {

            if (axios.isAxiosError(err)) {

                const message = err.response?.data?.message
                    || "Failed to update product"

                setErrors(
                    Array.isArray(message) ? message : [message]
                )

            } else {

                setErrors(["Something went wrong"])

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

    const initialValues: ProductFormValues = {
        name: product.name,
        description: product.description ?? "",
        price: String(product.price),
        stock: String(product.stock),
        category: product.category,
        isActive: product.isActive
    }

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-4">
                Edit Product
            </h1>

            {
                errors.map((error, index) => (
                    <p key={index} className="text-red-500">
                        {error}
                    </p>
                ))
            }

            <ProductForm
                key={product.id}
                initialValues={initialValues}
                onSubmit={handleSubmit}
            />

        </div>
    )
}