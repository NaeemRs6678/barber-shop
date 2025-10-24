// app/page.tsx
"use client";
import { useState } from "react";
import { Menu, X, MapPin, Phone, Clock, Star, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import HaircutStyles from "@/components/HaircutStyles";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const services = [
    {
      id: 1,
      name: "Haircut",
      price: "$25",
      desc: "Classic & modern styles tailored to your preference",
      image: "🔪",
      details: "Professional haircut with consultation"
    },
    {
      id: 2,
      name: "Beard Trim",
      price: "$15",
      desc: "Professional beard care and shaping",
      image: "🧔",
      details: "Precision beard trimming and styling"
    },
    {
      id: 3,
      name: "Shave",
      price: "$20",
      desc: "Traditional straight razor shave",
      image: "🪒",
      details: "Relaxing hot towel treatment included"
    },
    {
      id: 4,
      name: "Fade",
      price: "$30",
      desc: "Precision fade cuts with clean lines",
      image: "✂️",
      details: "Perfect fade with artistic design"
    },
    {
      id: 5,
      name: "Coloring",
      price: "$35",
      desc: "Hair & beard coloring services",
      image: "🎨",
      details: "Premium color with conditioning"
    },
    {
      id: 6,
      name: "Combo Package",
      price: "$50",
      desc: "Cut, beard & shave - best value",
      image: "💎",
      details: "Complete grooming experience"
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/95 backdrop-blur-md z-50 border-b border-orange-600/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-orange-500">✂️ BarberPro</div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              <a href="#services" className="hover:text-orange-500 transition">Services</a>
              <a href="#barbers" className="hover:text-orange-500 transition">Barbers</a>
              <a href="#gallery" className="hover:text-orange-500 transition">Gallery</a>
              <a href="#contact" className="hover:text-orange-500 transition">Contact</a>
              <a href="#booking" className="hover:text-orange-500 transition">Book Now</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <a href="#services" className="block py-2 hover:text-orange-500">Services</a>
              <a href="#barbers" className="block py-2 hover:text-orange-500">Barbers</a>
              <a href="#gallery" className="block py-2 hover:text-orange-500">Gallery</a>
              <a href="#contact" className="block py-2 hover:text-orange-500">Contact</a>
              <a href="#booking" className="block py-2 hover:text-orange-500">Book Now</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Premium Barber Shop</h1>
          <p className="text-xl text-gray-400 mb-8">Experience the art of grooming</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-orange-600 hover:bg-orange-700 px-8 py-3 rounded-full font-semibold transition">
              Book Appointment
            </button>
            <button className="border border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white px-8 py-3 rounded-full font-semibold transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div 
                key={service.id}
                className="bg-gray-900 rounded-lg border border-orange-600/30 hover:border-orange-600 transition overflow-hidden group"
              >
                {/* Service Image */}
                <div className="w-full h-48 bg-gradient-to-br from-orange-600/20 to-orange-800/20 flex items-center justify-center overflow-hidden">
                  <span className="text-8xl group-hover:scale-110 transition-transform duration-300">
                    {service.image}
                  </span>
                </div>

                {/* Service Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                  <p className="text-orange-500 text-2xl font-bold mb-3">{service.price}</p>
                  <p className="text-gray-400 mb-3">{service.desc}</p>
                  <p className="text-gray-500 text-sm mb-4">{service.details}</p>
                  <button className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded-lg transition font-semibold">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Barbers Section */}
      <section id="barbers" className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Meet Our Barbers</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "John", specialty: "Fades & Designs", experience: "8 years" },
              { name: "Mike", specialty: "Traditional Cuts", experience: "12 years" },
              { name: "Alex", specialty: "Beard Styling", experience: "6 years" },
              { name: "David", specialty: "Coloring Expert", experience: "10 years" },
            ].map((barber, index) => (
              <div key={index} className="text-center bg-black/50 p-6 rounded-lg hover:bg-black transition">
                <div className="w-32 h-32 mx-auto bg-gradient-to-br from-orange-600 to-orange-800 rounded-full mb-4 flex items-center justify-center text-4xl font-bold">
                  {barber.name[0]}
                </div>
                <h3 className="text-xl font-bold">{barber.name}</h3>
                <p className="text-orange-500 text-sm font-semibold mb-2">{barber.specialty}</p>
                <p className="text-gray-400 text-sm mb-3">Experience: {barber.experience}</p>
                <div className="flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-orange-500 text-orange-500" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
    
    <section id="gallery" className="py-20 px-4 bg-black">
      <HaircutStyles/> 
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Contact Us</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 bg-black/50 rounded-lg hover:bg-black transition">
              <MapPin className="text-orange-600 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-gray-400 text-center">123 Main Street, New York, NY 10001</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-black/50 rounded-lg hover:bg-black transition">
              <Phone className="text-orange-600 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">Phone</h3>
              <p className="text-gray-400">(555) 123-4567</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-black/50 rounded-lg hover:bg-black transition">
              <Clock className="text-orange-600 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2">Hours</h3>
              <p className="text-gray-400 text-center">Mon-Sat: 9AM-8PM<br/>Sun: 10AM-6PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 px-4 bg-black">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Book Your Appointment</h2>
          <form className="space-y-4 bg-gray-900 p-8 rounded-lg">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full px-4 py-3 bg-black border border-orange-600/30 rounded-lg focus:border-orange-600 outline-none transition text-white"
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full px-4 py-3 bg-black border border-orange-600/30 rounded-lg focus:border-orange-600 outline-none transition text-white"
            />
            <input 
              type="tel" 
              placeholder="Your Phone" 
              className="w-full px-4 py-3 bg-black border border-orange-600/30 rounded-lg focus:border-orange-600 outline-none transition text-white"
            />
            <select className="w-full px-4 py-3 bg-black border border-orange-600/30 rounded-lg focus:border-orange-600 outline-none transition text-gray-400">
              <option>Select Service</option>
              <option>Haircut</option>
              <option>Beard Trim</option>
              <option>Shave</option>
              <option>Fade</option>
              <option>Coloring</option>
              <option>Combo Package</option>
            </select>
            <input 
              type="datetime-local" 
              className="w-full px-4 py-3 bg-black border border-orange-600/30 rounded-lg focus:border-orange-600 outline-none transition text-gray-400"
            />
            <button 
              type="submit" 
              className="w-full bg-orange-600 hover:bg-orange-700 py-3 rounded-lg font-bold transition"
            >
              Book Appointment
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-orange-600/30 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-orange-500 font-bold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#services" className="hover:text-orange-500">Services</a></li>
                <li><a href="#barbers" className="hover:text-orange-500">Barbers</a></li>
                <li><a href="#gallery" className="hover:text-orange-500">Gallery</a></li>
                <li><a href="#booking" className="hover:text-orange-500">Book</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-orange-500 font-bold mb-3">Follow Us</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-orange-500">Facebook</a></li>
                <li><a href="#" className="hover:text-orange-500">Instagram</a></li>
                <li><a href="#" className="hover:text-orange-500">Twitter</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-orange-500 font-bold mb-3">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>(555) 123-4567</li>
                <li>info@barberpro.com</li>
              </ul>
            </div>
            <div>
              <h4 className="text-orange-500 font-bold mb-3">Hours</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Mon-Sat: 9AM-8PM</li>
                <li>Sun: 10AM-6PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-orange-600/30 pt-6 text-center text-gray-400">
            <p>&copy; 2024 BarberPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}