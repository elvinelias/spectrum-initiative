import React, { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      console.log('Logged in:', userCredential.user)
      navigate('/home') // redirect to home
    } catch (error) {
      alert('Login failed: ' + error.message)
    }
  }

  return (
    <div className="min-h-screen bg-indigo-50">
      <Header />
      <div className="flex items-center justify-center px-4">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md mt-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">
            Login to Spectrum Initiative
          </h2>
          <label className="block mb-2 font-semibold" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full mb-4 px-3 py-2 border border-gray-300 rounded"
          />
          <label className="block mb-2 font-semibold" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full mb-6 px-3 py-2 border border-gray-300 rounded"
          />
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded hover:bg-indigo-700 font-semibold"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
