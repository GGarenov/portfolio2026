import React from 'react';
import About from './pages/About/About';
import Experience from './pages/Experience/Experience';
import Automation from './pages/Automation/Automation';
import HowIWork from './pages/HowIWork/HowIWork';
import Projects from './pages/Projects/Projects';
import Skills from './pages/Skills/Skills';
import Contact from './pages/Contact/Contact';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <About />
      <Experience />
      <Automation />
      <HowIWork />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}
