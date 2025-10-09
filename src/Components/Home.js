// src/Components/Home.js
import React from 'react';
import Name from './Name';
import About from './About';
import Skills from './Skills';
import Journey from './Journey';
import Register from './Register';
import Cards from './Cards';

function Home() {
  return (
    <div>
      <Name />
      <About />
      <Skills />
      <Journey />
      <Register />
      <Cards />
    </div>
  );
}

export default Home;
