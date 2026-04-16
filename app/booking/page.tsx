"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { CalendarIcon, Search, MapPin, Users, Check, ArrowRight, CreditCard } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const rooms = [
  { id: "backpacker", name: "Backpacker Bungalow", price: 89, location: "Palm Beach Estate", distance: "150m from beach" },
  { id: "starter", name: "Starter Room", price: 109, location: "Coral Bay Resort", distance: "200m from beach" },
  { id: "tourist", name: "Tourist Friendly Room", price: 129, location: "Palm Beach Estate", distance: "180m from beach" },
  { id: "suite", name: "Ocean View Suite", price: 199, location: "Main Beach Resort", distance: "Beachfront" },
  { id: "executive", name: "Executive Suite", price: 259, location: "Marina Bay Tower", distance: "200m from beach" },
  { id: "family-suite", name: "Family Ocean Suite", price: 289, location: "Main Beach Resort", distance: "100m from beach" },
  { id: "family", name: "Family Beach House", price: 349, location: "Coral Bay Villa", distance: "50m from beach" },
  { id: "honeymoon", name: "Honeymoon Hideaway", price: 349, location: "Sunset Cove", distance: "50m from beach" },
  { id: "group", name: "Group Beach Lodge", price: 449, location: "Coral Bay Villa", distance: "80m from beach" },
  { id: "conference", name: "Conference Penthouse", price: 499, location: "Marina Bay Tower", distance: "200m from beach" },
  { id: "villa", name: "Premium Villa", price: 599, location: "Sunset Cove", distance: "100m from beach" },
  { id: "royal", name: "Royal Beach Villa", price: 899, location: "Royal Cove Estate", distance: "Private beach" },
]

