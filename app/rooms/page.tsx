"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Users, Bed, Maximize, Check, Search, SlidersHorizontal, X, MapPin, Briefcase, Heart, Baby, Plane, Sparkles } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Room {
  id: string
  name: string
  description: string
  price: number
  capacity: string
  maxGuests: number
  beds: string
  size: string
  image: string
  features: string[]
  recommended: string
  recommendedIcon: React.ElementType
  location: string
  distanceToBeach: string
  type: string
}

const rooms: Room[] = [
  // Budget / Solo Travelers
  {
    id: "backpacker",
    name: "Backpacker Bungalow",
    description: "Cozy and affordable beachside bungalow perfect for solo adventurers and budget-conscious travelers seeking a tropical escape.",
    price: 89,
    capacity: "1-2 Adults",
    maxGuests: 2,
    beds: "1 Double Bed",
    size: "22 m\u00b2",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&h=400&fit=crop",
    features: ["Garden view", "Shared pool access", "Free WiFi", "A/C", "Beach towels"],
    recommended: "Solo Travelers",
    recommendedIcon: Plane,
    location: "Palm Beach Estate",
    distanceToBeach: "150m from beach",
    type: "budget",
  },
  {
    id: "starter",
    name: "Starter Room",
    description: "Comfortable and affordable option perfect for solo travelers or budget-conscious guests looking for a beachside retreat.",
    price: 109,
    capacity: "1-2 Adults",
    maxGuests: 2,
    beds: "1 Double Bed",
    size: "28 m\u00b2",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop",
    features: ["Garden view", "En-suite bathroom", "Free WiFi", "A/C", "Mini fridge"],
    recommended: "Budget Travelers",
    recommendedIcon: Plane,
    location: "Coral Bay Resort",
    distanceToBeach: "200m from beach",
    type: "starter",
  },
  // Couples / Romantic
  {
    id: "suite",
    name: "Ocean View Suite",
    description: "Perfect for couples seeking a romantic seaside escape with stunning panoramic ocean views and premium amenities.",
    price: 199,
    capacity: "2 Adults",
    maxGuests: 2,
    beds: "1 King Bed",
    size: "45 m\u00b2",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop",
    features: ["Ocean view balcony", "Rain shower", "Mini bar", "Room service", "Romantic turndown"],
    recommended: "Couples",
    recommendedIcon: Heart,
    location: "Main Beach Resort",
    distanceToBeach: "Beachfront",
    type: "suite",
  },
  {
    id: "honeymoon",
    name: "Honeymoon Hideaway",
    description: "Intimate sanctuary designed for newlyweds with private plunge pool, champagne service, and breathtaking sunset views.",
    price: 349,
    capacity: "2 Adults",
    maxGuests: 2,
    beds: "1 King Bed",
    size: "65 m\u00b2",
    image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=600&h=400&fit=crop",
    features: ["Private plunge pool", "Champagne on arrival", "Couples spa credit", "Sunset deck", "Butler service"],
    recommended: "Honeymooners",
    recommendedIcon: Heart,
    location: "Sunset Cove",
    distanceToBeach: "50m from beach",
    type: "romantic",
  },
  // Family
  {
    id: "family",
    name: "Family Beach House",
    description: "Spacious accommodation ideal for families with direct beach access, kids amenities, and plenty of room for everyone.",
    price: 349,
    capacity: "4-6 Guests",
    maxGuests: 6,
    beds: "2 Queen Beds + Sofa",
    size: "85 m\u00b2",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    features: ["Private terrace", "Kids play area", "Full kitchen", "BBQ facilities", "Baby amenities"],
    recommended: "Families",
    recommendedIcon: Baby,
    location: "Coral Bay Villa",
    distanceToBeach: "50m from beach",
    type: "family",
  },
  {
    id: "family-suite",
    name: "Family Ocean Suite",
    description: "Two-bedroom suite with separate living area, perfect for families who want comfort and space with ocean views.",
    price: 289,
    capacity: "4-5 Guests",
    maxGuests: 5,
    beds: "1 King + 2 Twin",
    size: "72 m\u00b2",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop",
    features: ["Two bedrooms", "Ocean view", "Kids welcome pack", "Connecting rooms available", "Game console"],
    recommended: "Families",
    recommendedIcon: Baby,
    location: "Main Beach Resort",
    distanceToBeach: "100m from beach",
    type: "family",
  },
  // Business
  {
    id: "executive",
    name: "Executive Suite",
    description: "Sophisticated suite with dedicated workspace, high-speed internet, and access to business center for corporate travelers.",
    price: 259,
    capacity: "1-2 Adults",
    maxGuests: 2,
    beds: "1 King Bed",
    size: "55 m\u00b2",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
    features: ["Work desk", "High-speed WiFi", "Business center access", "Meeting room credits", "Express laundry"],
    recommended: "Business",
    recommendedIcon: Briefcase,
    location: "Marina Bay Tower",
    distanceToBeach: "200m from beach",
    type: "business",
  },
  {
    id: "conference",
    name: "Conference Penthouse",
    description: "Premium penthouse suite with private meeting space, perfect for executives and corporate retreats with stunning views.",
    price: 499,
    capacity: "2-4 Adults",
    maxGuests: 4,
    beds: "2 King Beds",
    size: "120 m\u00b2",
    image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=600&h=400&fit=crop",
    features: ["Private meeting room", "Video conferencing", "Concierge service", "Airport transfer", "Rooftop access"],
    recommended: "Corporate",
    recommendedIcon: Briefcase,
    location: "Marina Bay Tower",
    distanceToBeach: "200m from beach",
    type: "business",
  },
  // Luxury / Premium
  {
    id: "villa",
    name: "Premium Villa",
    description: "Ultimate luxury villa with private infinity pool, dedicated butler service, and breathtaking panoramic sea views.",
    price: 599,
    capacity: "2-4 Guests",
    maxGuests: 4,
    beds: "1 King + 1 Queen",
    size: "150 m\u00b2",
    image: "https://images.unsplash.com/photo-1615571022219-eb45cf7faa9d?w=600&h=400&fit=crop",
    features: ["Private infinity pool", "Butler service", "Spa bathroom", "Sunset deck", "Private chef available"],
    recommended: "Luxury Seekers",
    recommendedIcon: Sparkles,
    location: "Sunset Cove",
    distanceToBeach: "100m from beach",
    type: "villa",
  },
  {
    id: "royal",
    name: "Royal Beach Villa",
    description: "Our most exclusive accommodation with direct beach access, private pool, personal staff, and unmatched luxury.",
    price: 899,
    capacity: "4-6 Guests",
    maxGuests: 6,
    beds: "2 King + 2 Queen",
    size: "250 m\u00b2",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop",
    features: ["Private beach area", "Infinity pool", "24/7 butler", "Private spa", "Yacht access", "Personal chef"],
    recommended: "VIP Guests",
    recommendedIcon: Sparkles,
    location: "Royal Cove Estate",
    distanceToBeach: "Private beach",
    type: "villa",
  },
  // Tourist / Groups
  {
    id: "tourist",
    name: "Tourist Friendly Room",
    description: "Perfect base for exploring with tour desk, luggage storage, and easy access to attractions and transportation.",
    price: 129,
    capacity: "2-3 Adults",
    maxGuests: 3,
    beds: "1 Queen + 1 Single",
    size: "35 m\u00b2",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop",
    features: ["Tour desk access", "Luggage storage", "Early check-in", "Late check-out", "Transport booking"],
    recommended: "Tourists",
    recommendedIcon: Plane,
    location: "Palm Beach Estate",
    distanceToBeach: "180m from beach",
    type: "tourist",
  },
  {
    id: "group",
    name: "Group Beach Lodge",
    description: "Spacious lodge perfect for friend groups or small teams with shared living space and multiple bedrooms.",
    price: 449,
    capacity: "6-8 Guests",
    maxGuests: 8,
    beds: "4 Queen Beds",
    size: "140 m\u00b2",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
    features: ["Large living area", "Full kitchen", "BBQ terrace", "Games room", "Beach equipment"],
    recommended: "Groups",
    recommendedIcon: Users,
    location: "Coral Bay Villa",
    distanceToBeach: "80m from beach",
    type: "group",
  },
]

