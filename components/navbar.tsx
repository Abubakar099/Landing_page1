'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Features', href: '#features' },
    { label: 'Solution', href: '#solution' },
    { label: 'Pricing', href: '#pricing' },
  ]

  return (
    <nav className="fixed top-0 w-full text-white backdrop-blur-md  z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-yellow-400 text-sm">C</span>
            </div>
            <span className="text-foreground">Claude</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Theme + Auth */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Show
              when="signed-in"
              fallback={
                <div className="flex items-center gap-2">
                  <SignInButton>
                    <Button variant="ghost" size="sm">Log in</Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button size="sm">Sign up</Button>
                  </SignUpButton>
                </div>
              }
            >
              {/* This is your Avatar when logged in */}
              <UserButton 
                userProfileMode="navigation"
                userProfileUrl="/user-profile"
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    userButtonAvatarBox: "w-9 h-9" // Custom size for the avatar
                  }
                }}
              />
            </Show>
          </div>


          {/* Mobile Button */}
          <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block px-4 py-2 text-foreground hover:bg-muted rounded"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <div className="flex flex-col gap-2 px-4 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Theme</span>
                <ThemeToggle />
              </div>
              <Show
                when="signed-in"
                fallback={
                  <div className="flex items-center gap-2">
                    <SignInButton>
                      <Button variant="ghost" size="sm" className="w-full">Log in</Button>
                    </SignInButton>
                    <SignUpButton>
                      <Button size="sm" className="w-full">Sign up</Button>
                    </SignUpButton>
                  </div>
                }
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Account</span>
                  <UserButton
                    userProfileMode="navigation"
                    userProfileUrl="/user-profile"
                    afterSignOutUrl="/"
                    appearance={{
                      elements: {
                        userButtonAvatarBox: "w-8 h-8"
                      }
                    }}
                  />
                </div>
              </Show>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
