'use client'

import { SignUp } from '@clerk/nextjs'

export default function SignUpPage() {
  return (
    <div className="min-h-screen grid place-items-center px-4 py-16">
      <SignUp />
    </div>
  )
}
