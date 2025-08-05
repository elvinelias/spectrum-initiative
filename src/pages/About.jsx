import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/spectrumlogotransparent.png'

export default function About() {
  return (
    <div className="text-gray-800 bg-white font-sans">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img src={logo} alt="Logo" className="h-12 w-auto" />
            <span className="text-2xl font-bold text-indigo-600">The Spectrum Initiative</span>
          </div>
          <nav className="space-x-6">
            <Link to="/about" className="hover:text-indigo-600">About</Link>
            <Link to="/articles" className="hover:text-indigo-600">Articles</Link>
            <Link to="/volunteer" className="hover:text-indigo-600">Volunteer</Link>
            <Link to="/donate" className="hover:text-indigo-600">Donate</Link>
          </nav>
        </div>
      </header>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h3 className="text-3xl font-bold mb-6">About Us</h3>
          <p className="text-lg mb-4">We are a youth-led nonprofit committed to meaningful inclusion for neurodivergent individuals. Our mission is to empower, educate, and connect.</p>
          <p className="mb-2">Founded by youth with a passion for change, The Spectrum Initiative strives to redefine inclusion through action.</p>
          <p>The name symbolizes the diversity of minds, strengths, and voices we represent and support.</p>
        </div>
      </section>
    </div>
  )
}