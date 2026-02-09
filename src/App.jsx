import React from 'react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <div className='min-h-screen w-full bg-(--c2) text-white relative'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='//collectoin' element={<CollectionPage />}/>
      </Routes>
      <ToastContainer/>
    
    </div>
  )
}

export default App