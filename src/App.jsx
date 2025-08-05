import React, { useEffect, useRef } from 'react'
import logo from './assets/spectrumlogotransparent.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faFacebookF, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import Login from './Login'
import About from './pages/About'
import Articles from './pages/Articles'
import Volunteer from './pages/Volunteer'
import Donate from './pages/Donate'
import { Link } from 'react-router-dom'


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/articles" element={<Articles />} />
      <Route path="/volunteer" element={<Volunteer />} />
      <Route path="/donate" element={<Donate />} />
    </Routes>
  )
}
function Home() {
  const sectionsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    sectionsRef.current.forEach(section => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const setSectionRef = (el, index) => {
    sectionsRef.current[index] = el
  }

  return (
    <div className="text-gray-800 bg-white font-sans">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
                <img src={logo} alt="Spectrum Initiative Logo" className="h-12 w-auto" />
                <span className="text-2xl font-bold text-indigo-600">The Spectrum Initiative</span>
            </div>
    {/* Socials */}
    <div className="flex space-x-3 text-indigo-600">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-800">
        <FontAwesomeIcon icon={faInstagram} size="lg" />
        </a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-800">
        <FontAwesomeIcon icon={faFacebookF} size="lg" />
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-800">
        <FontAwesomeIcon icon={faYoutube} size="lg" />
        </a>
    </div>
    </div>
        <nav className="space-x-6">
            <Link to="/about" className="hover:text-indigo-600">About</Link>
            <Link to="/articles" className="hover:text-indigo-600">Articles</Link>
            <Link to="/volunteer" className="hover:text-indigo-600">Volunteer</Link>
            <Link to="/donate" className="hover:text-indigo-600">Donate</Link>
        </nav>
        </div>
      </header>

      {/* Page Content */}
      {/* Your existing homepage content with fade-in sections */}
      <section
        ref={el => setSectionRef(el, 0)}
        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-32 text-center fade-in"
      >
        <h2 className="text-4xl font-extrabold mb-4">Empowering Every Mind</h2>
        <p className="text-xl mb-6 max-w-xl mx-auto">
          A youth-led nonprofit supporting neurodivergent individuals through inclusion, education, and advocacy.
        </p>
        <a
          href="#involved"
          className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
        >
          Get Involved
        </a>
      </section>

      
      {/* Team Cards Section */}
      <section
        ref={el => setSectionRef(el, 5)}
        className="py-16 fade-in bg-gray-100"
    >
        <div className="container mx-auto px-4">
            <h3 className="text-3xl font-bold text-center mb-12">Our Team</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="bg-white shadow-md rounded-xl p-6">
                    <h4 className="text-xl font-semibold mb-2">Elvin Elias</h4>
                    <p className="text-gray-600">Founder / Officer</p>
                </div>
                <div className="bg-white shadow-md rounded-xl p-6">
                    <h4 className="text-xl font-semibold mb-2">Elin Elias</h4>
                    <p className="text-gray-600">Founder / Officer</p>
                </div>
                <div className="bg-white shadow-md rounded-xl p-6">
                    <h4 className="text-xl font-semibold mb-2">Isha Rakhesh</h4>
                    <p className="text-gray-600">Founder / Officer</p>
                </div>
            </div>
        </div>
        </section>


      {/* Programs Section */}
      <section
        id="programs"
        ref={el => setSectionRef(el, 2)}
        className="py-20 fade-in"
      >
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Our Programs</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white shadow-lg rounded-xl p-6">
              <h4 className="text-xl font-semibold mb-2">Inclusion Workshops</h4>
              <p>Educational workshops that teach schools and communities how to support neurodivergent individuals.</p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-6">
              <h4 className="text-xl font-semibold mb-2">Peer Mentorship</h4>
              <p>Connecting youth with neurodivergent peers for mutual support, growth, and leadership.</p>
            </div>
            <div className="bg-white shadow-lg rounded-xl p-6">
              <h4 className="text-xl font-semibold mb-2">Accessible Events</h4>
              <p>Hosting sensory-friendly and inclusive events to build community and celebrate neurodiversity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section
        id="involved"
        ref={el => setSectionRef(el, 3)}
        className="py-20 bg-indigo-50 fade-in"
      >
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h3 className="text-3xl font-bold mb-6">Get Involved</h3>
          <p className="mb-8">
            Whether you're a student, parent, educator, or advocate, there's a place for you in The Spectrum Initiative. Join our mission by volunteering,
            donating, or spreading awareness.
          </p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
              Volunteer
            </a>
            <a href="#" className="bg-white border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-100">
              Donate
            </a>
          </div>
        </div>
        </section>

        

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-10">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-2">&copy; 2025 The Spectrum Initiative. All rights reserved.</p>
            <div className="space-x-4">
              <a href="#about" className="hover:underline">About</a>
              <a href="#programs" className="hover:underline">Programs</a>
              <a href="#involved" className="hover:underline">Get Involved</a>
              <a href="#resources" className="hover:underline">Resources</a>
            </div>
            <p className="mt-2 text-md">
              Website by Elvin Elias
            </p>
          </div>
        </footer>
      </div>
    )
  }

  export default function App() {
    return (
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    )
  }
