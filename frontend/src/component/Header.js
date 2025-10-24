import React from 'react'
import "./Header.css"
import img from "../img/logo.png"
import { Link } from 'react-router-dom'
// import 

const Header = () => {
  return (
    <>          
      <div class="header">
    <nav class="navbar">
      <Link to="/">
        <div class="logo" className='nav'>
          <img src={img} alt="Netflix logo"/>
        </div>
      </Link>
      
     <div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton2" data-bs-toggle="dropdown" aria-expanded="false">
    Language 
  </button>
  <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton2">
    <li><a class="dropdown-item active" href="#">English</a></li>
    <li><a class="dropdown-item" href="#">Tamil</a></li>
    <li><a class="dropdown-item" href="#">Hindi</a></li>
  </ul>
</div>
<button class="btnsignin">sign in</button>
    </nav>
  </div>
  <div class="header-content">
      <h1>unlimited movies,tv,<br/>shows and more</h1>
      <h3>watch anywhere. cancel anytime.</h3>
      <p>ready to watch?enter your email to create or restart your membership.</p>
      <form class="email-signup">
        <input type="email" placeholder="Email address"required/>
        <button type="submit">get started</button>
      </form>
    </div>
  </>
  )
}

export default Header;