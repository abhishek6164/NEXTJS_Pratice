import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div>
      <h1>About Us</h1>
      <p>Welcome to the about page of our website.</p>

          <p>We are dedicated to providing the best service possible.</p>
          <div className=''>
              <ul className='flex gap-10 px-10 py-10  items-center'>
                  <li> <Link href="/about/team" className='text-blue-400'>Team Member </Link></li>
                    <li><Link href="/about/company" className='text-blue-400'>Company History</Link></li>
              </ul>
          </div>
    </div>
  )
}

export default page
