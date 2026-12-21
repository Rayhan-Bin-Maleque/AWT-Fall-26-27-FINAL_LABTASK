import { Product } from "../types/product";

export const products: Product[] = [
    {
        id: 1,
        name: "Laptop",
        description: "Gaming Laptop",
        price: 75000,
        stock: 10,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-18"
    },
    {
        id: 2,
        name: "Mobile Phone",
        description: "Android Smartphone",
        price: 25000,
        stock: 20,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-18"
    },
    {
        id: 3,
        name: "Chair",
        description: "Office Chair",
        price: 5000,
        stock: 15,
        category: "Furniture",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-18"
    },
    {
        id: 4,
        name: "Table",
        description: "Wooden Table",
        price: 8000,
        stock: 5,
        category: "Furniture",
        isActive: false,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-18"
    },
    {
        id: 5,
        name: "Shirt",
        description: null,
        price: 1200,
        stock: 30,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-18"
    },
    {
        id: 6,
        name: "Jeans",
        description: "Blue Denim Jeans",
        price: 1800,
        stock: 25,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-18"
    }
]