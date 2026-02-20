import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Booking = any

export default function ManageBooking(): JSX.Element{
  const navigate = useNavigate()
  const [bookingRef, setBookingRef] = useState('')
  const [lastName, setLastName] = useState('')
  const [results, setResults] = useState<Booking[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])

  useEffect(()=>{
    try{
      const raw = localStorage.getItem('bookings')
      const arr = raw ? JSON.parse(raw) : []
      setBookings(arr)
    }catch(e){ setBookings([]) }
  },[])

  function search(e?: React.FormEvent){
    if(e) e.preventDefault()
    const ref = bookingRef.trim()
    const lname = lastName.trim().toLowerCase()
    let found: Booking[] = []
    if(ref){
      found = bookings.filter(b => (b.bookingId || '').toLowerCase() === ref.toLowerCase())
    } else if(lname){
      found = bookings.filter(b => ((b.passenger?.lastName || '') as string).toLowerCase() === lname)
    } else {
      // show all
      found = bookings.slice().reverse()
    }
    setResults(found)
  }

  function clearSearch(){ setBookingRef(''); setLastName(''); setResults([]) }

  function cancelBooking(id: string){
    if(!confirm('Cancel this booking? This will remove it from local storage.')) return
    const next = bookings.filter(b => b.bookingId !== id)
    localStorage.setItem('bookings', JSON.stringify(next))
    setBookings(next)
    setResults(r => r.filter(x => x.bookingId !== id))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Manage Booking</h1>

      <div className="bg-white p-6 rounded shadow mb-6">
        <form onSubmit={search} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div>
            <label className="form-label">Booking reference</label>
            <input value={bookingRef} onChange={e=>setBookingRef(e.target.value)} className="form-input" placeholder="e.g. ABC123" />
          </div>
          <div>
            <label className="form-label">Last name</label>
            <input value={lastName} onChange={e=>setLastName(e.target.value)} className="form-input" placeholder="Passenger last name" />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="primary-btn">Search</button>
            <button type="button" onClick={clearSearch} className="px-4 py-2 border rounded">Clear</button>
            <button type="button" onClick={()=>{ navigate('/') }} className="px-4 py-2 border rounded">Book</button>
          </div>
        </form>
      </div>

      <div>
        {results.length === 0 ? (
          <div className="text-sm text-gray-600">No bookings found. You can search by reference or last name, or click Search with empty fields to list recent bookings.</div>
        ) : (
          <div className="space-y-4">
            {results.map(b => (
              <div key={b.bookingId} className="bg-white p-4 rounded shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium">Ref: {b.bookingId}</div>
                    <div className="text-sm text-gray-600">{b.flight?.airline} • {b.flight?.id}</div>
                    <div className="text-sm">{b.flight?.from} → {b.flight?.to}</div>
                    <div className="text-sm text-gray-600">Passengers: {b.passengers || 1}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">${(b.payment?.amount ?? 0).toFixed ? (b.payment.amount).toFixed(2) : b.payment?.amount}</div>
                    <div className="mt-2 flex gap-2 justify-end">
                      <button onClick={()=>navigator.clipboard?.writeText(b.bookingId)} className="px-3 py-1 border rounded text-sm">Copy ref</button>
                      <button onClick={()=>cancelBooking(b.bookingId)} className="px-3 py-1 bg-red-600 text-white rounded text-sm">Cancel</button>
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-600">
                  <div>Passenger: {b.passenger?.firstName} {b.passenger?.lastName}</div>
                  <div>Email: {b.passenger?.email}</div>
                  <div className="mt-2">Created: {new Date(b.createdAt).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
