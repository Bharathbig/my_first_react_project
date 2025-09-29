import React from 'react'

function Skills() {
  return (
    <div>
       
  <section id="skills" class="section-pad bg-dark">
    <div class="container">
      <h2 class="h1 fw-bold mt-4 mb-3">My Skills</h2>
      <div class="divider mb-4"></div>

      <div class="row g-4">
       
        <div class="col-md-6">
          <div class="card shadow-sm border-0">
            <div class="card-body">
              <h3 class="h4 mb-3">Soft Skills</h3>
              <ul class="mb-0">
                <li>Teamwork</li>
                <li>Communication</li>
                <li>Time management</li>
              </ul>
            </div>
          </div>
        </div>

       
        <div class="col-md-6">
          <div class="card shadow-sm border-0">
            <div class="card-body">
              <h3 class="h4 mb-3">Technical Skills</h3>
              <ol class="mb-0">
                <li>HTML</li>
                <li>CAD</li>
                <li>CSS</li>
                <li>JavaScript (basics)</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>

 
  <section id="grades" class="section-pad">
    <div class="container">
      <h2 class="h1 fw-bold mb-3">Subjects &amp; Grades</h2>
      <div class="divider mb-4"></div>

      <div class="table-responsive">
        <table class="table align-middle">
          <thead class="text-uppercase small">
            <tr>
              <th scope="col">Subject</th>
              <th scope="col">Marks</th>
              <th scope="col">Grades</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>HTML</td>
              <td>95</td>
              <td>A</td>
            </tr>
            <tr>
              <td>CAD</td>
              <td>95</td>
              <td>A</td>
            </tr>
            <tr>
              <td>CSS</td>
              <td>95</td>
              <td>B</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  </section>

    </div>
  )
}

export default Skills
