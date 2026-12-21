"use client"

import axios from "axios"
import { useState } from "react"
import { useRouter } from "next/navigation"
import ProductForm from "../../components/ProductForm"
import { ProductFormValues } from "../../types/product"

export default function NewProduct() {

    const router = useRouter()

    const [errors, setErrors] = useState<string[]>([])

    const initialValues: ProductFormValues = {
        name: "",
        description: "",
        price: "",
        stock: "",
        category: ""
    }

    async function handleSubmit(values: ProductFormValues) {

        setErrors([])

        try {

            const data = {
                name: values.name,
                description: values.description || undefined,
                price: Number(values.price),
                stock: values.stock === ""
                    ? undefined
                    : Number(values.stock),
                category: values.category,
                isActive: values.isActive
            }

            await axios.post(
                "http://localhost:4000/products",
                data
            )

            router.push("/products")

        } catch (err) {

            if (axios.isAxiosError(err)) {

                const message = err.response?.data?.message
                    || "Failed to create product"

                setErrors(
                    Array.isArray(message) ? message : [message]
                )

            } else {
                setErrors(["Something went wrong"])
            }
        }
    }

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-4">
                Add Product
            </h1>

            {
                errors.map((error, index) => (
                    <p key={index} className="text-red-500">
                        {error}
                    </p>
                ))
            }

            <ProductForm
                initialValues={initialValues}
                onSubmit={handleSubmit}
            />

        </div>
    )
}