export default function BookingPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const preselectedRoom = searchParams.get("room")

  const [step, setStep] = useState(1)
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")
  const [selectedRoom, setSelectedRoom] = useState(preselectedRoom || "")
  const [searchQuery, setSearchQuery] = useState("")
  const [guestInfo, setGuestInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  })

  useEffect(() => {
    if (preselectedRoom) {
      setSelectedRoom(preselectedRoom)
    }
  }, [preselectedRoom])

  const filteredRooms = rooms.filter(
    (room) =>
      !searchQuery ||
      room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const selectedRoomData = rooms.find((r) => r.id === selectedRoom)
  
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0
    const start = new Date(checkIn)
    const end = new Date(checkOut)
    const diff = end.getTime() - start.getTime()
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  }

  const nights = calculateNights()
  const subtotal = selectedRoomData ? selectedRoomData.price * nights : 0
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
    } else {
      alert("Booking confirmed! Thank you for choosing Seaside Resort. A confirmation email will be sent shortly.")
      router.push("/")
    }
  }

  const canProceed = () => {
    if (step === 1) return checkIn && checkOut && selectedRoom && nights > 0
    if (step === 2) return guestInfo.firstName && guestInfo.lastName && guestInfo.email && guestInfo.phone
    return true
  }

  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-b from-navy to-ocean/80">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-primary-foreground tracking-wider mb-6">
            Book Your Stay
          </h1>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg leading-relaxed">
            All our properties are located directly on or within walking distance of the beach.
          </p>
        </div>
      </section>

      <section className="py-12 bg-sand/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${
                      s <= step ? "bg-ocean text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s < step ? <Check size={18} /> : s}
                  </div>
                  {s < 3 && (
                    <div className={`w-16 md:w-24 h-1 mx-2 ${s < step ? "bg-ocean" : "bg-muted"}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-8 mb-8 text-sm">
              <span className={step >= 1 ? "text-ocean font-medium" : "text-muted-foreground"}>Select Room</span>
              <span className={step >= 2 ? "text-ocean font-medium" : "text-muted-foreground"}>Guest Details</span>
              <span className={step >= 3 ? "text-ocean font-medium" : "text-muted-foreground"}>Confirm</span>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Step 1: Select Room */}
              {step === 1 && (
                <div className="bg-card rounded-xl p-6 md:p-8 shadow-lg">
                  <h2 className="text-2xl font-serif text-navy mb-6">Select Your Room</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground flex items-center gap-2">
                        <CalendarIcon size={16} /> Check In
                      </label>
                      <Input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground flex items-center gap-2">
                        <CalendarIcon size={16} /> Check Out
                      </label>
                      <Input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        min={checkIn || new Date().toISOString().split("T")[0]}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground flex items-center gap-2">
                        <Users size={16} /> Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5+ Guests</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground flex items-center gap-2">
                        <Search size={16} /> Search Location
                      </label>
                      <Input
                        type="text"
                        placeholder="Search beach properties..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>

                  <h3 className="text-lg font-medium text-foreground mb-4">Available Rooms</h3>
                  <div className="space-y-4">
                    {filteredRooms.map((room) => (
                      <label
                        key={room.id}
                        className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedRoom === room.id
                            ? "border-ocean bg-ocean/5"
                            : "border-border hover:border-ocean/50"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <input
                            type="radio"
                            name="room"
                            value={room.id}
                            checked={selectedRoom === room.id}
                            onChange={(e) => setSelectedRoom(e.target.value)}
                            className="sr-only"
                          />
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedRoom === room.id ? "border-ocean" : "border-muted-foreground"
                          }`}>
                            {selectedRoom === room.id && <div className="w-3 h-3 rounded-full bg-ocean" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-medium text-foreground">{room.name}</h4>
                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                  <MapPin size={12} /> {room.location} - {room.distance}
                                </p>
                              </div>
                              <div className="text-right">
                                <span className="text-xl font-bold text-ocean">${room.price}</span>
                                <span className="text-sm text-muted-foreground">/night</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Guest Details */}
              {step === 2 && (
                <div className="bg-card rounded-xl p-6 md:p-8 shadow-lg">
                  <h2 className="text-2xl font-serif text-navy mb-6">Guest Information</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">First Name</label>
                      <Input
                        type="text"
                        value={guestInfo.firstName}
                        onChange={(e) => setGuestInfo({ ...guestInfo, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Last Name</label>
                      <Input
                        type="text"
                        value={guestInfo.lastName}
                        onChange={(e) => setGuestInfo({ ...guestInfo, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Email</label>
                      <Input
                        type="email"
                        value={guestInfo.email}
                        onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Phone</label>
                      <Input
                        type="tel"
                        value={guestInfo.phone}
                        onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Special Requests (Optional)</label>
                    <textarea
                      value={guestInfo.specialRequests}
                      onChange={(e) => setGuestInfo({ ...guestInfo, specialRequests: e.target.value })}
                      rows={3}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                      placeholder="Any special requests or requirements..."
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Confirmation */}
              {step === 3 && (
                <div className="bg-card rounded-xl p-6 md:p-8 shadow-lg">
                  <h2 className="text-2xl font-serif text-navy mb-6">Confirm Your Booking</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-medium text-foreground mb-4">Booking Details</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Room</span>
                          <span className="font-medium">{selectedRoomData?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Location</span>
                          <span>{selectedRoomData?.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Check In</span>
                          <span>{checkIn}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Check Out</span>
                          <span>{checkOut}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Guests</span>
                          <span>{guests} Guest(s)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Nights</span>
                          <span>{nights}</span>
                        </div>
                      </div>

                      <h3 className="font-medium text-foreground mt-6 mb-4">Guest Information</h3>
                      <div className="space-y-2 text-sm">
                        <p>{guestInfo.firstName} {guestInfo.lastName}</p>
                        <p className="text-muted-foreground">{guestInfo.email}</p>
                        <p className="text-muted-foreground">{guestInfo.phone}</p>
                      </div>
                    </div>

                    <div className="bg-sand/50 rounded-lg p-6">
                      <h3 className="font-medium text-foreground mb-4">Price Summary</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">${selectedRoomData?.price} x {nights} nights</span>
                          <span>${subtotal}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Taxes & fees (10%)</span>
                          <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="border-t pt-3 flex justify-between font-bold text-lg">
                          <span>Total</span>
                          <span className="text-ocean">${total.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="mt-6 p-4 bg-ocean/10 rounded-lg">
                        <div className="flex items-center gap-2 text-sm text-ocean">
                          <CreditCard size={18} />
                          <span>Pay at hotel - No payment required now</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
                    Back
                  </Button>
                ) : (
                  <Button type="button" variant="outline" asChild>
                    <Link href="/rooms">View Rooms</Link>
                  </Button>
                )}
                <Button
                  type="submit"
                  disabled={!canProceed()}
                  className="bg-gold hover:bg-gold/90 text-navy"
                >
                  {step === 3 ? "Confirm Booking" : "Continue"}
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
