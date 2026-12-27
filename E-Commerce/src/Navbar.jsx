import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-white text-cyan-800 px-4 py4 shadow-lg ">
      <div className='flex items-center justify-between'>
        <Link to="/" className="flex items-center gap-2">
          <span className="text-3xl text-cyan-400">🛍️</span>
          <h1 className="text-4xl font-bold">Shop Easy</h1>
        </Link>

        <div className="flex items-center gap-8 font-medium">
            <Link to="/" className='hover:text-cyan-400 transition'>Home</Link>
            <Link to="/shop" className='hover:text-cyan-400 transition'>Shop</Link>
            <Link to="/categories" className='hover:text-cyan-400 transition'>Categories </Link>
            <Link to="/contact" className='hover:text-cyan-400 transition'>Contact</Link>
            {/* <Link to="/about" className='hover:text-cyan-400 transition'>About Us </Link> */}

        </div>
        
        <div className="flex gap-4 w-100 justify-center align-middle">
          <button  className="text-2xl text-cyan-700">
              🧺<span className="items-center justify-between bg-cyan-900 text-white">0</span>
          </button>
          <input type="text" placeholder='Search Products...' className='px-4 py-3 w-100 border-solid border-2 roundded-xl border-b-cyan-400 rounded-3xl' />
          <button className="bg-cyan-600 text-white rounded-full font-medium w-40 h-10 align-middle">
            Login
          </button>

        </div> 
        
      </div>

    
    </nav>
  );
}

export default Navbar