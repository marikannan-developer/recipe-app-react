import { useState } from 'react'
import './navbar.css'
const Navbar = () => {
  
  return (
    <>
    <div className='navbar'>
        <h1>Recie App</h1>
        <input type="search" placeholder='Search recipes...'/>
        <button>Search</button>
        

    </div>

     
    </>
  )
}

export default Navbar
