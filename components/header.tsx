"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/rooms", label: "Rooms" },
    { href: "/booking", label: "Booking" },
    { href: "/contact", label: "Contact" },
  ]

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-serif text-primary-foreground tracking-wider">
              SEASIDE RESORT
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors text-sm tracking-widest uppercase ${
                  isActive(link.href)
                    ? "text-gold"
                    : "text-primary-foreground/80 hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 ml-4 pl-4 border-l border-primary-foreground/20">
              <Button
                variant="ghost"
                size="sm"
                className="text-primary-foreground/80 hover:text-gold hover:bg-transparent"
                asChild
              >
                <Link href="/login">
                  <User size={18} className="mr-2" />
                  Login
                </Link>
              </Button>
              <Button
                size="sm"
                className="bg-gold hover:bg-gold/90 text-navy"
                asChild
              >
                <Link href="/register">Register</Link>
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-primary-foreground p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-primary-foreground/20">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-3 transition-colors text-sm tracking-widest uppercase ${
                  isActive(link.href)
                    ? "text-gold"
                    : "text-primary-foreground/80 hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-4 mt-4 border-t border-primary-foreground/20">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-primary-foreground/30 text-primary-foreground"
                asChild
              >
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>Login</Link>
              </Button>
              <Button
                size="sm"
                className="flex-1 bg-gold hover:bg-gold/90 text-navy"
                asChild
              >
                <Link href="/register" onClick={() => setIsMenuOpen(false)}>Register</Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
