"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {

    const pathname = usePathname();

    return (
        <nav className="flex gap-5 p-4 bg-gray-800 text-white">

            <Link href="/"
                className={pathname === "/" ? "text-blue-400" : ""}>
                Home
            </Link>

            <Link href="/products"
                className={pathname === "/products" || pathname.startsWith("/products/") ? "text-blue-400" : ""}>
                Products
            </Link>

            <Link href="/about"
                className={pathname === "/about" ? "text-blue-400" : ""}>
                About
            </Link>

            <Link href="/help"
                className={pathname === "/help" ? "text-blue-400" : ""}>
                Help
            </Link>

            <Link href="/rendering">
                Rendering
            </Link>

        </nav>
    )
}