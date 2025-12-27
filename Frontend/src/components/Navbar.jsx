import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/service">Service</Link></li>
          <button onClick={()=>navigate("/")}>Go to Home</button>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar