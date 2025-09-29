import React from 'react'

function Register() {
  return (
    <div>
      <section id="newsletter" class="section-pad">
    <div class="container">
      <h2 class="h1 fw-bold mb-3">Register for My Newsletter</h2>
      <div class="divider mb-4"></div>

      <form class="row g-3">
        <div class="col-md-6">
          <label for="fullName" class="form-label">Full Name</label>
          <input type="text" id="fullName" class="form-control" placeholder="Your name"/>
        </div>
        <div class="col-md-6">
          <label for="email" class="form-label">Email</label>
          <input type="email" id="email" class="form-control" placeholder="you@example.com"/>
        </div>

        <div class="col-md-6">
          <span class="form-label d-block mb-1">Gender</span>
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="radio" name="gender" id="male" value="male"/>
            <label class="form-check-label" for="male">Male</label>
          </div>
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="radio" name="gender" id="female" value="female"/>
            <label class="form-check-label" for="female">Female</label>
          </div>
        </div>

        <div class="col-md-6">
          <label for="dob" class="form-label">Date of birth</label>
          <input type="date" id="dob" class="form-control"/>
        </div>

        <div class="col-12">
          <button class="btn btn-primary" type="submit">Submit</button>
        </div>
      </form>
    </div>
  </section>


    </div>
  )
}

export default Register
