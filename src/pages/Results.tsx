import { useLocation, useNavigate } from 'react-router-dom'
import { useMemo, useState, useEffect } from 'react'
import { AIRPORTS, generateMockFlights } from '../lib/dummyData'

export default function Results(): JSX.Element{
  const { search } = useLocation()
  const params = new URLSearchParams(search)
  const originCode = params.get('originCode') || params.get('origin') || ''
  const destinationCode = params.get('destinationCode') || params.get('destination') || ''
  const originLabel = params.get('originLabel') || originCode
  const destinationLabel = params.get('destinationLabel') || destinationCode
  const depart = params.get('depart') || ''

  const allFlights = useMemo(()=>generateMockFlights(originCode || 'JFK', destinationCode || 'LAX', depart || undefined), [originCode, destinationCode, depart])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(()=>{
    // simulate network delay when search params change
    setLoading(true)
    const t = setTimeout(()=> setLoading(false), 700)
    return () => clearTimeout(t)
  },[originCode, destinationCode, depart])
  const [sortBy, setSortBy] = useState<'price-asc'|'price-desc'|'duration'|'departure'>('price-asc')
  const [maxPrice, setMaxPrice] = useState<number>(()=>{
    // estimate a sensible default from flights
    const nums = allFlights.map(f => Number(f.price.replace('$','')))
    return Math.max(...nums)
  })

  const flights = useMemo(()=>{
    const filtered = allFlights.filter(f => Number(f.price.replace('$','')) <= maxPrice)
    const sorted = filtered.sort((a,b)=>{
      const pa = Number(a.price.replace('$',''))
      const pb = Number(b.price.replace('$',''))
      if (sortBy === 'price-asc') return pa - pb
      if (sortBy === 'price-desc') return pb - pa
      if (sortBy === 'duration') return Number(a.duration.split('h')[0]) - Number(b.duration.split('h')[0])
      return a.depart.localeCompare(b.depart)
    })
    return sorted
  },[allFlights, sortBy, maxPrice])

  const lookupAirport = (code: string) => AIRPORTS.find(a => a.code === code)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8" aria-busy={loading}>
      <h1 className="text-2xl font-semibold mb-4">Flight Results</h1>

      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <p className="text-sm text-gray-600">{lookupAirport(originCode)?.city || originLabel} ({originCode}) → {lookupAirport(destinationCode)?.city || destinationLabel} ({destinationCode})</p>
          <div className="text-sm text-gray-500">{depart ? new Date(depart).toLocaleDateString() : '—'}</div>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600">Sort</label>
          <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="form-select">
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration">Duration</option>
            <option value="departure">Departure</option>
          </select>

          <label className="text-sm text-gray-600 ml-4">Max price</label>
          <input type="range" min={0} max={Math.max(...allFlights.map(f=>Number(f.price.replace('$',''))))} value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))} />
          <div className="text-sm text-gray-700 ml-2">${maxPrice}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4" role="list">
        {loading ? (
          // simple skeletons
          Array.from({length:4}).map((_,i) => (
            <div key={i} className="bg-white p-4 rounded-lg shadow-md animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-1/3 mb-3" />
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-2" />
              <div className="h-8 bg-gray-200 rounded w-24 mt-2" />
            </div>
          ))
        ) : (
          flights.map(f => (
            <FlightCard key={f.id} f={f} />
          ))
        )}
      </div>
    </div>
  )
}

function FlightCard({ f }: { f: any }){
  const navigate = useNavigate()
  function onSelect(){
    const priceNum = Number(f.price.replace('$',''))
    navigate('/booking', { state: { flight: f, price: priceNum, from: f.from, to: f.to } })
  }
  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center">
      <div>
        <div className="flex items-center gap-3">
          <div className="font-semibold">{f.airline} — {f.id}</div>
          {typeof f.stops !== 'undefined' && (
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${f.stops === 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
              {f.stops === 0 ? 'Non-stop' : `${f.stops} stop${f.stops>1? 's':''}`}
            </span>
          )}
        </div>
        <div className="text-sm text-gray-600">{f.from} {f.depart} → {f.to} {f.arrive} • {f.duration}</div>
      </div>
      <div className="text-right">
        <div className="text-lg font-semibold">{f.price}</div>
        <button onClick={onSelect} className="mt-2 bg-green-600 text-white px-3 py-2 rounded">Select</button>
      </div>
    </div>
  )
}
