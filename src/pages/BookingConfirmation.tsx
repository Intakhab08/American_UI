import { useLocation, useNavigate } from 'react-router-dom'

export default function BookingConfirmation(): JSX.Element{
  const { state } = useLocation() as any
  const navigate = useNavigate()
  const booking = state?.booking

  if (!booking){
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-xl font-semibold">No booking found</h1>
        <p className="mt-2 text-sm text-gray-600">You can book a flight first.</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-semibold mb-2">Booking Confirmed</h1>
        <p className="text-sm text-gray-600 mb-4">Reference: <span className="font-medium">{booking.bookingId}</span></p>

        <h2 className="font-semibold mt-4">Passenger</h2>
        <p>{booking.passenger.firstName} {booking.passenger.lastName}</p>
        <p className="text-sm text-gray-600">{booking.passenger.email}</p>

        <h2 className="font-semibold mt-4">Flight</h2>
        <p className="text-sm text-gray-600">{booking.flight?.airline || '—'} • {booking.flight?.id || '—'}</p>

        <div className="mt-6 flex gap-3">
          <button onClick={()=>navigate('/')} className="px-4 py-2 border rounded">Book Another Flight</button>
          <button onClick={()=>alert('Download placeholder')} className="primary-btn">Download Receipt</button>
        </div>
      </div>
    </div>
  )
}
