"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { Star, ArrowRight, Waves, MapPin, Calendar } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

interface Sparkle {
  id: number
  x: number
  y: number
  size: number
  delay: number
}

function StarWithSparkles({ 
  filled, 
  onClick, 
  onMouseEnter, 
  onMouseLeave,
  index 
}: { 
  filled: boolean
  onClick: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
  index: number
}) {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])
  const [isAnimating, setIsAnimating] = useState(false)

  const createSparkles = useCallback(() => {
    const newSparkles: Sparkle[] = []
    for (let i = 0; i < 8; i++) {
      newSparkles.push({
        id: Date.now() + i,
        x: Math.random() * 40 - 20,
        y: Math.random() * 40 - 20,
        size: Math.random() * 6 + 2,
        delay: Math.random() * 0.2,
      })
    }
    setSparkles(newSparkles)
    setIsAnimating(true)
    
    setTimeout(() => {
      setSparkles([])
      setIsAnimating(false)
    }, 700)
  }, [])

  const handleClick = () => {
    createSparkles()
    onClick()
  }

  return (
    <button
      onClick={handleClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="relative transition-transform hover:scale-125 focus:outline-none focus:scale-125"
      aria-label={`Rate ${index + 1} stars`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <span
          key={sparkle.id}
          className="absolute pointer-events-none"
          style={{
            left: '50%',
            top: '50%',
            width: sparkle.size,
            height: sparkle.size,
            backgroundColor: '#FFD700',
            borderRadius: '50%',
            boxShadow: '0 0 6px 2px rgba(255, 215, 0, 0.8)',
            animation: `sparkle-burst 0.6s ease-out forwards`,
            animationDelay: `${sparkle.delay}s`,
            transform: `translate(-50%, -50%)`,
            '--sparkle-x': `${sparkle.x}px`,
            '--sparkle-y': `${sparkle.y}px`,
          } as React.CSSProperties}
        />
      ))}
      
      {/* Glow effect when clicking */}
      {isAnimating && (
        <span 
          className="absolute inset-0 rounded-full animate-ping"
          style={{
            backgroundColor: 'rgba(255, 215, 0, 0.4)',
            transform: 'scale(1.5)',
          }}
        />
      )}
      
      <Star
        size={32}
        className={`transition-all duration-300 ${
          filled
            ? "fill-gold text-gold drop-shadow-[0_0_8px_rgba(255,215,0,0.6)]"
            : "fill-transparent text-primary-foreground/40 hover:text-gold/60"
        } ${isAnimating ? "scale-110" : ""}`}
      />
    </button>
  )
}

export default function Home() {
  const [rating, setRating] = useState(0) // Start with 0 (no rating)
  const [hoveredStar, setHoveredStar] = useState<number | null>(null)

  const displayRating = hoveredStar !== null ? hoveredStar : rating

  const getRatingText = (r: number) => {
    if (r === 0) return "Click the stars to rate your experience"
    if (r === 5) return "Experience 5-star luxury by the sea"
    if (r === 4) return "Excellent beachfront experience awaits"
    if (r === 3) return "Great oceanside accommodations"
    if (r === 2) return "Good seaside getaway"
    return "Simple coastal retreat"
  }

  return (
    <main className="min-h-screen">
      <style jsx>{`
        @keyframes sparkle-burst {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--sparkle-x)), calc(-50% + var(--sparkle-y))) scale(0);
          }
        }
      `}</style>
      
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-start pt-32 md:pt-40">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-ocean/80 to-background -z-10" />
        
        {/* Beach image overlay */}
        <div 
          className="absolute inset-0 -z-5"
          style={{
            backgroundImage: `url('/images/beach-hero.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            opacity: 0.9,
            maskImage: 'linear-gradient(to bottom, black 40%, transparent 75%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 75%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary-foreground tracking-[0.2em] mb-6 text-balance">
            SEASIDE RESORT
          </h1>

          {/* Interactive Star Rating */}
          <div className="flex items-center justify-center gap-1 mb-4">
            <div className="hidden md:block w-16 lg:w-24 h-0.5 bg-gold/60" />
            <div className="flex gap-2 px-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarWithSparkles
                  key={star}
                  index={star - 1}
                  filled={star <= displayRating}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(null)}
                />
              ))}
            </div>
            <div className="hidden md:block w-16 lg:w-24 h-0.5 bg-gold/60" />
          </div>

          <p className="text-primary-foreground/90 text-lg md:text-xl font-light tracking-wide mb-4 min-h-[1.75rem]">
            {getRatingText(displayRating)}
          </p>
          
          {rating > 0 && (
            <p className="text-gold/80 text-sm mb-6 animate-fade-in">
              Your rating: {rating}/5 stars - Click again to change
            </p>
          )}

          <p className="text-primary-foreground/70 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Where Waves Meet Luxury - Your Perfect Escape Awaits
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gold hover:bg-gold/90 text-navy font-semibold px-8 shadow-lg shadow-gold/30"
              asChild
            >
              <Link href="/booking">
                Book Now
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
            <Button
              size="lg"
              className="bg-ocean hover:bg-ocean/90 text-primary-foreground font-semibold px-8 shadow-lg shadow-ocean/30 border-2 border-primary-foreground/20"
              asChild
            >
              <Link href="/rooms">
                View Rooms
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 rounded-full bg-foreground/50 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-navy tracking-wider mb-4">
              Where Every Wave Tells a Story
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Discover luxury accommodations with direct beach access, world-class amenities, 
              and unforgettable ocean views.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-card rounded-xl shadow-lg">
              <div className="w-16 h-16 rounded-full bg-ocean/10 flex items-center justify-center mx-auto mb-4">
                <Waves className="w-8 h-8 text-ocean" />
              </div>
              <h3 className="text-xl font-serif text-navy mb-2">Beachfront</h3>
              <p className="text-muted-foreground text-sm">
                All rooms within 200m of pristine beaches
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-xl shadow-lg">
              <div className="w-16 h-16 rounded-full bg-ocean/10 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-ocean" />
              </div>
              <h3 className="text-xl font-serif text-navy mb-2">8+ Locations</h3>
              <p className="text-muted-foreground text-sm">
                Choose from our exclusive beach properties
              </p>
            </div>

            <div className="text-center p-6 bg-card rounded-xl shadow-lg">
              <div className="w-16 h-16 rounded-full bg-ocean/10 flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-ocean" />
              </div>
              <h3 className="text-xl font-serif text-navy mb-2">From $89/night</h3>
              <p className="text-muted-foreground text-sm">
                Affordable luxury for every traveler
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              className="border-ocean text-ocean hover:bg-ocean hover:text-primary-foreground"
              asChild
            >
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="ml-2" size={16} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
