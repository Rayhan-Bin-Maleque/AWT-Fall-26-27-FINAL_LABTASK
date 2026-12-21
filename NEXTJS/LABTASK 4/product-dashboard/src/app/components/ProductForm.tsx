"use client"

import { useState } from "react"
import { ProductFormValues } from "../types/product"

type ProductFormProps = {
    initialValues: ProductFormValues;
    onSubmit: (values: ProductFormValues) => Promise<void>;
}

export default function ProductForm({
    initialValues,
    onSubmit
}: ProductFormProps) {

    const [values, setValues] = useState(initialValues)

    return (

        <form
            onSubmit={async (e) => {
                e.preventDefault()
                await onSubmit(values)
            }}
            className="flex flex-col gap-3 max-w-md"
        >

            <label>Name</label>

            <input
                type="text"
                value={values.name}
                onChange={(e) => setValues({
                    ...values,
                    name: e.target.value
                })}
                className="border p-2"
            />

            <label>Description (Optional)</label>

            <textarea
                value={values.description}
                onChange={(e) => setValues({
                    ...values,
                    description: e.target.value
                })}
                className="border p-2"
            />

            <label>Price</label>

            <input
                type="number"
                step="any"
                value={values.price}
                onChange={(e) => setValues({
                    ...values,
                    price: e.target.value
                })}
                className="border p-2"
            />

            <label>Stock (Optional)</label>

            <input
                type="number"
                value={values.stock}
                onChange={(e) => setValues({
                    ...values,
                    stock: e.target.value
                })}
                className="border p-2"
            />

            <label>Category</label>

            <input
                type="text"
                value={values.category}
                onChange={(e) => setValues({
                    ...values,
                    category: e.target.value
                })}
                className="border p-2"
            />

            <label>
                <input
                    type="checkbox"
                    checked={values.isActive ?? true}
                    onChange={(e) => setValues({
                        ...values,
                        isActive: e.target.checked
                    })}
                />

                Active

            </label>

            <button
                type="submit"
                className="bg-blue-600 text-white p-2"
            >
                Save Product
            </button>

        </form>
    )
}