import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/spectrumlogotransparent.png'

export default function Donate() {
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

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h3 className="text-3xl font-bold mb-6">Support Our Work</h3>
          <p className="mb-6">Your donation helps us run programs, host inclusive events, and advocate for neurodivergent youth.</p>
          <a href="https://www.paypal.com" target="_blank" rel="noopener noreferrer" className="bg-indigo-600 text-white px-6 py-3 rounded hover:bg-indigo-700 inline-block">
            Donate via PayPal
          </a>
        </div>
      </section>
    </div>
  )
}