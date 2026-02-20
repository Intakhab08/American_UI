import { useNavigate } from 'react-router-dom'

export default function SignIn(): JSX.Element{
  const navigate = useNavigate()
  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-2xl font-semibold mb-4">Sign In (mock)</h1>
      <div className="bg-white p-6 rounded shadow">
        <p className="text-sm text-gray-600 mb-4">This is a mock sign-in page. Implement auth here later.</p>
        <div className="flex gap-2">
          <button onClick={() => navigate('/')} className="primary-btn">Continue</button>
        </div>
      </div>
    </div>
  )
}
