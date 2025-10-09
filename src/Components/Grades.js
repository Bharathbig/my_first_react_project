import React from 'react'

function Grades() {
  return (
    <div>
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

export default Grades
