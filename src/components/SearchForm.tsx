import { useState, useRef, type FormEvent, useEffect } from 'react'
import { MapPin, Calendar, Users, Search } from 'lucide-react'
import { DayPicker } from 'react-day-picker'
import { useNavigate } from 'react-router-dom'
import { AIRPORTS } from '../lib/dummyData'

export default function SearchForm(): JSX.Element{
  const [tripType, setTripType] = useState<'round'|'oneway'|'multicity'>('round')
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [originCode, setOriginCode] = useState<string | null>(null)
  const [destinationCode, setDestinationCode] = useState<string | null>(null)
  const [showOriginSuggestions, setShowOriginSuggestions] = useState(false)
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false)
  const [departDate, setDepartDate] = useState<Date | undefined>(undefined)
  const [returnDate, setReturnDate] = useState<Date | undefined>(undefined)
  const [showDepartPicker, setShowDepartPicker] = useState(false)
  const [showReturnPicker, setShowReturnPicker] = useState(false)
  const [passengers, setPassengers] = useState(1)
  const [travelClass, setTravelClass] = useState('Economy')

  const originRef = useRef<HTMLInputElement | null>(null)
  const destRef = useRef<HTMLInputElement | null>(null)
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  const navigate = useNavigate()

  const originFiltered = AIRPORTS.filter(a => {
    const label = `${a.code} - ${a.city} - ${a.name}`.toLowerCase()
    return origin ? label.includes(origin.toLowerCase()) : true
  })
  const destFiltered = AIRPORTS.filter(a => {
    const label = `${a.code} - ${a.city} - ${a.name}`.toLowerCase()
    return destination ? label.includes(destination.toLowerCase()) : true
  })

  // keyboard navigation indices for suggestions
  const [originFocusIndex, setOriginFocusIndex] = useState<number>(-1)
  const [destFocusIndex, setDestFocusIndex] = useState<number>(-1)

  useEffect(()=>{
    function onDocClick(e: MouseEvent){
      if (!wrapperRef.current) return
      if (!wrapperRef.current.contains(e.target as Node)){
        setShowDepartPicker(false)
        setShowReturnPicker(false)
        setShowOriginSuggestions(false)
        setShowDestinationSuggestions(false)
      }
    }
    document.addEventListener('click', onDocClick)
    return ()=> document.removeEventListener('click', onDocClick)
  },[])

  useEffect(()=>{
    // reset focused index when suggestion lists change
    setOriginFocusIndex(-1)
  },[originFiltered.length, showOriginSuggestions])
  useEffect(()=>{ setDestFocusIndex(-1) },[destFiltered.length, showDestinationSuggestions])

  function onSubmit(e: FormEvent){
    e.preventDefault()
    if (!origin || !destination){
      alert('Please enter origin and destination')
      return
    }
    if (!departDate){
      alert('Please select a departure date')
      return
    }
    if (tripType === 'round' && !returnDate){
      alert('Please select a return date for round trips')
      return
    }
    if (tripType === 'round' && returnDate && departDate && returnDate < departDate){
      alert('Return date cannot be before departure date')
      return
    }

    const params = new URLSearchParams({
      originCode: originCode ?? origin.split(' ')[0],
      originLabel: origin,
      destinationCode: destinationCode ?? destination.split(' ')[0],
      destinationLabel: destination,
      depart: departDate.toISOString(),
      passengers: String(passengers),
      travelClass
    })
    if (tripType === 'round' && returnDate) params.set('return', returnDate.toISOString())
    navigate(`/results?${params.toString()}`)
  }

  return (
    <div className="max-w-5xl mx-auto -mt-24 px-4" ref={wrapperRef}>
      <div className="search-card">
        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="field">
            <label className="form-label">From</label>
            <div className="relative flex items-center gap-2">
              <MapPin className="h-5 w-5 text-gray-400" />
              <input
                ref={originRef}
                value={origin}
                onChange={e => { setOrigin(e.target.value); setOriginCode(null) }}
                onFocus={() => setShowOriginSuggestions(true)}
                onKeyDown={(e) => {
                  if (!showOriginSuggestions) return
                  if (e.key === 'ArrowDown') { e.preventDefault(); setOriginFocusIndex(i => Math.min(i+1, originFiltered.length-1)) }
                  else if (e.key === 'ArrowUp') { e.preventDefault(); setOriginFocusIndex(i => Math.max(i-1, 0)) }
                  else if (e.key === 'Enter') {
                    e.preventDefault()
                    const sel = originFiltered[originFocusIndex >= 0 ? originFocusIndex : 0]
                    if (sel) { const label = `${sel.code} - ${sel.city}`; setOrigin(label); setOriginCode(sel.code); setShowOriginSuggestions(false) }
                  } else if (e.key === 'Escape') { setShowOriginSuggestions(false) }
                }}
                className="form-input w-full"
                placeholder="Origin (type or pick from suggestions)"
                aria-autocomplete="list"
                aria-controls="origin-suggestions"
                aria-expanded={showOriginSuggestions}
                aria-activedescendant={originFocusIndex >= 0 ? `origin-option-${originFiltered[originFocusIndex]?.code}` : undefined}
              />
              {showOriginSuggestions && originFiltered.length > 0 && (
                <ul id="origin-suggestions" role="listbox" className="suggestions">
                  {originFiltered.map((a, idx) => {
                    const label = `${a.code} - ${a.city}`
                    const isActive = idx === originFocusIndex
                    return (
                      <li
                        id={`origin-option-${a.code}`}
                        role="option"
                        aria-selected={isActive}
                        key={a.code}
                        tabIndex={-1}
                        onMouseDown={() => { setOrigin(label); setOriginCode(a.code); setShowOriginSuggestions(false) }}
                        onMouseEnter={() => setOriginFocusIndex(idx)}
                        className={isActive ? 'bg-gray-100' : ''}
                      >
                        <div className="font-medium">{a.code} — {a.city}</div>
                        <div className="text-xs text-gray-500">{a.name}</div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </div>

          <div className="field">
            <label className="form-label">To</label>
            <div className="relative flex items-center gap-2">
              <MapPin className="h-5 w-5 text-gray-400" />
              <input
                ref={destRef}
                value={destination}
                onChange={e => { setDestination(e.target.value); setDestinationCode(null) }}
                onFocus={() => setShowDestinationSuggestions(true)}
                onKeyDown={(e) => {
                  if (!showDestinationSuggestions) return
                  if (e.key === 'ArrowDown') { e.preventDefault(); setDestFocusIndex(i => Math.min(i+1, destFiltered.length-1)) }
                  else if (e.key === 'ArrowUp') { e.preventDefault(); setDestFocusIndex(i => Math.max(i-1, 0)) }
                  else if (e.key === 'Enter') {
                    e.preventDefault()
                    const sel = destFiltered[destFocusIndex >= 0 ? destFocusIndex : 0]
                    if (sel) { const label = `${sel.code} - ${sel.city}`; setDestination(label); setDestinationCode(sel.code); setShowDestinationSuggestions(false) }
                  } else if (e.key === 'Escape') { setShowDestinationSuggestions(false) }
                }}
                className="form-input w-full"
                placeholder="Destination (type or pick from suggestions)"
                aria-autocomplete="list"
                aria-controls="dest-suggestions"
                aria-expanded={showDestinationSuggestions}
                aria-activedescendant={destFocusIndex >= 0 ? `dest-option-${destFiltered[destFocusIndex]?.code}` : undefined}
              />
              {showDestinationSuggestions && destFiltered.length > 0 && (
                <ul id="dest-suggestions" role="listbox" className="suggestions">
                  {destFiltered.map((a, idx) => {
                    const label = `${a.code} - ${a.city}`
                    const isActive = idx === destFocusIndex
                    return (
                      <li
                        id={`dest-option-${a.code}`}
                        role="option"
                        aria-selected={isActive}
                        key={a.code}
                        tabIndex={-1}
                        onMouseDown={() => { setDestination(label); setDestinationCode(a.code); setShowDestinationSuggestions(false) }}
                        onMouseEnter={() => setDestFocusIndex(idx)}
                        className={isActive ? 'bg-gray-100' : ''}
                      >
                        <div className="font-medium">{a.code} — {a.city}</div>
                        <div className="text-xs text-gray-500">{a.name}</div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </div>

          <div className="field">
            <label className="form-label">Depart</label>
            <div className="relative flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gray-400" />
              <input
                readOnly
                value={departDate ? departDate.toLocaleDateString() : ''}
                onClick={() => setShowDepartPicker(s => !s)}
                placeholder="Select date"
                className="form-input w-full cursor-pointer"
              />
            </div>
            {showDepartPicker && (
              <div className="absolute z-30 bg-white shadow-md rounded-md mt-2">
                <DayPicker
                  mode="single"
                  selected={departDate}
                  onSelect={(d) => { setDepartDate(d ?? undefined); setShowDepartPicker(false); }}
                />
              </div>
            )}
          </div>

          <div className="field">
            <label className="form-label">Passengers</label>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-gray-400" />
              <select value={passengers} onChange={e => setPassengers(Number(e.target.value))} className="form-select w-full">
                {Array.from({length:9}).map((_,i)=> <option key={i+1} value={i+1}>{i+1}</option>)}
              </select>
            </div>
            <div className="mt-3">
              <button type="submit" className="primary-btn search-btn w-full flex items-center justify-center gap-2">
                <Search className="h-4 w-4" />
                Search
              </button>
            </div>
          </div>

          <div className="col-span-1 md:col-span-4 mt-2">
            <div className="flex items-center gap-4">
                <label className="inline-flex items-center">
                  <input type="radio" name="trip" checked={tripType === 'round'} onChange={() => setTripType('round')} className="mr-2" />
                  Round Trip
                </label>
                <label className="inline-flex items-center">
                  <input type="radio" name="trip" checked={tripType === 'oneway'} onChange={() => setTripType('oneway')} className="mr-2" />
                  One Way
                </label>
                <label className="inline-flex items-center">
                  <input type="radio" name="trip" checked={tripType === 'multicity'} onChange={() => setTripType('multicity' as any)} className="mr-2" />
                  Multi-City
                </label>

              <div className="ml-4">
                <label className="form-label">Class</label>
                <select value={travelClass} onChange={e => setTravelClass(e.target.value)} className="form-select">
                  <option>Economy</option>
                  <option>Premium Economy</option>
                  <option>Business</option>
                  <option>First</option>
                </select>
              </div>

              {tripType === 'round' && (
                <div className="ml-4 relative inline-block">
                  <label className="form-label">Return</label>
                  <div className="mt-1">
                    <input
                      readOnly
                      value={returnDate ? returnDate.toLocaleDateString() : ''}
                      placeholder="Select return"
                      className="form-input w-48 cursor-pointer"
                      onClick={() => setShowReturnPicker(s => !s)}
                    />
                    {showReturnPicker && (
                      <div className="absolute z-30 mt-2 bg-white shadow-md rounded-md">
                        <DayPicker
                          mode="single"
                          selected={returnDate}
                          onSelect={(d) => { setReturnDate(d ?? undefined); setShowReturnPicker(false); }}
                          disabled={departDate ? { before: departDate } : undefined}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

