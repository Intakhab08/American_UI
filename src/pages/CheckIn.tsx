import { useState } from 'react'
import { useLocation } from 'react-router-dom'

export default function CheckIn(): JSX.Element{
  const { state } = useLocation() as any
  // passengers default from state or query
  const passengers = state?.passengers || 1
  const flight = state?.flight || { id: '—', airline: '—', from: 'JFK', to: 'LAX', depart: '', arrive: '' }

  // simple seat map rows 1-6, seats A-F
  const rows = Array.from({length:6}).map((_,i)=> i+1)
  const cols = ['A','B','C','D','E','F']

  const [selectedPassenger, setSelectedPassenger] = useState(0)
  const [selectedSeats, setSelectedSeats] = useState<Array<string | null>>(Array.from({length: passengers}).map(()=>null))
  const [showBoarding, setShowBoarding] = useState(false)

  function toggleSeat(seat: string){
    // ensure seat is not already taken by other passenger
    const takenBy = selectedSeats.findIndex(s => s === seat)
    if (takenBy >= 0 && takenBy !== selectedPassenger){
      // swap seats
      const copy = [...selectedSeats]
      copy[takenBy] = copy[selectedPassenger]
      copy[selectedPassenger] = seat
      setSelectedSeats(copy)
      return
    }
    const copy = [...selectedSeats]
    copy[selectedPassenger] = copy[selectedPassenger] === seat ? null : seat
    setSelectedSeats(copy)
  }

  const profile = (()=>{
    try{ const raw = localStorage.getItem('profile'); return raw ? JSON.parse(raw) : null }catch(e){return null}
  })()

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Check-in</h1>

      <div className="bg-white p-6 rounded shadow">
        <div className="mb-4">
          <div className="font-medium">{flight.airline} • {flight.id}</div>
          <div className="text-sm text-gray-600">{flight.from} → {flight.to}</div>
        </div>

        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-2">Select passenger</div>
          <div className="flex gap-2">
            {Array.from({length: passengers}).map((_,i)=> (
              <button key={i} onClick={()=>setSelectedPassenger(i)} className={`px-3 py-1 rounded ${selectedPassenger===i ? 'bg-green-600 text-white' : 'bg-gray-100'}`}>
                {profile ? `${profile.firstName || 'P'} ${i+1}` : `Passenger ${i+1}`}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-2">Seat map</div>
          <div className="grid grid-cols-6 gap-2">
            {rows.map(r => cols.map(c => {
              const seat = `${r}${c}`
              const takenBy = selectedSeats.findIndex(s => s === seat)
              const isSelected = selectedSeats[selectedPassenger] === seat
              return (
                <button key={seat} onClick={()=>toggleSeat(seat)} className={`py-2 rounded border ${isSelected ? 'bg-green-600 text-white' : takenBy>=0 ? 'bg-gray-300' : 'bg-white'}`} aria-pressed={isSelected}>
                  {seat}
                </button>
              )
            }))}
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm text-gray-600">Selected seats</div>
          <div className="mt-2 flex gap-2 flex-wrap">
            {selectedSeats.map((s,idx)=> (
              <div key={idx} className="px-3 py-2 bg-gray-100 rounded">Passenger {idx+1}: {s ?? '—'}</div>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={()=>setShowBoarding(true)} className="primary-btn">Generate boarding pass</button>
        </div>
      </div>

      {showBoarding && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-3">Boarding Pass</h2>
          {selectedSeats.map((seat,idx) => (
            <div key={idx} className="bg-white p-4 rounded shadow mb-3">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <div className="font-medium">{profile ? `${profile.firstName} ${profile.lastName}` : `Passenger ${idx+1}`}</div>
                  <div className="text-sm text-gray-600">Seat: {seat ?? 'Not assigned'}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{flight.airline}</div>
                  <div className="text-sm text-gray-600">{flight.id}</div>
                </div>
              </div>
              <div className="text-sm text-gray-600">{flight.from} → {flight.to} • {flight.depart ? new Date(flight.depart).toLocaleString() : ''}</div>
              <div className="mt-3 flex gap-2">
                <button onClick={()=>alert('Print placeholder')} className="px-3 py-2 border rounded">Print</button>
                <button onClick={()=>alert('Download placeholder')} className="primary-btn">Download</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
