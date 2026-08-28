import interior from '../assets/illustrations/restaurant-interior.svg';
import chefs from '../assets/illustrations/restaurant-chefs.svg';
import './About.css';

/**
 * Seccion "Sobre nosotros": historia del restaurante e imagenes del local.
 */
const About = () => (
  <section className="section about" id="sobre-nosotros" aria-labelledby="sobre-titulo">
    <div className="container about__inner">
      <div className="about__content">
        <h2 id="sobre-titulo" className="about__title">
          Little Lemon
        </h2>
        <p className="about__subtitle">Chicago</p>
        <p>
          Little Lemon abrió sus puertas en 1995 de la mano de dos hermanos italianos, Mario y
          Adrián. Lo que empezó como una pequeña taberna de barrio es hoy uno de los referentes de
          la cocina mediterránea en Chicago.
        </p>
        <p>
          Mario dirige la cocina y sigue elaborando cada salsa a mano; Adrián se ocupa de la sala y
          de que nadie salga de aquí sin probar la tarta de limón de la casa.
        </p>
      </div>

      <div className="about__gallery">
        <img className="about__image about__image--front" src={chefs} alt="Mario y Adrián, los dos hermanos fundadores de Little Lemon" width="400" height="440" />
        <img className="about__image about__image--back" src={interior} alt="Interior del restaurante Little Lemon con mesas preparadas" width="400" height="440" />
      </div>
    </div>
  </section>
);

export default About;
