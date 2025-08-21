import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
      <button >
        <Link href="/register">
        Register
        </Link>
      </button>
      <button >
        <Link href="/login">
        Login
        </Link>
      </button>
    </div>
  )
}

export default page