import Navigation from './components/Navigation.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Experience from './components/Experience.tsx';
import Projects from './components/Projects.tsx';
import Skills from './components/Skills.tsx';
import Education from './components/Education.tsx';
import Certifications from './components/Certifications.tsx';
import Research from './components/Research.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import './index.css';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Certifications />
      <Research />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
