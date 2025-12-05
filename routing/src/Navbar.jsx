import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='nav'>
      <Link to="/">Home</Link>
      <Link to="/contact">Contact</Link>
  <Link to="/about">Aboutus</Link>
   
      
    </div>
  )
}

export default Navbar
