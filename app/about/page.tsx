"use client"

import { useState } from "react"
import Link from "next/link"
import { Waves, Sun, UtensilsCrossed, Sparkles, Users, Award, Clock, Heart, ArrowRight, X, Dumbbell, Anchor, TreePalm, Wine, Leaf, Ship } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

interface FeatureDetail {
  id: string
  icon: React.ElementType
  title: string
  shortDescription: string
  fullDescription: string
  highlights: string[]
  image: string
  hours?: string
  location?: string
}

const features: FeatureDetail[] = [
  {
    id: "beachfront",
    icon: Waves,
    title: "Beachfront Location",
    shortDescription: "Direct access to pristine white sand beaches and crystal-clear waters.",
    fullDescription: "Our resort is nestled along one of the most beautiful coastlines in the region. Every property in our collection offers direct or near-direct access to pristine white sand beaches with crystal-clear turquoise waters. Whether you want to swim, snorkel, or simply relax by the shore, our beachfront location puts paradise at your doorstep.",
    highlights: [
      "Private beach access for all guests",
      "Complimentary beach chairs and umbrellas",
      "Beachside bar and refreshment service",
      "Water sports equipment rental",
      "Lifeguard on duty from 8 AM - 6 PM",
      "Beach cleanup daily for pristine conditions"
    ],
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop",
    location: "All properties within 200m of shoreline"
  },
  {
    id: "sunshine",
    icon: Sun,
    title: "Year-Round Sunshine",
    shortDescription: "Perfect tropical climate for your vacation any time of year.",
    fullDescription: "Blessed with a perfect tropical climate, our resort enjoys over 300 days of sunshine annually. The warm, consistent weather makes it an ideal destination any time of year. Gentle sea breezes keep temperatures comfortable even during the warmest months, while our winter season offers pleasant warmth perfect for escaping colder climates.",
    highlights: [
      "Average temperature: 28-32°C (82-90°F)",
      "300+ sunny days per year",
      "Dry season: November to April",
      "Gentle tropical breezes year-round",
      "Perfect water temperature for swimming",
      "Stunning sunsets over the ocean daily"
    ],
    image: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=800&h=500&fit=crop",
  },
  {
    id: "dining",
    icon: UtensilsCrossed,
    title: "Fine Dining",
    shortDescription: "World-class restaurants serving fresh seafood and international cuisine.",
    fullDescription: "Embark on a culinary journey at our award-winning restaurants. Our executive chefs combine fresh, locally-sourced ingredients with international techniques to create unforgettable dining experiences. From fresh-caught seafood to authentic Thai cuisine, from Mediterranean flavors to classic Western dishes, every meal is a celebration of flavor.",
    highlights: [
      "The Ocean Pearl - Fine dining with sea views",
      "Coral Kitchen - International buffet breakfast",
      "Beach Grill - Casual seaside BBQ and cocktails",
      "Sunrise Cafe - Coffee, pastries, and light bites",
      "Private dining experiences available",
      "Room service 24/7"
    ],
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop",
    hours: "6:30 AM - 11:00 PM (varies by restaurant)"
  },
  {
    id: "amenities",
    icon: Sparkles,
    title: "Luxury Amenities",
    shortDescription: "Spa, infinity pools, fitness center, and exclusive beach cabanas.",
    fullDescription: "Indulge in world-class amenities designed for your ultimate comfort and relaxation. Our resort features multiple infinity pools overlooking the ocean, a full-service spa offering traditional and modern treatments, a state-of-the-art fitness center, and exclusive beach cabanas. Every detail has been crafted to exceed your expectations.",
    highlights: [
      "Oceanview infinity pool with swim-up bar",
      "Serenity Spa with 12 treatment rooms",
      "24-hour fitness center with ocean views",
      "Private beach cabanas (reservation required)",
      "Kids pool and play area",
      "Evening entertainment and live music"
    ],
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=500&fit=crop",
    hours: "Pool: 7 AM - 9 PM | Spa: 9 AM - 9 PM | Gym: 24/7"
  },
  {
    id: "wellness",
    icon: Dumbbell,
    title: "Wellness Center",
    shortDescription: "Rejuvenate your body and mind with our comprehensive wellness programs.",
    fullDescription: "Our wellness center is a sanctuary for those seeking balance and rejuvenation. We offer a comprehensive range of programs including yoga sessions overlooking the ocean, meditation classes, personal training, and wellness consultations. Our certified instructors and therapists are dedicated to helping you achieve your wellness goals.",
    highlights: [
      "Daily sunrise yoga on the beach",
      "Meditation and mindfulness sessions",
      "Personal training with certified coaches",
      "Wellness consultation and programs",
      "Healthy cuisine options at all restaurants",
      "Detox and cleanse retreats"
    ],
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=500&fit=crop",
    hours: "Classes from 6 AM - 8 PM daily"
  },
  {
    id: "activities",
    icon: Anchor,
    title: "Water Activities",
    shortDescription: "Explore the ocean with our range of exciting water sports and excursions.",
    fullDescription: "Dive into adventure with our extensive water activities program. From snorkeling in vibrant coral reefs to kayaking along the coastline, jet skiing across the waves, or peaceful stand-up paddleboarding at sunset, there is something for every level of adventure seeker. Our trained instructors ensure safety while maximizing your fun.",
    highlights: [
      "Snorkeling and scuba diving excursions",
      "Kayak and paddleboard rentals",
      "Jet ski and banana boat rides",
      "Sunset sailing cruises",
      "Fishing trips (half-day and full-day)",
      "Glass-bottom boat tours"
    ],
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop",
    hours: "Activity center: 8 AM - 6 PM"
  },
]

