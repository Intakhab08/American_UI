import { useState, useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { Plane, Menu, X } from 'lucide-react'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement | null>(null)

  useEffect(()=>{
    function onKey(e: KeyboardEvent){
      // keep a global escape handler to close menu
      if (e.key === 'Escape') setOpen(false)
    }
    function onResize(){
      // close mobile menu if viewport becomes larger
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  },[])

  // Focus trap for mobile menu when open
  useEffect(()=>{
    if (!open) return
    const panel = panelRef.current
    if (!panel) return

    // find all focusable elements inside panel
    const focusable = Array.from(panel.querySelectorAll<HTMLElement>("a,button,input,select,textarea,[tabindex]:not([tabindex='-1'])")).filter(el => !el.hasAttribute('disabled'))
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    // focus the first element when opening
    first?.focus()

    function handleKey(e: KeyboardEvent){
      if (e.key === 'Tab'){
        if (focusable.length === 0){
          e.preventDefault()
          return
        }
        const active = document.activeElement as HTMLElement
        if (e.shiftKey){
          if (active === first){
            e.preventDefault()
            last?.focus()
          }
        } else {
          if (active === last){
            e.preventDefault()
            first?.focus()
          }
        }
      }
      if (e.key === 'Escape'){
        setOpen(false)
        // restore focus to toggle button
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('keydown', handleKey)
      // when closing restore focus to the toggle button
      toggleRef.current?.focus()
    }
  },[open])

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Plane className="h-6 w-6 text-green-600" />
            <span className="font-semibold text-lg text-green-600">American</span>
          </div>

          <nav className="hidden md:flex items-center gap-6" role="navigation" aria-label="Main navigation">
            <NavLink to="/" className={({isActive}) => isActive ? 'text-green-600 font-semibold' : 'text-gray-700 hover:text-green-600'}>Book Flight</NavLink>
            <NavLink to="/manage" className={({isActive}) => isActive ? 'text-green-600 font-semibold' : 'text-gray-700 hover:text-green-600'}>Manage Booking</NavLink>
            <NavLink to="/checkin" className={({isActive}) => isActive ? 'text-green-600 font-semibold' : 'text-gray-700 hover:text-green-600'}>Check-in</NavLink>
            <NavLink to="/deals" className={({isActive}) => isActive ? 'text-green-600 font-semibold' : 'text-gray-700 hover:text-green-600'}>Deals</NavLink>
            <NavLink to="/signin" className={({isActive}) => `px-4 py-2 border border-gray-300 rounded-md text-sm ${isActive ? 'text-green-600 font-semibold' : 'text-gray-700'}`}>Sign In</NavLink>
          </nav>

          <div className="md:hidden">
            <button ref={toggleRef} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(v => !v)} className="p-2 rounded-md focus:outline-none focus:ring">
              {open ? <X className="h-6 w-6 text-gray-700" /> : <Menu className="h-6 w-6 text-gray-700" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div ref={panelRef} className="md:hidden bg-white border-t border-gray-100 shadow-sm" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-3">
            <NavLink to="/" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'block text-green-600 font-semibold' : 'block text-gray-700 hover:text-green-600'} tabIndex={0}>Book Flight</NavLink>
            <NavLink to="/manage" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'block text-green-600 font-semibold' : 'block text-gray-700 hover:text-green-600'} tabIndex={0}>Manage Booking</NavLink>
            <NavLink to="/checkin" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'block text-green-600 font-semibold' : 'block text-gray-700 hover:text-green-600'} tabIndex={0}>Check-in</NavLink>
            <NavLink to="/deals" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'block text-green-600 font-semibold' : 'block text-gray-700 hover:text-green-600'} tabIndex={0}>Deals</NavLink>
            <NavLink to="/support" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'block text-green-600 font-semibold' : 'block text-gray-700 hover:text-green-600'} tabIndex={0}>Support</NavLink>
            <NavLink to="/help" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'block text-green-600 font-semibold' : 'block text-gray-700 hover:text-green-600'} tabIndex={0}>Help & FAQ</NavLink>
            <div className="pt-2">
              <button onClick={() => setOpen(false)} className="w-full px-4 py-2 bg-green-600 text-white rounded-md">Sign In</button>
            </div>
            <div className="pt-2 text-sm text-gray-500">
              <div>Language: English</div>
              <div>Currency: USD</div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
