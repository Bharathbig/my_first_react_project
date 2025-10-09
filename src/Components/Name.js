import React from 'react'
import Bharath from '../Images/Bharath.jpeg'

function Name() {
  return (
    <div>
      <header class="hero section-pad">
  <div class="container-fluid">
    <div class="row g-4">
      <div class="col-md-8 text-start">
        <h1 class="fw-bold">KILLI BHARATH</h1>
        <p class="lead mb-4">Web developer | Designer</p>
        <div class="d-flex flex-wrap gap-2">
          <span class="badge rounded-pill tag">Mechanical • CAD • Web Basics</span>
          <span class="badge rounded-pill tag">Teamwork</span>
          <span class="badge rounded-pill tag">Communication</span>
        </div>
      </div>
      <div class="col-md-4 text-start mt-5">
        <img 
          src={Bharath} 
          alt="bh image" 
          class="avatar" 
          width="304" 
          height="286"
        />
      </div>
    </div>
  </div>
</header>

    </div>
  )
}

export default Name
