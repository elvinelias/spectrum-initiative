import Header from '../components/Header'

export default function Articles() {
  return (
    <div className="text-gray-800 bg-white font-sans">
      <Header />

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