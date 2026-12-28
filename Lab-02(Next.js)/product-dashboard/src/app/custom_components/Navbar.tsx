"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {

// used to get the current pathname using the usePathname hook
    const pathname = usePathname()
//used to check the current path and apply styles to the active link
    const linkStyle = (path: string) => (
        pathname === path) ? ("font-bold underline") : ("")

    return (
        <nav className="flex gap-4 p-4 border-b">
            <Link className={linkStyle("/")} href="/">Home</Link>
            <Link className={linkStyle("/products")} href="/products">Products</Link>
            <Link className={linkStyle("/about")} href="/about">About</Link>
            <Link className={linkStyle("/help")} href="/help">Help</Link>
        </nav>
    )
}

