import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-4 py-10 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">404</p>
        <h1 className="mt-6 text-5xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          The page you're looking for doesn't exist or has been moved. Use the button below to return home.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-3xl bg-slate-900 px-8 py-4 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Back to Home
        </Link>
      </main>
      <Footer />
    </div>
  )
}
