import Link from "next/link";

export default function NotFound() {
    return (
        <>
            <h1>404 - Not Found</h1>

            <p>Your requested resource is not found.</p>

            <Link href="/products">
                Back to products
            </Link>
        </>
    )
}