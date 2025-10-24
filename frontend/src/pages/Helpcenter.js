import React from 'react'
import "./Helpcenter.css"
import img from "../img/logo.png"
import Header from '../component/Header'
const Helpcenter = () => {
  return (
    <>
    
    <nav class="navbar">
  <div class="container-fluid">
     <img src={img} alt="Netflix logo"/>
    <a class="nav-link" href="#">|Help center</a>
    <div class="media">
          <button class="join">Join Netflix</button>
           <button class="signin">Sign In</button>
    </div>
  </div>
</nav>
<p><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-left" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
</svg> Back to Help Home</p>
<div class="task">
<h1>How can we help? </h1>
</div>
<form class="search-box">
        <input type="search" placeholder="type a question,topic or issue" required></input>
     </form>
     
 </>
  )
}

export default Helpcenter