import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import AdminSetup from './Pages/AdminSetup.jsx'
import Poster from './Pages/Poster.jsx'
import AITest, {GPTPostAI} from './AITest.jsx'
import AuthPage from './Pages/LoginPage.jsx'
import AdminLogin from './admin-controls/LoginAdmin.jsx'
import AdminOnlyAccount from './admin-controls/AdminAccount.jsx'
import AdminDashboard, { ValidateUser } from './User/UserPage.jsx'


import AdminHomePage from './admin-pages/AdminHome.jsx'
import { HomeHeaderSliderSetUp } from './site-control-center/SetUp1.jsx'
import { SinglePost } from './User/SinglePost.jsx'

import UserHomePage from './AllUserAccount/UserHome.jsx'

import CreateChannel from './admin-pages/create-channel.jsx'
import { Channels } from './User/chanels.jsx'

export default function App() {
  return (
    <Routes>
      {/*Pages */}
      <Route path="/" element={<Home />}/>
      <Route path="/blog/:id" element={<SinglePost/>}/>
      <Route path="/about" element={<About />} />

      {/* Auths */}
      <Route path="/login" element={<AuthPage/>}/>
      <Route path="/register" element={<AuthPage/>}/>
      <Route path="/admin-setup" element={<AdminSetup />} />
      <Route path="/admin/login" element={<AdminLogin/>} />


      {/*ADMIN/OWNERS SECTION*/}
      <Route  path="/assesspeak-admin-channels/*"  element={<AdminOnlyAccount> <AdminHomePage/> </AdminOnlyAccount>}>
        <Route index element={<div>Main Admin Dashboard Home </div>}/>
        <Route path="admin-home" element={<div>Main Admin Dashboard Home </div>}/>
      </Route>

      {/* User Section */}
      <Route  path="/assesspeak-user-account/*"  element={<ValidateUser> <UserHomePage/> </ValidateUser>}>
        <Route index element={<div>Main User Dashboard Home</div>}/>
        <Route path="user-home" element={<div>Main User Dashboard Home </div>}/>
        <Route path="channel" element={<Channels/>}/>

        {/*Admin THough*/}
        <Route path="create-channel" element={<CreateChannel/>}/>
      </Route>

      {/* Testing Features */}
      <Route path="/ai-test" element={<AITest />} />
      <Route path="/ai-test-gpt" element={<GPTPostAI />} />
      <Route path="/admin-post" element={<Poster/>}/>


      <Route
        path="*"
        element={
          <main className="p-10 text-center">
            <h1 className="text-3xl font-bold">404</h1>
            <p className="mt-2">Page not found!</p>
          </main>
        }
      />

      {/* Site Control Center: (Testing Phase to be Protected Later) */}
      <Route path="/site-controls/header-cards" element={<HomeHeaderSliderSetUp/>}/>
    </Routes>
  )
}