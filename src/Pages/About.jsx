
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <main className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <h1 className="text-3xl font-bold">About this project</h1>

      <p className="mt-4">
        This page is rendered by React Router.
      </p>

      <Link
        to="/"
        className="mt-6 inline-block text-blue-600 underline"
      >
        Back home
      </Link>
    </main>
  )
}