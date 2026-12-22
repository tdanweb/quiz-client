import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import AdminSetup from './Pages/AdminSetup.jsx'
import Poster from './Pages/Poster.jsx'
import AITest, {GPTPostAI} from './AITest.jsx'
import AuthPage from './Pages/LoginPage.jsx'
import AdminLogin from './admin-controls/LoginAdmin.jsx'
import AdminOnlyAccount from './admin-controls/AdminAccount.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/login" element={<AuthPage/>}/>
      <Route path="/register" element={<AuthPage/>}/>

      <Route path="/ai-test" element={<AITest />} />
      <Route path="/ai-test-gpt" element={<GPTPostAI />} />
      <Route path="/about" element={<About />} />


      {/* ADMIN SECTION */}
      <Route path="/admin-post" element={<Poster/>}/>
      <Route path="/admin-setup" element={<AdminSetup />} />
      <Route path="/admin/login" element={<AdminLogin/>} />

      {/*<Route  path="/assesspeak-admin-account"  element={<AssessPeakAdminAccount />}/>*/}
      <Route  path="/assesspeak-admin-account*"  
            element={<AdminOnlyAccount><h4> ADMIN LAYOUT HERE, WELCOME.....</h4></AdminOnlyAccount>}>
      </Route>

      {/* User Section */}
      <Route  path="/assesspeak-user*"  
            element={<AdminOnlyAccount> <h4> ADMIN LAYOUT HERE, WELCOME..... </h4> </AdminOnlyAccount>}>
      </Route>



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