"use client"

import { useState } from "react"
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, Facebook, Instagram, Twitter } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
  }

  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">
        {/* Ocean waves background */}
        <div 
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `url('/images/ocean-waves.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 -z-5 bg-navy/70" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif text-primary-foreground tracking-wider mb-6">
            Contact Us
          </h1>
          <div className="w-24 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg leading-relaxed">
            Have questions or need assistance? Our team is here to help you plan your perfect seaside getaway.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background relative">
        <div className="container mx-auto px-4 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-serif text-navy mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-ocean" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-lg mb-1">Phone / LINE ID</h3>
                    <p className="text-2xl font-serif text-ocean">094-xxx-xxxx</p>
                    <p className="text-sm text-muted-foreground mt-1">Available 24/7 for reservations</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-ocean" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-lg mb-1">Email</h3>
                    <p className="text-lg text-ocean">reservations@seasideresort.com</p>
                    <p className="text-sm text-muted-foreground mt-1">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-ocean" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-lg mb-1">Location</h3>
                    <p className="text-foreground">123 Beachfront Avenue</p>
                    <p className="text-muted-foreground">Seaside Bay, Coastal Region</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-ocean" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-lg mb-1">Reception Hours</h3>
                    <p className="text-foreground">24 hours, 7 days a week</p>
                    <p className="text-sm text-muted-foreground mt-1">Check-in: 2:00 PM | Check-out: 12:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-ocean/10 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-ocean" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-lg mb-1">Social Media</h3>
                    <p className="text-lg text-ocean font-medium">@SEASIDE_resortxx</p>
                    <div className="flex gap-3 mt-3">
                      <a
                        href="https://facebook.com/SEASIDE_resortxx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-ocean/10 flex items-center justify-center hover:bg-ocean hover:text-primary-foreground transition-colors"
                        aria-label="Facebook"
                      >
                        <Facebook size={18} />
                      </a>
                      <a
                        href="https://instagram.com/SEASIDE_resortxx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-ocean/10 flex items-center justify-center hover:bg-ocean hover:text-primary-foreground transition-colors"
                        aria-label="Instagram"
                      >
                        <Instagram size={18} />
                      </a>
                      <a
                        href="https://twitter.com/SEASIDE_resortxx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-ocean/10 flex items-center justify-center hover:bg-ocean hover:text-primary-foreground transition-colors"
                        aria-label="Twitter"
                      >
                        <Twitter size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map with Octopus */}
              <div className="mt-10">
                <h3 className="font-medium text-foreground text-lg mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-ocean" />
                  Beachfront Location
                </h3>
                <div className="relative h-72 rounded-xl overflow-hidden bg-ocean/10 shadow-lg">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3717.123456789!2d-157.8292!3d21.2766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c006df4e5e35a67%3A0x54e8a4a05a7bec05!2sWaikiki%20Beach!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Seaside Resort Location Map"
                    className="absolute inset-0"
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  Direct beach access - just steps from the ocean
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card rounded-2xl p-8 shadow-lg h-fit">
              <h2 className="text-2xl font-serif text-navy mb-6">Send a Message</h2>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-serif text-navy mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thank you for contacting us. We will get back to you within 24 hours.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-foreground">
                      Full Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-background"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-foreground">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="bg-background"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-foreground">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Your phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-background"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-foreground">
                      Subject
                    </label>
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option value="">Select a subject</option>
                      <option value="reservation">Reservation Inquiry</option>
                      <option value="general">General Question</option>
                      <option value="feedback">Feedback</option>
                      <option value="group">Group Booking</option>
                      <option value="event">Event / Wedding</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-foreground">
                      Message
                    </label>
                    <textarea
                      id="message"
                      placeholder="Tell us about your travel plans or any questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-ocean hover:bg-ocean/90 text-primary-foreground h-12"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="mr-2" size={18} />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
