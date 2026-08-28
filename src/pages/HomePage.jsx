import Hero from '../components/Hero';
import Specials from '../components/Specials';
import Testimonials from '../components/Testimonials';
import About from '../components/About';

/**
 * Pagina de inicio: compone las secciones de la landing en el orden
 * definido por el prototipo de UX del curso.
 */
const HomePage = () => (
  <>
    <Hero />
    <Specials />
    <Testimonials />
    <About />
  </>
);

export default HomePage;
