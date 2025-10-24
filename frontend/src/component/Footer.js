import React from "react";
import "./Footer.css"
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <>
    <div class="godman">
    <h5 class="your">Ready to watch ? enter your email to create or restart your membership</h5>
      <form class="email-signup">
        <input type="email" placeholder="Email address"required></input>
        <button type="submit">get started</button>
     </form>
      <div class="row">
      <div class="col">
      <ul>
      <li><Link to="./Header.js">FAQ</Link></li>
      <li><Link to="/MediaCenter">MEDIA CENTER</Link></li>
      <li><Link to="https://help.netflix.com/en/node/14361">Ways to watch</Link></li>
     <li> <Link to="https://www.netflix.com/in/">cookie preferances</Link></li>
     <li><Link to="https://fast.com/">speed test</Link></li>
</ul>
</div>
<div class="col">
<ul>
  <li><Link to="/Helpcenter">help center</Link></li>
  <li> <Link to="https://ir.netflix.net/ir-overview/profile/default.aspx">investor relation ship</Link></li>
  <li><Link to="https://help.netflix.com/legal/termsofuse">tearms of use</Link></li>
  <li><Link to="https://help.netflix.com/en/node/134094">corporate information</Link></li>
  <li><Link to="https://help.netflix.com/legal/notices">legal notice</Link></li>
</ul>
</div>
<div class="col">
  <ul>
<li><a href="https://www.netflix.com/in/login?nextpage=https%3A%2F%2Fwww.netflix.com%2Fyouraccount">account</a></li>
<li><a href="https://jobs.netflix.com/">jobs</a></li>
<li><a href="https://help.netflix.com/legal/privacy">privacy</a></li>
<li><a href="https://help.netflix.com/en/contactus">contact us</a></li>
<li><a href="https://www.netflix.com/in/browse/genre/839338">only on netflix</a></li>
</ul>
  </div>
</div>
<div class="dropdown-1">
  <button class="btn btn-secondary dropdown-toggle1" type="button" id="dropdownMenuButton2" data-bs-toggle="dropdown" aria-expanded="false">
    English 
  </button>
  <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton2">
    <li><a class="dropdown-item" href="#">Hindi</a></li>
  </ul>
</div>
<h1>netflix india</h1>
 <div id="accordion">
    <div class="p">
      <div class="card-header">
        <p>This page is protected by Google reCAPTCHA to ensure you're not a bot</p>
        <a class="link" data-bs-toggle="collapse" href="#collapseOne">
           Learn more.
          <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </a>
        </div>
      </div>
       <div id="collapseOne" class="collapse show" data-bs-parent="#accordion">
        <div class="card-body">
The information collected by Google reCAPTCHA is subject to the Google 
  <a href="https://policies.google.com/privacy">Privacy Policy </a>and <a href="https://policies.google.com/terms">Terms of Service </a> and is used for providing, maintaining, and improving the reCAPTCHA service and for general security purposes (it is not used for personalised advertising by Google).

</div>
</div>
</div>
</div>
 
 </>
  )
}
export default Footer;