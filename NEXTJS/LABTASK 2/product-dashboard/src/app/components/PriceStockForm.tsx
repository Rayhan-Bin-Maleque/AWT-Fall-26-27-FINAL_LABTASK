"use client"

import { useState } from "react"

type PriceStockFormProps = {
    price: number | string;
    stock: number;
    onSubmit: (price: number, stock: number) => Promise<void>;
}

export default function PriceStockForm({
    price,
    stock,
    onSubmit
}: PriceStockFormProps) {

    const [newPrice, setNewPrice] = useState(String(price))
    const [newStock, setNewStock] = useState(String(stock))

    return (

        <form
            onSubmit={async (e) => {
                e.preventDefault()

                await onSubmit(
                    Number(newPrice),
                    Number(newStock)
                )
            }}
            className="flex flex-col gap-3 max-w-md mt-5"
        >

            <h2 className="text-xl font-bold">
                Update Price and Stock
            </h2>

            <label>Price</label>

            <input
                type="number"
                step="any"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="border p-2"
            />

            <label>Stock</label>

            <input
                type="number"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                className="border p-2"
            />

            <button
                type="submit"
                className="bg-blue-600 text-white p-2"
            >
                Update
            </button>

        </form>
    )
}