const locations = [
  { name: "All Locations", value: "" },
  { name: "Main Beach Resort", value: "Main Beach Resort" },
  { name: "Coral Bay Villa", value: "Coral Bay Villa" },
  { name: "Coral Bay Resort", value: "Coral Bay Resort" },
  { name: "Palm Beach Estate", value: "Palm Beach Estate" },
  { name: "Sunset Cove", value: "Sunset Cove" },
  { name: "Marina Bay Tower", value: "Marina Bay Tower" },
  { name: "Royal Cove Estate", value: "Royal Cove Estate" },
]

const roomTypes = [
  { name: "All Types", value: "" },
  { name: "Budget", value: "budget" },
  { name: "Starter", value: "starter" },
  { name: "Suite", value: "suite" },
  { name: "Romantic", value: "romantic" },
  { name: "Family", value: "family" },
  { name: "Business", value: "business" },
  { name: "Villa", value: "villa" },
  { name: "Tourist", value: "tourist" },
  { name: "Group", value: "group" },
]

export default function RoomsPage() {
  const searchParams = useSearchParams()
  const typeFilter = searchParams.get("type")
  
  const [searchQuery, setSearchQuery] = useState("")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000])
  const [guestFilter, setGuestFilter] = useState<number | null>(null)
  const [locationFilter, setLocationFilter] = useState("")
  const [typeFilterState, setTypeFilterState] = useState(typeFilter || "")
  const [showFilters, setShowFilters] = useState(false)

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      // Type filter from URL or state
      const activeTypeFilter = typeFilterState || typeFilter
      if (activeTypeFilter && room.type !== activeTypeFilter) return false
      
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          room.name.toLowerCase().includes(query) ||
          room.description.toLowerCase().includes(query) ||
          room.location.toLowerCase().includes(query) ||
          room.recommended.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }
      
      // Price range
      if (room.price < priceRange[0] || room.price > priceRange[1]) return false
      
      // Guest filter
      if (guestFilter && room.maxGuests < guestFilter) return false
      
      // Location filter
      if (locationFilter && room.location !== locationFilter) return false
      
      return true
    })
  }, [searchQuery, priceRange, guestFilter, locationFilter, typeFilterState, typeFilter])

  const clearFilters = () => {
    setSearchQuery("")
    setPriceRange([0, 1000])
    setGuestFilter(null)
    setLocationFilter("")
    setTypeFilterState("")
  }

  const hasActiveFilters = searchQuery || priceRange[0] > 0 || priceRange[1] < 1000 || guestFilter || locationFilter || typeFilterState

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-b from-navy to-ocean/80">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-primary-foreground tracking-wider mb-6">
            Our Rooms
          </h1>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg leading-relaxed">
            Discover our selection of {rooms.length} beautifully appointed rooms and suites across {locations.length - 1} stunning beachfront locations.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-sand/50">
        <div className="container mx-auto px-4">
          {/* Search Bar */}
          <div className="bg-card rounded-xl shadow-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  type="text"
                  placeholder="Search rooms by name, location, or guest type..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="h-12 gap-2"
              >
                <SlidersHorizontal size={18} />
                Filters
                {hasActiveFilters && (
                  <span className="w-2 h-2 rounded-full bg-gold" />
                )}
              </Button>
            </div>

            {/* Expanded Filters */}
            {showFilters && (
              <div className="mt-6 pt-6 border-t border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Price Range */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Price Range ($/night)</label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        placeholder="Min"
                        value={priceRange[0] || ""}
                        onChange={(e) => setPriceRange([Number(e.target.value) || 0, priceRange[1]])}
                        className="h-10"
                      />
                      <span className="text-muted-foreground">-</span>
                      <Input
                        type="number"
                        placeholder="Max"
                        value={priceRange[1] === 1000 ? "" : priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value) || 1000])}
                        className="h-10"
                      />
                    </div>
                  </div>
                  
                  {/* Guest Count */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Number of Guests</label>
                    <select
                      value={guestFilter || ""}
                      onChange={(e) => setGuestFilter(Number(e.target.value) || null)}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option value="">Any</option>
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6+ Guests</option>
                    </select>
                  </div>
                  
                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Location</label>
                    <select
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      {locations.map((loc) => (
                        <option key={loc.value} value={loc.value}>{loc.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  {/* Room Type */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Room Type</label>
                    <select
                      value={typeFilterState}
                      onChange={(e) => setTypeFilterState(e.target.value)}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      {roomTypes.map((type) => (
                        <option key={type.value} value={type.value}>{type.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="mt-4 flex justify-end">
                  <Button variant="ghost" onClick={clearFilters} className="gap-2">
                    <X size={16} />
                    Clear All Filters
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Results Count */}
          <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="text-muted-foreground">
              Showing <span className="font-medium text-foreground">{filteredRooms.length}</span> of {rooms.length} rooms
              {hasActiveFilters && <span className="text-ocean ml-2">(filtered)</span>}
            </div>
            
            {/* Quick Type Filters */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: "All", value: "" },
                { label: "Budget", value: "budget" },
                { label: "Family", value: "family" },
                { label: "Business", value: "business" },
                { label: "Luxury", value: "villa" },
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setTypeFilterState(filter.value)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    typeFilterState === filter.value
                      ? "bg-ocean text-primary-foreground"
                      : "bg-card border border-border hover:border-ocean"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredRooms.map((room) => (
              <div
                key={room.id}
                className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-gold text-navy px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <room.recommendedIcon size={14} />
                    {room.recommended}
                  </div>
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <span className="bg-navy/80 text-primary-foreground px-3 py-1 rounded-full text-xs flex items-center gap-1">
                      <MapPin size={12} />
                      {room.distanceToBeach}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-serif text-navy">{room.name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin size={14} />
                        {room.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-3xl font-bold text-ocean">${room.price}</span>
                      <span className="text-muted-foreground text-sm block">per night</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{room.description}</p>

                  <div className="flex flex-wrap gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-foreground/70">
                      <Users size={16} />
                      <span>{room.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/70">
                      <Bed size={16} />
                      <span>{room.beds}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/70">
                      <Maximize size={16} />
                      <span>{room.size}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {room.features.slice(0, 4).map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check size={14} className="text-gold flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                    {room.features.length > 4 && (
                      <div className="text-sm text-ocean">+{room.features.length - 4} more amenities</div>
                    )}
                  </div>

                  <Button 
                    className="w-full bg-ocean hover:bg-ocean/90 text-primary-foreground"
                    asChild
                  >
                    <Link href={`/booking?room=${room.id}`}>Book This Room</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredRooms.length === 0 && (
            <div className="text-center py-16 bg-card rounded-xl">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-xl text-muted-foreground mb-4">No rooms match your search criteria.</p>
              <Button variant="outline" onClick={clearFilters}>Clear All Filters</Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
