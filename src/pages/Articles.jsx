import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/spectrumlogotransparent.png'

export default function Articles() {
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
        <div className="container mx-auto px-4 max-w-4xl">
          <h3 className="text-3xl font-bold text-center mb-12">Articles & Stories</h3>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2">Youth Voices</h4>
              <p>Personal stories from neurodivergent youth and allies sharing their journeys of inclusion and empowerment.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="text-xl font-semibold mb-2">Inclusion Resources</h4>
              <p>Download guides and toolkits on how schools, families, and communities can support neurodivergent individuals.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}