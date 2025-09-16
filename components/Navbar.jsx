import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <div className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
            <h2 className="text-2xl font-bold">
                <Link href="/">My Website</Link>
            </h2>
            <nav>
                <ul className="flex gap-8">
                    <li><Link href="/home" className="hover:text-gray-300 cursor-pointer transition-colors">Home</Link></li>
                    <li><Link href="/about" className="hover:text-gray-300 cursor-pointer transition-colors">About</Link></li>
                    <li><Link href="/courses" className="hover:text-gray-300 cursor-pointer transition-colors">Courses</Link></li>
                    <li><Link href="/product" className="hover:text-gray-300 cursor-pointer transition-colors">Products</Link></li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar
