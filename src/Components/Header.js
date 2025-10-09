// src/Components/Header.js
import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3 text-white">
      <div className="container">
        <h1 className="fw-bold">My First Portfolio in React</h1>
        <div className="d-flex gap-3">
          <Link className="nav-link px-0" to="/">Home</Link>
          <Link className="nav-link px-0" to="/about">About</Link>
          <Link className="nav-link px-0" to="/skills">Skills</Link>
          <Link className="nav-link px-0" to="/grades">Grades</Link>
          <Link className="nav-link px-0" to="/journey">Journey</Link>
          <Link className="nav-link px-0" to="/register">Register</Link>
          <Link className="nav-link px-0" to="/cards">Cards</Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;
