import React from 'react'
import "./MediaCenter.css"
import img from "../img/logo.png"
import img21 from "../img/what_is_netflix_1_en.png"
import img22 from "../img/what_is_netflix_2_en.png"
import img23 from "../img/what_is_netflix_3_en.png"
import img24 from "../img/what_is_netflix_4_en.png"
const MediaCenter = () => {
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
<h1>What is Netflix?</h1>
<div class="media">
<div class="row1">
<div class="img-col1">
      <img src={img21} alt="nike"/>
  </div>
    <div class="text-col1">
<div class="text">
    <h3>Related Articles</h3>
    <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-card-text" viewBox="0 0 16 16">
  <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z"/>
  <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8m0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5"/>
</svg>Getting started with netflix<br/></a>
    <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-card-text" viewBox="0 0 16 16">
  <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z"/>
  <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8m0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5"/>
</svg>Billings and payments<br/></a>
    <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-card-text" viewBox="0 0 16 16">
  <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z"/>
  <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8m0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5"/>
</svg>netflix gift card<br/></a>
    <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-card-text" viewBox="0 0 16 16">
  <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z"/>
  <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8m0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5"/>
</svg>cant sign in to netflix<br/></a>
    <a href="#"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-card-text" viewBox="0 0 16 16">
  <path d="M14.5 3a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5zm-13-1A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2z"/>
  <path d="M3 5.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3 8a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9A.5.5 0 0 1 3 8m0 2.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5"/>
</svg>how to create ,edit,or delete profile</a>
</div>
  </div>
  </div>
  </div>
  
   <p> Netflix is a subscription-based streaming service that allows our members to watch TV shows<br/>
    and movies on an internet-connected device.<br/>

    Depending on your plan, you can also download TV shows and movies to your Android phone or <br/>
    tablet, iPhone, iPad, or Google Chromebook device and watch without an internet connection.<br/>

If you're already a member and would like to learn more about using Netflix, visit Getting started with Netflix.<u/></p>

  <h1>TV Shows & Movies</h1>
    <div class="learn">
      <div class="row">
    <div class="img-col">
      <img src={img22} alt="puma"/>
      </div>
  </div>
  </div>
  <p>Netflix content varies by region and may change over time. You can watch a variety of award-winning Netflix <br/>
  originals, TV shows, movies, documentaries, and more.<br/>

The more you watch, the bet ter Netflix gets at recommending TV shows and movies.</p>

<div class="read">
  <h1>Supported Devices</h1>

<div class="row">
<div class="img-col">
      <img src={img23} alt="adidas"/>
  </div>
  </div>
  </div>
  <p>You can watch Netflix through any supported internet-connected device that offers the Netflix app, including<br/>
   smart TVs, game consoles, streaming media players, cable boxes, smartphones, and tablets. You can also watch Netflix <br/>
   on your computer using an internet browser. To get the best performance, you can review the system requirements for <br/>
   web browser compatibility and check our internet speed recommendations.
   <br/>


Note:A small percentage of devices may not be supported by all plans.
<br/>
Need help getting set up? Search our Help Center for the manufacturer of the device you're using.
<br/>
Note:The Netflix app may come pre-loaded on certain devices, or you may need to download the Netflix app onto your device.<br/>
 Netflix app functionality may differ between devices.</p>
 <div class="padi">
  <h1>Plans and Pricing</h1>
 <div class="row">
<div class="img-col">
      <img src={img24} alt="adidas"/>
  </div>
  </div>
 </div>
 <p>Each Netflix plan determines the number of devices you can watch Netflix on at the same time and whether you can watch<br/>
  in High Definition (HD), Full High Definition (FHD), or Ultra High Definition (UHD).
<br/>
You can change your plan or cancel online at any time.


</p>
<div class="plan">
  <h1>Need more help?</h1>
  <button>contact us</button>
  <br/>
  
  <div class="dropdown1">
  <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton2" data-bs-toggle="dropdown" aria-expanded="false">
    Language 
  </button>
  <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton2">
    <li><a class="dropdown-item active" href="#">English</a></li>
    <li><a class="dropdown-item" href="#">Tamil</a></li>
    <li><a class="dropdown-item" href="#">Hindi</a></li>
    <li><a class="dropdown-item" href="#">Kannada</a></li>
    <li><a class="dropdown-item" href="#">Telugu</a></li>
    <li><a class="dropdown-item" href="#">Malayalam</a></li>
  </ul>
</div>
</div>
    </>
  )
}

export default MediaCenter