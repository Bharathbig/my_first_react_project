import React from 'react'

function Header() {
  return (
    <div>
       <nav class="navbar navbar-light border-bottom  ">
    <div class="container">
      <h1 class=" fw-bold"> My First Portfolio in react</h1>
      <div class="d-flex gap-3">
        <a class="nav-link px-0" href="#about">About</a>
        <a class="nav-link px-0" href="#skills">Skills</a>
        <a class="nav-link px-0" href="#grades">Grades</a>
        <a class="nav-link px-0" href="#journey">Journey</a>
      </div>
    </div>
  </nav>
  <br></br>
    </div>
  )
}

export default Header
