import React from 'react';
import './App.css';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-container">
      <CustomCursor />

      {/* Background ambient blobs */}
      <div className="bg-blob"></div>
      <div className="bg-blob secondary"></div>
      <div className="bg-blob accent"></div>

      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer style={{ textAlign: 'center', padding: '2rem', marginTop: '4rem', color: 'var(--text-muted)', borderTop: '1px solid var(--glass-border)' }}>
        <p>&copy; {new Date().getFullYear()} PORTFOLIO. All Rights Reserved. Built with React & Framer Motion.</p>
      </footer>
    </div>
  );
}

export default App;
