import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

function generateBookingRef(){
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let id = ''
  for(let i=0;i<6;i++) id += chars.charAt(Math.floor(Math.random()*chars.length))
  return id
}

export default function BookingForm(): JSX.Element{
  const navigate = useNavigate()
  const location = useLocation()
  const { state } = location as any

  // determine passengers: from router state or from query param or default 1
  const searchParams = new URLSearchParams(location.search)
  const passengersFromQuery = parseInt(searchParams.get('passengers') || '1', 10) || 1
  const passengersCount = state?.passengers || passengersFromQuery || 1

  // step 1: passenger info
  const [step, setStep] = useState<number>(1)
  // Prefill passenger fields from state -> profile -> localStorage if available
  function readProfile(){
    try{
      const fromState = state?.passenger || state?.profile
      if(fromState) return fromState
      const raw = localStorage.getItem('profile')
      if(raw) return JSON.parse(raw)
    }catch(e){
      // ignore
    }
    return null
  }

  const profile = readProfile()

  const [firstName, setFirstName] = useState(profile?.firstName || '')
  const [lastName, setLastName] = useState(profile?.lastName || '')
  const [email, setEmail] = useState(profile?.email || '')

  // payment mock
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')

  function onNext(){
    // minimal validation
    if(!firstName || !lastName || !email){
      alert('Please enter passenger name and email')
      return
    }
    setStep(2)
  }

  // Move to review step after validating payment info
  function onReview(){
    if(!cardNumber || !expiry || !cvv){
      alert('Please enter payment details (mock)')
      return
    }
    setStep(3)
  }

  function saveBookingToLocal(booking: any){
    try{
      const raw = localStorage.getItem('bookings')
      const list = raw ? JSON.parse(raw) : []
      list.push(booking)
      localStorage.setItem('bookings', JSON.stringify(list))
    }catch(e){
      console.error('Failed to save booking', e)
    }
  }

  function onConfirm(){
    const bookingId = generateBookingRef()
    const priceRaw = (state?.flight?.price ?? state?.price ?? 0).toString()
    const priceNum = parseFloat(priceRaw.replace(/[^0-9.]/g, '')) || 0
    const booking = {
      bookingId,
      passenger: { firstName, lastName, email },
      payment: { amount: priceNum * (passengersCount || 1), method: 'Credit Card', last4: cardNumber.slice(-4) },
      flight: state?.flight || { from: state?.from || 'JFK', to: state?.to || 'LAX' },
      passengers: passengersCount,
      createdAt: new Date().toISOString()
    }

    // persist to localStorage so ManageBooking can read it later
    saveBookingToLocal(booking)

    navigate(`/confirmation`, { state: { booking } })
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-4">Booking</h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          <div className="md:col-span-2">
            <h2 className="font-semibold">Flight Summary</h2>
            {state?.flight ? (
              <div className="text-sm text-gray-600">
                <div className="flex items-center gap-3">
                  <div className="font-medium">{state.flight.airline} — {state.flight.id}</div>
                  {typeof state.flight.stops !== 'undefined' && (
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${state.flight.stops === 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
                      {state.flight.stops === 0 ? 'Non-stop' : `${state.flight.stops} stop${state.flight.stops>1? 's':''}`}
                    </span>
                  )}
                </div>
                <div className="mt-1">{state.flight.from} → {state.flight.to}</div>
                <div className="mt-1">{state.flight.depart} • {state.flight.arrive} • {state.flight.duration}</div>
                {state.flight.date && (
                  <div className="mt-1">Date: {new Date(state.flight.date).toLocaleDateString()}</div>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-600">Selected flight will appear here.</p>
            )}
          </div>
          <div className="md:col-span-1 order-last md:order-none">
            <div className="bg-green-50 p-3 rounded">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">Price</div>
                <div className="text-xs text-gray-500">{passengersCount} passenger{passengersCount>1? 's':''}</div>
              </div>
              <div className="text-xl font-semibold mt-1">{
                (()=>{
                  const raw = (state?.flight?.price ?? state?.price ?? '0').toString()
                  const n = parseFloat(raw.replace(/[^0-9.]/g, '')) || 0
                  return `$${n.toFixed(2)}`
                })()
              }</div>
              <div className="text-xs text-gray-500 mt-1">Per passenger</div>
              <div className="mt-3 border-t pt-3">
                <div className="text-sm text-gray-600">Total</div>
                <div className="text-lg font-semibold">{
                  (()=>{
                    const raw = (state?.flight?.price ?? state?.price ?? '0').toString()
                    const n = parseFloat(raw.replace(/[^0-9.]/g, '')) || 0
                    return `$${(n * (passengersCount || 1)).toFixed(2)}`
                  })()
                }</div>
              </div>
            </div>
          </div>
        </div>

        {step === 1 && (
          <div>
            <h3 className="font-medium mb-2">Passenger Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="form-input" placeholder="First name" value={firstName} onChange={e=>setFirstName(e.target.value)} />
              <input className="form-input" placeholder="Last name" value={lastName} onChange={e=>setLastName(e.target.value)} />
              <input className="form-input md:col-span-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button className="primary-btn" onClick={onNext}>Continue to payment</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="font-medium mb-2">Payment (mock)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="form-input md:col-span-2" placeholder="Card number" value={cardNumber} onChange={e=>setCardNumber(e.target.value)} />
              <input className="form-input" placeholder="MM/YY" value={expiry} onChange={e=>setExpiry(e.target.value)} />
              <input className="form-input" placeholder="CVV" value={cvv} onChange={e=>setCvv(e.target.value)} />
            </div>

            <div className="mt-4 flex justify-between">
              <button className="px-4 py-2 border rounded" onClick={()=>setStep(1)}>Back</button>
              <button className="primary-btn" onClick={onReview}>Continue to review</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="font-medium mb-2">Review & Confirm</h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <div className="text-sm text-gray-600">Passenger</div>
                <div className="font-medium">{firstName} {lastName}</div>
                <div className="text-sm text-gray-500">{email}</div>
              </div>

              <div>
                <div className="text-sm text-gray-600">Flight</div>
                <div className="font-medium">{state?.flight?.airline} — {state?.flight?.id}</div>
                <div className="text-sm text-gray-500">{state?.flight?.from} → {state?.flight?.to}</div>
              </div>

              <div>
                <div className="text-sm text-gray-600">Price</div>
                <div className="font-medium">{
                  (()=>{
                    const raw = (state?.flight?.price ?? state?.price ?? '0').toString()
                    const n = parseFloat(raw.replace(/[^0-9.]/g, '')) || 0
                    return `$${n.toFixed(2)} x ${passengersCount} = $${(n * (passengersCount||1)).toFixed(2)}`
                  })()
                }</div>
              </div>
            </div>

            <div className="mt-4 flex justify-between">
              <button className="px-4 py-2 border rounded" onClick={()=>setStep(2)}>Back</button>
              <button className="primary-btn" onClick={onConfirm}>Confirm booking</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
