import { products } from "../app/data/products";

export default function Home() {

    const totalProducts = products.length;

    const activeProducts = products.filter(
        (p) => p.isActive === true
    ).length;

    const totalStock = products.reduce(
        (sum, p) => sum + p.stock, 0
    );

    return (
        <>
            <h1>Product Inventory Dashboard</h1>

            <p>Manage and monitor your product inventory.</p>

            <p>Total Products: {totalProducts}</p>

            <p>Active Products: {activeProducts}</p>

            <p>Total Stock: {totalStock}</p>
        </>
    )
}