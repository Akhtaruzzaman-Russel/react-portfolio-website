import React from 'react'
import { Outlet } from 'react-router'
import Navbar from './components/Navbar'

const App = () => {
  return (

    <div className='min-h-screen overflow-hidden bg-black text-white'>

        <Navbar />
        <main className='my-3'>
          <Outlet />
        </main>
        <footer> Footer</footer>

    </div>
  )
}

export default App 