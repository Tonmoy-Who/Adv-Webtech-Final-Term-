"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { useState } from "react";
import Button from "./Button";

export default function Navbar() {

// used to get the current pathname using the usePathname hook
    const pathname = usePathname()
    const [open, setOpen] = useState<boolean>(false)
//used to check the current path and apply styles to the active link
    const linkStyle = (path: string) => `hover:text-brand ${(pathname === path) ? ("font-bold underline") : ("")}`

    return (
        <nav className="p-4 border-b border-gray-300 dark:border-gray-700">
            <div className="md:hidden">
                <Button text="Menu" variant="secondary" onClick={() => setOpen(!open)}></Button>
            </div>
            <div className={`${(open) ? ("flex") : ("hidden")} flex-col gap-3 my-2 md:flex md:flex-row`}>
                <Link className={linkStyle("/")} href="/" onClick={() => setOpen(false)}>Home</Link>
                <Link className={linkStyle("/products")} href="/products" onClick={() => setOpen(false)}>Products</Link>
                <Link className={linkStyle("/about")} href="/about" onClick={() => setOpen(false)}>About</Link>
                <Link className={linkStyle("/help")} href="/help" onClick={() => setOpen(false)}>Help</Link>
            </div>
            <ThemeToggle></ThemeToggle>
        </nav>
    )
}

