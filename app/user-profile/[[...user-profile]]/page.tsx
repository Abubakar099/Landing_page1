'use client'

import { UserProfile } from '@clerk/nextjs'

export default function UserProfilePage() {
  return (
    <div className="min-h-screen px-4 py-16">
      <UserProfile />
    </div>
  )
}
