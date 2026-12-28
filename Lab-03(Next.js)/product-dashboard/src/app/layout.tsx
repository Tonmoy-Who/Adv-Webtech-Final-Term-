import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./custom_components/Navbar";
/*suspense is used to wrap the Navbar component to handle loading states
nestjs er version error*/
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Product Dashboard",
  description: "Product Inventory Application",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      //used to suppress hydration warnings in React  when server-rendered content doesn't match the client-rendered content
      suppressHydrationWarning 
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
   <head>
        <script dangerouslySetInnerHTML={{ __html: `try { if (localStorage.getItem("theme") === "dark") document.documentElement.classList.add("dark") } catch (e) {}` }} />
    </head>
    <body className="min-h-full flex flex-col bg-white text-black dark:bg-gray-900 dark:text-gray-100">
    <Suspense fallback={<div>Loading...</div>}>
      <Navbar />
    </Suspense>
    <main className="w-full max-w-5xl mx-auto px-4 py-6">{children}</main>
  </body>
  </html>
  );
}