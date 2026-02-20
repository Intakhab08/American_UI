import { Plane } from 'lucide-react'

export default function Footer(): JSX.Element{
  return (
    <footer className="bg-gray-900 text-gray-400 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Plane className="h-6 w-6 text-green-600" />
            <span className="text-white font-semibold">American</span>
          </div>
          <p className="text-sm">Trusted flights and friendly service. Fly with confidence.</p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm">
            <li>About</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Support</h4>
          <ul className="space-y-1 text-sm">
            <li>Help Center</li>
            <li>Contact</li>
            <li>Travel Alerts</li>
            <li>FAQs</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-2">Legal</h4>
          <ul className="space-y-1 text-sm">
            <li>Terms</li>
            <li>Privacy</li>
            <li>Cookie Policy</li>
            <li>Accessibility</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 text-sm text-gray-500">© {new Date().getFullYear()} American. All rights reserved.</div>
      </div>
    </footer>
  )
}
