import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* Note */}
      <div style={{ background: "yellow", padding: "5px", textAlign: "center" }}>
        <h4>Resize the browser window to see the responsive effect.</h4>
      </div>

      {/* Header */}
      <header>
        <h1>My Website</h1>
        <p>With a <b>flexible</b> layout.</p>
      </header>

      {/* Navigation Bar */}
      <div className="navbar">
        <a href="#">Link</a>
        <a href="#">Link</a>
        <a href="#">Link</a>
        <a href="#">Link</a>
      </div>

      {/* Content Container */}
      <div className="container">
        <div className="side">
          <h2>About Me</h2>
          <h5>Photo of me:</h5>
          <div className="fakeimg" style={{ height: "200px" }}>Image</div>
          <p>Some text about me in culpa qui officia deserunt mollit anim..</p>
          <h3>More Text</h3>
          <p>Lorem ipsum dolor sit ame.</p>
          <div className="fakeimg" style={{ height: "60px" }}>Image</div><br />
          <div className="fakeimg" style={{ height: "60px" }}>Image</div><br />
          <div className="fakeimg" style={{ height: "60px" }}>Image</div>
        </div>

        <div className="main">
          <h2>TITLE HEADING</h2>
          <h5>Title description, Oct 7, 2025</h5>
          <div className="fakeimg" style={{ height: "200px" }}>Image</div>
          <p>Some text..</p>
          <p>
            Sunt in culpa qui officia deserunt mollit anim id est laborum
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco.
          </p>
          <br />
          <h2>TITLE HEADING</h2>
          <h5>Title description, Sep 2, 2025</h5>
          <div className="fakeimg" style={{ height: "200px" }}>Image</div>
          <p>Some text..</p>
          <p>
            Sunt in culpa qui officia deserunt mollit anim id est laborum
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <h2>Footer</h2>
      </footer>
    </>
  );
}
export default App;
