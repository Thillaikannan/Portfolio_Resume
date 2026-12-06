import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import AIFocus from './components/AIFocus';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#111111] selection:bg-[#7655E8] selection:text-white">
      <AnnouncementBar />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <AIFocus />
        <Education />
        <Certifications />
        <Achievements />
        <Interests />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
