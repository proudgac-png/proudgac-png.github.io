"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif tracking-wider">SEASIDE RESORT</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Your luxury beachfront destination. Experience the perfect blend of 
              comfort, elegance, and natural beauty by the sea.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/SEASIDE_resortxx"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://instagram.com/SEASIDE_resortxx"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com/SEASIDE_resortxx"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://youtube.com/@SEASIDE_resortxx"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif mb-4 text-gold">Contact Info</h4>
            <div className="space-y-3 text-sm text-primary-foreground/70">
              <p>
                <span className="block text-primary-foreground">Phone / LINE ID:</span>
                094-xxx-xxxx
              </p>
              <p>
                <span className="block text-primary-foreground">Email:</span>
                reservations@seasideresort.com
              </p>
              <p>
                <span className="block text-primary-foreground">Social Media:</span>
                @SEASIDE_resortxx
              </p>
              <p>
                <span className="block text-primary-foreground">Address:</span>
                123 Beachfront Avenue<br />
                Seaside Bay, Coastal Region
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Seaside Resort. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-gold transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-gold transition-colors">Cancellation Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
