import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/spectrumlogotransparent.png'

export default function Volunteer() {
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

      <section className="py-20 bg-indigo-50">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h3 className="text-3xl font-bold mb-6">Volunteer with Us</h3>
          <p className="mb-4">Join our mission by signing up as a youth ambassador, mentor, or support volunteer.</p>
          <form className="space-y-4">
            <input type="text" placeholder="Full Name" className="w-full px-4 py-2 border rounded-lg" />
            <input type="email" placeholder="Email" className="w-full px-4 py-2 border rounded-lg" />
            <textarea placeholder="Tell us why you want to volunteer" className="w-full px-4 py-2 border rounded-lg" rows="4" />
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700">Submit</button>
          </form>
        </div>
      </section>
    </div>
  )
}