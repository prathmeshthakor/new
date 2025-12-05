import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import Footer from './Footer'
import Navbar from './Navbar'

import Contact from './Contact'
import Aboutus from './Aboutus'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<Aboutus/>}/>

      </Routes>
      <Footer/>

      </BrowserRouter>
      
    </div>
  )
}

export default App
