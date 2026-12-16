import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className="navbar">
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/About">About Us</Link></li>
        <li><Link to="/Service">Services</Link></li>
        <li><Link to="/Contact">Contact</Link></li>
      </ul>
    </div>
  )
}

export default Navbar