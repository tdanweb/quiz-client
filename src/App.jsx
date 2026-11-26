import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import AdminSetup from './Pages/AdminSetup.jsx'
import Poster from './Pages/Poster.jsx'
import AITest from './AITest.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ai-test" element={<AITest />} />
      <Route path="/about" element={<About />} />
      <Route path="/admin-post" element={<Poster/>}/>
      <Route path="/admin-setup" element={<AdminSetup />} />
      <Route
        path="*"
        element={
          <main className="p-10 text-center">
            <h1 className="text-3xl font-bold">404</h1>
            <p className="mt-2">Page not found.</p>
          </main>
        }
      />
    </Routes>
  )
}



