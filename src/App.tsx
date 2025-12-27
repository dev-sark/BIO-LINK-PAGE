import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundImage: "linear-gradient(124.129deg, rgb(5, 130, 36) 41.352%, rgb(8, 33, 14) 50.721%, rgb(2, 24, 8) 59.909%)" }}>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}
