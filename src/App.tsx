import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Puffball } from './components/Puffball';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useActiveSection } from './hooks/useActiveSection';

function App() {
  const { direction, velocity } = useScrollProgress();
  const { activeSection } = useActiveSection();

  return (
    <>
      <Navbar activeSection={activeSection} />
      <Puffball
        activeSection={activeSection}
        scrollDirection={direction}
        scrollVelocity={velocity}
      />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
