import Link from "next/link";

export default function Rendering() {
    return (
        <nav className="flex gap-4">
            <Link className="underline hover:text-brand" href="/rendering/csr">CSR</Link>
            <Link className="underline hover:text-brand" href="/rendering/ssr">SSR</Link>
            <Link className="underline hover:text-brand" href="/rendering/ssg">SSG</Link>
        </nav>
    )
}