const additionalFeatures = [
  { icon: TreePalm, title: "Tropical Gardens", description: "Lush landscaped grounds with exotic plants" },
  { icon: Wine, title: "Wine Cellar", description: "Curated collection of fine wines" },
  { icon: Leaf, title: "Eco-Friendly", description: "Sustainable practices throughout" },
  { icon: Ship, title: "Yacht Charter", description: "Private yacht experiences available" },
]

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Guests" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Clock, value: "24/7", label: "Concierge Service" },
  { icon: Heart, value: "4.9", label: "Guest Rating" },
]

export default function AboutPage() {
  const [selectedFeature, setSelectedFeature] = useState<FeatureDetail | null>(null)

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">
        {/* Underwater coral background */}
        <div 
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `url('/images/underwater-coral.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 -z-5 bg-navy/60" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif text-primary-foreground tracking-wider mb-6">
            About Us
          </h1>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg leading-relaxed">
            Welcome to Seaside Resort, where luxury meets the tranquility of the sea.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <span className="text-gold text-sm uppercase tracking-widest mb-4 block">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-serif text-navy tracking-wider mb-6">
                Welcome to Paradise
              </h2>
              <div className="w-16 h-0.5 bg-gold mb-6" />
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Nestled along the breathtaking coastline, Seaside Resort offers an unparalleled 
                  escape where luxury meets natural beauty. For over 15 years, we have been 
                  providing exceptional hospitality to travelers from around the world.
                </p>
                <p>
                  Our resort features eight distinct beachfront properties across stunning coastal 
                  locations, each designed to offer maximum comfort with stunning sea views. From 
                  intimate starter rooms perfect for solo travelers to luxurious private villas 
                  ideal for honeymooners, we have accommodations to suit every need.
                </p>
                <p>
                  At Seaside Resort, we believe that every guest deserves an extraordinary experience. 
                  Our dedicated team works tirelessly to ensure your stay is nothing short of perfect, 
                  creating memories that will last a lifetime.
                </p>
              </div>
              <Button className="mt-8 bg-ocean hover:bg-ocean/90 text-primary-foreground" asChild>
                <Link href="/rooms">Explore Our Rooms <ArrowRight className="ml-2" size={18} /></Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop" 
                  alt="Seaside Resort pool area with ocean view" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gold text-navy p-6 rounded-lg shadow-lg">
                <div className="text-3xl font-serif font-bold">15+</div>
                <div className="text-sm uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-gold" />
                </div>
                <div className="text-3xl font-serif text-primary-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-primary-foreground/70 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision & Mission */}
      <section className="py-20 bg-sand/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-gold text-sm uppercase tracking-widest mb-4 block">What Drives Us</span>
              <h2 className="text-3xl md:text-4xl font-serif text-navy tracking-wider mb-4">Our Vision & Mission</h2>
              <div className="w-24 h-0.5 bg-gold mx-auto" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-serif text-navy mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To be the premier beachfront resort destination, recognized globally for 
                  exceptional hospitality, sustainable practices, and creating unforgettable 
                  memories for every guest who walks through our doors.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We envision a world where luxury and nature coexist harmoniously, where 
                  every vacation becomes a transformative experience that renews the spirit.
                </p>
              </div>
              <div className="bg-card p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-serif text-navy mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We are committed to providing world-class accommodations and services that 
                  exceed expectations. Every interaction, every amenity, and every detail is 
                  designed with our guests well-being in mind.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Through sustainable tourism practices, we aim to preserve the natural beauty 
                  that makes our location special while contributing positively to local communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Features Section */}
      <section className="py-20 bg-background relative">
        <div className="container mx-auto px-4 relative z-20">
          <div className="text-center mb-16">
            <span className="text-gold text-sm uppercase tracking-widest mb-4 block">Discover</span>
            <h2 className="text-3xl md:text-4xl font-serif text-navy tracking-wider mb-4">Resort Experiences</h2>
            <div className="w-24 h-0.5 bg-gold mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Click on any experience below to discover more about what awaits you at Seaside Resort.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature) => (
              <button
                key={feature.id}
                onClick={() => setSelectedFeature(feature)}
                className="bg-card p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-left group cursor-pointer border-2 border-transparent hover:border-gold/30"
              >
                <div className="w-16 h-16 rounded-full bg-ocean/10 flex items-center justify-center mb-6 group-hover:bg-ocean/20 transition-colors group-hover:scale-110 duration-300">
                  <feature.icon className="w-8 h-8 text-ocean" />
                </div>
                <h3 className="text-xl font-serif text-navy mb-3 group-hover:text-ocean transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{feature.shortDescription}</p>
                <span className="text-gold text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>

          {/* Additional Features Grid */}
          <div className="mt-16 max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif text-navy text-center mb-8">More to Explore</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {additionalFeatures.map((feature) => (
                <div key={feature.title} className="text-center p-4 bg-card rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-ocean/10 flex items-center justify-center mx-auto mb-3">
                    <feature.icon className="w-6 h-6 text-ocean" />
                  </div>
                  <h4 className="font-medium text-navy mb-1">{feature.title}</h4>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Detail Modal */}
      {selectedFeature && (
        <div className="fixed inset-0 bg-navy/80 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-card rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="relative">
              <img 
                src={selectedFeature.image} 
                alt={selectedFeature.title}
                className="w-full h-64 md:h-80 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedFeature(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-navy/80 text-primary-foreground flex items-center justify-center hover:bg-navy transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-4 left-4 bg-gold text-navy px-4 py-2 rounded-full">
                <selectedFeature.icon className="w-5 h-5 inline-block mr-2" />
                <span className="font-medium">{selectedFeature.title}</span>
              </div>
            </div>
            
            <div className="p-8">
              <h3 className="text-2xl md:text-3xl font-serif text-navy mb-4">{selectedFeature.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">{selectedFeature.fullDescription}</p>
              
              {(selectedFeature.hours || selectedFeature.location) && (
                <div className="flex flex-wrap gap-4 mb-6 text-sm">
                  {selectedFeature.hours && (
                    <div className="bg-sand/50 px-4 py-2 rounded-full">
                      <Clock size={14} className="inline-block mr-2 text-ocean" />
                      {selectedFeature.hours}
                    </div>
                  )}
                  {selectedFeature.location && (
                    <div className="bg-sand/50 px-4 py-2 rounded-full">
                      <Waves size={14} className="inline-block mr-2 text-ocean" />
                      {selectedFeature.location}
                    </div>
                  )}
                </div>
              )}
              
              <h4 className="text-lg font-serif text-navy mb-4">Highlights</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {selectedFeature.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-gold text-xs font-bold">{index + 1}</span>
                    </div>
                    <span className="text-muted-foreground text-sm">{highlight}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-ocean hover:bg-ocean/90 text-primary-foreground" asChild>
                  <Link href="/booking">Book Your Experience</Link>
                </Button>
                <Button variant="outline" className="border-ocean text-ocean hover:bg-ocean hover:text-primary-foreground" asChild>
                  <Link href="/contact">Ask a Question</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-ocean/20 to-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-navy tracking-wider mb-4">Ready to Experience Paradise?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-lg">
            Book your stay today and discover why thousands of guests choose Seaside Resort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gold hover:bg-gold/90 text-navy font-medium px-8" asChild>
              <Link href="/booking">Book Now <ArrowRight className="ml-2" size={18} /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-ocean text-ocean hover:bg-ocean hover:text-primary-foreground" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
