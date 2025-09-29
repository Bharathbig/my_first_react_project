import logo from './logo.svg';
import './App.css';
import Header from './Components/Header'
import Footer from './Components/Footer'
import 'bootstrap/dist/css/bootstrap.css'
import Name from './Components/Name'
import About from'./Components/About'
import Skills from './Components/Skills'
import Journey from './Components/Journey';
import Register from './Components/Register';

// Put any other imports below so that CSS from your
// components takes precedence over default styles.

function App() {
  return (
    <div className="App"><Header />
      <header className="App-header">
        <Name/>
        <About/>
        <Skills/>
       <Journey/>
       <Register/>

        {/* <img src={logo} className="App-logo" alt="logo" /> */}
        <p>
          {/* Edit <code>src/App.js</code> and save to reload. */}
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* Learn React */}
        </a>
      </header>
      <Footer/>
  

    </div>
  );
}

export default App;
