import Link from "next/link"

export default function Rendering() {

    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-4">
                Rendering Methods
            </h1>

            <div className="flex flex-col gap-3">

                <Link href="/rendering/csr">
                    Client-Side Rendering (CSR)
                </Link>

                <Link href="/rendering/ssr">
                    Server-Side Rendering (SSR)
                </Link>

                <Link href="/rendering/ssg">
                    Static Site Generation (SSG)
                </Link>

            </div>

        </div>
    )
}