import { Product } from "../types/product";
import Link from "next/link";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }: {product: Product}) {
    return (
        <div className={styles.card}>
            <h2 className={styles.title}>{product.name}</h2>

            <p>
    Category: 
    <Link
        href={`/products/category/${encodeURIComponent(product.category)}`}
        className="text-blue-600 underline"
    >
        {product.category}
    </Link>
</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>

            <p>{product.description ?? "No description"}</p>

            <p>{product.isActive ? "Active" : "Inactive"}</p>

            <Link className={styles.link}
                href={`/products/${product.id}`}>
                View details
            </Link>
        </div>
    )
}