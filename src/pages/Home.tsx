import SearchForm from '../components/SearchForm'
import { Globe, Shield, Clock, Plane } from 'lucide-react'

// Resolve the project root image with Vite-friendly URL so bundler serves it correctly
const airlinesBg = new URL('../../Airlines.jpg', import.meta.url).href

export default function Home(){
  return (
    <div>
    <section className="h-[500px] bg-gradient-to-br from-green-600/30 to-green-800/30 relative flex items-center justify-center text-center text-white">
  <img src={airlinesBg} alt="Airline background" className="absolute inset-0 w-full h-full object-cover opacity-90" aria-hidden="true" />
  <div className="absolute inset-0 bg-black/10" aria-hidden="true" />
  <span className="sr-only">Airplane in sky</span>
        <div className="relative z-10 max-w-3xl px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold drop-shadow-lg leading-tight">Book Your Next Adventure</h1>
          <p className="mt-4 text-green-100 text-lg md:text-xl">Find the best flights at unbeatable prices. Your journey begins here.</p>
        </div>
      </section>

      <SearchForm />

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-semibold mb-6">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow flex gap-4 items-start">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-full">
                <Globe className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Wide Network</h3>
                <p className="mt-2 text-sm text-gray-600">Flights to hundreds of destinations.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow flex gap-4 items-start">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-full">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Secure Booking</h3>
                <p className="mt-2 text-sm text-gray-600">Your data is protected.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow flex gap-4 items-start">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-full">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">24/7 Support</h3>
                <p className="mt-2 text-sm text-gray-600">We're here to help anytime.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow flex gap-4 items-start">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-full">
                <Plane className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Best Prices</h3>
                <p className="mt-2 text-sm text-gray-600">Competitive fares and deals.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
