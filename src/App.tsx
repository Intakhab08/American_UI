import Navbar from './components/Navbar'
import Home from './pages/Home'
import Results from './pages/Results'
import BookingForm from './pages/BookingForm'
import BookingConfirmation from './pages/BookingConfirmation'
import CheckIn from './pages/CheckIn'
import ManageBooking from './pages/ManageBooking'
import Deals from './pages/Deals'
import SignIn from './pages/SignIn'
import Support from './pages/Support'
import Help from './pages/Help'
import Footer from './components/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

export default function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/results" element={<Results />} />
            <Route path="/booking" element={<BookingForm />} />
            <Route path="/confirmation" element={<BookingConfirmation />} />
            <Route path="/checkin" element={<CheckIn />} />
            <Route path="/manage" element={<ManageBooking />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/support" element={<Support />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
