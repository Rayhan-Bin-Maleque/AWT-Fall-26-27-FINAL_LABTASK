import { products } from "../../data/products";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductDetails({ params }: {
    params: Promise<{
        id: string
    }>
}) {
    const { id } = await params;

    const product = products.find(
        (p) => p.id === Number(id)
    );

    if (product == undefined) {
        notFound();
    }

    return (
        <>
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

            <Link href="/products">Back to products</Link>
        </>
    )
}