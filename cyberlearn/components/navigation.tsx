"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black">
          <span className="text-primary">Tech</span>
          <span className="text-secondary">Learner</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <Link
            href="/"
            className={`font-semibold transition-colors ${isActive("/") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            Home
          </Link>
          <Link
            href="/courses"
            className={`font-semibold transition-colors ${isActive("/courses") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            Courses
          </Link>
          <Link
            href="/certificates"
            className={`font-semibold transition-colors ${isActive("/certificates") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            Certificates
          </Link>
          <Link
            href="/admin"
            className={`font-semibold transition-colors ${isActive("/admin") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            Admin
          </Link>
          <Link
            href="/about"
            className={`font-semibold transition-colors text-[10px] opacity-40 ${isActive("/about") ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            About
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card/50 backdrop-blur">
          <div className="px-4 py-4 space-y-4">
            <Link href="/" className="block font-semibold text-primary" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link
              href="/courses"
              className="block font-semibold text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>
            <Link
              href="/certificates"
              className="block font-semibold text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              Certificates
            </Link>
            <Link
              href="/admin"
              className="block font-semibold text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              Admin
            </Link>
            <Link
              href="/about"
              className="block font-semibold text-muted-foreground hover:text-foreground"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
