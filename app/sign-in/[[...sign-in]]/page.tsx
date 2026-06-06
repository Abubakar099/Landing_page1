'use client'

import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="min-h-screen grid place-items-center px-4 py-16">
      <SignIn />
    </div>
  )
}
