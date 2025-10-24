import React from 'react'
import "./Main.css"
import img from "../img/feature-1.png"
import img2 from "../img/feature-2.png" 
import img3 from "../img/feature-3.png"
import img4 from "../img/feature-4.png"
import img5 from "../img/AAAABWrTjWMrsToh9vAoz8rKrhSSHdJW6bmhL8Lvv63zCy1lo3O1TFqvZH4U80xS1vDJJV00sc97Ntd2b1Y1vh3v4SIs60pAtWC6pottJ80j5h4ITJPEURiTJEH4O_a47L1S0qlG.webp"
import img6 from "../img/AAAABbKjhiyoLvd9eVvrJJz3gL_8FeRpmDRo6dB5XZsgm2gAsi31g5RxXiTMnIH2xWNkvUmaO132F6sHVB_Nj6NHNSeyfKZ9vTo6dtiQyYyB0QBWr35OwyaYOnEwytjzLIYKelT9.webp"
import img7 from "../img/AAAABemK-aHwX63DztqbWwQ0xnYGvHYuoYkQ3l3ZIwftPjmuJxC461m-FOI7ZN_bzolsgGd_3_dbacKgr5mV292UjjEYJGCgIubIQOs.webp"
import img8 from "../img/AAAABZxdHsYg10iHLQm7e8pxLnbn1eGa3nJwHH_AVi2qgNL6hYH9xMi2ESvKx-zy40e9woWRPcPuwFNR6iD2bMQC7TbcfsDWVccDtMk.webp"
import img9 from "../img/AAAABYgqP-FM9E4u1IbMtOKfqd2ha2nti95bI-jg9xOXxJAcO6Xj9hwy02O4dFu0-oZ_jSi-NQFHPZQwn1NO7eA5LVqqGZIfy9YPjg1G6GzZPMRODawEZXb_7Ks9Ryjl-xUANYCs.webp"
import img10 from "../img/AAAABWEZL5Vbt_dlyyWb0jDVlEI20Y6UCH1mePgmg4Pyf7sbXl1oC-bFjLBv3laUDGDGSS-SqrfidxWVL0gDpdiY1K_x3yx6IDtACOY.webp"
import img11 from "../img/AAAABVCzd41nKAatdvwy0DT1M5D-xSzSdBdKklegmczhdyKYvEEwunaUUcE5xr7Zjkn9Ywhm3n-2g0wi5s1nB3J1bAhe8t3j0ENBjxw.webp"
import img12 from "../img/AAAABU73BvQjJgydQFEJ-vZZw9QtO8fL6lIxc71x9tOqxgDWh_BHokCWPIbGC5AxJjDk0D_sIH5KhmmYm9HLr3DKUXg8eo6nzF0rtSI.webp"
import img13 from "../img/AAAABfjU9AOgT1W4H9M3PuVQgTQK4C6dpFAWgsqfPtKYkhQPGPkurAMeR0u3pa_2mIuxuTYA-X3kyo59Ro1fIIVGd-0fWiMJ2ldBvmU.webp"
import img14 from "../img/AAAABQ92L2F2T0-_drBiMvFd5ubUJJzFd1VblHU8arwwdP29G0rSYR0NPv3pdsoDXqM9lBw8arhw3K0QtbHHwCtw1vDoSJcka188PHTsyHMmYiHmKZ7SrB08eQjSZINMf9sU-pxV.webp"
import Header from '../component/Header'
import Footer from '../component/Footer'
const Main = () => {
  return (
        <>
        <Header/>
  <div class="features">
  <div class="row">
    <div class="text-col">
      <h2>Enjoy on your tv.</h2>
      <p>watch on smart TVs,blu- ray players and<br/> more</p>
    </div>
    <div class="img-col">
      <img src={img} alt="Loading"/>
  </div>
  </div>
  
    <div class="row">
      <div class="img-col">
        <img src={img2} alt='Featuite' />
      </div>
      <div class="text-col">
        <h2>Download your shows <br/>to watch online</h2>
        <p>save your favourities easily and alwayes have<br/>something to watch.</p>
      </div>
      
    </div>
    
      <div class="row">
        <div class="text-col">
          <h2>Watch everywhere.</h2>
          <p>stream unlimeted movies and TV shows on your <br/>phone,tablet,laptop,and TV.</p>
        </div>
        <div class="img-col">
          <img src={img3} alt='movie'/> 
        </div>
      </div>
      <div class="row">
        <div class="img-col">
           <img src={img4} alt='tv'/> 
        </div>
        <div class="text-col">
          <h2>create profile for children.</h2>
          <p>send children on adventures with their favourite characters in a space made just for them ---free with your membership.</p>
        </div>
      </div>
      </div>







<div class="saliba">
<h1 class="more"> More reason to join</h1>
 <div class="row3">
        <div class="text-col3">
          <h3>Enjoy on your tv</h3>
          <p>stream unlimeted movies and TV shows on yourphone,</p>
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" fill="currentColor" class="bi bi-tv" viewBox="0 0 16 16">
  <path d="M2.5 13.5A.5.5 0 0 1 3 13h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5M13.991 3l.024.001a1.5 1.5 0 0 1 .538.143.76.76 0 0 1 .302.254c.067.1.145.277.145.602v5.991l-.001.024a1.5 1.5 0 0 1-.143.538.76.76 0 0 1-.254.302c-.1.067-.277.145-.602.145H2.009l-.024-.001a1.5 1.5 0 0 1-.538-.143.76.76 0 0 1-.302-.254C1.078 10.502 1 10.325 1 10V4.009l.001-.024a1.5 1.5 0 0 1 .143-.538.76.76 0 0 1 .254-.302C1.498 3.078 1.675 3 2 3zM14 2H2C0 2 0 4 0 4v6c0 2 2 2 2 2h12c2 0 2-2 2-2V4c0-2-2-2-2-2"/>
</svg>
        </div>
        <div class="text-col3">
         <h3>Download your show to watch ofline</h3>
          <p>stream unlimeted movies and TV shows on your phone,tablet,laptop,and TV.</p>
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" fill="currentColor" class="bi bi-arrow-down-circle-fill" viewBox="0 0 16 16">
  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.5 4.5a.5.5 0 0 0-1 0v5.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293z"/>
</svg>
      </div>
      </div>
       <div class="row4">
        <div class="text-col4">
          <h3>Watch everywhere.</h3>
          <p>stream unlimeted movies and TV shows on your <br/>phone,tablet,laptop,and TV.</p>
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" fill="currentColor" class="bi bi-boxes" viewBox="0 0 16 16">
  <path d="M7.752.066a.5.5 0 0 1 .496 0l3.75 2.143a.5.5 0 0 1 .252.434v3.995l3.498 2A.5.5 0 0 1 16 9.07v4.286a.5.5 0 0 1-.252.434l-3.75 2.143a.5.5 0 0 1-.496 0l-3.502-2-3.502 2.001a.5.5 0 0 1-.496 0l-3.75-2.143A.5.5 0 0 1 0 13.357V9.071a.5.5 0 0 1 .252-.434L3.75 6.638V2.643a.5.5 0 0 1 .252-.434zM4.25 7.504 1.508 9.071l2.742 1.567 2.742-1.567zM7.5 9.933l-2.75 1.571v3.134l2.75-1.571zm1 3.134 2.75 1.571v-3.134L8.5 9.933zm.508-3.996 2.742 1.567 2.742-1.567-2.742-1.567zm2.242-2.433V3.504L8.5 5.076V8.21zM7.5 8.21V5.076L4.75 3.504v3.134zM5.258 2.643 8 4.21l2.742-1.567L8 1.076zM15 9.933l-2.75 1.571v3.134L15 13.067zM3.75 14.638v-3.134L1 9.933v3.134z"/>
</svg>
        </div>
        <div class="text-col4">
          <h3>create profile for kids.</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit cupiditate officia tempora necessitatibus excepturi illum ea. </p>
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="40" fill="currentColor" class="bi bi-person-bounding-box" viewBox="0 0 16 16">
  <path d="M1.5 1a.5.5 0 0 0-.5.5v3a.5.5 0 0 1-1 0v-3A1.5 1.5 0 0 1 1.5 0h3a.5.5 0 0 1 0 1zM11 .5a.5.5 0 0 1 .5-.5h3A1.5 1.5 0 0 1 16 1.5v3a.5.5 0 0 1-1 0v-3a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 1-.5-.5M.5 11a.5.5 0 0 1 .5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 1 0 1h-3A1.5 1.5 0 0 1 0 14.5v-3a.5.5 0 0 1 .5-.5m15 0a.5.5 0 0 1 .5.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a.5.5 0 0 1 0-1h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 1 .5-.5"/>
  <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm8-9a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
</svg>       
        </div>
      </div>
      </div>
     




     
<div class="faq">
<h2>frequently asked question</h2>
  <div class="container">
  <div id="accordion">
    <div class="card">
      <div class="card-header">
        <a class="collapsed-btn" data-bs-toggle="collapse" href="#collapseOne">
          What is netflix ?        
          <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </a>
        
      </div>
      <div id="collapseOne" class="collapse show" data-bs-parent="#accordion">
        <div class="card-body">
         
         <p>Netflix is a subscription-based streaming service that lets people<br/>
          watch movies, TV shows, documentaries, and original content online<br/>
           through the internet. Instead of downloading, you can directly<br/>
            stream the content on devices.</p>
             
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header">
        <a class="collapsed-btn" data-bs-toggle="collapse" href="#collapseTwo">
        How much does netflix cost ?
         <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
      </a>
      </div>
      <div id="collapseTwo" class="collapse" data-bs-parent="#accordion">
        <div class="card-body">
          Here are the monthly subscription rates:

Mobile Plan: ₹149 — 480p, 1 screen, mobile/tablet only 
Moneycontrol
+2
The Times of India
+2

Basic Plan: ₹199 — 720p, 1 screen, works on TV/computer too 
Moneycontrol
+2
The Times of India
+2

Standard Plan: ₹499 — 1080p (Full HD), 2 simultaneous screens 
Moneycontrol
+2
The Times of India
+2

Premium Plan: ₹649 — 4K + HDR, 4 simultaneous screens 
Moneycontrol
+2
The Times of India
+2
      </div>
    </div>
    </div>
    <div class="card">
      <div class="card-header">
        <a class="collapsed-btn" data-bs-toggle="collapse" href="#collapseThree">
          Where can I watch?
           <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </a>
      </div>
      <div id="collapseThree" class="collapse" data-bs-parent="#accordion">
        <div class="card-body">
          You can watch Netflix in many places—basically on any device with an internet connection. 
Netflix

Here are the common ways:

Device / Platform	How to Watch Netflix
Web / PC / Laptop	Go to netflix.com
 and log in. 
Netflix

Smartphone / Tablet (iOS / Android)	Use the Netflix app (download from App Store / Google Play)
Smart TVs	Many smart TVs have a Netflix app built in. Use it, or install it from the TV’s app store. 
Netflix
        </div>
      </div>
      </div>
       <div class="card">
      <div class="card-header">
        <a class="collapsed-btn" data-bs-toggle="collapse" href="#collapsefour">
          What is netflix?
           <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </a>
      </div>
      <div id="collapsefour" class="collapse" data-bs-parent="#accordion">
        <div class="card-body">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio, rerum quo. Aliquam est saepe ad? Voluptas aut suscipit soluta, quas minima tempora incidunt quia quae corrupti fugiat, eaque tempore beatae!
        </div>
      </div>
      </div>
      <div class="card">
      <div class="card-header">
        <a class="collapsed-btn" data-bs-toggle="collapse" href="#collapsefive">
          How do i watch?
           <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </a>
      </div>
      <div id="collapsefive" class="collapse" data-bs-parent="#accordion">
        <div class="card-body">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, enim iure. Labore beatae qui dolor dicta cum aliquid, ut similique.
        </div>
      </div>
      </div>
      <div class="card">
      <div class="card-header">
        <a class="collapsed-btn" data-bs-toggle="collapse" href="#collapsefive">
          What can i watch?
           <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </a>
      </div>
      <div id="collapsesix" class="collapse" data-bs-parent="#accordion">
        <div class="card-body">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, enim iure. Labore beatae qui dolor dicta cum aliquid, ut similique.
        </div>
      </div>
      </div>
      <div class="card">
      <div class="card-header">
        <a class="collapsed-btn" data-bs-toggle="collapse" href="#collapsefive">
          Is netflix good for kids?
           <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </a>
      </div>
      <div id="collapseseven" class="collapse" data-bs-parent="#accordion">
        <div class="card-body">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, enim iure. Labore beatae qui dolor dicta cum aliquid, ut similique.
        </div>
      </div>
    </div>
</div>
</div>
</div>














<div class="timber">
<h3>Trending Now</h3>
 
  <ul class="carousel">
 <li class="day-card ">
     <img src={img5}alt='skelly'/>
    <div class="meta">
     <h2 class="location"> <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-1-circle" viewBox="0 0 16 16">
  <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M9.283 4.002V12H7.971V5.338h-.065L6.072 6.656V5.385l1.899-1.383z"/>
</svg></h2>    
    </div>
  </li>

  <li class="day-card">
     <img src={img6}alt='luise'/>
    <div class="meta">
      <h2 class="location"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-2-circle" viewBox="0 0 16 16">
  <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M6.646 6.24v.07H5.375v-.064c0-1.213.879-2.402 2.637-2.402 1.582 0 2.613.949 2.613 2.215 0 1.002-.6 1.667-1.287 2.43l-.096.107-1.974 2.22v.077h3.498V12H5.422v-.832l2.97-3.293c.434-.475.903-1.008.903-1.705 0-.744-.557-1.236-1.313-1.236-.843 0-1.336.615-1.336 1.306"/>
</svg></h2>
    </div>
  </li>
  <li class="day-card ">
    <img src={img7}alt='madukae'/>
    <div class="meta">
      <h2 class="location"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-3-circle" viewBox="0 0 16 16">
  <path d="M7.918 8.414h-.879V7.342h.838c.78 0 1.348-.522 1.342-1.237 0-.709-.563-1.195-1.348-1.195-.79 0-1.312.498-1.348 1.055H5.275c.036-1.137.95-2.115 2.625-2.121 1.594-.012 2.608.885 2.637 2.062.023 1.137-.885 1.776-1.482 1.875v.07c.703.07 1.71.64 1.734 1.917.024 1.459-1.277 2.396-2.93 2.396-1.705 0-2.707-.967-2.754-2.144H6.33c.059.597.68 1.06 1.541 1.066.973.006 1.6-.563 1.588-1.354-.006-.779-.621-1.318-1.541-1.318"/>
  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8"/>
</svg></h2>
</div>
</li>
  <li class="day-card">
     <img src={img8}alt='saka'/>
    <div class="meta">
      <h2 class="location"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-4-circle" viewBox="0 0 16 16">
  <path d="M7.519 5.057q.33-.527.657-1.055h1.933v5.332h1.008v1.107H10.11V12H8.85v-1.559H4.978V9.322c.77-1.427 1.656-2.847 2.542-4.265ZM6.225 9.281v.053H8.85V5.063h-.065c-.867 1.33-1.787 2.806-2.56 4.218"/>
  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8"/>
</svg></h2>
    </div>
  </li> 
  <li class="day-card">
    <img src={img9}alt='gyokers'/>
    <div class="meta">
      <h2 class="location"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-5-circle" viewBox="0 0 16 16">
  <path d="M1 8a7 7 0 1 1 14 0A7 7 0 0 1 1 8m15 0A8 8 0 1 0 0 8a8 8 0 0 0 16 0m-8.006 4.158c-1.57 0-2.654-.902-2.719-2.115h1.237c.14.72.832 1.031 1.529 1.031.791 0 1.57-.597 1.57-1.681 0-.967-.732-1.57-1.582-1.57-.767 0-1.242.45-1.435.808H5.445L5.791 4h4.705v1.103H6.875l-.193 2.343h.064c.17-.258.715-.68 1.611-.68 1.383 0 2.561.944 2.561 2.585 0 1.687-1.184 2.806-2.924 2.806Z"/>
</svg></h2>
    </div>
  </li>
  <li class="day-card ">
     <img src={img10}alt='martinalli'/>
    <div class="meta">
      <h2 class="location"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-6-circle" viewBox="0 0 16 16">
  <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.21 3.855c1.612 0 2.515.99 2.573 1.899H9.494c-.1-.358-.51-.815-1.312-.815-1.078 0-1.817 1.09-1.805 3.036h.082c.229-.545.855-1.155 1.98-1.155 1.254 0 2.508.88 2.508 2.555 0 1.77-1.218 2.783-2.847 2.783-.932 0-1.84-.328-2.409-1.254-.369-.603-.597-1.459-.597-2.642 0-3.012 1.248-4.407 3.117-4.407Zm-.099 4.008c-.92 0-1.564.65-1.564 1.576 0 1.032.703 1.635 1.558 1.635.868 0 1.553-.533 1.553-1.629 0-1.06-.744-1.582-1.547-1.582"/>
</svg></h2>
     </div>
  </li>
  <li class="day-card ">
     <img src={img11}alt='pavard'/>
    <div class="meta">
      <h2 class="location"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-7-circle" viewBox="0 0 16 16">
  <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M5.37 5.11V4.001h5.308V5.15L7.42 12H6.025l3.317-6.82v-.07H5.369Z"/>
</svg></h2>   
    </div>
  </li>

  <li class="day-card ">
      <img src={img12}alt='merino'/>
      <div class="meta">
        <h2 class="location"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-8-circle" viewBox="0 0 16 16">
  <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-5.03 1.803c0 1.394-1.218 2.355-2.988 2.355-1.763 0-2.953-.955-2.953-2.344 0-1.271.95-1.851 1.647-2.003v-.065c-.621-.193-1.33-.738-1.33-1.781 0-1.225 1.09-2.121 2.66-2.121s2.654.896 2.654 2.12c0 1.061-.738 1.595-1.336 1.782v.065c.703.152 1.647.744 1.647 1.992Zm-4.347-3.71c0 .739.586 1.255 1.383 1.255s1.377-.516 1.377-1.254c0-.733-.58-1.23-1.377-1.23s-1.383.497-1.383 1.23Zm-.281 3.645c0 .838.72 1.412 1.664 1.412.943 0 1.658-.574 1.658-1.412 0-.843-.715-1.424-1.658-1.424-.944 0-1.664.58-1.664 1.424"/>
</svg></h2> 
      </div>
  </li>

  <li class="day-card ">
    <img src={img13}alt='zubamendi'/>
    <div class="meta">
      <h2 class="location"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-9-circle" viewBox="0 0 16 16">
  <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-8.223 4.146c-1.593 0-2.425-.89-2.52-1.798h1.296c.1.357.539.72 1.248.72 1.36 0 1.88-1.353 1.834-3.023h-.076c-.235.627-.873 1.184-1.934 1.184-1.395 0-2.566-.961-2.566-2.666 0-1.711 1.242-2.731 2.87-2.731 1.512 0 2.971.867 2.971 4.014 0 2.836-1.02 4.3-3.123 4.3m.118-3.972c.808 0 1.535-.528 1.535-1.594s-.668-1.676-1.56-1.676c-.838 0-1.517.616-1.517 1.659 0 1.072.708 1.61 1.54 1.61Z"/>
</svg></h2>
    </div>
  </li>

  <li class="day-card ">
    <img src={img14}alt='raya'/>
    <div class="meta">
      <h2 class="location"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-9-circle" viewBox="0 0 16 16">
  <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-8.223 4.146c-1.593 0-2.425-.89-2.52-1.798h1.296c.1.357.539.72 1.248.72 1.36 0 1.88-1.353 1.834-3.023h-.076c-.235.627-.873 1.184-1.934 1.184-1.395 0-2.566-.961-2.566-2.666 0-1.711 1.242-2.731 2.87-2.731 1.512 0 2.971.867 2.971 4.014 0 2.836-1.02 4.3-3.123 4.3m.118-3.972c.808 0 1.535-.528 1.535-1.594s-.668-1.676-1.56-1.676c-.838 0-1.517.616-1.517 1.659 0 1.072.708 1.61 1.54 1.61Z"/>
</svg></h2>
    </div>
  </li>
  </ul>
  </div>

  <Footer/>
</>
)
}
export default Main;