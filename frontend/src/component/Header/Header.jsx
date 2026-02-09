import React from 'react'
import "./Header.css"
import MainBlog from "../../assets/Blogmain.png"
import { useNavigate } from 'react-router-dom'
function Header() {
  const navigate=useNavigate()
  return (
    <div className='header-main-container'>
    <div className='h-top-container'>
      <h1>Your own <span>blogging</span><br /> platform.</h1>
      <p>this is your space to think out loud, to share what matters, and to write without filters.Whether its one word or a thousand yout story starts right here.</p>
      <div className='button-div'>
        <button className='get-started' onClick={()=>navigate("/login")}>
          Get Started
        </button>
        <button className='learn-more' onClick={()=>navigate("/blogs")}>
          Learn More
        </button>
      </div>
    </div>
    </div>
  )
}

export default Header