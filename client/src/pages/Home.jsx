import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Certificates from '../components/Certificates';
import Resume from '../components/Resume';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="relative w-full">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <Certificates />
      <Resume />
      <Contact />
      <Footer />
    </div>
  );
}
