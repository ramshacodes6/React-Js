import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-white text-cyan-800 px-8 py4 shadow-lg">
      <div className='flex items-center justify-between'>
        <Link to="/" className="flex items-center gap-2">
          <span className="text-3xl text-cyan-400">🛍️</span>
          <h1 className="text-2xl font-bold">Shop Easy</h1>
        </Link>

        <div className="flex items-center gap-8 font-medium">
            <Link to="/" className='hover:text-cyan-700 transition'>Home</Link>
            <Link to="/shop" className='hover:text-cyan-700 transition'>Shop</Link>
            <Link to="/contact" className='hover:text-cyan-700 transition'>Contact</Link>
            <Link to="/about" className='hover:text-cyan-700 transition'>About Us </Link>

        </div>
        
        <div className="flex gap-6">
          <button  className="text-2xl text-cyan-700">
              🧺<span className="items-center justify-center bg-cyan-900 text-white">0</span>
          </button>

          <button className="bg-cyan-600 text-white rounded-lg font-medium ">
            Login
          </button>

        </div> 
        
      </div>

    
    </nav>
  );
}

export default Navbar