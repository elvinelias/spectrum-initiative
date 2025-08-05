import Header from '../components/Header'

export default function About() {
  return (
    <div className="text-gray-800 bg-white font-sans">
      <Header />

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