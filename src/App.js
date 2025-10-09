import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css';
import 'bootstrap/dist/css/bootstrap.css';

import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Components/Home';
import About from './Components/About';
import Skills from './Components/Skills';
import Journey from './Components/Journey';
import Cards from './Components/Cards';
import Grades from './Components/Grades';
import Register from './Components/Register';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/grades" element={<Grades />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/" element={<Journey />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cards" element={<Cards />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
