import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import ChatBot from './components/ChatBot';
import Certifications from './components/Certifications';
import Education from './components/Education';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-navy text-slate font-sans selection:bg-teal/20 selection:text-teal">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Skills />
        <Contact />
      </main>
      <footer className="bg-navy border-t border-light-navy py-8 text-center text-slate text-sm font-mono">
        <p>&copy; {new Date().getFullYear()} Raj Singh. All rights reserved.</p>
        <p className="mt-2 text-sm">Built with React, Tailwind & Gemini API</p>
      </footer>
      <ChatBot />
    </div>
  );
};

export default App;