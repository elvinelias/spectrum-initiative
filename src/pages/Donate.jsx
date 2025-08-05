import Header from '../components/Header'

export default function Donate() {
  return (
    <div className="text-gray-800 bg-white font-sans">
      <Header />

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