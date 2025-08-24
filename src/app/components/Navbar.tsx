import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className="flex bg-blue-600 p-4 font-bold text-red-600 justify-between">
        <Link href="/">home page</Link>
        <Link href="/about">about</Link>
        <Link href="/contact">contact</Link>
    </div>
  )
}

export default Navbar